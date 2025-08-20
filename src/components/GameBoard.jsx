export default function GameBoard({ handleActivePlayer, board }) {
  // Use forEach to build the game board from turns

  //inorder to optimise , remove the gamenoard state ..
  //   let [gameboard, setGameBoard] = useState(initialGameBoard);
  //   function selectSquareHandler(rowIndex, colIndex) {
  //     // first deep copy the state before chnaging its value ..
  //     const newGameBoard = [...gameboard.map((row) => [...row])];
  //     newGameBoard[rowIndex][colIndex] = activePlayer;
  //     setGameBoard(newGameBoard);
  //     handleActivePlayer();
  //   }

  return (
    // beacause we dynamically change
    // the board value , it should be stores in the list ..
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button
                  onClick={() => handleActivePlayer(rowIndex, colIndex)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
