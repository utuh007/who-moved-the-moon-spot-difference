// painters-backdrop.js — sky, moon, architecture and terraces for each wing.
export const PANEL_W = 612;
export const PANEL_H = 528;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export { roundRect };

function drawSky(ctx, scene, dawn) {
  const { wing } = scene;
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, wing.sky[0]);
  g.addColorStop(0.55, wing.sky[1]);
  g.addColorStop(1, wing.ground);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
  if (dawn > 0) {
    const dg = ctx.createLinearGradient(0, 180, 0, 380);
    dg.addColorStop(0, 'rgba(255,170,90,0)');
    dg.addColorStop(1, `rgba(255,170,90,${0.35 * dawn})`);
    ctx.fillStyle = dg;
    ctx.fillRect(0, 180, PANEL_W, 200);
  }
  for (const star of scene.stars) {
    ctx.globalAlpha = 0.35 + star.tw * 0.65;
    ctx.fillStyle = '#fdf6d8';
    ctx.beginPath(); ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // The moved moon: big, warm, with a soft halo, top right of both panels.
  const mx = 512, my = 82;
  const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 110);
  halo.addColorStop(0, 'rgba(253,240,190,0.55)');
  halo.addColorStop(1, 'rgba(253,240,190,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(mx - 110, my - 110, 220, 220);
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(mx, my, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(214,190,150,0.5)';
  for (const [cx, cy, cr] of [[-14, -8, 9], [16, 12, 7], [4, -22, 5], [-24, 16, 6]]) {
    ctx.beginPath(); ctx.arc(mx + cx, my + cy, cr, 0, Math.PI * 2); ctx.fill();
  }
}

function silhouette(ctx, scene) {
  const { wing } = scene;
  ctx.fillStyle = 'rgba(14,22,48,0.42)';
  const kind = wing.backdrop;
  if (kind === 'observatory' || kind === 'aviary') {
    ctx.beginPath(); ctx.arc(150, 330, 120, Math.PI, 0); ctx.fill();
    ctx.fillRect(30, 330, 240, 30);
    ctx.beginPath(); ctx.moveTo(330, 360); ctx.lineTo(390, 250); ctx.lineTo(450, 360); ctx.closePath(); ctx.fill();
  } else if (kind === 'boathouse') {
    ctx.fillRect(40, 280, 190, 80);
    ctx.beginPath(); ctx.moveTo(20, 282); ctx.lineTo(135, 216); ctx.lineTo(250, 282); ctx.closePath(); ctx.fill();
    ctx.fillRect(430, 190, 8, 170); ctx.fillRect(500, 220, 8, 140);
    ctx.beginPath(); ctx.moveTo(434, 196); ctx.lineTo(434, 300); ctx.lineTo(492, 300); ctx.closePath();
    ctx.fillStyle = 'rgba(240,230,210,0.35)'; ctx.fill();
  } else if (kind === 'apiary') {
    for (const [x, w, h] of [[20, 120, 110], [160, 90, 150], [380, 130, 96], [520, 80, 140]]) {
      ctx.fillRect(x, 360 - h, w, h);
    }
    ctx.fillStyle = 'rgba(255,205,110,0.75)';
    for (let i = 0; i < 26; i++) {
      const x = 34 + ((i * 83) % 540), y = 258 + ((i * 47) % 84);
      ctx.fillRect(x, y, 9, 12);
    }
  } else {
    // Glasshouse / orangery: great arched panes behind the garden.
    ctx.strokeStyle = 'rgba(190,220,235,0.4)';
    ctx.lineWidth = 5;
    for (let i = 0; i < 5; i++) {
      const x = 36 + i * 122;
      ctx.beginPath();
      ctx.moveTo(x, 360); ctx.lineTo(x, 190);
      ctx.quadraticCurveTo(x + 52, 96, x + 104, 190);
      ctx.lineTo(x + 104, 360);
      ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(10, 250); ctx.lineTo(602, 250); ctx.stroke();
    ctx.fillStyle = 'rgba(160,205,225,0.10)';
    ctx.fillRect(10, 110, 592, 250);
  }
  // Distant tree line.
  ctx.fillStyle = 'rgba(12,26,30,0.65)';
  for (let i = 0; i < 9; i++) {
    const x = 30 + i * 72, r = 34 + ((i * 29) % 22);
    ctx.beginPath(); ctx.arc(x, 352 - r * 0.4, r, 0, Math.PI * 2); ctx.fill();
  }
}

function terraces(ctx, scene) {
  const { wing } = scene;
  const bands = [
    { y: 352, h: 96, c: wing.terrace },
    { y: 444, h: 84, c: wing.ground },
    { y: 524, h: 10, c: wing.ground },
  ];
  ctx.fillStyle = wing.terrace;
  ctx.fillRect(0, 352, PANEL_W, PANEL_H - 352);
  ctx.fillStyle = wing.ground;
  ctx.fillRect(0, 444, PANEL_W, PANEL_H - 444);
  // Stone terrace edges the props stand on.
  for (const y of [352, 444]) {
    ctx.fillStyle = wing.stone;
    ctx.fillRect(0, y - 7, PANEL_W, 9);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, y + 2, PANEL_W, 5);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    for (let x = 8; x < PANEL_W; x += 46) ctx.fillRect(x, y - 7, 3, 9);
  }
  // Winding pale path through the front ground.
  ctx.strokeStyle = 'rgba(232,220,190,0.30)';
  ctx.lineWidth = 34; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(40, 528); ctx.quadraticCurveTo(220, 472, 330, 500);
  ctx.quadraticCurveTo(450, 528, 590, 486);
  ctx.stroke();
  void bands;
}

export function drawBackdrop(ctx, scene, dawn = 0) {
  drawSky(ctx, scene, dawn);
  silhouette(ctx, scene);
  terraces(ctx, scene);
}

export function drawFiller(ctx, filler, wing) {
  const { x, y, s, kind, hue } = filler;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (kind === 'grassTuft' || kind === 'fern') {
    ctx.strokeStyle = wing.foliage; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(i * 4, -12, i * 7, -20 - Math.abs(i) * -2); ctx.stroke();
    }
  } else if (kind === 'smallFlower') {
    ctx.strokeStyle = wing.foliage; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -14); ctx.stroke();
    ctx.fillStyle = ['#e88ca0', '#f0c75e', '#c9a7e8', '#f2f0e6'][Math.floor(hue * 4)];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 5, -16 + Math.sin(a) * 5, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#e8b34b';
    ctx.beginPath(); ctx.arc(0, -16, 3, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'pebble') {
    ctx.fillStyle = 'rgba(200,205,215,0.55)';
    ctx.beginPath(); ctx.ellipse(0, -3, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#e8ddc8'; ctx.fillRect(-2.5, -9, 5, 9);
    ctx.fillStyle = '#c65a4a';
    ctx.beginPath(); ctx.arc(0, -9, 8, Math.PI, 0); ctx.fill();
  }
  ctx.restore();
}
