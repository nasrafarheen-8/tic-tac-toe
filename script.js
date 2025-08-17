// Select all required DOM elements
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".win-container");
let msg = document.querySelector("#msg");

// Track current player (true = O's turn, false = X's turn)
let turnO = true;

// All possible winning patterns (rows, columns, diagonals)
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

// Function to reset the game
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// Add click event listeners to all boxes
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // Set value depending on the current turn
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        // Disable the clicked box
        box.disabled = true;

        // Check if we have a winner
        checkWinner();
    });
});

// Enable all boxes (for new/reset game)
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// Disable all boxes (after game ends)
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// Show winner message
const showWinner = (winner) => {
    msg.innerText = `Congratulations 🎉 Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

// Check for a winner
const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
            }
        }
    }
};

// Event listeners for reset/new game buttons
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
