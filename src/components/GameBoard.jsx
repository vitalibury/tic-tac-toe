export default function GameBoard({onChangeGameSquare, board}) {
    // const [gameBoard, setGameBoard] = useState(initialDashboard);

    // function handlePLayerSelect(rowIndex, colIndex) {
    //     setGameBoard((prevGameBoard) => {
    //         const updatedGameBoard = [...prevGameBoard.map(innerArr => [...innerArr])];
    //         updatedGameBoard[rowIndex][colIndex] = activeSymbol;
    //         return updatedGameBoard;
    //     });

    //     onChangeGameSquare();
    // }

    return (
        <ol id="game-board">
            {
                board.map((row, rowIndex) =>
                    <li key={rowIndex}>
                        <ol>{row.map((col, colIndex) => 
                            <li key={colIndex}>
                                <button
                                    onClick={() => onChangeGameSquare(rowIndex, colIndex)}
                                    disabled={col !== null}>
                                    {col}
                                </button>
                            </li>)}
                        </ol>
                    </li>
                )
            }
        </ol>
    )
}