export const GameOver = ({ winner, onReset }) => {
  return (
    <div id="game-over">
      <h2>{winner !== 'TIE' ? `${winner} wins!` : "It's a tie!"}</h2>
      <button onClick={onReset}>Play Again</button>
    </div>
  );
};