export function drawClouds(ctx, time) {
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  const clouds = [
    { x: (time * 20) % 900 - 50, y: 80, r: 30 },
    { x: (time * 12 + 300) % 900 - 50, y: 120, r: 22 },
    { x: (time * 15 + 600) % 900 - 50, y: 60, r: 26 },
  ];
  for (const c of clouds) {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.arc(c.x + c.r * 0.8, c.y - c.r * 0.3, c.r * 0.7, 0, Math.PI * 2);
    ctx.arc(c.x - c.r * 0.6, c.y - c.r * 0.2, c.r * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawBackground(ctx, W, H) {
  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  skyGrad.addColorStop(0, '#5c94fc');
  skyGrad.addColorStop(1, '#9ab8ff');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, H * 0.65);

  // Distant tree line
  ctx.fillStyle = '#3a6e2a';
  for (let x = 0; x < W; x += 60) {
    const h = 80 + Math.sin(x * 0.1) * 20;
    drawTree(ctx, x + 30, H * 0.65, h);
  }

  // Ground
  ctx.fillStyle = '#5aaa2a';
  ctx.fillRect(0, H * 0.65, W, H * 0.35);

  // Darker ground strip
  ctx.fillStyle = '#3a8a1a';
  ctx.fillRect(0, H * 0.65, W, 12);

  // Bushes
  ctx.fillStyle = '#2e7a10';
  for (let x = 0; x < W; x += 120) {
    drawBush(ctx, x + 60, H * 0.65 + 6);
  }
}

function drawTree(ctx, x, baseY, height) {
  ctx.fillStyle = '#3a6e2a';
  ctx.beginPath();
  ctx.moveTo(x, baseY - height);
  ctx.lineTo(x - 25, baseY);
  ctx.lineTo(x + 25, baseY);
  ctx.closePath();
  ctx.fill();
}

function drawBush(ctx, x, y) {
  ctx.fillStyle = '#2e7a10';
  ctx.beginPath();
  ctx.ellipse(x, y, 35, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - 25, y + 4, 22, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 25, y + 4, 22, 14, 0, 0, Math.PI * 2);
  ctx.fill();
}
