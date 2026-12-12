let player1 = "X";
let player2 = "O";
let currentPlayer = player1;
let gameActive = true;

const boxes = document.querySelectorAll(".Box_style");
const resetButton = document.getElementById("resetButton");

function handleBoxClick(event) {
    const box = event.currentTarget;

    if (gameActive && box.textContent === "") {
        if (currentPlayer === player1) {
            box.textContent = player1;
            box.classList.add("xmarker_style");

        } else {
            box.textContent = player2;
            box.classList.add("omarker_style");
        }

        const winner = checkWin();

        if (winner) {
            return setTimeout(() => {
                window.alert(`${winner.winner} wins!`);
            }, 250);
        }

        currentPlayer = currentPlayer === player1 ? player2 : player1;
    }
}

function boxClick() {
    boxes.forEach((box) => {
        box.addEventListener("click", handleBoxClick);
    });
}

function clearBoard() {
    boxes.forEach((box) => {
        box.textContent = "";
        box.classList.remove("xmarker_style", "omarker_style");
    });

    currentPlayer = player1;
    gameActive = true;
}

function resetGame() {
    if (resetButton) {
        resetButton.addEventListener("click", clearBoard);
    }
}

function checkWin() {
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            boxes[a].textContent !== "" &&
            boxes[a].textContent === boxes[b].textContent &&
            boxes[a].textContent === boxes[c].textContent
        ) {
            gameActive = false;
            const winningMarker = boxes[a].textContent;

            if (winningMarker === player1) {
                return { winner: "Player 1" };
            }

            if (winningMarker === player2) {
                return { winner: "Player 2" };
            }
        }
    }

    return null;
}

clearBoard();
boxClick();
resetGame();

