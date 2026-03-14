'use client';

import { useAppStore } from '../../lib/store';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { ChevronLeft } from 'lucide-react';
import ReactionTimer from '../../components/games/ReactionTimer';
import SchulteTable from '../../components/games/SchulteTable';
import StroopTest from '../../components/games/StroopTest';
import PatternRecall from '../../components/games/PatternRecall';

function PlayContent() {
  const { currentRole, setLastResult } = useAppStore();
  const router = useRouter();
  const searchParams = useSearchParams();
  const gameId = searchParams.get('game');
  
  const [isCounting, setIsCounting] = useState(true);
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (!currentRole) router.replace('/');
    if (!gameId) router.replace('/game-menu');
  }, [currentRole, gameId, router]);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsCounting(false);
    }
  }, [countdown]);

  const handleFinish = (score: number) => {
    if (!gameId) return;
    setLastResult({
      gameId,
      gameType: gameId,
      score,
    });
    router.push('/result');
  };

  let GameComponent = null;

  if (gameId === 'reaction-timer') {
    GameComponent = <ReactionTimer onFinish={handleFinish} />;
  } else if (gameId === 'schulte-table') {
    GameComponent = <SchulteTable onFinish={handleFinish} />;
  } else if (gameId === 'stroop-test') {
    GameComponent = <StroopTest onFinish={handleFinish} />;
  } else if (gameId === 'pattern-recall') {
    GameComponent = <PatternRecall onFinish={handleFinish} />;
  } else {
    // Other games will be implemented in week 4
    GameComponent = (
      <div className="flex flex-col items-center justify-center h-full">
        <p className="text-xl mb-4">此遊戲 ({gameId}) 開發中...</p>
        <button onClick={() => handleFinish(9999)} className="bg-blue-500 text-white p-3 rounded-lg">
          模擬完成 (預設獲得 9999 分)
        </button>
      </div>
    );
  }

  if (!currentRole || !gameId) return null;

  return (
    <div className="min-h-screen bg-slate-900 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:24px_24px] flex flex-col max-w-md mx-auto relative overflow-hidden text-gray-100">
      <header className="flex items-center p-4 border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-md">
        <button onClick={() => router.push('/game-menu')} className="p-2 -ml-2 hover:bg-slate-800 rounded-full text-slate-300 transition-colors">
          <ChevronLeft />
        </button>
        <span className="font-bold flex-1 text-center pr-8 text-cyan-400 tracking-wider">
          進行中
        </span>
      </header>
      
      <main className="flex-1 relative z-10">
        {isCounting ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/90 text-8xl font-black text-cyan-500 animate-pulse drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]">
            {countdown}
          </div>
        ) : (
          GameComponent
        )}
      </main>
    </div>
  );
}

export default function Play() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <PlayContent />
    </Suspense>
  );
}
