export enum Screen {
  SPLASH = 'SPLASH',
  CHARACTER_SELECT = 'CHARACTER_SELECT',
  MAIN_MENU = 'MAIN_MENU',
  LOGIC_GAME = 'LOGIC_GAME',
  ENGLISH_GAME = 'ENGLISH_GAME',
  ART_GAME = 'ART_GAME',
}

export enum CharacterType {
  BOY = 'BOY',
  GIRL = 'GIRL',
}

export interface GameState {
  currentScreen: Screen;
  character: CharacterType | null;
  stars: number;
}

export interface LogicQuestion {
  id: number;
  type: 'PATTERN' | 'DIFFERENT';
  questionText: string;
  sequence?: string[]; // Only for PATTERN type (e.g., ['🔴', '🔵', '🔴', '?'])
  options: { emoji: string; label: string; isCorrect: boolean }[];
  hint: string;
}

export interface EnglishQuestion {
  id: number;
  targetWord: string; // "Red"
  audioPrompt: string; // "Where is RED?"
  options: { emoji: string; label: string; isCorrect: boolean }[];
}
