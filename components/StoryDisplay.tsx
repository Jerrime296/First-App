
import React from 'react';
import type { StoryPart } from '../types';

interface StoryDisplayProps {
  storyParts: StoryPart[];
}

const LoadingCursor: React.FC = () => (
  <span className="inline-block w-2 h-5 bg-purple-400 ml-1 animate-pulse" aria-hidden="true" />
);

const StoryPartItem: React.FC<{ part: StoryPart, isLastPart: boolean }> = ({ part, isLastPart }) => {
  const isUser = part.author === 'user';
  const isAi = part.author === 'ai';
  const isEmptyAiPart = isAi && part.text.trim() === '';

  const baseClasses = "mb-6 p-5 rounded-xl max-w-[90%] font-serif text-lg leading-relaxed shadow-lg";
  const userClasses = "bg-blue-600/30 border border-blue-500/50 ml-auto rounded-br-none";
  const aiClasses = "bg-purple-800/30 border border-purple-500/50 mr-auto rounded-bl-none";

  return (
    <div className={`${baseClasses} ${isUser ? userClasses : aiClasses}`}>
      <p className="whitespace-pre-wrap">
        {part.text}
        {isLastPart && isAi && <LoadingCursor />}
      </p>
    </div>
  );
};

export const StoryDisplay: React.FC<StoryDisplayProps> = ({ storyParts }) => {
  return (
    <div className="space-y-4">
      {storyParts.map((part, index) => (
        <StoryPartItem 
          key={index} 
          part={part} 
          isLastPart={index === storyParts.length - 1} 
        />
      ))}
    </div>
  );
};
