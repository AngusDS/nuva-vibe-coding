'use client';

import { useAppStore } from '../../lib/store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { RefreshCw, List } from 'lucide-react';

export default function Result() {
  const { currentRole, lastResult, userProfile, setLastResult } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentRole || !lastResult) {
      router.replace('/game-menu');
    }
  }, [currentRole, lastResult, router]);

  if (!currentRole || !lastResult || !userProfile) return null;

  // Simple formatting check
  let formattedScore = '';
  let unit = '';
  if (lastResult.gameId === 'reaction-timer' || lastResult.gameId === 'schulte-table') {
    formattedScore = lastResult.score.toString();
    unit = '毫秒 (ms)';
  } else {
    formattedScore = lastResult.score.toString();
    unit = '分';
  }

  const handleRetry = () => {
    const gameId = lastResult.gameId;
    setLastResult(null);
    router.push(`/play?game=${gameId}`);
  };

  const handleBackToMenu = () => {
    setLastResult(null);
    router.push('/game-menu');
  };

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 max-w-md mx-auto ${userProfile.theme}`}>
      <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-lg w-full text-center space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">測驗完成！</h2>
        
        <div className="py-6 py-12">
          <div className="text-6xl font-black text-blue-600 mb-2">{formattedScore}</div>
          <div className="text-gray-500 font-medium">{unit}</div>
        </div>
        
        <p className="text-lg font-medium text-gray-700">
          太棒了！繼續保持訓練。
        </p>

        <div className="pt-6 space-y-3">
          <button 
            onClick={handleRetry}
            className="w-full bg-blue-600 text-white font-bold p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 transition"
          >
            <RefreshCw size={20} /> 再試一次
          </button>
          <button 
            onClick={handleBackToMenu}
            className="w-full bg-gray-200 text-gray-800 font-bold p-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-300 transition"
          >
            <List size={20} /> 返回選單
          </button>
        </div>
      </div>
    </div>
  );
}
