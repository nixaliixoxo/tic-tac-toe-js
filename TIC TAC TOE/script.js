let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset")
let newBtn = document.querySelector(".newgame")
let msgDisplay = document.querySelector(".win-msg");

let turnO = true;
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
];

const disableAllBoxes = () => {
    for(box of boxes){
        box.disabled = true;
    }
};

const enableAllBoxes = () => {
    for(box of boxes){
        box.disabled = false;
        box.innerText = "";

    }
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO){
            box.innerText = "O";
            turnO = !turnO;
        } else{
            box.innerText = "X";
            turnO = !turnO;
        }
        box.disabled = true;
        checkWinner();
    })
})

const checkWinner = () => {
    for(pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if(pos1 && pos2 && pos3){
            if(pos1 === pos2 && pos2 === pos3){
                msgDisplay.innerText = `${pos1} WINS`;
                newBtn.classList.remove("hide");
                disableAllBoxes();
            }
        }
    }
}

reset.addEventListener("click", () => {
    enableAllBoxes();
    turnO = true;
    msgDisplay.innerText = "Playing";
})

newBtn.addEventListener("click", () => {
    enableAllBoxes();
    turnO = true;
    msgDisplay.innerText = "Playing";
})