import { PIXEL, drawSprite } from './sprites.js';

// ---------------------------------------------------------------------------
// Dog pixel sprites — 12 cols × 16 rows
// Anchored at bottom-center: feet sit at (x, groundY).
//
// Colors:
//   B = dark brown outline  '#3a1808'
//   F = light fur / face    '#e8a840'
//   T = medium brown body   '#c87030'
//   N = nose dark           '#601810'
//   W = eye white           '#f8f8f8'
//   P = pupil               '#080808'
//   D = duck (held)         '#58a828'
// ---------------------------------------------------------------------------
const PALETTE = { B:'#3a1808', F:'#e8a840', T:'#c87030', N:'#601810', W:'#f8f8f8', P:'#080808', D:'#58a828' };

// Holding state — happy expression, duck held above head
const DOG_HOLD = [
  '....DDDDDD..',   // duck held above
  '...DDDDDDDD.',   // duck
  '..BB....BB..',   // ear tops
  '.BFFB..BFFB.',   // ears
  '.BFFBBBBFFB.',   // ears meet head
  '.BFFFFFFFFB.',   // face
  '.BFWPFFWPFB.',   // eyes open
  '.BFFFNNFFFB.',   // nose
  '.BFFFFFFFFB.',   // mouth neutral
  '..BBBBBBBB..',   // chin
  '..BTTTTTTB..',   // body top
  '.BTTTTTTTB..',   // body mid
  '.BTTTTTTTB..',   // body mid
  '..BBBBBBBB..',   // body bottom
  '...BB..BB...',   // legs
  '..BBBB.BBBB.',   // feet
];

// Laughing state — squinty eyes, big grin
const DOG_LAUGH = [
  '............',   // nothing above (no duck)
  '............',
  '..BB....BB..',   // ear tops
  '.BFFB..BFFB.',   // ears
  '.BFFBBBBFFB.',
  '.BFFFFFFFFB.',   // face
  '.BB.BB.BB.B.',   // laughing eyes (^ ^)
  '.BFFFNNFFFB.',   // nose
  '.BBFFFFFBBB.',   // big grin top
  '..BWWWWWBB..',   // teeth
  '..BBBBBBB...',   // chin
  '..BTTTTTTB..',   // body top
  '.BTTTTTTTB..',   // body mid
  '..BBBBBBBB..',   // body bottom
  '...BB..BB...',   // legs
  '..BBBB.BBBB.',   // feet
];

const SPRITE_COLS = 12;
const SPRITE_ROWS = 16;
const HALF_W = (SPRITE_COLS * PIXEL) / 2;
const FULL_H = SPRITE_ROWS * PIXEL;

export class Dog {
  constructor(canvasW, canvasH) {
    this.W = canvasW;
    this.H = canvasH;
    this.x = canvasW / 2;
    this.groundY = canvasH * 0.65 + 10;
    this.y = this.groundY + FULL_H; // starts hidden below grass
    this.state = 'hidden';
    this.timer = 0;
    this.duration = 2.0;
    this.frame = 0;
    this.frameTimer = 0;
  }

  showLaugh() {
    this.state = 'laughing';
    this.timer = 0;
    this.y = this.groundY + FULL_H;
    this.x = this.W / 2 + (Math.random() - 0.5) * 200;
  }

  showRetrieve() {
    this.state = 'holding';
    this.timer = 0;
    this.y = this.groundY + FULL_H;
    this.x = this.W / 2 + (Math.random() - 0.5) * 200;
  }

  update(dt) {
    this.frameTimer += dt;
    if (this.frameTimer > 0.15) {
      this.frameTimer = 0;
      this.frame = (this.frame + 1) % 2;
    }

    if (this.state === 'hidden') return;

    this.timer += dt;
    const targetY = this.groundY;

    if (this.timer <= this.duration) {
      // Rising phase — feet rise up to groundY
      if (this.y > targetY) {
        this.y -= 180 * dt;
        if (this.y < targetY) this.y = targetY;
      }
    } else {
      // Lowering phase
      this.y += 180 * dt;
      if (this.y >= this.groundY + FULL_H) {
        this.y = this.groundY + FULL_H;
        this.state = 'hidden';
      }
    }
  }

  isVisible() {
    return this.state !== 'hidden' || this.y < this.groundY + FULL_H;
  }

  draw(ctx) {
    if (!this.isVisible()) return;
    const frame = this.state === 'laughing' ? DOG_LAUGH : DOG_HOLD;
    // Anchor sprite bottom at this.y (feet on ground)
    drawSprite(ctx, frame, PALETTE, this.x - HALF_W, this.y - FULL_H);
  }
}
