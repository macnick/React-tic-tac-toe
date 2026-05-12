export const Log = ({ turns }) => {
  return (
    <ol id="log">
      {turns.map((turn, index) => (
        <li key={index}>
          Player {turn.player} selected row: {Math.floor(turn.square / 3) + 1} column: {turn.square % 3 + 1}
        </li>
      ))}
    </ol>
  );
};