import React, { useState, useRef } from 'react';
import { Button } from '../components/Button';
import { speak, playSuccessSound } from '../utils/sound';

const COLORS = [
  { name: 'KIRMIZI', hex: '#EF4444', text: 'text-white' },
  { name: 'TURUNCU', hex: '#F97316', text: 'text-white' },
  { name: 'SARI', hex: '#EAB308', text: 'text-black' },
  { name: 'YEŞİL', hex: '#22C55E', text: 'text-white' },
  { name: 'MAVİ', hex: '#3B82F6', text: 'text-white' },
  { name: 'MOR', hex: '#A855F7', text: 'text-white' },
  { name: 'PEMBE', hex: '#EC4899', text: 'text-white' },
  { name: 'BEYAZ', hex: '#FFFFFF', text: 'text-black' },
];

export const ArtPlanet: React.FC<{ onComplete: (stars: number) => void }> = ({ onComplete }) => {
  const [selectedColor, setSelectedColor] = useState(COLORS[0].hex);
  const [fillColors, setFillColors] = useState<Record<string, string>>({
    'nose': '#FFFFFF',
    'body': '#FFFFFF',
    'window': '#FFFFFF',
    'fin_left': '#FFFFFF',
    'fin_right': '#FFFFFF',
    'flame': '#FFFFFF'
  });
  
  const svgRef = useRef<SVGSVGElement>(null);

  const handleColor = (partId: string) => {
    setFillColors(prev => ({
      ...prev,
      [partId]: selectedColor
    }));
    playSuccessSound();
  };

  const handleDownload = () => {
    speak("Resmin harika görünüyor! İndiriliyor.");
    const svgData = new XMLSerializer().serializeToString(svgRef.current!);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 500;
      canvas.height = 500;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0B0D17'; // Background color
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 50, 50, 400, 400); // Center with padding
        const pngUrl = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.href = pngUrl;
        downloadLink.download = 'uzay-roketi.png';
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        
        onComplete(3); // Give stars for creativity
      }
    };
    img.src = url;
  };

  return (
    <div className="flex flex-col lg:flex-row w-full max-w-7xl gap-8 items-center justify-center p-4">
      
      {/* Palette */}
      <div className="flex flex-col gap-4 bg-space-800 p-6 rounded-3xl border-2 border-space-700 shadow-xl order-2 lg:order-1 w-full lg:w-1/3">
        <h3 className="text-2xl font-bold text-center mb-4 text-white">Renk Paleti</h3>
        <div className="grid grid-cols-2 gap-3">
          {COLORS.map(c => (
            <Button
              key={c.hex}
              label={c.name}
              onClick={() => setSelectedColor(c.hex)}
              className={`
                h-20 rounded-xl shadow-md transition-all flex flex-col items-center justify-center
                ${selectedColor === c.hex ? 'ring-4 ring-neon-blue scale-105 z-10' : 'hover:scale-105'}
              `}
              // We apply background directly via style to support dynamic colors easily
            >
              <div 
                className="w-full h-full rounded-xl flex items-center justify-center border-2 border-white/20"
                style={{ backgroundColor: c.hex }}
              >
                <span className={`font-bold text-lg tracking-wider ${c.text} drop-shadow-md`}>
                  {c.name}
                </span>
              </div>
            </Button>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-gray-600">
           <Button 
            label="Resmi İndir" 
            onClick={handleDownload}
            className="w-full bg-neon-lime text-black font-bold text-xl py-4 rounded-xl hover:bg-lime-300 shadow-lg flex items-center justify-center gap-2"
          >
            <span>💾</span>
            <span>KAYDET</span>
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="bg-white/10 p-4 md:p-8 rounded-3xl border-4 border-dashed border-gray-500 order-1 lg:order-2 flex justify-center items-center w-full lg:w-2/3 min-h-[400px]">
        <svg 
          ref={svgRef}
          viewBox="0 0 400 400" 
          className="w-full h-full max-h-[500px] drop-shadow-2xl"
          preserveAspectRatio="xMidYMid meet"
        >
          <g transform="translate(0, 0)">
            {/* Rocket Nose */}
            <path 
              d="M200 50 L250 150 H150 Z" 
              fill={fillColors['nose']} 
              stroke="#1F2937" 
              strokeWidth="5"
              onClick={() => handleColor('nose')}
              className="cursor-pointer hover:opacity-90"
            />
            
            {/* Body */}
            <rect 
              x="150" 
              y="150" 
              width="100" 
              height="150" 
              fill={fillColors['body']} 
              stroke="#1F2937" 
              strokeWidth="5"
              onClick={() => handleColor('body')}
              className="cursor-pointer hover:opacity-90"
            />
            
            {/* Window */}
            <circle 
              cx="200" 
              cy="200" 
              r="30" 
              fill={fillColors['window']} 
              stroke="#1F2937" 
              strokeWidth="5"
              onClick={() => handleColor('window')}
              className="cursor-pointer hover:opacity-90"
            />
            
            {/* Fins */}
            <path 
              id="fin_left" 
              d="M150 250 L100 300 H150 Z" 
              fill={fillColors['fin_left']} 
              stroke="#1F2937" 
              strokeWidth="5"
              onClick={() => handleColor('fin_left')}
              className="cursor-pointer hover:opacity-90"
            />
            <path 
              id="fin_right" 
              d="M250 250 L300 300 H250 Z" 
              fill={fillColors['fin_right']} 
              stroke="#1F2937" 
              strokeWidth="5"
              onClick={() => handleColor('fin_right')}
              className="cursor-pointer hover:opacity-90"
            />
            
            {/* Flame */}
            <path 
              d="M170 305 Q200 380 230 305" 
              fill={fillColors['flame']} 
              stroke="#1F2937" 
              strokeWidth="3"
              onClick={() => handleColor('flame')}
              className="cursor-pointer hover:opacity-90"
            />
          </g>
        </svg>
      </div>

    </div>
  );
};
