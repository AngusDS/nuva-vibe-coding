'use client';

import { useAppStore } from '../../lib/store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Clock, Grid3X3, Type, LayoutGrid, History, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

const GAMES = [
  { id: 'reaction-timer', name: '按馬錶', description: '測試反應速度', icon: Clock, color: 'text-red-500' },
  { id: 'schulte-table', name: 'Schulte Table', description: '視覺搜尋訓練', icon: Grid3X3, color: 'text-blue-500' },
  { id: 'stroop-test', name: 'Stroop Test', description: '抗干擾能力測驗', icon: Type, color: 'text-green-500' },
  { id: 'pattern-recall', name: 'Pattern Recall', description: '短期視覺記憶', icon: LayoutGrid, color: 'text-purple-500' },
];

export default function GameMenu() {
  const { currentRole, userProfile } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentRole) {
      router.replace('/');
    }
  }, [currentRole, router]);

  if (!currentRole || !userProfile) return null;

  return (
    <div className={`min-h-screen p-4 flex flex-col max-w-md mx-auto relative ${userProfile.theme}`}>
      <header className="flex items-center justify-between mb-8 py-2 border-b border-black/10">
        <button onClick={() => router.push('/')} className="p-2 -ml-2 rounded-full hover:bg-black/5">
          <ChevronLeft />
        </button>
        <span className="font-bold">{userProfile.nickname} 的測驗選單</span>
      </header>

      <div className="flex-1 space-y-4">
        {GAMES.map((game) => (
          <button
            key={game.id}
            onClick={() => router.push(`/play?game=${game.id}`)}
            className="w-full bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm hover:shadow-md transition flex items-center gap-4 text-left active:scale-[0.98]"
          >
            <div className={`p-4 bg-white rounded-lg shadow-sm ${game.color}`}>
              <game.icon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-lg">{game.name}</h3>
              <p className="text-gray-600 text-sm">{game.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-8 pt-4 pb-4">
        <Link
          href="/history"
          className="flex items-center justify-center gap-2 w-full p-4 bg-white/50 hover:bg-white/80 rounded-xl transition font-medium text-gray-800"
        >
          <History size={20} /> 查看歷史紀錄
        </Link>
      </div>
    </div>
  );
}
