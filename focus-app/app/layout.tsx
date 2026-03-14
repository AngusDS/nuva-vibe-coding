import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '專注力訓練系統',
  description: '提供各年齡層進行視覺與反應專注力訓練的遊戲平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body className="antialiased text-gray-900 bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  );
}
