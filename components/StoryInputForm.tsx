
import React, { useState } from 'react';

interface StoryInputFormProps {
  onSubmit: (text: string) => void;
  isLoading: boolean;
}

export const StoryInputForm: React.FC<StoryInputFormProps> = ({ onSubmit, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onSubmit(text);
      setText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="flex items-start space-x-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={isLoading ? "The AI is weaving its magic..." : "Continue the story..."}
        className="flex-1 p-3 bg-gray-800 border-2 border-purple-700/50 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-200 text-white placeholder-gray-400"
        rows={2}
        disabled={isLoading}
        autoFocus
      />
      <button
        type="submit"
        disabled={isLoading || !text.trim()}
        className="px-6 py-3 bg-purple-600 font-semibold rounded-lg hover:bg-purple-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center h-[52px]"
      >
        {isLoading ? (
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
        )}
      </button>
    </form>
  );
};
