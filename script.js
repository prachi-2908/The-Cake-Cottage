let boxes = document.querySelectorAll(".box");
let rstbtn = document.querySelector("#rstbtn");
let newbtn = document.querySelector("#newbtn");
let text = document.querySelector("#msg");
let msgcon = document.querySelector(".msgcon");

let turnO = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Box was clicked");
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }
    box.disabled = true;

    checkWinner();

    });
});

const showWinner = (winner) => {
  text.innerText = `Congratulations, Winner is ${winner}`;
  msgcon.classList.remove("hide");
};

const checkWinner = () =>
{
    for(let pattern of winPattern) {
       let pos1val = boxes[pattern[0]].innerText;
       let pos2val = boxes[pattern[1]].innerText;
       let pos3val = boxes[pattern[2]].innerText;

       if(pos1val != "" && pos2val != "" && pos3val != "") {
        if(pos1val === pos2val && pos2val === pos3val) {
            console.log("Winner ",pos1val);
            showWinner(pos1val);
            dsblBox();
        }
       }
    }
};

rstbtn.addEventListener("click",() => {
    turnO = true;
    enblBox();
    msgcon.classList.add("hide");
});



const dsblBox = () => {
    for(let box of boxes) {
        box.disabled= true;
    }
};

const enblBox = () => {
for(let box of boxes) {
    box.disabled = false;
    box.innerText = "";
}
};

