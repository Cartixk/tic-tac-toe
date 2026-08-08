let boxes = document.querySelectorAll(".box");
let gameinfo = document.querySelector(".game-info");
let newgamebtn = document.querySelector(".btn");

let currentplayer;
let gamegrid;

let winningpositions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
//intialise
function initgame() {
    currentplayer = "X";
    gamegrid = ["", "", "", "", "", "", "", "", ""];
    boxes.forEach((box, index) => {
        box.innerText = "";
        boxes[index].style.pointerEvents = "all";
        box.classList = `box box${index+1}`;
        // boxes[position[0]].classList.remove("win");
        // boxes[position[1]].classList.remove("win");
        // boxes[position[2]].classList.remove("win");
    })
    newgamebtn.classList.remove("active");
    gameinfo.innerText = `Current Player - ${currentplayer}`;
    
}
initgame();

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        handleclick(index);
    })
});

function checkgameover() {
    let answer = "";

    winningpositions.forEach((position) => {
        if ((gamegrid[position[0]] !== "" || gamegrid[position[1]] !== "" || gamegrid[position[2]] !== "") &&
            (gamegrid[position[0]] === gamegrid[position[1]]) && gamegrid[position[1]] === gamegrid[position[2]]) {
            if (gamegrid[position[0]] === "X") {
                answer = "X";
            }
            else {
                answer = "O";
            }
            boxes.forEach((box)=>{
                box.style.pointerEvents = "none";
            })
            boxes[position[0]].classList.add("win");
            boxes[position[1]].classList.add("win");
            boxes[position[2]].classList.add("win");
        }

    })
    if (answer !== "") {
        gameinfo.innerText = `Winner Player - ${answer}`;
        newgamebtn.classList.add("active");
        
    }
    let fillcnt = 0;
    gamegrid.forEach((box) =>{
        if(box !== "") fillcnt++;
    });
    if(fillcnt === 9){
        gameinfo.innerText = "Game Tied !";
        newgamebtn.classList.add("active");
    }

}

function swapturn() {
    if (currentplayer === "X") {
        currentplayer = "O";
    }
    else {
        currentplayer = "X";
    }
    //ui
    gameinfo.innerText = `Current Player - ${currentplayer}`;
}

function handleclick(index) {
    if (gamegrid[index] === "") {
        boxes[index].innerText = currentplayer;
        gamegrid[index] = currentplayer;
        boxes[index].style.pointerEvents = "none";
        //swap turns
        swapturn();
        //check if someone won
        checkgameover();
    }
}

newgamebtn.addEventListener("click", initgame);