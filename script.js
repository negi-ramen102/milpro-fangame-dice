
const targetName = "甘狼このみ";
const targetCharacters = [...targetName];

const diceArea = document.getElementById("dice-area");
const rollButton = document.getElementById("roll-button");
const rollCountElement = document.getElementById("roll-count");
const matchCountElement = document.getElementById("match-count");
const resultMessage = document.getElementById("result-message");

let rollCount = 0;
let isRolling = false;

// 6面のサイコロを作成
function createDice() {
  diceArea.innerHTML = "";

  targetCharacters.forEach((character, index) => {
    const dice = document.createElement("div");
    dice.className = "dice";
    dice.textContent = "?";
    dice.dataset.target = character;
    diceArea.appendChild(dice);
  });

  document.getElementById("dice-count").textContent =
    `${targetCharacters.length} DICE`;

  matchCountElement.textContent =
    `0 / ${targetCharacters.length}`;
}

// サイコロを振る
function rollDice() {
  if (isRolling) return;

  isRolling = true;
  rollButton.disabled = true;
  rollCount++;

  const diceElements = [...document.querySelectorAll(".dice")];
  let matchCount = 0;

  diceElements.forEach((dice) => {
    const target = dice.dataset.target;
    const faces = [
      target,
      "あ", "い", "う", "え", "お"
    ];

    const result = faces[
      Math.floor(Math.random() * faces.length)
    ];

    dice.textContent = result;

    if (result === target) {
      matchCount++;
    }
  });

  rollCountElement.textContent = rollCount;
  matchCountElement.textContent =
    `${matchCount} / ${targetCharacters.length}`;

  if (matchCount === targetCharacters.length) {
    resultMessage.textContent = "🎉 CLEAR!! おめでとう！";
  } else {
    resultMessage.textContent = "惜しい！もう一度挑戦しよう！";
  }

  rollButton.disabled = false;
  isRolling = false;
}

rollButton.addEventListener("click", rollDice);

createDice();
