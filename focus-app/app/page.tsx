'use client';

import { useAppStore } from '../lib/store';
import { Role } from '../mocks/users';
import { RoleCard } from '../components/RoleCard';
import { useRouter } from 'next/navigation';
import { Palette, Library, Brain } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const setRole = useAppStore((state) => state.setRole);

  const handleSelectRole = (role: Role) => {
    setRole(role);
    router.push('/game-menu');
  };

  return (
    <main className="min-h-screen bg-[#FFFBF5] relative flex flex-col font-sans">
      {/* Header */}
      <header className="flex items-center justify-between p-6 w-full max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="text-yellow-600">
            {/* Brain icon placeholder based on image */}
            <svg xmlns="http://www.O3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/></svg>
          </div>
          <span className="text-xl font-black text-gray-800 tracking-wide">專注力訓練</span>
        </div>
        <button className="px-5 py-2 border-2 border-gray-100 rounded-full text-gray-600 font-bold hover:bg-gray-50 transition">
          登出
        </button>
      </header>

      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 w-full max-w-6xl mx-auto -mt-12">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-black text-gray-800 tracking-wide">
            歡迎，少瑄牟！
          </h1>
          <p className="text-gray-600 text-lg">選擇適合您的訓練客群開始提升專注力</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <RoleCard
            roleId="preschooler"
            title="學齡前兒童"
            description="適合 3-6 歲\n彩色遊戲、記憶翻牌"
            icon={<Palette size={56} className="text-pink-500" strokeWidth={1.5} />}
            themeClasses="bg-[#FEF5C8] shadow-[#FEF5C8]/50"
            onClick={handleSelectRole}
          />
          <RoleCard
            roleId="student"
            title="學生/上班族"
            description="適合 13-65 歲\n數字記憶、反應測試"
            icon={<Library size={56} className="text-green-500" strokeWidth={1.5} />}
            themeClasses="bg-[#DDEBFF] shadow-[#DDEBFF]/50"
            onClick={handleSelectRole}
          />
          <RoleCard
            roleId="senior"
            title="長者"
            description="適合 65+ 歲\n邏輯遊戲、詞語配對"
            icon={<Brain size={56} className="text-pink-400" strokeWidth={1.5} />}
            themeClasses="bg-[#F0E5FF] shadow-[#F0E5FF]/50"
            onClick={handleSelectRole}
          />
        </div>
      </div>
    </main>
  );
}
