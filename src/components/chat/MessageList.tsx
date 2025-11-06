import React from 'react';
import { Message } from '../../types';
import MessageBubble from './MessageBubble';

interface MessageListProps {
  messages: Message[];
}

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 py-8">
        <p className="text-center mb-4">
          Welcome to MediChat! How can I help you today?
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 w-full max-w-lg">
          {['I have a headache', 'What can I take for a fever?', 
            'I have a persistent cough', 'How to reduce stress?'].map((suggestion, index) => (
            <button
              key={index}
              className="text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition"
              onClick={() => {
                // This would typically dispatch an action or call a function
                const event = new CustomEvent('suggestion-clicked', { detail: suggestion });
                document.dispatchEvent(event);
              }}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
};

export default MessageList;