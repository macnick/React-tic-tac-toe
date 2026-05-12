export const getActivePlayer = (turns) => {
  let player = 'X';
  if (turns.length > 0) {
    player = turns[turns.length - 1].player === 'O' ? 'X' : 'O';
  }
  return player;
};