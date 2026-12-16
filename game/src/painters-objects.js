// painters-objects.js — statues, hives, boats, cages and garden clutter.
import { groundShadow } from './painters-plants.js';
import { roundRect } from './painters-backdrop.js';

export function paintOwlStatue(ctx, wing, v) {
  groundShadow(ctx, 38);
  ctx.fillStyle = wing.stone;
  ctx.fillRect(-30, -26, 60, 26);
  ctx.fillRect(-22, -44, 44, 20);
  ctx.save(); ctx.translate(0, -44); if (v.flip) ctx.scale(-1, 1);
  const body = v.alt ? '#8a6a9e' : '#7a8a99';
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, -44, 34, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -88, 30, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-28, -104); ctx.lineTo(-18, -126); ctx.lineTo(-6, -108); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(28, -104); ctx.lineTo(18, -126); ctx.lineTo(6, -108); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(0, -38, 20, 30, 0, 0, Math.PI * 2); ctx.fill();
  for (const dx of [-13, 13]) {
    ctx.fillStyle = '#fdf6d8';
    ctx.beginPath(); ctx.arc(dx, -90, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22304a';
    ctx.beginPath(); ctx.arc(dx + 3, -90, 5.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#e8a34b';
  ctx.beginPath(); ctx.moveTo(-6, -78); ctx.lineTo(6, -78); ctx.lineTo(0, -68); ctx.closePath(); ctx.fill();
  if (v.extra) { // a tiny scarf round its neck
    ctx.strokeStyle = '#c65a4a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -66, 24, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, -52); ctx.lineTo(26, -26); ctx.stroke();
  }
  if (v.missing) {
    ctx.fillStyle = body; ctx.fillRect(-30, -128, 24, 24);
  }
  ctx.restore();
}

export function paintCrates(ctx, wing, v) {
  groundShadow(ctx, 52);
  const box = (x, y, s, c) => {
    ctx.fillStyle = c; roundRect(ctx, x - s / 2, y - s, s, s, 4); ctx.fill();
    ctx.strokeStyle = 'rgba(70,45,25,0.65)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - s / 2, y - s); ctx.lineTo(x + s / 2, y);
    ctx.moveTo(x + s / 2, y - s); ctx.lineTo(x - s / 2, y);
    ctx.stroke();
  };
  box(-30, 0, 58, '#a87d4d');
  box(30, 0, 58, v.alt ? '#5a8a7d' : '#96703f');
  if (!v.count) box(0, -56, 50, '#b08a55');
  if (v.pattern) {
    ctx.fillStyle = '#f2e8d0';
    ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('★', 30, -26);
  }
  if (v.extra) {
    ctx.fillStyle = '#e87d4b';
    for (const dx of [-16, 0, 16]) { ctx.beginPath(); ctx.arc(dx, -112, 10, 0, Math.PI * 2); ctx.fill(); }
  }
  void wing;
}

export function paintBarrel(ctx, wing, v) {
  groundShadow(ctx, 38);
  ctx.fillStyle = v.alt ? '#5a7d8a' : '#8a5f38';
  ctx.beginPath();
  ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-40, -44, -28, -88);
  ctx.lineTo(28, -88); ctx.quadraticCurveTo(40, -44, 30, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#6e4a2a';
  ctx.beginPath(); ctx.ellipse(0, -88, 28, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(50,35,20,0.55)'; ctx.lineWidth = 3;
  for (const dx of [-18, 0, 18]) {
    ctx.beginPath(); ctx.moveTo(dx, -86); ctx.quadraticCurveTo(dx * 1.25, -44, dx, -2); ctx.stroke();
  }
  ctx.fillStyle = '#3a3f4a';
  ctx.fillRect(-36, -70, 72, 8); ctx.fillRect(-37, -26, 74, 8);
  if (v.pattern) {
    ctx.fillStyle = '#f0c75e';
    for (let x = -24; x <= 24; x += 16) { ctx.beginPath(); ctx.arc(x, -48, 4.5, 0, Math.PI * 2); ctx.fill(); }
  }
  if (v.extra) {
    ctx.fillStyle = wing.foliage;
    leavesOnBarrel(ctx);
  }
  if (v.missing) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-36, -70, 72, 8); }
}
function leavesOnBarrel(ctx) {
  for (const [x, y] of [[-14, -96], [8, -102], [24, -92]]) {
    ctx.beginPath(); ctx.ellipse(x, y, 12, 7, 0.5, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintBeehive(ctx, wing, v) {
  groundShadow(ctx, 42);
  ctx.fillStyle = '#6e5230'; ctx.fillRect(-34, -14, 10, 14); ctx.fillRect(24, -14, 10, 14);
  const tiers = v.count ? 3 : 4;
  const colors = v.pattern ? ['#e8b34b', '#f2e8d0', '#e8b34b', '#f2e8d0'] : ['#e0a83e', '#d89a34', '#e0a83e', '#d89a34'];
  for (let i = 0; i < tiers; i++) {
    const w = 76 - i * 9, y = -14 - i * 24;
    ctx.fillStyle = v.alt && i === 1 ? '#7db3c9' : colors[i];
    roundRect(ctx, -w / 2, y - 24, w, 24, 9); ctx.fill();
    ctx.strokeStyle = 'rgba(110,75,30,0.5)'; ctx.lineWidth = 2.4; ctx.stroke();
  }
  const topY = -14 - tiers * 24;
  ctx.fillStyle = '#8a5f38';
  ctx.beginPath(); ctx.moveTo(-34, topY); ctx.lineTo(0, topY - 30); ctx.lineTo(34, topY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#4a3626';
  ctx.beginPath(); ctx.ellipse(0, -26, 13, 7, 0, 0, Math.PI * 2); ctx.fill();
  const bees = v.extra ? 7 : 3;
  for (let i = 0; i < bees; i++) {
    const x = -52 + i * 17, y = -70 - ((i * 23) % 44);
    ctx.fillStyle = '#f0c75e';
    ctx.beginPath(); ctx.ellipse(x, y, 7, 5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#31405a'; ctx.fillRect(x - 2, y - 5, 3.4, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.ellipse(x - 2, y - 8, 6, 3.4, -0.5, 0, Math.PI * 2); ctx.fill();
  }
  void wing;
}

export function paintWheelbarrow(ctx, wing, v) {
  groundShadow(ctx, 56);
  ctx.save(); if (v.flip) ctx.scale(-1, 1);
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(18, -34); ctx.lineTo(66, -52); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-6, -30); ctx.lineTo(-24, 0); ctx.stroke();
  ctx.fillStyle = '#31405a';
  ctx.beginPath(); ctx.arc(-38, -14, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9d2dc';
  ctx.beginPath(); ctx.arc(-38, -14, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = v.alt ? '#c65a4a' : '#4a7d5a';
  ctx.beginPath();
  ctx.moveTo(-58, -72); ctx.lineTo(52, -72); ctx.lineTo(34, -32); ctx.lineTo(-40, -32);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(-58, -72, 110, 9);
  const load = v.count ? 3 : 6;
  for (let i = 0; i < load; i++) {
    const x = -42 + i * 17, y = -80 - ((i * 19) % 16);
    ctx.fillStyle = ['#e87d4b', '#f0c75e', '#e88ca0'][i % 3];
    ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = wing.foliage; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y - 10); ctx.lineTo(x + 4, y - 18); ctx.stroke();
  }
  if (v.extra) {
    ctx.fillStyle = '#f2f0e6';
    ctx.beginPath(); ctx.ellipse(8, -104, 15, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-4, -112, 7, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function paintBoat(ctx, wing, v) {
  groundShadow(ctx, 66);
  ctx.fillStyle = 'rgba(70,130,160,0.55)';
  ctx.beginPath(); ctx.ellipse(0, -2, 78, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = v.alt ? '#3e7da8' : '#a85438';
  ctx.beginPath();
  ctx.moveTo(-72, -52); ctx.lineTo(72, -52); ctx.lineTo(48, -14); ctx.lineTo(-48, -14);
  ctx.closePath(); ctx.fill();
  if (v.pattern) {
    ctx.fillStyle = '#f2e8d0'; ctx.fillRect(-72, -52, 144, 10);
    ctx.fillStyle = '#31405a';
    for (let x = -56; x <= 56; x += 28) ctx.fillRect(x, -52, 12, 10);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-72, -52, 144, 8);
  }
  ctx.fillStyle = '#6e5230'; ctx.fillRect(-4, -138, 8, 88);
  if (!v.missing) {
    ctx.fillStyle = '#f2e8d0';
    ctx.beginPath(); ctx.moveTo(6, -134); ctx.lineTo(6, -62); ctx.lineTo(56, -62); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(200,180,150,0.6)';
    ctx.beginPath(); ctx.moveTo(-6, -126); ctx.lineTo(-6, -66); ctx.lineTo(-42, -66); ctx.closePath(); ctx.fill();
  }
  const flag = v.lit ? '#31405a' : '#c65a4a';
  ctx.fillStyle = flag;
  ctx.beginPath(); ctx.moveTo(4, -138); ctx.lineTo(34, -130); ctx.lineTo(4, -120); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a6a45'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, -48); ctx.lineTo(-58, -16); ctx.stroke();
  void wing;
}

export function paintWateringCan(ctx, wing, v) {
  groundShadow(ctx, 40);
  ctx.save(); if (v.flip) ctx.scale(-1, 1);
  const s = v.big ? 1.28 : 1;
  ctx.scale(s, s);
  const body = v.alt ? '#c65a4a' : '#4a8a7d';
  ctx.fillStyle = body;
  roundRect(ctx, -30, -58, 60, 58, 10); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-30, -58, 60, 10);
  ctx.strokeStyle = body; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-28, -44); ctx.lineTo(-62, -72); ctx.stroke();
  ctx.fillStyle = '#31405a';
  ctx.beginPath(); ctx.ellipse(-66, -76, 13, 8, -0.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = body; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(38, -34, 20, -1.2, 1.2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -62, 20, Math.PI, 0); ctx.stroke();
  if (!v.missing) {
    ctx.fillStyle = '#f0c75e';
    ctx.beginPath(); ctx.arc(0, -30, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(5, -34, 9, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  void wing;
}

export function paintLilyPond(ctx, wing, v) {
  groundShadow(ctx, 62);
  ctx.fillStyle = '#3a7da8';
  ctx.beginPath(); ctx.ellipse(0, -10, 72, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.beginPath(); ctx.ellipse(-24, -16, 28, 7, -0.08, 0, Math.PI * 2); ctx.fill();
  const pads = v.count ? 3 : 6;
  for (let i = 0; i < pads; i++) {
    const x = -52 + i * 21, y = -14 + ((i * 13) % 14);
    ctx.fillStyle = v.alt && i === 2 ? '#7d5aa8' : wing.foliage;
    ctx.beginPath(); ctx.ellipse(x, y, 16, 8, 0.2, 0.4, Math.PI * 2 - 0.4); ctx.closePath(); ctx.fill();
  }
  if (!v.missing) {
    ctx.fillStyle = '#e88ca0';
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      ctx.beginPath(); ctx.ellipse(18 + Math.cos(a) * 9, -30 + Math.sin(a) * 5, 8, 5, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#f0c75e';
    ctx.beginPath(); ctx.arc(18, -30, 5, 0, Math.PI * 2); ctx.fill();
  }
  if (v.extra) {
    ctx.fillStyle = '#5d9a62';
    ctx.beginPath(); ctx.ellipse(-38, -26, 13, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-46, -36, 7, 0, Math.PI * 2); ctx.arc(-30, -36, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#22304a';
    ctx.beginPath(); ctx.arc(-46, -37, 3, 0, Math.PI * 2); ctx.arc(-30, -37, 3, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintPumpkinStack(ctx, wing, v) {
  groundShadow(ctx, 48);
  const pumpkin = (x, y, r, c) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.82, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(140,70,25,0.55)'; ctx.lineWidth = 3;
    for (const f of [-0.55, 0, 0.55]) {
      ctx.beginPath(); ctx.ellipse(x + f * r, y, r * 0.42, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.strokeStyle = '#4a6e3a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - r * 0.8); ctx.quadraticCurveTo(x + 4, y - r - 8, x + 10, y - r - 10); ctx.stroke();
  };
  const big = v.big ? 1.3 : 1;
  pumpkin(-30, -26, 30 * big, '#e87d2e');
  pumpkin(30, -24, 27, v.alt ? '#e8e0cc' : '#d96f26');
  if (!v.count) pumpkin(0, -72, 25, '#f08c3a');
  if (v.pattern) {
    ctx.fillStyle = '#31405a';
    ctx.beginPath(); ctx.arc(-38, -32, 4, 0, Math.PI * 2); ctx.arc(-22, -32, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(-30, -20, 9, 0.2, Math.PI - 0.2); ctx.stroke();
  }
  void wing;
}

export function paintBirdcage(ctx, wing, v) {
  ctx.strokeStyle = '#d8c9a8'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 26); ctx.stroke();
  ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(0, 34, 9, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = v.alt ? '#7db3c9' : '#c9a24b';
  ctx.beginPath(); ctx.ellipse(0, 118, 40, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = v.alt ? '#5a8aa8' : '#b08a3e'; ctx.lineWidth = 3.4;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 11, 118);
    ctx.quadraticCurveTo(i * 13, 66, i * 4, 42);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(0, 84, 38, 10, 0, 0, Math.PI * 2); ctx.stroke();
  // Perch and bird.
  ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-30, 96); ctx.lineTo(30, 96); ctx.stroke();
  if (!v.missing) {
    ctx.fillStyle = v.alt ? '#e88ca0' : '#4a8ac9';
    ctx.beginPath(); ctx.ellipse(-4, 80, 17, 13, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(10, 68, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a34b';
    ctx.beginPath(); ctx.moveTo(19, 68); ctx.lineTo(30, 71); ctx.lineTo(19, 75); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#22304a';
    ctx.beginPath(); ctx.arc(12, 66, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#356e9e'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-18, 86); ctx.lineTo(-34, 102); ctx.stroke();
  }
  if (v.open) {
    ctx.strokeStyle = '#8a6a2e'; ctx.lineWidth = 4;
    ctx.strokeRect(26, 66, 30, 44);
    ctx.fillStyle = '#4a8ac9';
    ctx.beginPath(); ctx.ellipse(66, 52, 13, 9, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(77, 44, 7.5, 0, Math.PI * 2); ctx.fill();
  }
  if (v.extra) {
    ctx.fillStyle = '#c65a4a';
    ctx.beginPath(); ctx.arc(-24, 108, 8, 0, Math.PI * 2); ctx.fill();
  }
  void wing;
}

export function paintLanternString(ctx, wing, v) {
  ctx.strokeStyle = 'rgba(240,230,210,0.8)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-92, 6); ctx.quadraticCurveTo(0, 44, 92, 6); ctx.stroke();
  const n = v.count ? 4 : 7;
  const lit = !v.lit;
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    const x = -92 + t * 184;
    const y = 6 + Math.sin(t * Math.PI) * 34;
    ctx.strokeStyle = 'rgba(240,230,210,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 12); ctx.stroke();
    if (lit) {
      const glow = ctx.createRadialGradient(x, y + 26, 2, x, y + 26, 30);
      glow.addColorStop(0, 'rgba(255,214,120,0.55)');
      glow.addColorStop(1, 'rgba(255,214,120,0)');
      ctx.fillStyle = glow; ctx.fillRect(x - 30, y - 4, 60, 60);
    }
    ctx.fillStyle = v.alt && i % 2 ? '#e88ca0' : (lit ? '#ffd678' : '#5a6a7a');
    ctx.beginPath(); ctx.ellipse(x, y + 26, 13, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(140,100,40,0.6)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, y + 26, 6, 16, 0, 0, Math.PI * 2); ctx.stroke();
  }
  if (v.missing) {
    ctx.fillStyle = 'rgba(20,28,52,0.85)';
    ctx.beginPath(); ctx.ellipse(0, 66, 15, 18, 0, 0, Math.PI * 2); ctx.fill();
  }
  void wing;
}
