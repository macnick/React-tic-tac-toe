import React from 'react';
import { Player } from './components/Player';
import { GameBoard } from './components/GameBoard';
import { Log } from './components/Log';
import { GameOver } from './components/GameOver';
import { checkForWinner, getActivePlayer } from './helpers';

const initialGameBoard = new Array(9).fill(null);
const initialPlayerNames = { X: 'Player 1', O: 'Player 2' };

function App() {
  const [gameTurns, setGameTurns] = React.useState([]);
  const [playerNames, setPlayerNames] = React.useState(initialPlayerNames);
  const currentPlayer = getActivePlayer(gameTurns);
  const winner = checkForWinner(gameTurns);

  const handlePlayerNameChange = (symbol, name) => {
    setPlayerNames((prevPlayerNames) => ({ ...prevPlayerNames, [symbol]: name }));
  };

  const handleNewGame = () => {
    setGameTurns([]);
    initialGameBoard.fill(null);
  };

  const handleSelectCell = (cellIndex) => {
    // do not allow a player to select a cell that has already been selected
    if (gameTurns.some((turn) => turn.square === cellIndex) || !!winner) {
      return;
    }
    setGameTurns((prevGameTurn) => [...prevGameTurn, { player: currentPlayer, square: cellIndex }]);
  };

  return (
    <main>
      <h1>React Tic-Tac-Toe</h1>
      <div id="game-container">
        {winner && <GameOver winner={playerNames[winner]} onReset={handleNewGame} />}
        <ol id="players" className='highlight-player'>
          <Player name={playerNames.X} symbol="X" isActive={currentPlayer === 'X'} onSave={handlePlayerNameChange} />
          <Player name={playerNames.O} symbol="O" isActive={currentPlayer === 'O'} onSave={handlePlayerNameChange} />
        </ol>
        <GameBoard onSelectCell={handleSelectCell} currentPlayer={currentPlayer} gameTurns={gameTurns} gameBoard={initialGameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
