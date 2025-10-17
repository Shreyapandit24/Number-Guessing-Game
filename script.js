let randomNum=parseInt(Math.random()*100+1) 
const submit=document.querySelector('#subt')
const userInput=document.querySelector('#guessfield')
const guesssSlot=document.querySelector('.guesses')
const remaining=document.querySelector('.lastresult')

const loworhigh =document.querySelector('.loworhi')
const startover=document.querySelector('.resultParas')

const p = document.createElement('p')

let prevGuess=[]

let numGuess=[]

let playgame=true

if(playgame){
    submit.addEventListener('click',function(e){
        e.preventDefault();
        const guess=parseInt(userInput.value);
        console.log(guess);
        validateGuess(guess);
    })
}
function validateGuess(guess){
  if(isNaN(guess)){
    alert('Please enter a valid number')
  }else if(guess < 1){
    alert('Please enter a valid number more than 1')
  }
  else if(guess > 100){
    alert('Please enter a valid number less than 100')
  }
  else{
    prevGuess.push(guess)
    if(numGuess===11){
        displayGuess(guess)
        displaymsg(`Game Over. Random Number was ${randomNum}`)
        endgame();
    }
    else{
        displayGuess(guess)
        checkGuess(guess)
    }
  }
}
function checkGuess(guess){
    if(guess===randomNum){
        displaymsg(`You guesswd right.`);
        endgame();
    }else if(guess<randomNum){
        displaymsg(`Number is too low.`);
    }
    else if(guess>randomNum){
        displaymsg(`Number is too high.`);
    }
   
}
function displayGuess(guess){
    userInput.value='';
    guesssSlot.innerHTML += `${guess}`  ;
    numGuess++;
    remaining.innerHTML=`${11-numGuess}`;
}
function displaymsg(msg){
    loworhigh.innerHTML=`<h2>${msg}</h2>`;
}
function endgame(){
    userInput.value='';
    userInput.setAttribute('Disabled','');
    p.classList.add('button');
    p.innerHTML=`<h2 id="newgame">Start New Game</h2>`;
    startover.appendChild(p);
    playgame=false;
    newgame();
}
function newgame(){
    const newgamebut=document.querySelector('#newgame');
    newgamebut.addEventListener('click',function(e){
        randomNum=parseInt(Math.random()*100+1);
        prevGuess=[];
        numGuess=1;
        guesssSlot.innerHTML=``;
        remaining.innerHTML =`${11-numGuess}`
        userInput.removeAttribute('disabled')
        startover.removeChild(p);
        playgame=true;
    })

}
