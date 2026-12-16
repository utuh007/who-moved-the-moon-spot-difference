// input.js — mouse and keyboard, mapped into the 1280x720 stage.
import { LAYOUT } from './renderer.js';
import { BUTTONS } from './hud.js';

export function stagePoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}

export function panelAt(point) {
  for (const side of ['left', 'right']) {
    const p = LAYOUT[side];
    if (point.x >= p.x && point.x <= p.x + p.w && point.y >= p.y && point.y <= p.y + p.h) {
      return { side, x: point.x - p.x, y: point.y - p.y };
    }
  }
  return null;
}

export function buttonAt(point) {
  return BUTTONS.find((b) => point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h) || null;
}

export function attachInput(canvas, handlers) {
  canvas.addEventListener('pointerdown', (event) => {
    const point = stagePoint(canvas, event);
    handlers.onPointer(point, panelAt(point), buttonAt(point));
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = stagePoint(canvas, event);
    handlers.onMove(point, panelAt(point));
  });
  canvas.addEventListener('pointerleave', () => handlers.onMove(null, null));
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (['h', 'l', 'p', 'm', 'r', 'z', 'd', 'enter', ' '].includes(key)) {
      event.preventDefault();
      handlers.onKey(key === ' ' ? 'enter' : key);
    }
  });
}
