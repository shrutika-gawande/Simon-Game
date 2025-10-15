let game = [];
let user   = [];
let started = false;
let level = 0;
let highestLevel = 0;

let h3 = document.querySelector("h3");
let h2 = document.querySelector("h2");

let clr = ["red", "blue", "green", "yellow"];

document.addEventListener("keypress", function () {
    if (started == false) {
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 150);
}

function levelUp() {
    user=[];
    level++;
    h3.innerText = `Level ${level}`;

    let randomIdx = Math.floor(Math.random() * 4);
    let randomClr = clr[randomIdx]
    let randomBtn = document.querySelector(`.${randomClr}`);
    game.push(randomClr);

    console.log(game)
    Score();
    btnFlash(randomBtn);
};

function checkAns(idx) {
    if (user[idx]==game[idx]) {
        if (user.length === game.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h3.innerHTML=`Game Over! <b>Your Score was ${level}.</b><br>Please enter any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        reset();
    }
}

function btnPressed() {
    let btn = this;
    btnFlash(btn);

    let userClr = btn.getAttribute("id");
    user.push(userClr);
    console.log(user)

    checkAns(user.length-1);
}

function Score() {
    if (highestLevel<level) {
        highestLevel=level-1;
        h2.innerText=`Highest Score: ${highestLevel}`;
    }
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPressed);
}

function reset() {
    started = false;
    level = 0;
    game=[];
    user=[];
}

