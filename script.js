// DOM ELEMENTS
const choiceBtns = document.querySelectorAll(".choice-btn");
const player = document.getElementById("player");
const computer = document.getElementById("computer");
const resultDisplay = document.getElementById("result");
const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");

// INITALIZE VARIABLES
const choices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerScore = 0;

choiceBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const playerChoice = btn.dataset.choice;
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";
    const tie = "IT'S A TIE!";
    const win = "YOU WIN!";
    const lose = "YOU LOSE!";

    if (playerChoice === computerChoice) {
      result = tie;
    } else {
      switch (playerChoice) {
        case "rock":
          result = computerChoice === "scissors" ? win : lose;
          break;
        case "paper":
          result = computerChoice === "rock" ? win : lose;
          break;
        case "scissors":
          result = computerChoice === "paper" ? win : lose;
          break;
      }
    }
    player.textContent = `PLAYER: ${playerChoice}`;
    computer.textContent = `COMPUTER: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("winText", "loseText");

    switch (result) {
      case win:
        resultDisplay.classList.add("winText");
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
        break;
      case lose:
        resultDisplay.classList.add("loseText");
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
        break;
    }
  });
});
