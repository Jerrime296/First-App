
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { continueStoryStream } from './services/geminiService';
import type { StoryPart } from './types';
import { Header } from './components/Header';
import { StoryDisplay } from './components/StoryDisplay';
import { StoryInputForm } from './components/StoryInputForm';
import { WelcomeScreen } from './components/WelcomeScreen';

const App: React.FC = () => {
  const [storyParts, setStoryParts] = useState<StoryPart[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const storyEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    storyEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [storyParts]);

  const handleContinueStory = useCallback(async (userInput: string) => {
    if (!userInput.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);

    const newHistory: StoryPart[] = [...storyParts, { author: 'user', text: userInput }];
    setStoryParts(newHistory);
    
    // Add a placeholder for the AI response to be populated
    setStoryParts(prev => [...prev, { author: 'ai', text: '' }]);

    try {
      const stream = await continueStoryStream(newHistory);
      
      for await (const chunk of stream) {
        const chunkText = chunk.text;
        setStoryParts(prev => {
          const lastPart = prev[prev.length - 1];
          if (lastPart && lastPart.author === 'ai') {
            const updatedLastPart = { ...lastPart, text: lastPart.text + chunkText };
            return [...prev.slice(0, -1), updatedLastPart];
          }
          return prev;
        });
      }

    } catch (e: any) {
      console.error(e);
      setError('Sorry, an error occurred while weaving the story. Please try again.');
      setStoryParts(prev => prev.slice(0, -1)); // remove AI placeholder on error
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, storyParts]);

  const handleStartOver = () => {
    setStoryParts([]);
    setError(null);
    setIsLoading(false);
  };
  
  const hasStory = storyParts.length > 0;

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 via-purple-900/40 to-gray-900">
      <Header onStartOver={handleStartOver} hasStory={hasStory} />
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-3xl mx-auto">
          {hasStory ? <StoryDisplay storyParts={storyParts} /> : <WelcomeScreen />}
          <div ref={storyEndRef} />
        </div>
      </main>
      <footer className="p-4 bg-gray-900/50 backdrop-blur-sm border-t border-purple-500/20">
        <div className="max-w-3xl mx-auto">
          {error && <p className="text-red-400 text-center mb-2">{error}</p>}
          <StoryInputForm onSubmit={handleContinueStory} isLoading={isLoading} />
        </div>
      </footer>
    </div>
  );
};

export default App;
