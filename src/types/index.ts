export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profilePic?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface Prescription {
  id: string;
  userId: string;
  symptoms: string[];
  possibleConditions: string[];
  medicines: Medicine[];
  advice: string;
  createdAt: Date;
}

export interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  notes?: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  messages: Message[];
  prescription?: Prescription;
  createdAt: Date;
  updatedAt: Date;
}