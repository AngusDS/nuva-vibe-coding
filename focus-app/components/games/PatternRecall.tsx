'use client';

import { useEffect, useState, useRef } from 'react';

interface PatternRecallProps {
  onFinish: (score: number) => void;
}

export default function PatternRecall({ onFinish }: PatternRecallProps) {
  const [round, setRound] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  
  const [pattern, setPattern] = useState<number[]>([]);
  const [userSelection, setUserSelection] = useState<number[]>([]);
  const [status, setStatus] = useState<'memorize' | 'recall' | 'result'>('memorize');
  
  const startTime = useRef<number>(0);
  const timeouts = useRef<NodeJS.Timeout[]>([]);
  const totalRounds = 5;
  const gridSize = 9; // 3x3 grid
  const patternSize = 4; // number of cells to remember

  useEffect(() => {
    startRound();
    if (round === 0) startTime.current = Date.now();
    return () => {
      timeouts.current.forEach(clearTimeout);
    };
  }, [round]);

  const startRound = () => {
    // Generate new pattern
    const cells = Array.from({ length: gridSize }, (_, i) => i);
    for (let i = cells.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    setPattern(cells.slice(0, patternSize));
    setUserSelection([]);
    setStatus('memorize');

    // Show pattern for 2 seconds
    timeouts.current.push(setTimeout(() => {
      setStatus('recall');
    }, 2000));
  };

  const handleCellClick = (index: number) => {
    if (status !== 'recall') return;
    if (userSelection.includes(index)) return;

    const newSelection = [...userSelection, index];
    setUserSelection(newSelection);

    if (newSelection.length === patternSize) {
      // Check result
      setStatus('result');
      let correct = 0;
      newSelection.forEach(idx => {
        if (pattern.includes(idx)) correct++;
      });
      
      const isPerfect = correct === patternSize;
      if (isPerfect) setCorrectCount(c => c + 1);

      timeouts.current.push(setTimeout(() => {
        if (round + 1 >= totalRounds) {
          onFinish((isPerfect ? correctCount + 1 : correctCount) * 20); // 20 points per round
        } else {
          setRound(r => r + 1);
        }
      }, 1000));
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 w-full">
      <div className="text-center mb-10">
        <h3 className="text-cyan-400 font-bold mb-2 text-xl tracking-wider drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
          {status === 'memorize' ? '請記住亮起的位置' : status === 'recall' ? '請點擊剛剛亮起的位置' : '結算中...'}
        </h3>
        <p className="text-sm font-bold text-slate-500">進度: {round + 1} / {totalRounds}</p>
      </div>
      
      <div className="grid grid-cols-3 gap-3 w-full max-w-[280px] aspect-square mx-auto">
        {Array.from({ length: gridSize }).map((_, i) => {
          let bgColor = 'bg-slate-800/50 hover:bg-slate-700/50';
          let border = 'border-2 border-slate-700/50';
          let shadow = '';
          
          if (status === 'memorize') {
            if (pattern.includes(i)) {
              bgColor = 'bg-cyan-500';
              border = 'border-cyan-400';
              shadow = 'shadow-[0_0_20px_rgba(6,182,212,0.8)]';
            }
          } else if (status === 'recall' || status === 'result') {
            if (userSelection.includes(i)) {
              bgColor = 'bg-blue-900/80';
              border = 'border-blue-500 text-blue-200';
              shadow = 'shadow-[0_0_15px_rgba(59,130,246,0.5)]';
            }
            if (status === 'result') {
              // Highlight correct ones
              if (pattern.includes(i) && userSelection.includes(i)) {
                bgColor = 'bg-green-500';
                border = 'border-green-400';
                shadow = 'shadow-[0_0_20px_rgba(34,197,94,0.8)]';
              } else if (pattern.includes(i) && !userSelection.includes(i)) {
                bgColor = 'bg-yellow-900/60'; // Should have picked
                border = 'border-yellow-500/80 border-dashed';
              } else if (!pattern.includes(i) && userSelection.includes(i)) {
                bgColor = 'bg-red-600'; // Wrong pick
                border = 'border-red-400';
                shadow = 'shadow-[0_0_20px_rgba(239,68,68,0.8)]';
              }
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleCellClick(i)}
              disabled={status !== 'recall'}
              className={`
                rounded-xl transition-all duration-300
                ${bgColor} ${border} ${shadow}
              `}
            />
          );
        })}
      </div>
    </div>
  );
}
