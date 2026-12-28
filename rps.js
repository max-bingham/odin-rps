// create variables from the buttons, score, results list and winner
const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");
const score = document.querySelector('#score');
const results = document.querySelector('#results');
const winner = document.querySelector('#winner');

// define functions crucial to functionality

function getComputerChoice() {
    // Math.random() returns a random float between 0 and 1
    // We can multiply by 3 to get a random float between 0 and 3 (0.x, 1.x, or 2.x)
    // Then we can take the floor Math.floor(float) to get 0, 1 or 2 then use an if statement to assign one of 3 choices to string choice
    let integer = Math.floor(Math.random() * 3)
    if (integer === 0) {
        return "rock";
    } else if (integer === 1) {
        return "paper";
    } else if (integer === 2) {
        return"scissors";
    }
}

// get string input and return their choice as 0, 1 or 2
function getIntChoice(string) {
    if (string === 'rock') {
        return 0;
    } else if (string === 'paper') {
        return 1;
    } else if (string === 'scissors') {
        return 2;
    }
}

// Define a function that computes the mathematical modulo of n mod 3
function mod3(n) {
    return (((n % 3) + 3) % 3)
}


// calculate winner, display result in UI
function playRound(computerChoice, humanChoice) {
    let intHumanChoice = getIntChoice(humanChoice);
    let intComputerChoice = getIntChoice(computerChoice);
    let result = mod3(intHumanChoice - intComputerChoice);
    
    const resultsItem = document.createElement("li");
    const resultsText = document.createElement("span");
    resultsItem.appendChild(resultsText);
    
    if (result === 0) {
        resultsText.textContent = ("Stalemate! You both picked " + computerChoice);
        
        console.log("Stalemate! You both picked " + computerChoice);
    } else if (result === 1) {
        resultsText.textContent = ("You win! " + humanChoice + " beats " + computerChoice);
        
        console.log("You win! " + humanChoice + " beats " + computerChoice);
        humanScore++;
    } else {
        resultsText.textContent = ("You lose! " + computerChoice + " beats " + humanChoice);
        
        console.log("You lose! " + computerChoice + " beats " + humanChoice);
        computerScore++;
    }
    results.appendChild(resultsItem);
    score.textContent = ("Computer: " + computerScore + " - You: " + humanScore);
    
    // add a statement to announce a winner if someone scores 3
    if (computerScore === 3 || humanScore === 3) {
        if (computerScore === 3) {
            winner.textContent = ("Unlucky mate! javaScript wins!");
        } else {
            winner.textContent = ("Congratulations! You won!");
        }
        // lets try to break the buttons when someone wins
        rockButton.disabled = true;
        paperButton.disabled = true;
        scissorsButton.disabled = true;
    }
}

// initialise scores on page load
let computerScore = 0;
let humanScore = 0;
score.textContent = ("Computer: " + computerScore + " - You: " + humanScore);


// add event listeners to playRound() on button click
rockButton.addEventListener('click', (event) => {
    playRound(getComputerChoice(), "rock");
});

paperButton.addEventListener('click', (event) => {
    playRound(getComputerChoice(), "paper");
});

scissorsButton.addEventListener('click', (event) => {
    playRound(getComputerChoice(), "scissors");
});
