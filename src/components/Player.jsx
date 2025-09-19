import { useState } from "react";

export default function Player({ name, symbol, isActive, handleNameChange }) {
  const [playerName, setPlayerName] = useState(name);
  const [isEditMode, setIsEditMode] = useState(false);

  function handleEditName() {
    setIsEditMode(true);
  }

  function handleSaveName() {
    setIsEditMode(false);
    handleNameChange(symbol, playerName);
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditMode) {
    editablePlayerName = (
      <input
        type="text"
        value={playerName}
        required
        onChange={handleChange}
      ></input>
    );
  }

  return (
    <li className={isActive ? "active" : undefined}>
      <span className="player">
        {editablePlayerName}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={isEditMode ? handleSaveName : handleEditName}>
        {isEditMode ? "Save" : "Edit"}
      </button>
    </li>
  );
}
