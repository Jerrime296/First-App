
import React from 'react';

export const WelcomeScreen: React.FC = () => {
  return (
    <div className="text-center p-8 border-2 border-dashed border-purple-500/30 rounded-lg my-16 animate-fade-in">
      <h2 className="text-4xl font-bold text-purple-300 mb-4 font-serif">Welcome to the Story Weaver</h2>
      <p className="text-lg text-gray-300 max-w-xl mx-auto">
        Your epic begins now. Write the first sentence, paragraph, or scene of your story below.
        Then, let the AI continue the narrative. Let's create something magical together.
      </p>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if needed.
// For simplicity, we can add a style tag to index.html or rely on Tailwind's default animations.
// Or just let it be static. Let's go with a simple static display.
