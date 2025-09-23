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
    <div className="group relative bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md rounded-2xl p-6 mb-4 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20 border border-white/20 overflow-hidden">
      {/* Animated gradient border */}
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl animate-gradient-xy"></div>
      
      <div className="relative flex justify-between items-start">
        <div className="flex-1">
          <p className="text-white text-lg font-medium mb-3 leading-relaxed drop-shadow-lg">
            {message.content}
          </p>
          <div className="flex items-center text-sm text-white/70 font-medium">
            <span className="px-2 py-1 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full backdrop-blur-sm">
              ID: #{message.id}
            </span>
            <span className="mx-2">✨</span>
            <span className="px-2 py-1 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full backdrop-blur-sm">
              {formatDate(message.created_at)}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(message.id)}
          className="ml-4 p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-full text-white hover:from-red-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-red-500/50"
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

      {/* Decorative elements */}
      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-0 group-hover:opacity-80 transition-all duration-500 animate-ping"></div>
      <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-80 transition-all duration-500 animate-ping animation-delay-200"></div>
    </div>
  );
};

export default MessageCard;
