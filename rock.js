let computerChoice = document.getElementById("cID");
let myChoiceImage = document.getElementById("mID");

function getRandom() {
  return Math.floor(Math.random() * 3) + 1; // Generates 1, 2, or 3
}

// Map for mapping numbers to choices
const choiceMap = new Map([
  [1, "rock"],
  [2, "paper"],
  [3, "scissors"]
]);

function gameStart(num) {
  let userChoice = choiceMap.get(num);  // Get user choice (e.g., "rock")
  let compChoiceNum = getRandom();  // Get computer's random choice
  let compChoice = choiceMap.get(compChoiceNum);  // Map the number to choice

  // Update image sources
  computerChoice.src = `images/rock-paper-scissors-${compChoice}.jpeg`;
  myChoiceImage.src = `images/rock-paper-scissors-${userChoice}.jpeg`;

  // Game logic for determining the winner
  if (userChoice === compChoice) {
    document.getElementById("final").textContent = "Winner: Draw";
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) 
  {
    document.getElementById("final").textContent = "Winner: You";
  } else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
  ) {
    document.getElementById("final").textContent = "Winner: Computer";
  }
  else if (
    (userChoice === "rock" && compChoice === "paper") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "scissors")
  ) {
    document.getElementById("final").textContent = "Winner: You!";
  }
  else {
    document.getElementById("final").textContent = "Winner: Computer";
  }
}
