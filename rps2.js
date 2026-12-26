// An attempt at a more elegant way to compute winners
// Assign rock to 0, paper to 1 and scissors to 2

// get computer choice as a string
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

// get human choice as a string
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

// Define a function that starts a game of rock, paper, scissors
function playGame() {
    // When the function is called, scores of Computer and Human are initially assigned to zero
    let computerScore = 0;
    let humanScore = 0;

    // Define a function to play a round, its parameters are the human and computer choices and its action is to increment the scores of the player
    function playRound(computerChoice, humanChoice) {
        // use getIntChoice() to convert string choices to integers
        let intHumanChoice = getIntChoice(humanChoice);
        let intComputerChoice = getIntChoice(computerChoice);
        // use mod3() to compute the result
        let result = mod3(intHumanChoice - intComputerChoice);
        // result 0 <=> stalemate, result 1 <=> human win, result 2 <=> computer win
        // use string choices to print results
        if (result === 0) {
            console.log("Stalemate! You both picked " + computerChoice)
        } else if (result === 1) {
            console.log("You win! " + humanChoice + " beats " + computerChoice)
            humanScore++
        } else {
            console.log("You lose! " + computerChoice + " beats " + humanChoice)
            computerScore++
        }
    }

    // I'll try and use a while loop, playRound() will be called as long as neither scores are equal to 3
    while (computerScore < 3 && humanScore < 3) {
        playRound(getComputerChoice(), getHumanChoice());
        console.log("Scores - Computer: " + computerScore + ", You: " + humanScore)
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
