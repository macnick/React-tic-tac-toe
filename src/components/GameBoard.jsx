

export const GameBoard = ({ onSelectCell, currentPlayer, gameTurns, gameBoard }) => {
  gameTurns.forEach((turn) => {
    gameBoard[turn.square] = turn.player;
  });

  return (
    <ol id="game-board">
      {gameBoard.map((playerSymbol, index) => {
        return (
          <button className="cell" data-cell-index={index} key={index} onClick={() => onSelectCell(index)}>{playerSymbol}</button>
        );
      })}
    </ol>
  );
};