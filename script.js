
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
// サイコロの面の向き
// ===================================

const faceClasses = [
  "face-front",
  "face-back",
  "face-right",
  "face-left",
  "face-top",
  "face-bottom"
];

// 選んだ面を正面に向ける回転角度
const faceRotations = [
  [0, 0],       // 前
  [0, 180],     // 後
  [0, -90],     // 右
  [0, 90],      // 左
  [-90, 0],     // 上
  [90, 0]       // 下
];

// ===================================
// 不正解文字の候補を作成
// ===================================

function getWrongCharacters(correctCharacter) {
  const allCharacters = [...new Set(
    talents.flatMap(name => [...name])
  )];

  const candidates = allCharacters.filter(
    character => character !== correctCharacter
  );

  const wrongFaces = [];

  // 候補が5種類未満でも登録文字だけで5面を埋める
  for (let i = 0; i < 5; i++) {
    const randomIndex = Math.floor(
      Math.random() * candidates.length
    );

    wrongFaces.push(candidates[randomIndex]);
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
    dice.dataset.target = character;

    const cube = document.createElement("div");
    cube.className = "dice-cube";

    const faces = [
      character,
      ...getWrongCharacters(character)
    ];

    dice.dataset.faces = JSON.stringify(faces);

    faces.forEach((faceCharacter, index) => {
      const face = document.createElement("div");

      face.className = `dice-face ${faceClasses[index]}`;
      face.textContent = "?";

      cube.appendChild(face);
    });

    dice.appendChild(cube);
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

  resultMessage.textContent =
    "サイコロを振っています……";

  let matchCount = 0;

  diceElements.forEach(dice => {
    const cube = dice.querySelector(".dice-cube");
    const faces = JSON.parse(dice.dataset.faces);

    // 6面からランダムに選択
    const resultIndex = Math.floor(
      Math.random() * faces.length
    );

    const result = faces[resultIndex];

    if (result === dice.dataset.target) {
      matchCount++;
    }

    // すべての面を表示状態にする
    const faceElements = cube.querySelectorAll(".dice-face");

    faceElements.forEach((face, index) => {
      face.textContent = faces[index];
    });

    // 前回のアニメーションをリセット
    cube.classList.remove("rolling");
    cube.style.transform = "";

    // 再描画してからアニメーション開始
    void cube.offsetWidth;

    // 選ばれた面の最終角度を設定
    const [rotateX, rotateY] =
      faceRotations[resultIndex];

    // 回転を加えて自然に停止させる
    cube.style.setProperty(
      "--end-transform",
      `rotateX(${rotateX + 720}deg) rotateY(${rotateY + 720}deg)`
    );

    cube.classList.add("rolling");
  });

  // アニメーション終了後に判定
  setTimeout(() => {
    diceElements.forEach(dice => {
      const cube = dice.querySelector(".dice-cube");

      cube.classList.remove("rolling");

      // 選ばれた面を正面に固定
      const faces = JSON.parse(dice.dataset.faces);
      const faceElements = cube.querySelectorAll(".dice-face");

      const resultIndex = [...faceElements].findIndex(
        (face, index) => {
          return face.textContent === faces[index];
        }
      );

      // アニメーションの最終位置を維持
      const currentTransform = cube.style.getPropertyValue(
        "--end-transform"
      );

      cube.style.transform = currentTransform;
    });

    rollCountElement.textContent = rollCount;

    matchCountElement.textContent =
      `${matchCount} / ${targetCharacters.length}`;

    if (matchCount === targetCharacters.length) {
      isCleared = true;

      resultMessage.textContent =
        "🎉 CLEAR!! おめでとう！";

      resultMessage.classList.add("cleared");
      rollButton.textContent = "クリア！";
    } else {
      resultMessage.textContent =
        "惜しい！もう一度挑戦しよう！";
    }

    isRolling = false;
    rollButton.disabled = isCleared;

  }, 1500);
}

// ===================================
// 初期化
// ===================================

rollButton.addEventListener("click", rollDice);

createDice();
