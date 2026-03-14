'use client';

import { useEffect, useState, useRef } from 'react';
import { generateSchulteTable } from '../../lib/game-logic';

interface SchulteTableProps {
  onFinish: (score: number) => void;
}

export default function SchulteTable({ onFinish }: SchulteTableProps) {
  const [grid, setGrid] = useState<number[]>([]);
  const [currentNumber, setCurrentNumber] = useState(1);
  const [errorIndex, setErrorIndex] = useState<number | null>(null);
  const startTime = useRef<number>(0);
  const errorTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setGrid(generateSchulteTable());
    startTime.current = Date.now();
    return () => {
      if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);
    }
  }, []);

  const handleCellClick = (num: number, index: number) => {
    if (errorIndex !== null) return; // simple debounce while err

    if (num === currentNumber) {
      if (num === 25) {
        // Finished
        const totalTime = Date.now() - startTime.current;
        onFinish(totalTime);
      } else {
        setCurrentNumber((prev) => prev + 1);
      }
    } else {
      // Wrong click
      setErrorIndex(index);
      errorTimeoutRef.current = setTimeout(() => {
        setErrorIndex(null);
      }, 300);
    }
  };

  if (grid.length === 0) return null;

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 w-full">
      <div className="mb-8 font-bold text-slate-300 text-xl text-center w-full">
        請依序找出 <span className="text-4xl text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] mx-2">{currentNumber}</span>
      </div>
      
      <div className="grid grid-cols-5 gap-2 w-full max-w-[260px] aspect-square mx-auto">
        {grid.map((num, i) => {
          const isFound = num < currentNumber;
          const isError = errorIndex === i;
          return (
            <button
              key={i}
              onClick={() => !isFound && handleCellClick(num, i)}
              disabled={isFound}
              className={`
                flex items-center justify-center text-xl font-bold rounded-lg transition duration-200
                ${isFound ? 'bg-slate-800/50 text-slate-600 transform scale-95 border border-slate-800/50' : 'bg-slate-800/80 shadow-[0_0_10px_rgba(6,182,212,0.1)] border border-cyan-500/30 text-cyan-100 hover:bg-slate-700 active:bg-cyan-900/50 hover:border-cyan-400'}
                ${isError ? 'bg-red-900/50 border-red-500 text-red-400 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.5)]' : ''}
              `}
              style={{ minHeight: '3rem' }}
            >
              {num}
            </button>
          );
        })}
      </div>
    </div>
  );
}
