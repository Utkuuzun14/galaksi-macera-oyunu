import React, { useState, useEffect } from 'react';
import { EnglishQuestion } from '../types';
import { Button } from '../components/Button';
import { speak, playSuccessSound, playErrorSound } from '../utils/sound';

const QUESTIONS: EnglishQuestion[] = [
  // COLORS
  {
    id: 1,
    targetWord: 'RED',
    audioPrompt: 'Where is RED?',
    options: [
      { emoji: '🟦', label: 'BLUE', isCorrect: false },
      { emoji: '🟥', label: 'RED', isCorrect: true },
      { emoji: '🟨', label: 'YELLOW', isCorrect: false }
    ]
  },
  {
    id: 2,
    targetWord: 'YELLOW',
    audioPrompt: 'Where is YELLOW?',
    options: [
      { emoji: '🟨', label: 'YELLOW', isCorrect: true },
      { emoji: '🟩', label: 'GREEN', isCorrect: false },
      { emoji: '🟥', label: 'RED', isCorrect: false }
    ]
  },
  // NUMBERS
  {
    id: 3,
    targetWord: 'ONE',
    audioPrompt: 'Show me ONE.',
    options: [
      { emoji: '2️⃣', label: 'TWO', isCorrect: false },
      { emoji: '1️⃣', label: 'ONE', isCorrect: true },
      { emoji: '3️⃣', label: 'THREE', isCorrect: false }
    ]
  },
  {
    id: 4,
    targetWord: 'THREE',
    audioPrompt: 'Where is number THREE?',
    options: [
      { emoji: '1️⃣', label: 'ONE', isCorrect: false },
      { emoji: '3️⃣', label: 'THREE', isCorrect: true },
      { emoji: '2️⃣', label: 'TWO', isCorrect: false }
    ]
  },
  // ANIMALS
  {
    id: 5,
    targetWord: 'CAT',
    audioPrompt: 'Where is the CAT?',
    options: [
      { emoji: '🐶', label: 'DOG', isCorrect: false },
      { emoji: '🐱', label: 'CAT', isCorrect: true },
      { emoji: '🐦', label: 'BIRD', isCorrect: false }
    ]
  },
  {
    id: 6,
    targetWord: 'DOG',
    audioPrompt: 'Find the DOG.',
    options: [
      { emoji: '🐶', label: 'DOG', isCorrect: true },
      { emoji: '🐱', label: 'CAT', isCorrect: false },
      { emoji: '🐦', label: 'BIRD', isCorrect: false }
    ]
  }
];

interface EnglishPlanetProps {
  onComplete: (stars: number) => void;
}

export const EnglishPlanet: React.FC<EnglishPlanetProps> = ({ onComplete }) => {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);
  
  const currentQ = QUESTIONS[index];

  const playPrompt = () => {
    speak(currentQ.audioPrompt, 'en-US');
  };

  useEffect(() => {
    const t = setTimeout(playPrompt, 600);
    return () => clearTimeout(t);
  }, [index]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setFeedback('CORRECT');
      playSuccessSound();
      speak(`YES! ${currentQ.targetWord}!`, 'en-US');
      setScore(s => s + 1);
      
      setTimeout(() => {
        setFeedback(null);
        if (index < QUESTIONS.length - 1) {
          setIndex(i => i + 1);
        } else {
          onComplete(score + 1);
        }
      }, 1500);
    } else {
      setFeedback('WRONG');
      playErrorSound();
      speak("Try again", 'en-US');
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl">
      <h2 className="text-4xl md:text-6xl font-bold mb-4 text-neon-blue drop-shadow-lg font-sans">
        English Planet
      </h2>
      
      <Button 
        onClick={playPrompt} 
        label="Listen Again"
        lang="en-US"
        className="mb-10 bg-neon-purple hover:bg-purple-600 text-white px-8 py-3 rounded-full shadow-lg flex items-center gap-3 animate-pulse"
      >
        <span className="text-3xl">🔊</span>
        <span className="text-xl font-bold">Listen!</span>
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
        {currentQ.options.map((opt, idx) => (
          <Button
            key={idx}
            label={opt.label}
            lang="en-US"
            onClick={() => handleAnswer(opt.isCorrect)}
            className={`
              h-64 rounded-3xl border-b-8 transition-all flex flex-col items-center justify-center gap-6
              ${feedback === 'CORRECT' && opt.isCorrect ? 'bg-green-500 border-green-700 scale-105' :
                feedback === 'WRONG' && !opt.isCorrect ? 'opacity-50' :
                'bg-white border-gray-300 hover:bg-gray-50 hover:-translate-y-2 shadow-2xl'}
            `}
          >
            <span className="text-9xl filter drop-shadow-lg">{opt.emoji}</span>
            <span className={`text-4xl font-bold tracking-widest ${feedback === 'CORRECT' && opt.isCorrect ? 'text-white' : 'text-space-900'}`}>
              {opt.label}
            </span>
          </Button>
        ))}
      </div>
      
      {/* Progress Dots */}
       <div className="mt-12 flex gap-3">
        {QUESTIONS.map((_, idx) => (
          <div 
            key={idx} 
            className={`w-3 h-3 rounded-full ${idx === index ? 'bg-neon-blue scale-150' : idx < index ? 'bg-blue-500' : 'bg-gray-700'}`}
          />
        ))}
      </div>
    </div>
  );
};
