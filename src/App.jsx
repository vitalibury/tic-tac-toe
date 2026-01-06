import { useState } from "react"
import Player from "./components/PLayer"
import GameBoard from "./components/GameBoard"
import Log from "./components/Log";
import {WINNING_COMBINATIONS} from "./winning-combinations";
import GameOver from "./components/GameOver";

const initialDashboard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
];

const initialUsers = {
    X: 'Player 1',
    O: 'Player 2'
};

function getGameBoard(gameTurns) {
  const gameBoard = [...initialDashboard.map(array => [...array])];
  gameTurns.forEach(turn => {
      const {square, player} = turn;
      const {row, col} = square;

      gameBoard[row][col] = player;
  });

  return gameBoard;
}

function getWinner(gameBoard, players) {
  let winner;

  WINNING_COMBINATIONS.forEach(combination => {
  const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
  const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
  const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];
  
  if (firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
    winner = players[firstSquareSymbol];
  }
});

  return winner;
}

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  if(gameTurns.length && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}

function App() {
  const [gameTurns, setTurns] = useState([]);
  const [players, setPlayers] = useState(initialUsers);

  const activeUserSymbol = deriveActivePlayer(gameTurns);
  const gameBoard = getGameBoard(gameTurns);
  const winner = getWinner(gameBoard, players);
  const draw = !winner && gameTurns.length === 9;

  function handleSquareChange(row, col) {
    setTurns(prevTurns => {
      const currentPlayer = deriveActivePlayer(gameTurns);

      return [
        {
          square: {row, col},
          player: currentPlayer
        }
        ,...prevTurns];
    });
  }

  function handleRestart() {
    setTurns([]);
  }

  function handlePlayerNameChange(symbol, playerName) {
    setPlayers(prevPLayers => {
      return {
        ...prevPLayers,
        [symbol]: playerName
      }
    });
  }

  return (
    <main>
      <div id="game-container">
          <ol id="players" className="highlight-player">
            <Player name={players.X}
              symbol="X"
              isActive={activeUserSymbol === 'X'}
              onNameChange={handlePlayerNameChange}/>
            <Player name={players.O}
              symbol="O"
              isActive={activeUserSymbol === 'O'}
              onNameChange={handlePlayerNameChange}/>
          </ol>
        {(winner || draw) && <GameOver winner={winner} onRestart={handleRestart}/>}
        <GameBoard
          board={gameBoard}
          onChangeGameSquare={(row, col) => handleSquareChange(row, col)}>
          </GameBoard>
      </div>
        <Log turns={gameTurns}></Log>
    </main>
  )
}

export default App
