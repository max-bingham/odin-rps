# odin-rps
Play Rock, Paper, Scissors in the browser. To play, open `index.html` in a browser and pass playGame() in the browser console.

## Plan 1.0
We'll start by building the game to run in the browser console.

The game will play in a best of 5 format. 
On each turn the user will pick rock, paper or scissors, and the script will randomly pick one as well.
In a stalemate, the round is repeated.
Best of 5 means the first to 3 points wins.

### Functions 
```js
getComputerChoice() // when called, returns 'rock', 'paper' or 'scissors' randomly
getHumanChoice() // when called, prompts user to input 'rock', 'paper' or 'scissors'
playRound(computerChoice, humanChoice) // when called, decides who beats who and increments the relevant score, in a stalemate the scores are unchanged.
playGame() // starts a best of 5 game, playRound(getComputerChoice(), getHumanChoice()) loops until someone wins 3 rounds, then announces a winner and terminates
```
## Plan 2.0
Instead of computing a solution for each of the 6 possible pairs of parameters for playRound(), we'll create a function that computes a winner 
by assigning a numerical value to each possible choice of 'rock', 'paper' or 'scissors'.

<img src="./images/cycle.svg" alt="modular arithmetic model" width="400" />

If $h$ is the human choice and $c$ is the computer choice, then $r = ( h - c ) \pmod{3}$ determines who wins; $r = 0$ corresponds to stalemate, $r = 1$ is a human win, and $r = 2$ is a computer win. We can use the modulo operator % to get the true modulo in terms of modular arithmatic as follows: $n \pmod{3} = $ `((n % 3) + 3) % 3`

### Functions
I've updated my functions as follows
```js
getHumanChoice() // when called, prompts a user to enter 'rock', 'paper' or 'scissors' and returns the input in all lowercase
getIntChoice(string) // when called, converts strings 'rock', 'paper', 'scissors' into integers 0, 1, 2 respectively
mod3(n) // computes the mathematical modulus of integer n with respect to 3
playRound(computerChoice, humanChoice) // converts string choices into integers with getIntChoice(), computes a result with mod3(), increments scores as in v1.0 and uses the string choices to log the winner and reference the string choices.
```

### How to improve/reflection

The script doesn't yet account for invalid user inputs for rock, paper, scissors bar the included case-insensitivity. However, the functional structure of the script is more well suited for a future GUI in which the user could select three buttons on the HTML page to pick rock, paper or scissors. 