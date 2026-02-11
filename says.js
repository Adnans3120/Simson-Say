let userSq=[];
let gameSq=[];
let h3=document.querySelector("h3");
let h1=document.querySelector("h1")
let level=0;
let gameSt=false;
let colour=["red","yellow","green","blue"];
let highScore = 0
document.addEventListener('keypress',function(){
    if(gameSt==0)
    {
        console.log("game start");
        gameSt=1;
        levelUp();
    }
}) 
function levelUp(){
    userSq=[];
    level++;
    h3.innerText=`level ${level}`;
    let rand=Math.floor(Math.random()*3);
    let rndColour=colour[rand];
    let rndBtn=document.querySelector(`.${rndColour}`)
    gameSq.push(rndColour);
    console.log(gameSq);
    btnFlash(rndBtn);
}
function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function (){
        btn.classList.remove('flash');
    },250);
}

let allBtn = document.querySelectorAll('.box');
for (let btn of allBtn) {
    btn.addEventListener('click', function () {
        let btn=this;
        userFlash(btn);
        let pressedColour=btn.getAttribute("id");
        userSq.push(pressedColour);
        
        checkAns(userSq.length-1);
    });
}
function userFlash(btn){
    btn.classList.add('userFlash');
    setTimeout(function (){
        btn.classList.remove('userFlash');
    },250);
}
function checkAns(idx){
    
if(userSq[idx]===gameSq[idx])
{
    if(userSq.length===gameSq.length)
    setTimeout(levelUp,1000);
}
else
{
    h3.innerHTML=`Game over!<br>Your Score: ${level}</br> Press any key to start`;
    updateHighScore();
    reset();
}
}
function reset(){
    gameSt=false;
    level=0;
    gameSq=[];
    userSq=[];
}
function updateHighScore() {
    if (level > highScore) {
        highScore = level; // ✅ update only if higher
    }
    let high = document.querySelector("#highScore");
    if (!high) {
        high = document.createElement('p');
        high.id = "highScore";
        h1.appendChild(high);
    }
    high.innerText = `High Score: ${highScore}`;
}
