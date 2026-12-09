const facts = [
  "[Fact 1]",
  "[Fact 2]",
  "[Fact 3]",
  "[Fact 4]",
];

const shotPositions = [
  { x: 37, y: 40 },
  { x: 62, y: 39 },
  { x: 41, y: 62 },
  { x: 63, y: 64 },
];

const targetBoard = document.querySelector("#target-board");
const landedArrows = document.querySelector("#landed-arrows");
const shootButton = document.querySelector("#shoot-button");
const playAgainButton = document.querySelector("#play-again");
const arrowsLeft = document.querySelector("#arrows-left");
const factList = document.querySelector("#fact-list");
const gameStatus = document.querySelector("#game-status");
const gameComplete = document.querySelector("#game-complete");
const targetStage = document.querySelector(".target-stage");
const prefersReducedMotionForArchery = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let arrowsRemaining = facts.length;
let shotsTaken = 0;
let isInFlight = false;

function revealFact(index) {
  const factCard = document.createElement("li");
  const factNumber = document.createElement("span");
  const factText = document.createElement("p");

  factCard.className = "fact-card";
  factNumber.className = "fact-number";
  factNumber.textContent = `Fact ${index + 1}`;
  factText.className = "fact-text";
  factText.textContent = facts[index];
  factCard.append(factNumber, factText);
  factList.append(factCard);
}

function landArrow(arrow, shotIndex) {
  arrow.classList.remove("is-flying");
  arrow.classList.add("is-landed");
  revealFact(shotIndex);
  isInFlight = false;

  if (arrowsRemaining === 0) {
    targetBoard.disabled = true;
    shootButton.disabled = true;
    gameStatus.textContent = "";
    gameComplete.hidden = false;
    playAgainButton.hidden = false;
    return;
  }

  targetBoard.disabled = false;
  shootButton.disabled = false;
  gameStatus.textContent = `Fact ${shotIndex + 1} revealed. Take your next shot!`;
}

function shootArrow() {
  if (isInFlight || arrowsRemaining === 0) {
    return;
  }

  const shotIndex = shotsTaken;
  const position = shotPositions[shotIndex];
  const boardBounds = targetBoard.getBoundingClientRect();
  const stageBounds = targetStage.getBoundingClientRect();
  const startX = boardBounds.left + boardBounds.width / 2;
  const startY = boardBounds.bottom + (stageBounds.height - boardBounds.height) / 2;
  const endX = boardBounds.left + boardBounds.width * position.x / 100;
  const endY = boardBounds.top + boardBounds.height * position.y / 100;
  const angle = Math.atan2(endX - startX, startY - endY) * 180 / Math.PI;
  const startOffset = startY - boardBounds.bottom;
  const arrow = document.createElement("span");
  const fletching = document.createElement("span");

  arrow.className = "archery-arrow";
  arrow.setAttribute("aria-hidden", "true");
  fletching.className = "arrow-fletching";
  arrow.append(fletching);
  arrow.style.setProperty("--end-x", `${position.x}%`);
  arrow.style.setProperty("--end-y", `${position.y}%`);
  arrow.style.setProperty("--start-y", `calc(100% + ${startOffset}px)`);
  arrow.style.setProperty("--angle", `${angle}deg`);
  landedArrows.append(arrow);

  shotsTaken += 1;
  arrowsRemaining -= 1;
  arrowsLeft.textContent = String(arrowsRemaining);
  isInFlight = true;
  targetBoard.disabled = true;
  shootButton.disabled = true;
  gameStatus.textContent = `Arrow ${shotIndex + 1} of ${facts.length} is on its way.`;

  if (prefersReducedMotionForArchery) {
    landArrow(arrow, shotIndex);
    return;
  }

  arrow.classList.add("is-flying");
  arrow.addEventListener("animationend", () => landArrow(arrow, shotIndex), { once: true });
}

function resetGame() {
  arrowsRemaining = facts.length;
  shotsTaken = 0;
  isInFlight = false;
  arrowsLeft.textContent = String(arrowsRemaining);
  landedArrows.replaceChildren();
  factList.replaceChildren();
  targetBoard.disabled = false;
  shootButton.disabled = false;
  gameComplete.hidden = true;
  playAgainButton.hidden = true;
  gameStatus.textContent = "Aim and shoot to reveal the first fact.";
}

targetBoard.addEventListener("click", shootArrow);
shootButton.addEventListener("click", shootArrow);
playAgainButton.addEventListener("click", resetGame);
