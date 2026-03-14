export type Role = 'preschooler' | 'student' | 'senior';

export interface UserProfile {
  role: Role;
  nickname: string;
  theme: string;
}

export const mockUsers: Record<Role, UserProfile> = {
  preschooler: {
    role: 'preschooler',
    nickname: '小星星',
    theme: 'bg-yellow-100 text-yellow-900',
  },
  student: {
    role: 'student',
    nickname: '高效能達人',
    theme: 'bg-blue-50 text-blue-900',
  },
  senior: {
    role: 'senior',
    nickname: '健康爺爺',
    theme: 'bg-green-100 text-green-900',
  },
};
