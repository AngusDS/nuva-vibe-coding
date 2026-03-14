import { describe, it, expect } from 'vitest';
import { generateSchulteTable } from '../lib/game-logic';

describe('Schulte Table Logic', () => {
  it('generates an array of 25 numbers', () => {
    const table = generateSchulteTable();
    expect(table.length).toBe(25);
  });

  it('contains all numbers from 1 to 25 exactly once', () => {
    const table = generateSchulteTable();
    const sorted = [...table].sort((a, b) => a - b);
    for (let i = 0; i < 25; i++) {
      expect(sorted[i]).toBe(i + 1);
    }
  });

  it('is randomized (not sequential)', () => {
    const table1 = generateSchulteTable();
    const table2 = generateSchulteTable();
    // Very unlikely that two randomized arrays of 25 items are exactly the same
    expect(table1).not.toEqual(table2);
  });
});
