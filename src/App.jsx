import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./winning-combinations";
import GameOver from "./components/GameOver";
let initialgameboard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function getActivePlayer(playerTurns) {
  let playerSymbol = "X";
  if (playerTurns.length > 0 && playerTurns[0].player === "X") {
    playerSymbol = "O";
  }
  return playerSymbol;
}

function App() {
  let [playerTurns, setPlayerTurns] = useState([]);
  // we are using state  storing in game board ,stores every click ..
  //  but that's also same the log function also does , so we need to ptimise here ..
  // let [activePlayer, setActivePlayer] = useState("X");
  let activePlayer = getActivePlayer(playerTurns);
  let gameboard = [...initialgameboard.map((array) => [...array])];
  playerTurns.forEach((turn) => {
    const { square, player } = turn;
    gameboard[square.row][square.col] = player;
  });
  let winner;
  WINNING_COMBINATIONS.forEach((combination) => {
    const firstSquareSymbol =
      gameboard[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameboard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameboard[combination[2].row][combination[2].column];
    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = firstSquareSymbol;
    }
  });

  const hasDraw = playerTurns.length === 9 && !winner;
  function handleSelectSquare(rowIndex, colIndex) {
    setPlayerTurns((oldplayerTurns) => {
      // instead of using active player .. we can find the current player ourselves ..
      let playerSymbol = getActivePlayer(playerTurns);

      let updatedplayerTurns = [
        {
          square: {
            row: rowIndex,
            col: colIndex,
          },
          player: playerSymbol,
        },
        ...oldplayerTurns,
      ];
      return updatedplayerTurns;
    });
    // setActivePlayer(activePlayer === "X" ? "O" : "X");
  }
  function rematch() {
    setPlayerTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" symbol="X" active={activePlayer === "X"} />
          <Player name="Player 2" symbol="O" active={activePlayer === "O"} />
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} rematch={rematch} />}
        <GameBoard handleActivePlayer={handleSelectSquare} board={gameboard} />
      </div>
      <Log turns={playerTurns} />
    </main>
  );
}

export default App;
