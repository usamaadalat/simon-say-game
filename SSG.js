let gameSqn = [];
let userSqn = [];

let btns = ["red", "yellow", "green", "blue"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game started");
    started = true;

    levelUp();
  }
});

//game flash fuction
function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

//user flash fuction
function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 250);
}

//level up fuction
function levelUp() {
  userSqn = [];
  level++;
  h2.innerText = `level ${level}`;

  let ranIdx = Math.floor(Math.random() * 4);
  let ranColor = btns[ranIdx];
  let ranBtn = document.querySelector(`.${ranColor}`);

  gameSqn.push(ranColor);
  console.log(gameSqn);
  gameFlash(ranBtn);
}

//Check answer function
function checkAns(idx) {
  if (userSqn[idx] === gameSqn[idx]) {
    if (userSqn.length === gameSqn.length) {
      setTimeout(levelUp, 1000);
    }
  } else
    h2.innerHTML = `Game over! your score was <b> ${level}  <br>  Press any key`;
  document.querySelector("body").style.background = "red";

  setTimeout(function () {
    document.querySelector("body").style.background = "white";
  }, 150);
  reset();
}

//user press function
function btnPress() {
  console.log(this);
  let btn = this;
  userFlash(btn);
  let userColor = btn.getAttribute("id");

  userSqn.push(userColor);
  checkAns(userSqn.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  gameSqn = [];
  userSqn = [];
  level = 0;
}
