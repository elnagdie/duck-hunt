// Dog states: 'hidden' | 'jumping' | 'holding' | 'laughing' | 'lowering'
export class Dog {
  constructor(canvasW, canvasH) {
    this.W = canvasW;
    this.H = canvasH;
    this.x = canvasW / 2;
    this.groundY = canvasH * 0.65 + 10;
    this.y = this.groundY + 60; // starts hidden below grass
    this.state = 'hidden';
    this.timer = 0;
    this.duration = 2.0; // seconds to show
    this.frame = 0;
    this.frameTimer = 0;
  }

  showLaugh() {
    this.state = 'laughing';
    this.timer = 0;
    this.y = this.groundY + 60; // reset to hidden position before rising
    this.x = this.W / 2 + (Math.random() - 0.5) * 200;
  }

  showRetrieve() {
    this.state = 'holding';
    this.timer = 0;
    this.y = this.groundY + 60; // reset to hidden position before rising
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
    const targetY = this.groundY - 70;

    if (this.timer <= this.duration) {
      // Rising phase
      if (this.y > targetY) {
        this.y -= 180 * dt;
        if (this.y < targetY) this.y = targetY;
      }
    } else {
      // Lowering phase
      this.y += 180 * dt;
      if (this.y >= this.groundY + 60) {
        this.y = this.groundY + 60;
        this.state = 'hidden';
      }
    }
  }

  isVisible() {
    return this.state !== 'hidden' || this.y < this.groundY + 60;
  }

  draw(ctx) {
    if (!this.isVisible()) return;
    const x = this.x;
    const y = this.y;

    ctx.save();
    ctx.translate(x, y);

    // Body
    ctx.fillStyle = '#c8882a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 20, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#e8a840';
    ctx.beginPath();
    ctx.arc(0, -32, 20, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    ctx.fillStyle = '#c8882a';
    ctx.beginPath();
    ctx.ellipse(-16, -42, 8, 14, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(16, -42, 8, 14, 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Eyes - laughing = closed arcs, holding = open
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2.5;
    if (this.state === 'laughing') {
      // Closed laughing eyes
      ctx.beginPath();
      ctx.arc(-8, -34, 5, Math.PI, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(8, -34, 5, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(-8, -34, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(8, -34, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(-7, -34, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(9, -34, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nose
    ctx.fillStyle = '#602000';
    ctx.beginPath();
    ctx.ellipse(0, -26, 5, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mouth - laughing = big grin, holding = neutral
    ctx.strokeStyle = '#602000';
    ctx.lineWidth = 2;
    if (this.state === 'laughing') {
      ctx.beginPath();
      ctx.arc(0, -22, 10, 0.1, Math.PI - 0.1);
      ctx.stroke();
      // Laugh lines
      if (this.frame === 0) {
        ctx.beginPath();
        ctx.moveTo(-22, -30); ctx.lineTo(-28, -26);
        ctx.moveTo(22, -30); ctx.lineTo(28, -26);
        ctx.stroke();
      }
    }

    // Duck in hands (holding state)
    if (this.state === 'holding') {
      ctx.fillStyle = '#4a8a2a';
      ctx.beginPath();
      ctx.ellipse(0, -60, 12, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
