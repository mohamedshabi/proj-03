let boxes = document.querySelectorAll(".boxes");
let turnX = true;
let statusText = document.querySelector("#status");
let turn1 = document.querySelector(".turn1");
let turn2 = document.querySelector(".turn2");
let span = document.getElementById("result");
let resetBtn = document.getElementById("reset");
let gameOver = false;

let winnerCondition = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// 🔹 Highlight X turn at start
turn1.classList.add("active");

boxes.forEach(box => {
    box.addEventListener("click", () => {

        // Stop if box already filled or game over
        if (gameOver || box.innerText !== "") return;

        // Mark X or O
        if (turnX) {
            box.innerText = "X";
            turnX = false;
            turn1.classList.remove("active");
            turn2.classList.add("active");
        } else {
            box.innerText = "O";
            turnX = true;
            turn2.classList.remove("active");
            turn1.classList.add("active");
        }

        checkWinner();
    });
});

function checkWinner() {
    for (let condition of winnerCondition) {
        let [a, b, c] = condition;
        let box1 = boxes[a].innerText;
        let box2 = boxes[b].innerText;
        let box3 = boxes[c].innerText;

        if (box1 && box1 === box2 && box2 === box3) {
            showResult(box1);
            highlightWinnerBoxes(a, b, c);
            return;
        }
    }

    // Check draw
    if ([...boxes].every(box => box.innerText !== "") && !gameOver) {
        span.innerText = "Draw!";
        gameOver = true;
        turn1.classList.remove("active");
        turn2.classList.remove("active");
    }
}

function showResult(winner) {
    span.innerText = `Player ${winner} wins!`;
    gameOver = true;
    turn1.classList.remove("active");
    turn2.classList.remove("active");
}

function highlightWinnerBoxes(a, b, c) {
    boxes[a].classList.add("win");
    boxes[b].classList.add("win");
    boxes[c].classList.add("win");
}

// 🔁 Restart button
resetBtn.addEventListener("click", () => {
    boxes.forEach(box => {
        box.innerText = "";
        box.classList.remove("win");
    });
    turnX = true;
    gameOver = false;
    span.innerText = "";
    turn1.classList.add("active");
    turn2.classList.remove("active");
});
