import React, { useState, useEffect, useRef } from 'react';
import { Send, RefreshCw } from 'lucide-react';
import { useChat } from '../../contexts/ChatContext';
import MessageList from './MessageList';
import PrescriptionCard from './PrescriptionCard';

const ChatInterface: React.FC = () => {
  const [message, setMessage] = useState('');
  const { currentSession, sendMessage, startNewSession, isTyping } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentSession?.messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
    }
  };

  const handleNewChat = () => {
    startNewSession();
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Chat header */}
      <div className="bg-blue-600 px-4 py-3 flex justify-between items-center">
        <h2 className="text-white font-semibold">MediChat Assistant</h2>
        <button 
          onClick={handleNewChat}
          className="text-white hover:bg-blue-700 p-2 rounded-full transition"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      {/* Chat messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <MessageList messages={currentSession?.messages || []} />
        
        {isTyping && (
          <div className="flex items-center space-x-2 text-gray-500">
            <div className="typing-indicator">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>AI is thinking...</p>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Prescription display (if available) */}
      {currentSession?.prescription && (
        <div className="px-4 py-3 border-t border-gray-200">
          <PrescriptionCard prescription={currentSession.prescription} />
        </div>
      )}

      {/* Message input */}
      <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe your symptoms or ask a question..."
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isTyping}
          />
          <button
            type="submit"
            disabled={!message.trim() || isTyping}
            className={`bg-blue-600 text-white rounded-full p-2 ${
              !message.trim() || isTyping ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'
            }`}
          >
            <Send size={20} />
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500 text-center">
          Medical disclaimer: This AI assistant provides general information only, not medical advice.
          In case of emergency, please call your local emergency services immediately.
        </p>
      </form>

      <style jsx>{`
        .typing-indicator {
          display: flex;
          align-items: center;
        }
        .typing-indicator span {
          height: 8px;
          width: 8px;
          margin: 0 1px;
          background-color: #9CA3AF;
          border-radius: 50%;
          display: inline-block;
          animation: typing 1.4s infinite ease-in-out both;
        }
        .typing-indicator span:nth-child(1) {
          animation-delay: 0s;
        }
        .typing-indicator span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .typing-indicator span:nth-child(3) {
          animation-delay: 0.4s;
        }
        @keyframes typing {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.5);
          }
          100% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default ChatInterface;