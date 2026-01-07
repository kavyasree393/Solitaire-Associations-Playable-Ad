/* =========================
   RESPONSIVE SCALE
========================= */
const BASE_WIDTH = 360;
const BASE_HEIGHT = 640;

function scaleGame() {
  const scaleX = window.innerWidth / BASE_WIDTH;
  const scaleY = window.innerHeight / BASE_HEIGHT;
  const scale = Math.min(scaleX, scaleY);

  document.getElementById("game-wrapper").style.transform =
    `translate(-50%, -50%) scale(${scale})`;
}

scaleGame();
window.addEventListener("resize", scaleGame);
window.addEventListener("orientationchange", scaleGame);

/* =========================
   CONSTANTS
========================= */
const GAME = document.getElementById("game");

const CARD_W = 66;
const CARD_H = 86;

const STACK_OFFSET_Y = 22;
const COLUMN_GAP = 20;

/* =========================
   CREATE CARD
========================= */
function createCard({ x, y, bg, item = null, z = 1 }) {
  const card = document.createElement("div");
  card.className = "card";
  card.style.left = x + "px";
  card.style.top = y + "px";
  card.style.zIndex = z;

  const bgImg = document.createElement("img");
  bgImg.className = "card-bg";
  bgImg.src = bg;
  card.appendChild(bgImg);

  if (item) {
    const itemImg = document.createElement("img");
    itemImg.className = "card-item";
    itemImg.src = item;
    card.appendChild(itemImg);
  }

  GAME.appendChild(card);
}

/* =========================
   COLUMN X POSITIONS
========================= */
const columnX = [
  20,
  20 + CARD_W + COLUMN_GAP,
  20 + (CARD_W + COLUMN_GAP) * 2
];

/* =========================
   1️⃣ TOP RIGHT BLUE DECK
========================= */
const deckX = 360 - CARD_W - 20;
const deckY = 60;
const DECK_OFFSET_Y = -3;

for (let i = 0; i < 4; i++) {
  createCard({
    x: deckX,
    y: deckY + i * DECK_OFFSET_Y ,  // small downward offset
    bg: "assets/cards/Group 1410112804.png",
    // z: 100+i
  });
}

/* =========================
   2️⃣ FOUNDATION (ALIGNED ABOVE COLUMNS)
========================= */
const foundationY = 200;

for (let i = 0; i < 3; i++) {
  createCard({
    x: columnX[i],
    y: foundationY,
    bg: "assets/cards/Group 1410112807.png"
  });
}

/* =========================
   3️⃣ COLUMNS (BOTTOM STACKS)
========================= */
const columnStartY = 300;

/* COLUMN 1 */
for (let i = 0; i < 3; i++) {
  createCard({
    x: columnX[0],
    y: columnStartY + i * STACK_OFFSET_Y,
    bg: "assets/cards/Group 1410112804.png",
    z: i
  });
}
createCard({
  x: columnX[0],
  y: columnStartY + 3 * STACK_OFFSET_Y,
  bg: "assets/cards/Group 1410112805.png",
  item: "assets/items/Books/bOOKS (1).png",
  z: 10
});

/* COLUMN 2 */
for (let i = 0; i < 4; i++) {
  createCard({
    x: columnX[1],
    y: columnStartY + i * STACK_OFFSET_Y,
    bg: "assets/cards/Group 1410112804.png",
    z: i
  });
}
createCard({
  x: columnX[1],
  y: columnStartY + 4 * STACK_OFFSET_Y,
  bg: "assets/cards/Group 1410112805.png",
  item: "assets/items/PinkHair/emojis.com punk-boy,-pink-hair (1).png",
  z: 10
});

/* COLUMN 3 */
for (let i = 0; i < 3; i++) {
  createCard({
    x: columnX[2],
    y: columnStartY + i * STACK_OFFSET_Y,
    bg: "assets/cards/Group 1410112804.png",
    z: i
  });
}
createCard({
  x: columnX[2],
  y: columnStartY + 3 * STACK_OFFSET_Y,
  bg: "assets/cards/Group 1410112805.png",
  item: "assets/items/Specs/spects (1).png",
  z: 10
});
