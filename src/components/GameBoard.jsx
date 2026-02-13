import { useState } from "react";

export default function GameBoard({onSelectSquare, board}) {
    // const [gameBoard, setGameBoard] = useState(initialGameBoard);

    // function handleCellClick(rowIndex, colIndex) {
    //     setGameBoard(prevGameBoard => {
    //         const newGameBoard = prevGameBoard.map(row => [...row]);
    //         newGameBoard[rowIndex][colIndex] = activePlayerSymbol;
    //         return newGameBoard;
    //     });

    //     onSelectSquare(rowIndex, colIndex);
    // }

    return <ol id="game-board">
            {board.map((row, rowIndex) => (
                <li key={rowIndex}>
                    <ol>
                        {row.map((playerSymbol, colIndex) => (
                            <li key={colIndex}><button 
                                onClick={() => onSelectSquare(rowIndex, colIndex)} disabled={playerSymbol !== null}
                            >
                                {playerSymbol}</button></li>
                        ))}
                    </ol>
                </li>   
            ))}
    </ol>   
}
