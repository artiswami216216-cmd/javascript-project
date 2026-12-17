let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let turnText = document.querySelector("#true");
let resetScoreBtn = document.querySelector("#reset-score-btn");
let playerOInput = document.querySelector("#playerO");
let playerXInput = document.querySelector("#playerX");
let startGameBtn = document.querySelector("#start-game-btn");

let playerOName = "Player O";
let playerXName = "Player X";

let scoreO = Number(localStorage.getItem("scoreO")) || 0;
let scoreX = Number(localStorage.getItem("scoreX")) || 0;

let scoreOText = document.querySelector("#scoreO");
let scoreXText = document.querySelector("#scoreX");

scoreOText.innerText = scoreO;
scoreXText.innerText = scoreX;

let turnO = true;
let gameOver = false;
let count = 0;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame = () => {
    turnO = true;
    gameOver = false;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
    turnText.innerText = "Player O's Turn";
};
const resetScore = () => {

    scoreO = 0;
    scoreX = 0;

    scoreOText.innerText = scoreO;
    scoreXText.innerText = scoreX;

    localStorage.removeItem("scoreO");
    localStorage.removeItem("scoreX");

};

boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if(gameOver) return;

        if(turnO){

            box.innerText = "O";
            turnO = false;
            turnText.innerText = `${playerXName}'s Turn`;

        }
        else{

            box.innerText = "X";
            turnO = true;
            turnText.innerText = `${playerOName}'s Turn`;

        }

        box.disabled = true;

        count++;

        checkWinner();

    });

});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = () => {

    for(let box of boxes){

        box.disabled = false;

        box.innerText = "";

        box.classList.remove("winner");
    }
};

const showWinner = (winner, pattern) => {

   let winnerName = winner === "O" ? playerOName : playerXName;

msg.innerText = `Congratulations ${winnerName}! You Won!`;

    msgContainer.classList.remove("hide");

    gameOver = true;

    if(winner === "O"){
        scoreO++;
        scoreOText.innerText = scoreO;
    }
    else{
        scoreX++;
        scoreXText.innerText = scoreX;
    }
    saveScores();

    for(let index of pattern){
        boxes[index].classList.add("winner");
    }
    

    disableBoxes();
};
const startGame = () => {

    playerOName = playerOInput.value.trim() || "Player O";

    playerXName = playerXInput.value.trim() || "Player X";

    turnText.innerText = `${playerOName}'s Turn`;

    resetGame();

};

const showDraw = () => {
    msg.innerText = "Match Draw!";
    msgContainer.classList.remove("hide");
    gameOver = true;
    disableBoxes();
};
const saveScores = () => {
    localStorage.setItem("scoreO", scoreO);
    localStorage.setItem("scoreX", scoreX);
};

const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

    if(pos1Val != "" && pos2val != "" && pos3val != ""){
        if(pos1Val === pos2val && pos2val === pos3val){
            console.log("Winner",pos1Val);
            showWinner(pos1Val,pattern);
            return;
        }
    }
}
if(count === 9 && !gameOver){
    showDraw();
}
};
 
newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
resetScoreBtn.addEventListener("click", resetScore);
startGameBtn.addEventListener("click", startGame);