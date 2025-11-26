let boxes = document.querySelectorAll(".boxes");
let turnX = true;
let statusText = document.querySelector("#status");
let turn1 = document.querySelector(".turn1");
let turn2 = document.querySelector(".turn2");
let span = document.getElementById("result");
let gameOver = false;
let turnText = document.getElementById("turnText");
let resetBtn = document.getElementById("reset");
let winnerCondition = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

updateTurn();

boxes.forEach(box => {
    box.addEventListener("click", () => {

        if (gameOver || box.innerText !== "")
            return;

        if (turnX) {
            box.innerText = "X";
            
        }
        else {
            box.innerText = "O";
            
        }
        if (checkWinner()){
            gameOver = true;
            return;
        }

        turnX = !turnX;
        updateTurn();

        if([...boxes].every(b => b.innerText!== "")&& !gameOver){
            span.innerText="Draw!";
            statusText.style.display = "block";
            gameOver = true;
        }
    });
}
);

function checkWinner() {
    for (let condition of winnerCondition) {
        let[a,b,c] = condition;
        let box1 = boxes[a].innerText;
        let box2 = boxes[b].innerText;
        let box3 = boxes[c].innerText;


        if (box1 && box1===box2 && box2===box3) {
            showResult(box1);
            return true;
        }
    }
    return false;
}

function showResult(winner) {
    span.innerText = `${winner}`;
    statusText.style.display = "block";
}

function updateTurn(){
    if(turnX){
        turnText.innerText = "Turn: X";
    }
    else{
        turnText.innerText = "Turn: O";
    }
}


resetBtn.addEventListener("click",() =>{
    boxes.forEach((box) => {
        box.innerText = "";
        box.style.background = "";
    });
    span.innerText="";
    statusText.style.display="none";
    turnX = true;
    gameOver = false;
    updateTurn();
});


