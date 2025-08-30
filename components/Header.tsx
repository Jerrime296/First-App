
import React from 'react';

interface HeaderProps {
  onStartOver: () => void;
  hasStory: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onStartOver, hasStory }) => {
  return (
    <header className="p-4 bg-gray-900/50 backdrop-blur-sm border-b border-purple-500/20 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
          <h1 className="text-xl md:text-2xl font-bold text-white tracking-wide">
            AI Story Weaver
          </h1>
        </div>
        {hasStory && (
          <button
            onClick={onStartOver}
            className="px-4 py-2 bg-red-600/80 text-white font-semibold rounded-lg hover:bg-red-500 transition-colors duration-200 text-sm"
          >
            Start Over
          </button>
        )}
      </div>
    </header>
  );
};
