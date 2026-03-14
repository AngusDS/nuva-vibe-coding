'use client';

import { useEffect, useState, useRef } from 'react';

interface ReactionTimerProps {
  onFinish: (score: number) => void;
}

export default function ReactionTimer({ onFinish }: ReactionTimerProps) {
  const [state, setState] = useState<'waiting' | 'ready' | 'clicked'>('waiting');
  const [message, setMessage] = useState('準備中...');
  const startTime = useRef<number>(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startGame = () => {
    setState('waiting');
    setMessage('請等待畫面變綠色...');
    const delay = Math.random() * 2000 + 1000; // 1s - 3s
    timeoutRef.current = setTimeout(() => {
      setState('ready');
      setMessage('馬上點擊！');
      startTime.current = Date.now();
    }, delay);
  };

  useEffect(() => {
    startGame();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const handleClick = () => {
    if (state === 'waiting') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setMessage('太快了！請等畫面變色');
      // 故意稍微延遲重來
      setTimeout(startGame, 1000);
      return;
    }
    
    if (state === 'ready') {
      const reactionTime = Date.now() - startTime.current;
      setState('clicked');
      setMessage(`反應時間: ${reactionTime} ms`);
      setTimeout(() => {
        onFinish(reactionTime);
      }, 500); // 延遲讓使用者看見時間再切頁面
    }
  };

  return (
    <div 
      className={`w-full h-full flex items-center justify-center text-4xl font-black cursor-pointer transition select-none tracking-widest
        ${state === 'waiting' ? 'bg-red-900/90 text-red-100 shadow-[inset_0_0_50px_rgba(239,68,68,0.5)]' : ''}
        ${state === 'ready' ? 'bg-green-600/90 text-green-50 shadow-[inset_0_0_80px_rgba(34,197,94,0.6)]' : ''}
        ${state === 'clicked' ? 'bg-cyan-900/90 text-cyan-50 shadow-[inset_0_0_50px_rgba(6,182,212,0.5)]' : ''}
      `}
      onPointerDown={handleClick}
    >
      <span className="drop-shadow-lg">{message}</span>
    </div>
  );
}
