// Rock🪨 Paper📄 Scissors✂️

let hmnScore = 0;
let cmpScore = 0;

const options = document.querySelector(".options");

const equal = "Its EQUAL!"
const win = "You WIN!"
const lose = "You LOSE!"

let humanScore = document.querySelector(".humanScores");
let computerScore = document.querySelector(".computerScores");
humanScore.textContent = hmnScore;
computerScore.textContent = cmpScore;

const rounds = document.querySelector(".rounds");

let roundCount = 1;

function reset(){
    hmnScore = 0;
    cmpScore = 0;
    humanScore.textContent = hmnScore;
    computerScore.textContent = cmpScore;
    rounds.replaceChildren();
    roundCount = 1;
}

function getComputerChoice(choice){
    switch (choice){
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
    }
}


function winResult(){
    if (hmnScore == 5){
        alert("you win!!");
        reset();
    } else if (cmpScore == 5){
        alert("you lose");
        reset();
    }
}

function generateResult (rndCount, cmpChoice, hmnChoice, result){
    const round = document.createElement("div");
    const level = document.createElement("h3");
    const info = document.createElement("ul");
    const infoCpr = document.createElement("li");
    const rst = document.createElement("li");
    const infoHmn = document.createElement("li");

    level.textContent = `round ${rndCount}`
    infoCpr.textContent = `Computer : ${cmpChoice}`
    infoHmn.textContent = `You : ${hmnChoice}`
    rst.textContent = result;
    info.appendChild(infoCpr)
    info.appendChild(rst)
    info.appendChild(infoHmn)
    round.appendChild(level)
    round.appendChild(info)
    rounds.appendChild(round)
    if (result == win){
        hmnScore ++;
        humanScore.textContent = hmnScore;
    }
    else if(result == lose){
        cmpScore ++;
        computerScore.textContent = cmpScore;
    }

}

function playRound(evt, computerChoice){

    if (evt.target.textContent == computerChoice){
        generateResult(roundCount, computerChoice, evt.target.textContent, equal);
        roundCount++;
        winResult();

    } else if(evt.target.textContent == "paper" && computerChoice == "rock"){
        generateResult(roundCount, computerChoice, evt.target.textContent, win);
        roundCount++;
        winResult();
        
    } else if(evt.target.textContent == "rock" && computerChoice == "scissors"){
        generateResult(roundCount, computerChoice, evt.target.textContent, win);
        roundCount++;
        winResult();

    } else if(evt.target.textContent == "scissors" && computerChoice == "paper"){
        generateResult(roundCount, computerChoice, evt.target.textContent, win);
        roundCount++;
        winResult();

    } else{
        generateResult(roundCount, computerChoice, evt.target.textContent, lose);
        roundCount++;
        winResult();
    }   
}

function playGame(event){
    if (event.target.className == "options"){

    }else {
        playRound(event, getComputerChoice(Math.floor(Math.random() * 3) + 1));
    }
}

options.addEventListener("click", playGame);



