import React from 'react';
import { speak } from '../utils/sound';

interface ButtonProps {
  label: string; // Text to speak
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  lang?: 'tr-TR' | 'en-US';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onClick, 
  children, 
  className = '', 
  lang = 'tr-TR',
  disabled = false
}) => {
  
  const handleMouseEnter = () => {
    if (!disabled) {
      speak(label, lang);
    }
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      disabled={disabled}
      className={`
        transform transition-all duration-200 
        hover:scale-105 active:scale-95 
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-4 focus:ring-neon-blue
        ${className}
      `}
      aria-label={label}
    >
      {children}
    </button>
  );
};