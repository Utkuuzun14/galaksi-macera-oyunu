import React from 'react';
import { CharacterType, Screen } from '../types';
import { Button } from './Button';

interface LayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  character: CharacterType | null;
  stars: number;
  onBack?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentScreen, character, stars, onBack }) => {
  // SPLASH ekranı hariç her yerde Header görünsün (Geri butonu için)
  const showHeader = currentScreen !== Screen.SPLASH;
  
  // İstatistikler (Karakter ve Yıldız) sadece Ana Menü ve Oyunlarda görünsün
  const showStats = currentScreen !== Screen.SPLASH && currentScreen !== Screen.CHARACTER_SELECT;

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-space-900 text-white font-sans selection:bg-neon-pink flex flex-col">
      {/* Dynamic Background Stars */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      {showHeader && (
        <header className="relative z-50 flex justify-between items-center p-4 bg-space-800/90 backdrop-blur-md border-b-2 border-space-700 shadow-xl min-h-[80px]">
          <div className="flex items-center gap-4">
            {onBack ? (
              <Button 
                label="Geri Dön" 
                onClick={onBack}
                className="bg-red-500 hover:bg-red-400 text-white rounded-2xl px-4 py-2 md:px-6 md:py-3 font-bold shadow-[0_4px_0_rgb(153,27,27)] flex items-center gap-2 transition-all active:translate-y-1 active:shadow-none"
              >
                <span className="text-2xl">◀</span>
                <span className="text-lg hidden min-[400px]:inline">GERİ</span>
              </Button>
            ) : <div className="w-1" />}
            
            {showStats && character && (
              <div className="hidden sm:flex items-center gap-2 bg-space-700 px-4 py-2 rounded-full border border-neon-blue/30 shadow-inner">
                <span className="text-3xl filter drop-shadow-lg">
                  {character === CharacterType.BOY ? '🧑‍🚀' : '👩‍🚀'}
                </span>
              </div>
            )}
          </div>

          {showStats && (
            <div className="flex items-center gap-2 bg-space-900/50 px-4 py-2 rounded-full border-2 border-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.3)]">
              <span className="text-2xl md:text-3xl filter drop-shadow-md animate-pulse">⭐</span>
              <span className="text-2xl font-bold text-yellow-300">{stars}</span>
            </div>
          )}
        </header>
      )}

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 py-6 flex-grow flex flex-col items-center justify-center">
        {children}
      </main>
    </div>
  );
};