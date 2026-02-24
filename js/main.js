import { drawBackground } from './renderer.js';
import { Duck } from './duck.js';
import { Dog } from './dog.js';
import { InputHandler, drawCrosshair } from './input.js';

const CANVAS_W = 800;
const CANVAS_H = 600;

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

// Scale canvas to fit window while maintaining aspect ratio
function resize() {
  const scale = Math.min(window.innerWidth / CANVAS_W, window.innerHeight / CANVAS_H);
  canvas.style.width = `${CANVAS_W * scale}px`;
  canvas.style.height = `${CANVAS_H * scale}px`;
}
window.addEventListener('resize', resize);
resize();

// Game state
export const STATE = {
  TITLE: 'TITLE',
  ROUND_START: 'ROUND_START',
  PLAYING: 'PLAYING',
  DOG_LAUGH: 'DOG_LAUGH',
  DOG_RETRIEVE: 'DOG_RETRIEVE',
  ROUND_END: 'ROUND_END',
  GAME_OVER: 'GAME_OVER',
};

export const game = {
  state: STATE.TITLE,
  round: 1,
  score: 0,
  highScore: parseInt(localStorage.getItem('duckHuntHighScore') || '0'),
  shotsLeft: 3,
  ducksThisRound: 1,
  ducksHit: 0,
  ducksMissed: 0,
  ducksNeededToPass: 0,
  stateTimer: 0,
  ducks: [],
  dog: null,
};

game.ducks.push(new Duck(CANVAS_W, CANVAS_H, 1));
game.dog = new Dog(CANVAS_W, CANVAS_H);
game.dog.showLaugh(); // temporary visual test
const input = new InputHandler(canvas);

let lastTime = 0;
function gameLoop(timestamp) {
  const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
  lastTime = timestamp;
  update(dt);
  draw();
  requestAnimationFrame(gameLoop);
}

function update(dt) {
  game.ducks.forEach(d => d.update(dt));
  if (game.dog) game.dog.update(dt);
}

function draw() {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  drawBackground(ctx, CANVAS_W, CANVAS_H);
  game.ducks.forEach(d => d.draw(ctx));
  if (game.dog) game.dog.draw(ctx);
  drawCrosshair(ctx, input.mouseX, input.mouseY);
}

// Initialize lastTime on first frame to avoid a large dt spike
requestAnimationFrame((timestamp) => {
  lastTime = timestamp;
  requestAnimationFrame(gameLoop);
});
