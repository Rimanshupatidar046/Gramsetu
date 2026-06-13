import { useLanguage } from '../contexts/LanguageContext';
import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface AudioReaderProps {
  text: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function AudioReader({ text, className, size = 'md' }: AudioReaderProps) {
  const { speak, stopSpeaking, language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      speak(text);
      // Auto-revert icon state when speech synthesis finishes or is cancelled
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        const checkSpeech = setInterval(() => {
          if (!window.speechSynthesis.speaking) {
            setIsPlaying(false);
            clearInterval(checkSpeech);
          }
        }, 300);
      }
    }
  };

  const dimensions = {
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-14 h-14 text-sm'
  }[size];

  return (
    <button
      onClick={handleClick}
      title="Listen / सुनें / ऐका"
      className={cn(
        "rounded-full flex items-center justify-center transition-all bg-beige hover:bg-primary-green hover:text-white shrink-0 active:scale-90 border border-black/5 cursor-pointer shadow-sm relative group",
        dimensions,
        isPlaying ? "bg-primary-green text-white ring-4 ring-primary-green/20" : "text-dark-green",
        className
      )}
    >
      {isPlaying ? (
        <>
          <VolumeX size={size === 'sm' ? 12 : 16} className="animate-pulse" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
          </span>
        </>
      ) : (
        <Volume2 size={size === 'sm' ? 12 : 16} className="group-hover:scale-110 transition-transform" />
      )}
    </button>
  );
}
