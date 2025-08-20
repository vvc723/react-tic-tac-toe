export default function GameOver({ winner, rematch }) {
  return (
    <div id="game-over">
      {winner && <h2>{winner} has won </h2>}
      {!winner && <h2> match has drawn</h2>}
      <p>
        <button onClick={rematch}> Rematch</button>
      </p>
    </div>
  );
}
