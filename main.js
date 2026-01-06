/* BASE GAME SIZE */
const BASE_WIDTH = 360;
const BASE_HEIGHT = 640;

/* SCALE GAME TO SCREEN */
function scaleGame() {
  const scaleX = window.innerWidth / BASE_WIDTH;
  const scaleY = window.innerHeight / BASE_HEIGHT;
  const scale = Math.min(scaleX, scaleY);

  const wrapper = document.getElementById("game-wrapper");
  wrapper.style.transform =
    `translate(-50%, -50%) scale(${scale})`;
}

scaleGame();

/* HANDLE RESIZE / ROTATION */
window.addEventListener("resize", scaleGame);
window.addEventListener("orientationchange", scaleGame);
