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

function getHumanChoice() {
    // The prompt() method gives the user an option to input something
    let choice = prompt("rock, paper or scissors?");
    return choice.toLowerCase()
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

let computerScore = 0;
let humanScore = 0;

// create variables from the buttons, score paragraph and results list
const rockButton = document.querySelector('#rock');
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");
const score = document.querySelector('#score');
const results = document.querySelector('#results');

score.textContent = ("Computer: " + computerScore + " - You: " + humanScore);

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
}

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

// resets scores and plays a bo5, displays scores live
function playGame() {
    // When the function is called, scores of Computer and Human are assigned to zero
    computerScore = 0;
    humanScore = 0;

    // I'll try and use a while loop, playRound() will be called as long as neither scores are equal to 3
    while (computerScore < 3 && humanScore < 3) {
        playRound(getComputerChoice(), getHumanChoice());
        // score.textContent = ("Computer: " + computerScore + " - You: " + humanScore);
        console.log("Scores - Computer: " + computerScore + ", You: " + humanScore);
    }

    // Once the loop ends, someone has scored 3. We can use that to announce a winner
    if (computerScore === 3) {
        console.log("Unlucky mate! javaScript wins!")
    } else {
        console.log("Congratulations! You won!")
    }

    // Tell the user how to play again
    console.log("Call playGame() to try again!")

    // Adding return seems to end the function, that way I can start it again by passing playGame() in the console
    return
}