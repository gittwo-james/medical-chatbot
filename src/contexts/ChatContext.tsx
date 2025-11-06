import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ChatSession, Message, Prescription, Medicine } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { generateResponse } from '../api/gemini';

interface ChatContextType {
  currentSession: ChatSession | null;
  allSessions: ChatSession[];
  startNewSession: () => void;
  sendMessage: (text: string) => Promise<void>;
  loadSession: (sessionId: string) => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

// Mock symptoms-to-medicine mapping
const symptomMedicineMap: Record<string, { condition: string; medicines: Medicine[] }> = {
  headache: {
    condition: 'Tension Headache',
    medicines: [
      {
        name: 'Acetaminophen (Tylenol)',
        dosage: '500mg',
        frequency: 'Every 6 hours as needed',
        duration: 'Up to 3 days',
        notes: 'Take with food. Do not exceed 4000mg in 24 hours.'
      }
    ]
  },
  fever: {
    condition: 'Mild Fever',
    medicines: [
      {
        name: 'Ibuprofen (Advil)',
        dosage: '400mg',
        frequency: 'Every 6-8 hours as needed',
        duration: 'Up to 3 days',
        notes: 'Take with food. Seek medical attention if fever persists more than 3 days.'
      }
    ]
  },
  cough: {
    condition: 'Common Cold',
    medicines: [
      {
        name: 'Dextromethorphan',
        dosage: '30mg',
        frequency: 'Every 6-8 hours as needed',
        duration: 'Up to 7 days',
        notes: 'Avoid alcohol. If cough persists more than 7 days, consult a doctor.'
      }
    ]
  }
};

// Function to analyze text for symptoms
const analyzeForSymptoms = (text: string): string[] => {
  const lowercaseText = text.toLowerCase();
  return Object.keys(symptomMedicineMap).filter(symptom => 
    lowercaseText.includes(symptom)
  );
};

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [allSessions, setAllSessions] = useState<ChatSession[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  // Start a new chat session
  const startNewSession = () => {
    const newSession: ChatSession = {
      id: uuidv4(),
      userId: 'current-user', // This would come from auth context in production
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setCurrentSession(newSession);
    setAllSessions(prev => [newSession, ...prev]);
  };

  // Load an existing session
  const loadSession = (sessionId: string) => {
    const session = allSessions.find(s => s.id === sessionId);
    if (session) {
      setCurrentSession(session);
    }
  };

  // Send a message and get AI response
  const sendMessage = async (text: string) => {
    if (!currentSession) return;

    // Create user message
    const userMessage: Message = {
      id: uuidv4(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    // Update session with user message
    const updatedSession = {
      ...currentSession,
      messages: [...currentSession.messages, userMessage],
      updatedAt: new Date(),
    };
    
    setCurrentSession(updatedSession);
    setAllSessions(prev => 
      prev.map(session => 
        session.id === currentSession.id ? updatedSession : session
      )
    );

    // Generate AI response
    setIsTyping(true);
    try {
      const aiResponse = await generateResponse(updatedSession.messages);
      
      // Create bot response message
      const botMessage: Message = {
        id: uuidv4(),
        text: aiResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      
      // Analyze for symptoms
      const detectedSymptoms = analyzeForSymptoms(text);
      let prescription: Prescription | undefined;
      
      if (detectedSymptoms.length > 0) {
        // Create a prescription if symptoms are detected
        const possibleConditions: string[] = [];
        const medicines: Medicine[] = [];
        
        detectedSymptoms.forEach(symptom => {
          const info = symptomMedicineMap[symptom];
          if (info) {
            possibleConditions.push(info.condition);
            medicines.push(...info.medicines);
          }
        });
        
        prescription = {
          id: uuidv4(),
          userId: 'current-user',
          symptoms: detectedSymptoms,
          possibleConditions,
          medicines,
          advice: "Please consult with a healthcare professional for a proper diagnosis. This is just a preliminary suggestion based on your symptoms.",
          createdAt: new Date(),
        };
      }
      
      // Update session with bot response and prescription if applicable
      const finalSession = {
        ...updatedSession,
        messages: [...updatedSession.messages, botMessage],
        prescription: prescription || updatedSession.prescription,
        updatedAt: new Date(),
      };
      
      setCurrentSession(finalSession);
      setAllSessions(prev => 
        prev.map(session => 
          session.id === currentSession.id ? finalSession : session
        )
      );
    } catch (error) {
      console.error('Error getting AI response:', error);
      // Handle error appropriately
    } finally {
      setIsTyping(false);
    }
  };

  // Initialize with an empty session if none exists
  React.useEffect(() => {
    if (allSessions.length === 0) {
      startNewSession();
    }
  }, []);

  return (
    <ChatContext.Provider
      value={{
        currentSession,
        allSessions,
        startNewSession,
        sendMessage,
        loadSession,
        isTyping,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};