import { useState } from 'react';

export const Player = ({ name, symbol, isActive, onSave }) => {
  const [playerName, setPlayerName] = useState(name);
  const [isEditing, setIsEditing] = useState(false);

  const handleClick = () => {
    setIsEditing((prev) => !prev);
    if(isEditing) {
      onSave(symbol, playerName);
    }
  };

  const handleNameChange = (e) => {
    setPlayerName(e.target.value);
  };


  return (
    <li className={isActive ? 'active' : undefined}>
      <span >
        {isEditing ? (
          <input type="text" value={playerName} onChange={handleNameChange} />
        ) : (
          <span className="player-name">{playerName}</span>
        )}
        <span className="player-symbol">{symbol}</span>
        <button onClick={handleClick}>{isEditing ? 'Save' : 'Edit'}</button>
      </span>
    </li>
  );
};