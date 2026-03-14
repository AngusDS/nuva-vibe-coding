/**
 * Generates an array of numbers from 1 to 25 in a randomized order.
 */
export function generateSchulteTable(): number[] {
  const arr = Array.from({ length: 25 }, (_, i) => i + 1);
  // Fisher-Yates shuffle
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
