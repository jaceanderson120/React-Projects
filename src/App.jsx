import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import GameOver from "./components/GameOver";

import { WINNING_COMBINATIONS } from "./winning-combination";

import { useState } from "react";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function getWinner(gameBoard, players) {
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquare = gameBoard[combination[0].row][combination[0].column];
    const secondSquare = gameBoard[combination[1].row][combination[1].column];
    const thirdSquare = gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquare &&
      firstSquare == secondSquare &&
      firstSquare == thirdSquare
    ) {
      return players[firstSquare];
    }
  }
  return undefined;
}

function deriveGameBoard(gameBoard, gameTurns) {
  for (const turn of gameTurns) {
    const row = turn.square.row;
    const col = turn.square.col;
    const player = turn.player;

    gameBoard[row][col] = player;
  }
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [players, setPlayers] = useState({
    X: "Player 1",
    O: "Player 2",
  });

  let gameBoard = [...initialGameBoard.map((inner) => [...inner])];

  deriveGameBoard(gameBoard, gameTurns);

  let winner = null;

  function handleSquareSelect(rowInd, colInd) {
    setGameTurns((prevTurns) => {
      let currentPlayer = prevTurns.length % 2 == 0 ? "X" : "O";

      const updatedTurns = [
        {
          square: {
            row: rowInd,
            col: colInd,
          },
          player: currentPlayer,
        },
        ...prevTurns,
      ];

      return updatedTurns;
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handleNameChange(symbol, newName) {
    setPlayers((prevPlayers) => {
      return { ...prevPlayers, [symbol]: newName };
    });
  }

  winner = getWinner(gameBoard, players);

  const hasDraw = winner == null && gameTurns.length == 9;

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            symbol={"X"}
            name={"Player 1"}
            isActive={gameTurns.length % 2 == 0}
            handleNameChange={handleNameChange}
          ></Player>
          <Player
            symbol={"O"}
            name={"Player 2"}
            isActive={gameTurns.length % 2 == 1}
            handleNameChange={handleNameChange}
          ></Player>
        </ol>
        {(winner || hasDraw) && (
          <GameOver winner={winner} handleRestart={handleRestart}></GameOver>
        )}
        <GameBoard
          gameBoard={gameBoard}
          onSelectSquare={handleSquareSelect}
        ></GameBoard>
      </div>
      <Log turns={gameTurns}></Log>
    </main>
  );
}

export default App;
