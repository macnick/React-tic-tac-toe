import { WINNING_COMBINATIONS } from './winningCombinations';

export const checkForWinner = (turns) => {
  if (turns.length === 9) {
    return 'TIE';
  }

  if (turns.length < 5) return null; // minimum number of turns before a player can win is 5

  const xPlays = turns.filter(p => p.player === 'X').map(p => p.square);
  const oPlays = turns.filter(p => p.player === 'O').map(p => p.square);
  for (const combination of WINNING_COMBINATIONS) {
    if (xPlays.includes(combination[0]) && xPlays.includes(combination[1]) && xPlays.includes(combination[2])) {
      console.log('X wins!');
      return 'X';
    }
    if (oPlays.includes(combination[0]) && oPlays.includes(combination[1]) && oPlays.includes(combination[2])) {
      console.log('O wins!');
      return 'O';
    }
  }
  return null;
};