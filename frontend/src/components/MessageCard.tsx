import React from 'react';
import { Message } from '../types';

interface MessageCardProps {
  message: Message;
  onDelete: (id: number) => void;
}

const MessageCard: React.FC<MessageCardProps> = ({ message, onDelete }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 transition-transform hover:scale-105">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <p className="text-gray-800 text-lg mb-2">{message.content}</p>
          <div className="flex items-center text-sm text-gray-500">
            <span>ID: {message.id}</span>
            <span className="mx-2">•</span>
            <span>{formatDate(message.created_at)}</span>
          </div>
        </div>
        <button
          onClick={() => onDelete(message.id)}
          className="ml-4 text-red-600 hover:text-red-800 transition-colors"
          aria-label="Delete message"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MessageCard;
