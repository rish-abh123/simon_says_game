let userSeq = [];
let gameSeq = [];
let btns = ["red","green","blue","yellow"];
let h2 = document.querySelector("h2");

let started = false;
let level = 0;

document.addEventListener("keypress",()=>{
    if(started==false){
        console.log("game started");
        started = true;
    }
    levelUp();
})

function flashbtn(btn){
   btn.classList.add("flash");
   setTimeout(()=>{
    btn.classList.remove("flash")
   },250);
}

function levelUp(){
    userSeq =[];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randCol = btns[randIdx];
    gameSeq.push(randCol);
    console.log(gameSeq);
    let randBtn = document.querySelector(`.${randCol}`)

    flashbtn(randBtn)

}

function checkAns(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
             setTimeout(levelUp,1000);
        }
    }
    else{
        h2.innerHTML =`Your high score is <b>${level}</b><br>Game over! Press any key to start`;
       document.querySelector("body").style.backgroundColor="red";
       setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white"
       },250);
      
        reset();
    }

}

function btnPress(){
    let btn = this;
    flashbtn(btn);
    let userCol = btn.getAttribute("id");
    userSeq.push(userCol);
    console.log(userSeq);
    checkAns(userSeq.length-1);

}

let allBtns = document.querySelectorAll(".box");
for(btn of allBtns){
    btn.addEventListener("click",btnPress)
}
function reset(){
    gameSeq =[];
    userSeq =[];
    level = 0;
    started = false;
}


