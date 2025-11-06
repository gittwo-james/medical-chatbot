import React, { useEffect } from 'react';
import ChatInterface from '../components/chat/ChatInterface';

const Chat: React.FC = () => {
  useEffect(() => {
    document.title = 'Chat with MediChat';
    
    // Set up event listener for suggestion clicks
    const handleSuggestionClick = (event: Event) => {
      const customEvent = event as CustomEvent;
      const suggestion = customEvent.detail;
      
      // Create an input event to simulate typing
      const input = document.querySelector('input[type="text"]') as HTMLInputElement;
      if (input) {
        input.value = suggestion;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        
        // Submit the form
        const form = input.closest('form');
        if (form) {
          form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        }
      }
    };
    
    document.addEventListener('suggestion-clicked', handleSuggestionClick);
    
    return () => {
      document.removeEventListener('suggestion-clicked', handleSuggestionClick);
    };
  }, []);
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">AI Healthcare Assistant</h1>
          <p className="text-gray-600">
            Describe your symptoms, ask health questions, or get guidance on common health concerns. Our AI assistant can suggest possible conditions and recommend over-the-counter medications.
          </p>
        </div>
        
        <div className="h-[calc(100vh-300px)] min-h-[500px]">
          <ChatInterface />
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Medical disclaimer: This AI assistant provides general information only, not medical advice. 
            In case of emergency, please call your local emergency services immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;