const DUCK_COLORS = {
  green: { body: '#4a8a2a', wing: '#2a6a0a', beak: '#e8a020', breast: '#c8d870' },
  blue:  { body: '#2050c0', wing: '#1030a0', beak: '#e8a020', breast: '#80b8f0' },
};

export class Duck {
  constructor(canvasW, canvasH, round) {
    this.W = canvasW;
    this.H = canvasH;
    this.size = 36;
    this.color = Math.random() > 0.5 ? 'green' : 'blue';
    this.hitRadius = 24;

    // Spawn from bottom
    this.x = Math.random() * (canvasW - 100) + 50;
    this.y = canvasH * 0.6;

    // Speed scales with round
    const speed = 120 + round * 15;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.6;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;

    this.frame = 0;
    this.frameTimer = 0;
    this.frameDuration = 0.1;

    // State: 'flying' | 'hit' | 'falling'
    this.state = 'flying';
    this.hitTimer = 0;
    this.fallVy = 0;

    this.escaped = false;
  }

  update(dt) {
    this.frameTimer += dt;
    if (this.frameTimer >= this.frameDuration) {
      this.frameTimer = 0;
      this.frame = (this.frame + 1) % 3;
    }

    if (this.state === 'flying') {
      this.x += this.vx * dt;
      this.y += this.vy * dt;

      // Bounce off walls
      if (this.x < 30 || this.x > this.W - 30) this.vx *= -1;
      // Bounce off top
      if (this.y < 40) this.vy *= -1;
      // Escaped off bottom
      if (this.y > this.H * 0.62) this.escaped = true;

    } else if (this.state === 'hit') {
      this.hitTimer += dt;
      if (this.hitTimer > 0.4) {
        this.state = 'falling';
        this.fallVy = 0;
      }
    } else if (this.state === 'falling') {
      this.fallVy += 800 * dt;
      this.y += this.fallVy * dt;
    }
  }

  isOffScreen() {
    return this.y > this.H + 50;
  }

  shoot(mx, my) {
    if (this.state !== 'flying') return false;
    const dx = mx - this.x;
    const dy = my - this.y;
    if (Math.sqrt(dx * dx + dy * dy) < this.hitRadius) {
      this.state = 'hit';
      this.vx = 0;
      this.vy = 0;
      return true;
    }
    return false;
  }

  draw(ctx) {
    const c = DUCK_COLORS[this.color];
    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.state === 'falling') ctx.rotate(Math.PI);
    else if (this.vx < 0) ctx.scale(-1, 1);

    // Wing animation offsets
    const wingY = [0, -6, 4][this.frame];

    // Body
    ctx.fillStyle = c.body;
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wing
    ctx.fillStyle = c.wing;
    ctx.beginPath();
    ctx.ellipse(-2, wingY - 4, 12, 7, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // Breast
    ctx.fillStyle = c.breast;
    ctx.beginPath();
    ctx.ellipse(8, 4, 8, 6, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = c.body;
    ctx.beginPath();
    ctx.arc(16, -8, 9, 0, Math.PI * 2);
    ctx.fill();

    // Beak
    ctx.fillStyle = c.beak;
    ctx.beginPath();
    ctx.moveTo(22, -8);
    ctx.lineTo(32, -6);
    ctx.lineTo(22, -4);
    ctx.closePath();
    ctx.fill();

    // Eye
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(19, -10, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(20, -10, 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}
