# odin-rps
Play Rock, Paper, Scissors in the browser

## Plan 1.0
We'll start by building the game to run in the browser console.

The game will play in a best of 5 format. 
On each turn the user will pick rock, paper or scissors, and the script will randomly pick one as well.
In a stalemate, the round is repeated.
Best of 5 means the first to 3 points wins.

## Functions
```js
getComputerChoice() // when called, returns 'rock', 'paper' or 'scissors' randomly
getHumanChoice() // when called, prompts user to input 'rock', 'paper' or 'scissors'
playRound(computerChoice, humanChoice) // when called, decides who beats who and increments the relevant score, in a stalemate the scores are unchanged.
playGame() // starts a best of 5 game, playRound(getComputerChoice(), getHumanChoice()) loops until someone wins 3 rounds, then announces a winner and terminates
```

