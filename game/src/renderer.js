// renderer.js — twin panels, gold tell-rings, particles, moonbeam and loupe.
import { drawBackdrop, drawFiller, PANEL_W, PANEL_H, roundRect } from './painters-backdrop.js';
import * as plants from './painters-plants.js';
import * as structures from './painters-structures.js';
import * as objects from './painters-objects.js';

export const LAYOUT = {
  left: { x: 16, y: 66, w: PANEL_W, h: PANEL_H },
  right: { x: 652, y: 66, w: PANEL_W, h: PANEL_H },
  topBar: { x: 0, y: 0, w: 1280, h: 58 },
  caseStrip: { x: 16, y: 604, w: 1248, h: 104 },
};

const PAINTERS = {
  smallTree: plants.paintSmallTree, topiary: plants.paintTopiary,
  pottedMonstera: plants.paintPottedMonstera, flowerBed: plants.paintFlowerBed,
  foxglove: plants.paintFoxglove, mushroomCluster: plants.paintMushroomCluster,
  reeds: plants.paintReeds, hangingPlanter: plants.paintHangingPlanter,
  telescope: structures.paintTelescope, globe: structures.paintGlobe,
  easelChart: structures.paintEaselChart, fountain: structures.paintFountain,
  bench: structures.paintBench, sundial: structures.paintSundial,
  clockPost: structures.paintClockPost, signpost: structures.paintSignpost,
  lanternPost: structures.paintLanternPost, stoneLantern: structures.paintStoneLantern,
  owlStatue: objects.paintOwlStatue, crates: objects.paintCrates,
  barrel: objects.paintBarrel, beehive: objects.paintBeehive,
  wheelbarrow: objects.paintWheelbarrow, boat: objects.paintBoat,
  wateringCan: objects.paintWateringCan, lilyPond: objects.paintLilyPond,
  pumpkinStack: objects.paintPumpkinStack, birdcage: objects.paintBirdcage,
  lanternString: objects.paintLanternString,
};

export function paintPanel(scene, side, dawn = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = PANEL_W; canvas.height = PANEL_H;
  const ctx = canvas.getContext('2d');
  drawBackdrop(ctx, scene, dawn);
  const zoneOrder = { back: 0, hanging: 1, mid: 2, front: 3 };
  const props = [...scene.props].sort((a, b) => zoneOrder[a.zone] - zoneOrder[b.zone] || a.y - b.y);
  let fillerDrawn = false;
  for (const prop of props) {
    if (!fillerDrawn && prop.zone === 'mid') {
      for (const f of scene.fillers) drawFiller(ctx, f, scene.wing);
      fillerDrawn = true;
    }
    ctx.save();
    ctx.translate(prop.x, prop.y);
    ctx.scale(prop.s, prop.s);
    const variant = side === 'right' ? prop.variant : {};
    PAINTERS[prop.type](ctx, scene.wing, variant, prop.seed);
    ctx.restore();
  }
  if (!fillerDrawn) for (const f of scene.fillers) drawFiller(ctx, f, scene.wing);
  return canvas;
}

export function drawPanelFrame(ctx, panel, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  ctx.strokeStyle = '#2a2118'; ctx.lineWidth = 7;
  roundRect(ctx, panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6, 16);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(232,179,75,0.75)'; ctx.lineWidth = 2.4;
  roundRect(ctx, panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6, 16); ctx.stroke();
  ctx.fillStyle = 'rgba(16,20,44,0.82)';
  roundRect(ctx, panel.x + 12, panel.y + 10, 118, 30, 15); ctx.fill();
  ctx.fillStyle = '#f7ead0';
  ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(label, panel.x + 71, panel.y + 31);
}

export function drawTellRings(ctx, scene, panel, now) {
  let n = 0;
  for (const tell of scene.tells) {
    if (!tell.found) continue;
    n++;
    const x = panel.x + tell.x, y = panel.y + tell.y;
    const pulse = 1 + Math.sin(now / 320 + n) * 0.05;
    ctx.save(); ctx.translate(x, y); ctx.scale(pulse, pulse);
    ctx.strokeStyle = '#ffd678'; ctx.lineWidth = 5;
    ctx.shadowColor = 'rgba(255,190,80,0.9)'; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#c65a4a';
    ctx.beginPath(); ctx.arc(24, -24, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fdf6d8'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = '#fdf6d8';
    ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(String(n), 24, -18);
    ctx.restore();
  }
}

export function makeParticles(x, y, color = '#ffd678') {
  return Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2;
    const speed = 60 + (i % 5) * 34;
    return {
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 60,
      life: 0, ttl: 0.75 + (i % 4) * 0.14, r: 2.4 + (i % 3), color,
    };
  });
}

export function stepParticles(ctx, particles, dt) {
  for (const p of particles) {
    p.life += dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
    const alpha = Math.max(0, 1 - p.life / p.ttl);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  return particles.filter((p) => p.life < p.ttl);
}

export function drawMoonbeamHint(ctx, scene, hint, now) {
  if (!hint) return;
  const age = (now - hint.at) / 1000;
  if (age > 2.6) return;
  const tell = scene.tells[hint.tellId];
  const radius = Math.max(52, 190 - age * 62);
  for (const panel of [LAYOUT.left, LAYOUT.right]) {
    const x = panel.x + tell.x, y = panel.y + tell.y;
    const beam = ctx.createRadialGradient(x, y, 6, x, y, radius);
    beam.addColorStop(0, 'rgba(253,240,190,0.42)');
    beam.addColorStop(0.75, 'rgba(253,240,190,0.14)');
    beam.addColorStop(1, 'rgba(253,240,190,0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,120,0.85)'; ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(x, y, radius * 0.62, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
  }
}

export function drawTwinLoupe(ctx, panels, mouse) {
  if (!mouse) return;
  const R = 78, ZOOM = 2.1;
  for (const [panel, image] of [[LAYOUT.left, panels.left], [LAYOUT.right, panels.right]]) {
    const cx = panel.x + mouse.x, cy = panel.y + mouse.y;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(image,
      mouse.x - R / ZOOM, mouse.y - R / ZOOM, (R * 2) / ZOOM, (R * 2) / ZOOM,
      cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,214,120,0.9)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, R - 6, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#8a6a2e'; ctx.lineWidth = 13; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx + R * 0.72, cy + R * 0.72);
    ctx.lineTo(cx + R * 0.72 + 42, cy + R * 0.72 + 42);
    ctx.stroke();
  }
}

export function drawWrongRipple(ctx, ripple, now) {
  if (!ripple) return;
  const age = (now - ripple.at) / 1000;
  if (age > 0.55) return;
  const panel = ripple.side === 'left' ? LAYOUT.left : LAYOUT.right;
  ctx.strokeStyle = `rgba(232,110,90,${1 - age / 0.55})`;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(panel.x + ripple.x, panel.y + ripple.y, 12 + age * 52, 0, Math.PI * 2); ctx.stroke();
  ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillStyle = `rgba(255,150,130,${1 - age / 0.55})`;
  ctx.fillText('✕', panel.x + ripple.x, panel.y + ripple.y - 22 - age * 26);
}
