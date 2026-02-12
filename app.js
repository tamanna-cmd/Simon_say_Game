// 1. start game
// 2. flash button & level up
// 3. Button EventListener
// 4. Matching Sequence
// 5. Reset game
// 6. display score

let gameSeq = [];
let userSeq = [];
let btns = ["red","green","purple","blue"];

let Started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",(event) => {
    if(Started == false){
        Started = true;
        console.log("game started");

        levelUp();
    }
})

function flashBtn(btn){
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn){
    btn.classList.add("greyflash");
    setTimeout(() => {
        btn.classList.remove("greyflash");
    }, 250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    
    let randIdx = Math.floor(Math.random()*4);
    let randBtn = document.querySelector(`.${btns[randIdx]}`);
    gameSeq.push(`${btns[randIdx]}`);
    console.log(gameSeq);

    flashBtn(randBtn);
}

function checkSeq(idx) {
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    } else {
        h2.innerHTML = `GameOver! your score is <b>${level}<b> <br> Press any key to reStart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(()=>{
            document.querySelector("body").style.backgroundColor = "black";
        },150)
        reset();
    } 
}

function btnPress(btn){
    userFlash(this);

    btnColor = this.getAttribute("id");
    userSeq.push(btnColor);

    checkSeq(userSeq.length-1);
    console.log(userSeq);
}

let allBtn = document.querySelectorAll(".divs");
for(btn of allBtn){
    btn.addEventListener("click",btnPress);
}

function reset() {
    Started = 0;
    gameSeq = [];
    userSeq = [];
    level = 0;
}