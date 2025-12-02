import React, { useState, useEffect } from 'react';
import { LogicQuestion } from '../types';
import { Button } from '../components/Button';
import { speak, playSuccessSound, playErrorSound } from '../utils/sound';

const QUESTIONS: LogicQuestion[] = [
  {
    id: 1,
    type: 'PATTERN',
    questionText: 'Sıradaki şekil hangisi?',
    sequence: ['🔴', '🔵', '🔴', '?'],
    options: [
      { emoji: '🔵', label: 'MAVİ', isCorrect: true },
      { emoji: '🔴', label: 'KIRMIZI', isCorrect: false },
      { emoji: '🟢', label: 'YEŞİL', isCorrect: false }
    ],
    hint: 'Kırmızı, Mavi, Kırmızı... Sırada ne olmalı?'
  },
  {
    id: 2,
    type: 'DIFFERENT',
    questionText: 'Hangisi farklı?',
    options: [
      { emoji: '🍎', label: 'ELMA', isCorrect: false },
      { emoji: '🍌', label: 'MUZ', isCorrect: false },
      { emoji: '🚗', label: 'ARABA', isCorrect: true },
      { emoji: '🍇', label: 'ÜZÜM', isCorrect: false }
    ],
    hint: 'Meyve olmayanı bulmalısın.'
  },
  {
    id: 3,
    type: 'PATTERN',
    questionText: 'Örüntüyü tamamla',
    sequence: ['⭐', '🌙', '⭐', '?'],
    options: [
      { emoji: '🌙', label: 'AY', isCorrect: true },
      { emoji: '☀️', label: 'GÜNEŞ', isCorrect: false },
      { emoji: '⭐', label: 'YILDIZ', isCorrect: false }
    ],
    hint: 'Yıldız, Ay, Yıldız... Sırada ne var?'
  },
  {
    id: 4,
    type: 'DIFFERENT',
    questionText: 'Hangisi bir hayvandır?',
    options: [
      { emoji: '🍕', label: 'PİZZA', isCorrect: false },
      { emoji: '🐱', label: 'KEDİ', isCorrect: true },
      { emoji: '⚽', label: 'TOP', isCorrect: false },
      { emoji: '🚗', label: 'ARABA', isCorrect: false }
    ],
    hint: 'Miyav diyen hangisi?'
  },
];

interface LogicPlanetProps {
  onComplete: (starsEarned: number) => void;
}

export const LogicPlanet: React.FC<LogicPlanetProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'CORRECT' | 'WRONG' | null>(null);

  const currentQ = QUESTIONS[currentIndex];

  useEffect(() => {
    const timer = setTimeout(() => {
        speak(currentQ.questionText);
    }, 500);
    return () => clearTimeout(timer);
  }, [currentIndex, currentQ]);

  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(s => s + 1);
      setShowFeedback('CORRECT');
      playSuccessSound();
      speak("Harika! Doğru cevap.");
    } else {
      setShowFeedback('WRONG');
      playErrorSound();
      speak("Tekrar dene bakalım.");
    }

    setTimeout(() => {
      setShowFeedback(null);
      if (isCorrect) {
        if (currentIndex < QUESTIONS.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else {
          onComplete(score + 1);
        }
      }
    }, 1500);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold mb-8 text-neon-lime drop-shadow-lg text-center font-sans">
        Mantık Gezegeni
      </h2>

      <div className="bg-space-800/90 p-8 rounded-3xl border-4 border-space-700 shadow-2xl w-full">
        {/* Question Area */}
        <div className="mb-10 text-center">
           <h3 className="text-2xl mb-6 text-white font-bold">{currentQ.questionText}</h3>
           
           <div className="flex justify-center items-center gap-4 text-5xl md:text-7xl bg-black/30 p-8 rounded-2xl min-h-[140px]">
              {currentQ.type === 'PATTERN' && currentQ.sequence ? (
                currentQ.sequence.map((item, idx) => (
                  <span key={idx} className={item === '?' ? 'animate-pulse text-yellow-400 scale-110' : ''}>
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-4xl text-gray-300 font-bold">Farklı olanı bul!</span>
              )}
           </div>
        </div>

        {/* Options Area */}
        <div className={`grid gap-6 ${currentQ.options.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
          {currentQ.options.map((opt, idx) => (
            <Button
              key={idx}
              label={opt.label}
              onClick={() => handleAnswer(opt.isCorrect)}
              className={`
                h-48 rounded-2xl flex flex-col items-center justify-center gap-4
                border-b-8 transition-transform transform
                ${showFeedback === 'CORRECT' && opt.isCorrect ? 'bg-green-500 border-green-700 scale-105' : 
                  showFeedback === 'WRONG' && !opt.isCorrect ? 'opacity-50' : 
                  'bg-white text-space-900 border-gray-300 hover:bg-gray-50 hover:-translate-y-1'}
              `}
            >
              <span className="text-7xl filter drop-shadow-md">{opt.emoji}</span>
              <span className="text-2xl font-bold tracking-wider">{opt.label}</span>
            </Button>
          ))}
        </div>
      </div>
      
      {/* Progress */}
      <div className="mt-8 flex gap-3">
        {QUESTIONS.map((_, idx) => (
          <div 
            key={idx} 
            className={`w-4 h-4 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-neon-lime scale-150 shadow-[0_0_10px_#ccff00]' : idx < currentIndex ? 'bg-green-500' : 'bg-gray-700'}`}
          />
        ))}
      </div>
    </div>
  );
};
