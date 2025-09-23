import React from 'react';

const Loading: React.FC = () => {
  return (
    <div className="flex flex-col justify-center items-center p-12">
      <div className="relative">
        {/* Multiple spinning rings */}
        <div className="absolute animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-pink-500"></div>
        <div className="absolute animate-spin rounded-full h-20 w-20 border-4 border-transparent border-r-purple-500 animation-delay-200"></div>
        <div className="absolute animate-spin rounded-full h-20 w-20 border-4 border-transparent border-b-cyan-500 animation-delay-400"></div>
        
        {/* Center glow */}
        <div className="h-20 w-20 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-pulse opacity-30 blur-xl"></div>
      </div>
      
      {/* Loading text with gradient */}
      <p className="mt-6 text-lg font-bold bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 text-transparent bg-clip-text animate-pulse">
        Loading amazing things...
      </p>
      
      {/* Animated dots */}
      <div className="flex gap-1 mt-2">
        <span className="h-2 w-2 bg-pink-400 rounded-full animate-bounce"></span>
        <span className="h-2 w-2 bg-purple-400 rounded-full animate-bounce animation-delay-200"></span>
        <span className="h-2 w-2 bg-cyan-400 rounded-full animate-bounce animation-delay-400"></span>
      </div>
    </div>
  );
};

export default Loading;
