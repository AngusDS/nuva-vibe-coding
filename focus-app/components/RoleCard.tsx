'use client';

import React from 'react';
import { Role } from '../mocks/users';

interface RoleCardProps {
  roleId: Role;
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: (roleId: Role) => void;
  themeClasses?: string;
}

export const RoleCard: React.FC<RoleCardProps> = ({ roleId, title, description, icon, onClick, themeClasses = 'bg-white' }) => {
  return (
    <button
      onClick={() => onClick(roleId)}
      className={`flex flex-col items-center justify-center p-10 rounded-3xl transition-all hover:-translate-y-2 hover:shadow-xl active:scale-95 w-full h-full cursor-pointer ${themeClasses}`}
      style={{ minHeight: '280px' }}
    >
      <div className="mb-6 text-6xl">{icon}</div>
      <h2 className="text-2xl font-bold mb-3 text-gray-800">{title}</h2>
      <p className="text-sm text-gray-600 font-medium text-center whitespace-pre-line leading-relaxed">{description}</p>
    </button>
  );
};
