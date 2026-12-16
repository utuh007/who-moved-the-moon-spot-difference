// painters-plants.js — trees, topiary, beds and pots, grounded with shadows.
export function groundShadow(ctx, w = 46) {
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(0, 3, w, w * 0.18, 0, 0, Math.PI * 2); ctx.fill();
}

function leaves(ctx, cx, cy, r, color, seed) {
  ctx.fillStyle = color;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + seed * 3;
    const d = r * (0.45 + ((i * 37) % 40) / 80);
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.8, r * 0.52, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2); ctx.fill();
}

export function paintSmallTree(ctx, wing, v, seed) {
  groundShadow(ctx, 40);
  ctx.strokeStyle = '#5a4030'; ctx.lineWidth = 11; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4, -46, -2, -78); ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-2, -62); ctx.lineTo(-30, -88); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -70); ctx.lineTo(30, -96); ctx.stroke();
  const canopy = v.alt ? '#7d5aa8' : wing.foliage;
  leaves(ctx, 0, -108, 46, canopy, seed);
  leaves(ctx, -34, -88, 28, canopy, seed + 0.4);
  leaves(ctx, 34, -92, 30, canopy, seed + 0.7);
  const fruit = v.count ? 3 : 8;
  if (!v.missing) {
    ctx.fillStyle = v.alt ? '#f0c75e' : '#e87d4b';
    for (let i = 0; i < fruit; i++) {
      const a = i * 2.4 + seed * 6;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * 34, -104 + Math.sin(a) * 26, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  if (v.extra) { // a swing hangs from the low branch
    ctx.strokeStyle = '#d8c9a8'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(-30, -88); ctx.lineTo(-30, -38); ctx.stroke();
    ctx.fillStyle = '#a86a3d'; ctx.fillRect(-46, -38, 32, 6);
  }
}

export function paintTopiary(ctx, wing, v) {
  groundShadow(ctx, 38);
  ctx.fillStyle = '#b06a45';
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-18, -34); ctx.lineTo(18, -34); ctx.lineTo(24, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a4f32'; ctx.fillRect(-27, -42, 54, 10);
  const green = v.alt ? '#2e6e6e' : wing.foliage;
  const r = v.big ? 44 : 34;
  leaves(ctx, 0, -84, r, green, 0.3);
  ctx.fillStyle = green;
  ctx.beginPath(); ctx.moveTo(0, -84 - r - 26); ctx.lineTo(-16, -84 - r + 14); ctx.lineTo(16, -84 - r + 14); ctx.closePath(); ctx.fill();
  if (v.pattern) {
    ctx.strokeStyle = '#f0c75e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, -84, r * 0.8, 0.3, Math.PI - 0.3); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -84, r * 0.55, Math.PI + 0.3, Math.PI * 2 - 0.3); ctx.stroke();
  }
  if (v.extra) {
    ctx.fillStyle = '#e88ca0';
    for (const [x, y] of [[-22, -70], [20, -96], [4, -116], [-8, -58]]) {
      ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
    }
  }
}

export function paintPottedMonstera(ctx, wing, v) {
  groundShadow(ctx, 42);
  ctx.fillStyle = v.alt ? '#3e6e8a' : '#c96a45';
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-22, -40); ctx.lineTo(22, -40); ctx.lineTo(30, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-30, -14, 60, 6);
  const leafCount = v.count ? 4 : 7;
  const big = v.big ? 1.3 : 1;
  for (let i = 0; i < leafCount; i++) {
    const a = -Math.PI / 2 + (i - (leafCount - 1) / 2) * 0.42;
    const len = (58 + (i % 3) * 16) * big;
    const x = Math.cos(a) * len, y = -40 + Math.sin(a) * len;
    ctx.strokeStyle = '#2e5a3a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(x * 0.5, y * 0.8, x, y); ctx.stroke();
    ctx.save(); ctx.translate(x, y); ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = i % 2 ? wing.foliage : '#356e46';
    ctx.beginPath(); ctx.ellipse(0, -16, 15, 24, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(s * 13, -16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(s * 12, -28); ctx.stroke();
    }
    ctx.restore();
  }
  if (v.missing) { /* one leaf gone is the tell itself */ }
}

export function paintFlowerBed(ctx, wing, v) {
  groundShadow(ctx, 58);
  ctx.fillStyle = '#4a3626';
  ctx.beginPath(); ctx.ellipse(0, -4, 62, 18, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6a45'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, -4, 62, 18, 0, 0, Math.PI); ctx.stroke();
  const colors = v.alt ? ['#c9a7e8', '#8ab6e8', '#f2f0e6'] : ['#e88ca0', '#e85a6a', '#f0c75e'];
  const n = v.count ? 7 : 13;
  for (let i = 0; i < n; i++) {
    const x = -52 + (i / Math.max(1, n - 1)) * 104;
    const h = 30 + ((i * 29) % 26);
    ctx.strokeStyle = wing.foliage; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, -6); ctx.quadraticCurveTo(x + 4, -h * 0.6, x, -h); ctx.stroke();
    ctx.fillStyle = colors[i % colors.length];
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * 7, -h - 6 + Math.sin(a) * 7, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#fff3c9';
    ctx.beginPath(); ctx.arc(x, -h - 6, 4, 0, Math.PI * 2); ctx.fill();
  }
  if (v.pattern) {
    ctx.fillStyle = '#f2f0e6';
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-45 + i * 18, -12, 4, 0, Math.PI * 2); ctx.fill(); }
  }
}

export function paintFoxglove(ctx, wing, v) {
  groundShadow(ctx, 34);
  const spikes = v.count ? 2 : 4;
  for (let i = 0; i < spikes; i++) {
    const x = (i - (spikes - 1) / 2) * 24;
    const h = 96 + ((i * 31) % 30);
    ctx.strokeStyle = wing.foliage; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + 5, -h * 0.6, x, -h); ctx.stroke();
    const bell = v.alt ? '#8ab6e8' : '#d87ab0';
    for (let b = 0; b < 7; b++) {
      const y = -h + 12 + b * 13, s = 1 - b * 0.07;
      ctx.fillStyle = bell;
      ctx.beginPath();
      ctx.moveTo(x - 9 * s, y); ctx.quadraticCurveTo(x, y - 12 * s, x + 9 * s, y);
      ctx.quadraticCurveTo(x, y + 7 * s, x - 9 * s, y);
      ctx.fill();
    }
    if (v.extra && i === 0) {
      ctx.fillStyle = '#f0c75e';
      ctx.beginPath(); ctx.arc(x + 16, -h - 8, 7, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (v.missing) { /* shorter stand is drawn by count of spikes above */ }
}

export function paintMushroomCluster(ctx, wing, v) {
  groundShadow(ctx, 44);
  const caps = v.alt ? '#5a7dc9' : '#c65a4a';
  const n = v.count ? 3 : 6;
  const big = v.big ? 1.35 : 1;
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * 22;
    const h = (26 + ((i * 23) % 30)) * big;
    const w = (16 + ((i * 17) % 12)) * big;
    ctx.fillStyle = '#efe3cc';
    ctx.beginPath(); ctx.moveTo(x - 6, 0); ctx.lineTo(x - 4, -h); ctx.lineTo(x + 4, -h); ctx.lineTo(x + 6, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = caps;
    ctx.beginPath(); ctx.arc(x, -h, w, Math.PI, 0); ctx.closePath(); ctx.fill();
    if (v.pattern) {
      ctx.strokeStyle = '#f7ead0'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, -h, w * 0.65, Math.PI + 0.4, -0.4); ctx.stroke();
    } else {
      ctx.fillStyle = '#f7ead0';
      for (const [dx, dy] of [[-w * 0.4, -6], [w * 0.3, -10], [0, -3]]) {
        ctx.beginPath(); ctx.arc(x + dx, -h + dy, 3.4, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  void wing;
}

export function paintReeds(ctx, wing, v) {
  groundShadow(ctx, 50);
  ctx.fillStyle = 'rgba(70,130,160,0.5)';
  ctx.beginPath(); ctx.ellipse(0, -2, 64, 13, 0, 0, Math.PI * 2); ctx.fill();
  const n = v.count ? 6 : 11;
  for (let i = 0; i < n; i++) {
    const x = -52 + (i / Math.max(1, n - 1)) * 104;
    const h = 74 + ((i * 27) % 44);
    ctx.strokeStyle = v.alt ? '#7d9a4a' : wing.foliage; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + 7, -h * 0.6, x + 3, -h); ctx.stroke();
    if (i % 3 === 0 && !v.missing) {
      ctx.fillStyle = '#7a5230';
      ctx.beginPath(); ctx.ellipse(x + 3, -h - 8, 6, 15, 0.1, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (v.extra) {
    ctx.fillStyle = '#f2f0e6';
    ctx.beginPath(); ctx.ellipse(34, -34, 16, 10, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(48, -42, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a34b';
    ctx.beginPath(); ctx.moveTo(54, -42); ctx.lineTo(66, -39); ctx.lineTo(54, -36); ctx.closePath(); ctx.fill();
  }
}

export function paintHangingPlanter(ctx, wing, v) {
  ctx.strokeStyle = '#d8c9a8'; ctx.lineWidth = 2.5;
  for (const dx of [-26, 0, 26]) {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(dx, 58); ctx.stroke();
  }
  ctx.fillStyle = v.alt ? '#3e6e8a' : '#b06a45';
  ctx.beginPath(); ctx.moveTo(-36, 58); ctx.lineTo(-26, 92); ctx.lineTo(26, 92); ctx.lineTo(36, 58); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a4f32'; ctx.fillRect(-39, 52, 78, 10);
  const blooms = v.count ? 3 : 7;
  for (let i = 0; i < blooms; i++) {
    const x = -30 + (i / Math.max(1, blooms - 1)) * 60;
    ctx.strokeStyle = wing.foliage; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, 54); ctx.quadraticCurveTo(x - 6, 30, x, 18); ctx.stroke();
    ctx.fillStyle = ['#e88ca0', '#f0c75e', '#c9a7e8'][i % 3];
    ctx.beginPath(); ctx.arc(x, 14, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c9';
    ctx.beginPath(); ctx.arc(x, 14, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  // Trailing vines over the rim.
  ctx.strokeStyle = wing.foliage; ctx.lineWidth = 3;
  for (const dx of [-30, -12, 14, 30]) {
    ctx.beginPath(); ctx.moveTo(dx, 60);
    ctx.quadraticCurveTo(dx + 8, 88, dx + 2, 112); ctx.stroke();
    ctx.fillStyle = wing.foliage;
    ctx.beginPath(); ctx.ellipse(dx + 4, 96, 7, 11, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  if (v.extra) {
    ctx.fillStyle = '#f0c75e';
    ctx.beginPath(); ctx.arc(0, 34, 10, 0, Math.PI * 2); ctx.fill();
  }
}
