
// ===================================
// タレント登録
// ===================================

const talents = [
  "甘狼このみ",
  "音ノ乃のの"
];

// 今回のお題
const targetName = "甘狼このみ";
const targetCharacters = [...targetName];

// ===================================
// HTML要素
// ===================================

const diceArea = document.getElementById("dice-area");
const rollButton = document.getElementById("roll-button");
const rollCountElement = document.getElementById("roll-count");
const matchCountElement = document.getElementById("match-count");
const resultMessage = document.getElementById("result-message");

document.getElementById("target-name").textContent = targetName;

let rollCount = 0;
let isRolling = false;
let isCleared = false;

// ===================================
// 不正解文字の候補を作成
// ===================================

function getWrongCharacters(correctCharacter) {
  // 登録されたタレント名から文字を集める
  const allCharacters = [...new Set(
    talents.flatMap(name => [...name])
  )];

  // 正解文字を除外
  const candidates = allCharacters.filter(
    character => character !== correctCharacter
  );

  // 5面分の文字を用意
  const wrongFaces = [];

  while (wrongFaces.length < 5) {
    if (candidates.length === 0) {
      wrongFaces.push("？");
      continue;
    }

    const randomIndex = Math.floor(
      Math.random() * candidates.length
    );

    wrongFaces.push(candidates[randomIndex]);

    // 5種類揃うまでは同じ文字を選ばない
    candidates.splice(randomIndex, 1);
  }

  return wrongFaces;
}

// ===================================
// サイコロを生成
// ===================================

function createDice() {
  diceArea.innerHTML = "";

  targetCharacters.forEach(character => {
    const dice = document.createElement("div");

    dice.className = "dice";
    dice.textContent = "?";
    dice.dataset.target = character;

    // 6面を生成
    const faces = [
      character,
      ...getWrongCharacters(character)
    ];

    dice.dataset.faces = JSON.stringify(faces);

    diceArea.appendChild(dice);
  });

  document.getElementById("dice-count").textContent =
    `${targetCharacters.length} DICE`;

  matchCountElement.textContent =
    `0 / ${targetCharacters.length}`;
}

// ===================================
// サイコロを振る
// ===================================

function rollDice() {
  if (isRolling || isCleared) return;

  isRolling = true;
  rollButton.disabled = true;

  rollCount++;

  const diceElements = [
    ...document.querySelectorAll(".dice")
  ];

  resultMessage.textContent = "サイコロを振っています……";

  let matchCount = 0;

  diceElements.forEach(dice => {
    const faces = JSON.parse(dice.dataset.faces);

    // 6面からランダムに選択
    const result = faces[
      Math.floor(Math.random() * faces.length)
    ];

    if (result === dice.dataset.target) {
      matchCount++;
    }

    dice.classList.remove("rolling");
    void dice.offsetWidth;
    dice.classList.add("rolling");

    dice.textContent = result;
  });

  // アニメーション終了後に判定
  setTimeout(() => {
    diceElements.forEach(dice => {
      dice.classList.remove("rolling");
    });

    rollCountElement.textContent = rollCount;

    matchCountElement.textContent =
      `${matchCount} / ${targetCharacters.length}`;

    if (matchCount === targetCharacters.length) {
      isCleared = true;
      resultMessage.textContent = "🎉 CLEAR!! おめでとう！";
      resultMessage.classList.add("cleared");
      rollButton.textContent = "クリア！";
    } else {
      resultMessage.textContent =
        "惜しい！もう一度挑戦しよう！";
    }

    isRolling = false;
    rollButton.disabled = isCleared;
  }, 900);
}

// ===================================
// 初期化
// ===================================

rollButton.addEventListener("click", rollDice);

createDice();
