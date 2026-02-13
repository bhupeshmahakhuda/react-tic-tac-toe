import { useState } from "react"; 

import Player from "./components/player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import GameOver from "./components/GameOver";

const PLAYERS = {X: 'Player 1', O: 'Player 2' };

const WINNING_COMBINATIONS = [
  [{row: 0, col: 0}, {row: 0, col: 1}, {row: 0, col: 2}],
  [{row: 1, col: 0}, {row: 1, col: 1}, {row: 1, col: 2}], 
  [{row: 2, col: 0}, {row: 2, col: 1}, {row: 2, col: 2}], 
  [{row: 0, col: 0}, {row: 1, col: 0}, {row: 2, col: 0}], 
  [{row: 0, col: 1}, {row: 1, col: 1}, {row: 2, col: 1}], 
  [{row: 0, col: 2}, {row: 1, col: 2}, {row: 2, col: 2}], 
  [{row: 0, col: 0}, {row: 1, col: 1}, {row: 2, col: 2}], 
  [{row: 0, col: 2}, {row: 1, col: 1}, {row: 2, col: 0}]
];

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  if( gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }
  return currentPlayer;
}

const INITIAL_GAME_BOARD = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
];

function deriveWinner(gameBoard, players) {
  let winner = null;

  for(const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].col];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].col];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].col];

    if(firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
      console.log("Winner found:", firstSquareSymbol);
      winner = players[firstSquareSymbol];
      break;
    }
  }
  return winner;
}

function deriveGameBoard(gameTurns) {
  let gameBoard = [...INITIAL_GAME_BOARD.map(row => [...row])];

  for (const turn of gameTurns) {
      const {player, square} = turn;
      const {row, col} = square;

      gameBoard[row][col] = player;
  }

  return gameBoard;
}

function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);
  // const [hasWinner, setHasWinner] = useState(false);
  // const [activePlayer, setActivePlayer] = useState('X');

  const activePlayer = deriveActivePlayer(gameTurns);

  const gameBoard = deriveGameBoard(gameTurns);

  const winner = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;
  
  function handleSelectSquare(rowIndex, colIndex) {
    console.log(`Selected square at row ${rowIndex} and column ${colIndex}`);

    // setActivePlayer(curActivePlayer => curActivePlayer === 'X' ? 'O' : 'X');

    setGameTurns(prevGameTurns => {
      const currentPlayer = deriveActivePlayer(prevGameTurns);

      const updatedTurns = [
        { square: {row: rowIndex, col: colIndex}, player: currentPlayer, }, 
        ...prevGameTurns
    ];

      return updatedTurns;
    });
  }

  function handleRematch() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(playerSymbol, newName) {
    setPlayers(prevPlayers => ({
      ...prevPlayers,
      [playerSymbol]: newName
    }));
  }

  return <main>
    <div id="game-container">
      <ol id="players" className="highlight-player">
        <Player initialName={PLAYERS.X} symbol="X" isActive={activePlayer === 'X'} onNameChange={handlePlayerNameChange} />
        <Player initialName={PLAYERS.O} symbol="O" isActive={activePlayer === 'O'} onNameChange={handlePlayerNameChange} />
      </ol>
      {(winner || hasDraw) && <GameOver winner={winner} onReStart={handleRematch} />}
      <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
    </div>
    <Log turns={gameTurns} />
  </main>
}

export default App
