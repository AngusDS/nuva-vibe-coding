'use client';

import { useEffect, useState, useRef } from 'react';

interface StroopTestProps {
  onFinish: (score: number) => void;
}

const COLORS = [
  { name: '紅', value: 'red' },
  { name: '藍', value: 'blue' },
  { name: '綠', value: 'green' },
  { name: '黃', value: 'yellow' },
];

export default function StroopTest({ onFinish }: StroopTestProps) {
  const [round, setRound] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [currentWord, setCurrentWord] = useState(COLORS[0]);
  const [currentColor, setCurrentColor] = useState(COLORS[1]);
  const [showError, setShowError] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const startTime = useRef<number>(0);
  const errorTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const totalRounds = 10;

  const generateRound = () => {
    const wordIndex = Math.floor(Math.random() * COLORS.length);
    let colorIndex;
    do {
      colorIndex = Math.floor(Math.random() * COLORS.length);
    } while (colorIndex === wordIndex); // Ensure color doesn't match word
    
    setCurrentWord(COLORS[wordIndex]);
    setCurrentColor(COLORS[colorIndex]);
  };

  useEffect(() => {
    generateRound();
    startTime.current = Date.now();
    return () => {
      if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const handleChoice = (colorValue: string) => {
    if (isProcessing) return;
    const isCorrect = colorValue === currentColor.value;
    
    if (isCorrect) {
      setCorrectCount(c => c + 1);
    } else {
      setShowError(true);
      setIsProcessing(true);
      errorTimeoutRef.current = setTimeout(() => {
        setShowError(false);
        setIsProcessing(false);
      }, 300);
    }

    if (round + 1 >= totalRounds) {
      // Finished
      const timeSpent = Date.now() - startTime.current;
      // score could be correct count out of 10, or a mix of time and correctness.
      // Let's use accuracy percentage for now. (Mock history expects points, let's say 10 points per correct)
      onFinish((isCorrect ? correctCount + 1 : correctCount) * 10);
    } else {
      setRound(r => r + 1);
      generateRound();
    }
  };

  // Define actual hex colors for the text
  const colorMap: Record<string, string> = {
    red: '#EF4444',
    blue: '#3B82F6',
    green: '#22C55E',
    yellow: '#EAB308'
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 w-full">
      <div className="text-center mb-12">
        <h3 className="text-slate-400 mb-2">選出文字的<strong className="underline mx-1 text-cyan-400">顏色</strong> (非字義)</h3>
        <p className="text-sm font-bold text-slate-500">進度: {round + 1} / {totalRounds}</p>
      </div>
      
      <div 
        className={`text-[9rem] font-black mb-16 transition duration-100 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] ${showError ? 'opacity-50 blur-sm scale-110 text-red-600 drop-shadow-[0_0_30px_rgba(239,68,68,0.8)]' : ''}`}
        style={{ color: showError ? '#EF4444' : colorMap[currentColor.value] }}
      >
        {showError ? '錯誤' : currentWord.name}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-[280px]">
        {COLORS.map((c) => (
          <button
            key={c.value}
            onClick={() => handleChoice(c.value)}
            className="p-5 bg-slate-800/80 border border-slate-600 font-bold text-2xl text-slate-200 rounded-2xl hover:bg-slate-700 hover:border-cyan-500/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] active:scale-95 transition-all"
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
