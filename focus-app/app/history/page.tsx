'use client';

import { useAppStore } from '../../lib/store';
import { mockHistory } from '../../mocks/history';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { ChevronLeft } from 'lucide-react';

export default function History() {
  const { currentRole, userProfile } = useAppStore();
  const router = useRouter();

  useEffect(() => {
    if (!currentRole) {
      router.replace('/');
    }
  }, [currentRole, router]);

  if (!currentRole || !userProfile) return null;

  const records = mockHistory[currentRole] || [];

  return (
    <div className={`min-h-screen flex flex-col max-w-md mx-auto relative ${userProfile.theme}`}>
      <header className="flex items-center justify-between p-4 border-b border-black/10">
        <button onClick={() => router.push('/game-menu')} className="p-2 -ml-2 rounded-full hover:bg-black/5">
          <ChevronLeft />
        </button>
        <span className="font-bold">訓練歷史紀錄</span>
      </header>

      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        <div className="bg-white/90 backdrop-blur rounded-xl p-4 shadow-sm text-center">
          <h3 className="text-gray-500 font-medium mb-4">近期成效趨勢 (示意圖)</h3>
          {/* Mock Chart Area */}
          <div className="flex items-end justify-center gap-2 h-32 border-b-2 border-l-2 border-gray-200 p-2">
            {[40, 70, 45, 90, 65].map((height, i) => (
              <div 
                key={i} 
                style={{ height: `${height}%` }}
                className="w-8 bg-blue-400 rounded-t-sm"
              ></div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-gray-800">所有紀錄</h3>
          {records.length === 0 ? (
            <div className="text-center py-8 text-gray-500 bg-white/50 rounded-xl">尚無訓練紀錄</div>
          ) : (
            records.map((record) => (
              <div key={record.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                <div>
                  <div className="font-bold">{record.gameType}</div>
                  <div className="text-sm text-gray-500">{new Date(record.date).toLocaleDateString()}</div>
                </div>
                <div className="font-bold text-blue-600">
                  {record.score} {record.gameType === 'Reaction Timer' || record.gameType === 'Schulte Table' ? 'ms' : '分'}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
