function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3) + 1;
  switch (choice) {
    case 1:
      return "rock";
    case 2:
      return "paper";
    case 3:
      return "sissor";
    default:
      break;
  }
}

function getUserChoice() {
  return prompt("Enter your Choice");
}

function updateScore(computerChoice, userChoice) {
  computerChoice = computerChoice.toLowerCase();
  userChoice = userChoice.toLowerCase();
  if (computerChoice == userChoice) {
    alert(`It's a Tie both have selected ${computerChoice}`);
  } else if (
    (computerChoice == "rock" && userChoice == "sissor") ||
    (computerChoice == "paper" && userChoice == "rock") ||
    (computerChoice == "sissor" && userChoice == "paper")
  ) {
    alert(`Compter Wins this round as ${computerChoice} beats ${userChoice}`);
    computerScore += 1;
  } else if (
    (userChoice == "rock" && computerChoice == "sissor") ||
    (userChoice == "paper" && computerChoice == "rock") ||
    (userChoice == "sissor" && computerChoice == "paper")
  ) {
    alert(
      `${palyerName} wins this round as ${userChoice} beats ${computerChoice}`
    );
    userScore += 1;
  }
}

let userScore = 0;
let computerScore = 0;
const palyerName = prompt("Enter your Name to start the Game");

while (userScore < 5 && computerScore < 5) {
  updateScore(getComputerChoice(), getUserChoice());
  console.log(`User Score: ${userScore}\nComputer Score: ${computerScore}`);
}
if (userScore > computerScore) {
  console.log(`${palyerName} is Winner`);
} else {
  console.log(`Computer is Winner`);
}
