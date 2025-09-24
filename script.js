console.log("script.js is connected!");

// Create board squares
const board = document.getElementById("board");
    for (let i = 0; i < 9; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.dataset.index = i; 
        board.appendChild(square);
    }

    let currentPlayer = "X"; 
    let gameBoard = ["", "", "", "", "", "", "", "", ""];

    // Check winner function
    function checkWinner(boardArray) {
        const winningCombos = [ 
            [0, 1, 2], [3, 4, 5], [6, 7, 8], //rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], //columns
            [0, 4, 8], [2, 4, 6]       //diagonals
        ];

        for (let combo of winningCombos) {
            const [a, b, c] = combo;
            if (boardArray[a] && boardArray[a] === boardArray[b] && boardArray[a] === boardArray[c]) {
                return boardArray[a]; // X or O
            }
        }

        if (boardArray.every(cell => cell !== "")) {
            return "tie";
        }

        return null;
    }

    // Handle clicks
    board.addEventListener("click", (event) => {
        const square = event.target;

        if (square.classList.contains("square") && square.textContent === "") {
            const index = square.dataset.index;

            square.textContent = currentPlayer;
            gameBoard[index] = currentPlayer;

            console.log(`Player ${currentPlayer} moved at index ${index}`);

            // Check winner after each move
            const result = checkWinner(gameBoard);

            if (result) {
                setTimeout(() => {
                    if (result === "tie") {
                        alert("It's a tie!");
                    } else {
                        alert(`Player ${result} wins!`);
                    }
                }, 50);
                return; // stop the game after a result
            }

                // switch players
                if (currentPlayer === "X") {
                    currentPlayer = "O";
                } else {
                    currentPlayer = "X";
                }
            console.log(`Next turn: ${currentPlayer}`);
            }
    });