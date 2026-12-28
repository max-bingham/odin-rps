function getComputerChoice() {
    // Math.random() returns a random float between 0 and 1
    // We can multiply by 3 to get a random float between 0 and 3 (0.x, 1.x, or 2.x)
    // Then we can take the floor Math.floor(float) to get 0, 1 or 2 then use an if statement to assign one of 3 choices to string choice
    let choice = ""
    let integer = Math.floor(Math.random() * 3)
    if (integer === 0) {
        choice = "rock";
    } else if (integer === 1) {
        choice = "paper";
    } else if (integer === 2) {
        choice = "scissors";
    }
    return choice
}

function getHumanChoice() {
    // The prompt() method gives the user an option to input something
    let choice = prompt("rock, paper or scissors?");
    return choice
}

// Define a function that starts a game of rock, paper, scissors
function playGame() {
    // When the function is called, scores of Computer and Human are initially assigned to zero
    let computerScore = 0;
    let humanScore = 0;
    
    // Define a function to play a round, its parameters are the human and computer choices and its action is to increment the scores of the player
    function playRound(computerChoice, humanChoice) {
        // In this function we will make the choice parameters case-insensitive
        let humanChoice2 = humanChoice.toLowerCase();
        // Define a variable in the function that determines the winner, 1 for computer, 2 for human, 0 for stalemate
        let winner = 0;
        // I'll use nested if statements for each possible computerChoice
        if (computerChoice === "rock") {
            if (humanChoice2 === "paper") {
                winner = 2;
                console.log("You win! " + humanChoice2 + " beats " + computerChoice)
                humanScore++;
            } else if (humanChoice2 === "scissors") {
                winner = 1;
                console.log("You lose! " + computerChoice + " beats " + humanChoice2)
                computerScore++;
            } else {
                winner = 0;
                console.log("Stalemate! You both picked " + computerChoice)
            }
        } else if (computerChoice === "scissors") {
            if (humanChoice2 === "rock") {
                winner = 2;
                console.log("You win! " + humanChoice2 + " beats " + computerChoice)
                humanScore++;
            } else if (humanChoice2 === "paper") {
                winner = 1;
                console.log("You lose! " + computerChoice + " beats " + humanChoice2)
                computerScore++;
            } else {
                winner = 0;
                console.log("Stalemate! You both picked " + computerChoice)
            }
        } else if (computerChoice === "paper") {
            if (humanChoice2 === "scissors") {
                winner = 2;
                console.log("You win! " + humanChoice2 + " beats " + computerChoice)
                humanScore++;
            } else if (humanChoice2 === "rock") {
                winner = 1;
                console.log("You lose! " + computerChoice + " beats " + humanChoice2)
                computerScore++;
            } else {
                winner = 0;
                console.log("Stalemate! You both picked " + computerChoice)
            }
        }
    }

    // I'll try and use a while loop, playRound() will be called as long as neither scores are equal to 3
    while (computerScore < 3 && humanScore < 3) {
        playRound(getComputerChoice(), getHumanChoice());
        console.log("Scores - Computer: " + computerScore + ", You: " + humanScore)
    }

    // Once the loop ends, someone has scored 3. We can use that to announce a winner
    if (computerScore === 3) {
        console.log("You lose! javaScript wins!")
    } else {
        console.log("You win! Congratulations!")
    }

    // Adding return seems to end the function, that way I can start it again by passing playGame() in the console
    return
}
