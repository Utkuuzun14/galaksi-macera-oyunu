import React, { useState } from 'react';
import { Screen, CharacterType, GameState } from './types';
import { Layout } from './components/Layout';
import { Button } from './components/Button';
import { LogicPlanet } from './screens/LogicPlanet';
import { EnglishPlanet } from './screens/EnglishPlanet';
import { ArtPlanet } from './screens/ArtPlanet';
import { speak } from './utils/sound';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentScreen: Screen.SPLASH,
    character: null,
    stars: 0,
  });

  const handleStart = () => {
    setGameState(prev => ({ ...prev, currentScreen: Screen.CHARACTER_SELECT }));
    speak("Merhaba Kaşif! Karakterini seç.");
  };

  const handleCharacterSelect = (char: CharacterType) => {
    setGameState(prev => ({ 
      ...prev, 
      character: char, 
      currentScreen: Screen.MAIN_MENU 
    }));
    const greeting = char === CharacterType.BOY 
      ? "Harika seçim kaptan! Hangi gezegene gidelim?" 
      : "Harika seçim kaptan! Hangi gezegene gidelim?";
    speak(greeting);
  };

  const navigateTo = (screen: Screen) => {
    setGameState(prev => ({ ...prev, currentScreen: screen }));
  };

  const handleGameComplete = (starsEarned: number) => {
    setGameState(prev => ({ 
      ...prev, 
      stars: prev.stars + starsEarned,
      currentScreen: Screen.MAIN_MENU 
    }));
    speak(`Tebrikler! ${starsEarned} yıldız kazandın.`);
  };

  // ---- RENDER LOGIC ----

  // 1. Splash Screen
  if (gameState.currentScreen === Screen.SPLASH) {
    return (
      <Layout {...gameState}>
        <div className="text-center animate-float">
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-neon-purple to-neon-blue mb-8 drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]">
            Galaksi<br/>Kaşifleri
          </h1>
          <Button 
            label="Başla" 
            onClick={handleStart}
            className="bg-neon-lime text-space-900 text-3xl font-bold py-4 px-12 rounded-full shadow-[0_0_20px_rgba(204,255,0,0.6)] animate-pulse"
          >
            BAŞLA 🚀
          </Button>
        </div>
      </Layout>
    );
  }

  // 2. Character Select
  if (gameState.currentScreen === Screen.CHARACTER_SELECT) {
    return (
      <Layout {...gameState} onBack={() => setGameState(p => ({...p, currentScreen: Screen.SPLASH}))}>
        <h2 className="text-4xl font-bold mb-12 text-neon-blue text-center">Karakterini Seç</h2>
        <div className="flex gap-8 md:gap-16">
          <Button 
            label="Erkek Astronot" 
            onClick={() => handleCharacterSelect(CharacterType.BOY)}
            className="group flex flex-col items-center gap-4 bg-space-800 p-8 rounded-3xl border-4 border-transparent hover:border-neon-blue transition-all"
          >
            <span className="text-8xl group-hover:scale-110 transition-transform">🧑‍🚀</span>
            <span className="text-2xl font-bold">Ali</span>
          </Button>
          <Button 
            label="Kız Astronot" 
            onClick={() => handleCharacterSelect(CharacterType.GIRL)}
            className="group flex flex-col items-center gap-4 bg-space-800 p-8 rounded-3xl border-4 border-transparent hover:border-neon-pink transition-all"
          >
            <span className="text-8xl group-hover:scale-110 transition-transform">👩‍🚀</span>
            <span className="text-2xl font-bold">Ayşe</span>
          </Button>
        </div>
      </Layout>
    );
  }

  // 3. Main Menu (Planet Select)
  if (gameState.currentScreen === Screen.MAIN_MENU) {
    return (
      <Layout {...gameState} onBack={() => setGameState(p => ({...p, currentScreen: Screen.CHARACTER_SELECT}))}>
        <h2 className="text-4xl font-bold mb-12 text-white drop-shadow-md">Bir Gezegen Seç</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          
          <Button 
            label="Mantık Gezegeni" 
            onClick={() => navigateTo(Screen.LOGIC_GAME)}
            className="group relative h-64 bg-gradient-to-br from-purple-600 to-indigo-900 rounded-3xl border-4 border-purple-400 shadow-2xl overflow-hidden hover:-translate-y-2 transition-transform"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
            <span className="text-8xl mb-2 block group-hover:rotate-12 transition-transform">🧠</span>
            <span className="text-2xl font-bold text-white relative z-10">MANTIK</span>
          </Button>

          <Button 
            label="İngilizce Gezegeni" 
            onClick={() => navigateTo(Screen.ENGLISH_GAME)}
            className="group relative h-64 bg-gradient-to-br from-blue-500 to-cyan-800 rounded-3xl border-4 border-cyan-400 shadow-2xl overflow-hidden hover:-translate-y-2 transition-transform"
          >
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-30"></div>
            <span className="text-8xl mb-2 block group-hover:rotate-12 transition-transform">🅰️</span>
            <span className="text-2xl font-bold text-white relative z-10">ENGLISH</span>
          </Button>

          <Button 
            label="Sanat Gezegeni" 
            onClick={() => navigateTo(Screen.ART_GAME)}
            className="group relative h-64 bg-gradient-to-br from-pink-500 to-rose-800 rounded-3xl border-4 border-pink-400 shadow-2xl overflow-hidden hover:-translate-y-2 transition-transform"
          >
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/hexellence.png')] opacity-30"></div>
            <span className="text-8xl mb-2 block group-hover:rotate-12 transition-transform">🎨</span>
            <span className="text-2xl font-bold text-white relative z-10">SANAT</span>
          </Button>
        </div>
      </Layout>
    );
  }

  // 4. Game Modules
  return (
    <Layout 
      {...gameState} 
      onBack={() => setGameState(p => ({...p, currentScreen: Screen.MAIN_MENU}))}
    >
      {gameState.currentScreen === Screen.LOGIC_GAME && <LogicPlanet onComplete={handleGameComplete} />}
      {gameState.currentScreen === Screen.ENGLISH_GAME && <EnglishPlanet onComplete={handleGameComplete} />}
      {gameState.currentScreen === Screen.ART_GAME && <ArtPlanet onComplete={handleGameComplete} />}
    </Layout>
  );
};

export default App;