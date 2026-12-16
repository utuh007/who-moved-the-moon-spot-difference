// painters-structures.js — telescope, fountain, bench, clock and friends.
import { groundShadow } from './painters-plants.js';
import { roundRect } from './painters-backdrop.js';

export function paintTelescope(ctx, wing, v) {
  groundShadow(ctx, 44);
  ctx.save();
  if (v.flip) ctx.scale(-1, 1);
  ctx.strokeStyle = '#6e5230'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const dx of [-34, 0, 34]) {
    ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(dx, 0); ctx.stroke();
  }
  ctx.save(); ctx.translate(0, -72); ctx.rotate(v.tilt ? -0.12 : -0.52);
  const body = v.alt ? '#7d3a5a' : '#b08a3e';
  ctx.fillStyle = body;
  roundRect(ctx, -58, -15, 116, 30, 13); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.fillRect(-58, -15, 116, 8);
  ctx.fillStyle = '#8a6a2e';
  ctx.fillRect(-20, -17, 12, 34); ctx.fillRect(28, -17, 12, 34);
  if (!v.missing) { // glass lens cap end
    ctx.fillStyle = '#bfe0ee';
    ctx.beginPath(); ctx.ellipse(58, 0, 9, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath(); ctx.ellipse(60, -6, 3.4, 6, 0.4, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#4a3626';
    ctx.beginPath(); ctx.ellipse(58, 0, 9, 15, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#5a4632';
  roundRect(ctx, -76, -8, 20, 16, 6); ctx.fill();
  ctx.restore();
  ctx.restore();
  void wing;
}

export function paintGlobe(ctx, wing, v) {
  groundShadow(ctx, 38);
  ctx.fillStyle = '#6e5230'; ctx.fillRect(-5, -44, 10, 44);
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineTo(16, -12); ctx.lineTo(-16, -12); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(0, -88); if (v.flip) ctx.scale(-1, 1);
  ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 48, 0.42, 0, Math.PI * 2); ctx.stroke();
  const sea = v.alt ? '#7d5aa8' : '#3e7da8';
  ctx.fillStyle = sea;
  ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = v.pattern ? '#e8b34b' : '#5d9a62';
  for (const [x, y, r] of [[-16, -14, 15], [14, 6, 18], [-6, 24, 11], [22, -24, 9]]) {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  if (!v.missing) {
    ctx.fillStyle = '#fdf6d8';
    for (const [x, y] of [[-28, 18], [8, -34], [30, 26]]) {
      ctx.beginPath(); ctx.arc(x, y, 3.4, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
  void wing;
}

export function paintEaselChart(ctx, wing, v) {
  groundShadow(ctx, 42);
  ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-8, -118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(8, -118); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 0); ctx.stroke();
  ctx.fillStyle = v.alt ? '#2e4a6e' : '#f2e8d0';
  roundRect(ctx, -44, -128, 88, 92, 6); ctx.fill();
  ctx.strokeStyle = '#a8895a'; ctx.lineWidth = 4; ctx.stroke();
  const ink = v.alt ? '#f7ead0' : '#31497c';
  ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, -82, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -82, 30, 12, 0.5, 0, Math.PI * 2); ctx.stroke();
  const stars = v.count ? 4 : 9;
  ctx.fillStyle = v.pattern ? '#e85a6a' : ink;
  for (let i = 0; i < stars; i++) {
    const a = i * 2.39, d = 8 + (i % 4) * 7;
    ctx.beginPath(); ctx.arc(Math.cos(a) * d, -82 + Math.sin(a) * d, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  if (!v.missing) {
    ctx.fillStyle = '#e8b34b';
    ctx.beginPath(); ctx.arc(28, -116, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = v.alt ? '#2e4a6e' : '#f2e8d0';
    ctx.beginPath(); ctx.arc(33, -119, 8, 0, Math.PI * 2); ctx.fill();
  }
  void wing;
}

export function paintFountain(ctx, wing, v) {
  groundShadow(ctx, 62);
  ctx.fillStyle = wing.stone;
  ctx.beginPath(); ctx.ellipse(0, -12, 66, 20, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a9ec9';
  ctx.beginPath(); ctx.ellipse(0, -16, 56, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath(); ctx.ellipse(-16, -19, 22, 5, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = wing.stone;
  ctx.fillRect(-9, -74, 18, 58);
  ctx.beginPath(); ctx.ellipse(0, -74, 34, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(-5, -104, 10, 30);
  ctx.beginPath(); ctx.arc(0, -112, 11, 0, Math.PI * 2); ctx.fill();
  const jets = v.count ? 3 : 6;
  ctx.strokeStyle = 'rgba(190,230,250,0.9)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  for (let i = 0; i < jets; i++) {
    const dx = (i - (jets - 1) / 2) * 17;
    ctx.beginPath(); ctx.moveTo(0, -118);
    ctx.quadraticCurveTo(dx * 1.4, -128, dx * 2.1, -22);
    ctx.stroke();
  }
  if (v.alt) {
    ctx.fillStyle = '#e88ca0';
    for (const dx of [-38, 30]) { ctx.beginPath(); ctx.ellipse(dx, -17, 11, 5, 0.3, 0, Math.PI * 2); ctx.fill(); }
  }
  if (v.extra) {
    ctx.fillStyle = '#f2f0e6';
    ctx.beginPath(); ctx.ellipse(40, -26, 15, 9, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(53, -34, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a34b';
    ctx.beginPath(); ctx.moveTo(59, -34); ctx.lineTo(70, -31); ctx.lineTo(59, -28); ctx.closePath(); ctx.fill();
  }
  if (v.missing) { /* dry top bowl: jets already fewer via count path */ }
}

export function paintBench(ctx, wing, v) {
  groundShadow(ctx, 58);
  const wood = v.alt ? '#3e6e8a' : '#9a6a42';
  ctx.fillStyle = '#3a3f4a';
  ctx.fillRect(-52, -34, 9, 34); ctx.fillRect(43, -34, 9, 34);
  ctx.fillStyle = wood;
  for (let i = 0; i < 3; i++) { roundRect(ctx, -60, -88 + i * 17, 120, 12, 5); ctx.fill(); }
  roundRect(ctx, -62, -42, 124, 13, 5); ctx.fill();
  if (v.pattern) {
    ctx.fillStyle = '#f2e8d0';
    for (let x = -48; x <= 48; x += 24) ctx.fillRect(x, -42, 10, 13);
  }
  if (v.extra) { // a forgotten book and scarf
    ctx.fillStyle = '#c65a4a'; roundRect(ctx, -34, -56, 30, 13, 3); ctx.fill();
    ctx.fillStyle = '#f2e8d0'; ctx.fillRect(-31, -53, 24, 3);
    ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(30, -44); ctx.quadraticCurveTo(44, -30, 40, -12); ctx.stroke();
  }
  if (v.missing) {
    ctx.fillStyle = wing.ground; ctx.fillRect(-8, -88, 16, 46);
  }
}

export function paintSundial(ctx, wing, v) {
  groundShadow(ctx, 40);
  ctx.fillStyle = wing.stone;
  ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-13, -58); ctx.lineTo(13, -58); ctx.lineTo(22, 0); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.translate(0, -66); ctx.rotate(v.tilt ? 0.16 : 0);
  ctx.fillStyle = v.alt ? '#8ab6e8' : '#e8ddc8';
  ctx.beginPath(); ctx.ellipse(0, 0, 46, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a8895a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#7a5a38'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 9);
    ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 13);
    ctx.stroke();
  }
  if (!v.missing) {
    ctx.fillStyle = '#b08a3e';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(6, -34); ctx.lineTo(22, 0); ctx.closePath(); ctx.fill();
  }
  if (v.pattern) {
    ctx.fillStyle = '#c65a4a';
    ctx.beginPath(); ctx.arc(-28, 2, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(28, 2, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function paintClockPost(ctx, wing, v) {
  groundShadow(ctx, 30);
  ctx.fillStyle = '#31405a'; ctx.fillRect(-6, -96, 12, 96);
  ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(22, 0); ctx.lineTo(12, -14); ctx.lineTo(-12, -14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = v.alt ? '#7d3a5a' : '#31405a';
  ctx.beginPath(); ctx.arc(0, -122, 38, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = v.lit ? '#ffe9b0' : '#f2e8d0';
  ctx.beginPath(); ctx.arc(0, -122, 31, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#31405a';
  const marks = v.count ? 4 : 12;
  for (let i = 0; i < marks; i++) {
    const a = (i / marks) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(Math.cos(a) * 25, -122 + Math.sin(a) * 25, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#31405a'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  const hourA = v.tilt ? 2.2 : -1.1;
  ctx.beginPath(); ctx.moveTo(0, -122);
  ctx.lineTo(Math.cos(hourA) * 17, -122 + Math.sin(hourA) * 17); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -122); ctx.lineTo(6, -144); ctx.stroke();
  ctx.fillStyle = '#c65a4a';
  ctx.beginPath(); ctx.arc(0, -122, 4.5, 0, Math.PI * 2); ctx.fill();
  void wing;
}

export function paintSignpost(ctx, wing, v) {
  groundShadow(ctx, 30);
  ctx.save(); if (v.flip) ctx.scale(-1, 1);
  ctx.fillStyle = '#6e5230'; ctx.fillRect(-5, -122, 10, 122);
  const boards = v.count ? 2 : 3;
  const labels = ['MOON', 'STARS', 'DAWN'];
  for (let i = 0; i < boards; i++) {
    const y = -122 + i * 30;
    const dir = i % 2 ? -1 : 1;
    ctx.save(); ctx.translate(0, y); ctx.rotate(v.tilt && i === 0 ? 0.14 : 0);
    ctx.fillStyle = v.alt && i === 1 ? '#3e7da8' : '#a87d4d';
    ctx.beginPath();
    ctx.moveTo(-8 * dir, -11); ctx.lineTo(52 * dir, -11); ctx.lineTo(66 * dir, 0);
    ctx.lineTo(52 * dir, 11); ctx.lineTo(-8 * dir, 11); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fdf6d8';
    ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(labels[i], 24 * dir, 5);
    ctx.restore();
  }
  ctx.fillStyle = '#e8b34b';
  ctx.beginPath(); ctx.arc(0, -132, 8, 0, Math.PI * 2); ctx.fill();
  if (v.extra) { // a magpie has claimed the top of the post
    ctx.fillStyle = '#31405a';
    ctx.beginPath(); ctx.ellipse(16, -140, 15, 10, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(29, -148, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2f0e6';
    ctx.beginPath(); ctx.ellipse(14, -138, 8, 5, -0.25, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8a34b';
    ctx.beginPath(); ctx.moveTo(36, -148); ctx.lineTo(47, -145); ctx.lineTo(36, -142); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  void wing;
}

export function paintLanternPost(ctx, wing, v) {
  groundShadow(ctx, 28);
  ctx.fillStyle = '#2e3a4a'; ctx.fillRect(-5, -104, 10, 104);
  ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(10, -12); ctx.lineTo(-10, -12); ctx.closePath(); ctx.fill();
  const lit = !v.lit;
  if (lit) {
    const glow = ctx.createRadialGradient(0, -128, 4, 0, -128, 64);
    glow.addColorStop(0, 'rgba(255,214,120,0.65)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow; ctx.fillRect(-64, -192, 128, 128);
  }
  ctx.fillStyle = '#2e3a4a';
  ctx.beginPath(); ctx.moveTo(-24, -146); ctx.lineTo(0, -168); ctx.lineTo(24, -146); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? '#ffd678' : '#5a6a7a';
  roundRect(ctx, -17, -146, 34, 40, 5); ctx.fill();
  ctx.strokeStyle = '#2e3a4a'; ctx.lineWidth = 3.4; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -146); ctx.lineTo(0, -106); ctx.stroke();
  if (v.alt) {
    ctx.fillStyle = '#e88ca0'; ctx.fillRect(-17, -146, 34, 9);
  }
  if (v.count) {
    ctx.fillStyle = '#ffd678';
    ctx.beginPath(); ctx.arc(30, -96, 9, 0, Math.PI * 2); ctx.fill();
  }
  if (v.missing) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-17, -126, 34, 20); }
  void wing;
}

export function paintStoneLantern(ctx, wing, v) {
  groundShadow(ctx, 36);
  ctx.fillStyle = wing.stone;
  ctx.fillRect(-24, -12, 48, 12);
  ctx.fillRect(-8, -52, 16, 42);
  ctx.fillRect(-26, -62, 52, 11);
  const lit = !v.lit;
  if (lit) {
    const glow = ctx.createRadialGradient(0, -82, 4, 0, -82, 56);
    glow.addColorStop(0, 'rgba(255,214,120,0.6)');
    glow.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = glow; ctx.fillRect(-56, -138, 112, 112);
  }
  ctx.fillStyle = wing.stone;
  roundRect(ctx, -21, -102, 42, 40, 5); ctx.fill();
  ctx.fillStyle = lit ? '#ffd678' : '#46525e';
  roundRect(ctx, -13, -95, 26, 26, 4); ctx.fill();
  if (v.pattern) {
    ctx.fillStyle = '#31405a'; ctx.fillRect(-13, -84, 26, 4); ctx.fillRect(-2, -95, 4, 26);
  }
  ctx.fillStyle = v.alt ? '#7d3a5a' : wing.stone;
  ctx.beginPath(); ctx.moveTo(-34, -102); ctx.lineTo(0, -130); ctx.lineTo(34, -102); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -134, 7, 0, Math.PI * 2); ctx.fill();
  if (v.missing) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-13, -82, 26, 13); }
}
