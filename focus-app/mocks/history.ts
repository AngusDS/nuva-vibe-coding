import { Role } from './users';

export interface GameRecord {
  id: string;
  gameType: string;
  score: number;
  date: string;
}

export const mockHistory: Record<Role, GameRecord[]> = {
  preschooler: [
    { id: '1', gameType: 'Reaction Timer', score: 800, date: '2026-03-12T10:00:00Z' },
    { id: '2', gameType: 'Reaction Timer', score: 750, date: '2026-03-13T10:00:00Z' },
  ],
  student: [
    { id: '3', gameType: 'Reaction Timer', score: 250, date: '2026-03-12T10:00:00Z' },
    { id: '4', gameType: 'Schulte Table', score: 15000, date: '2026-03-13T10:00:00Z' },
  ],
  senior: [
    { id: '5', gameType: 'Reaction Timer', score: 600, date: '2026-03-12T10:00:00Z' },
  ]
};
