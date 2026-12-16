// Rock🪨 Paper📄 Scissors✂️
let humanScore = 0;
let computerScore = 0;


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

function getHumanChoice(){
    let gusses = prompt("choose between: \n(rock🪨)\n(paper📄)\n(scissors✂️)");
    if (gusses == null){
        alert("you can`t cancel it!");
        return getHumanChoice();
    }else if (gusses.toLowerCase() == "rock" || gusses.toLowerCase() == "paper" || gusses.toLowerCase() == "scissors"){
        return gusses.toLowerCase();
    }else{
        alert("wrong input!");
        return getHumanChoice();
    }
}


function playRound(humanChoice, computerChoice){
    if (humanChoice == computerChoice){
        console.log(`its equal!\nyour choice: ${humanChoice}\ncomputer choice: ${computerChoice}\nyour scores: ${humanScore}\ncomputer scores: ${computerScore}`);
    } else if(humanChoice == "paper" && computerChoice == "rock"){
        humanScore++;
        console.log(`you win!\nyour choice: ${humanChoice}\ncomputer choice: ${computerChoice}\nyour scores: ${humanScore}\ncomputer scores: ${computerScore}`);
    } else if(humanChoice == "rock" && computerChoice == "scissors"){
        humanScore++;
        console.log(`you win!\nyour choice: ${humanChoice}\ncomputer choice: ${computerChoice}\nyour scores: ${humanScore}\ncomputer scores: ${computerScore}`);
    } else if(humanChoice == "scissors" && computerChoice == "paper"){
        humanScore++;
        console.log(`you win!\nyour choice: ${humanChoice}\ncomputer choice: ${computerChoice}\nyour scores: ${humanScore}\ncomputer scores: ${computerScore}`);
    } else{
        computerScore++;
        console.log(`you lose!\nyour choice: ${humanChoice}\ncomputer choice: ${computerChoice}\nyour scores: ${humanScore}\ncomputer scores: ${computerScore}`);
    }   
}

function playGame(){
    if (humanScore == 5){
        alert("you win!!");
    } else if (computerScore == 5){
        alert("you lose");
    }else{
        playRound(getHumanChoice(), getComputerChoice(Math.floor(Math.random() * 3) + 1));
        playGame();
    }
}

playGame();

