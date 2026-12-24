/**
 * Full-viewport experimental pixel trail effect.
 * Renders pure-white rounded chunks on a fixed <canvas class="pixel-trail">
 * only while the cursor is moving:
 *  - The 3 nearest pixels to the cursor are clearly highlighted and persist
 *    all the way through the trail fade.
 *  - A wider field of barely-visible chunks surrounds the moving cursor.
 * Once the cursor stops, every chunk fades out completely (0% idle CPU).
 */

interface PixelCell {
  col: number;
  row: number;
  life: number;
  maxLife: number;
  peakAlpha: number;
}

const PIXEL_SIZE = 16;
const PIXEL_GAP = 2;
const CORNER_RADIUS = 4.5;
const CHUNK_COLOR = '#ffffff';

// Clearly highlighted core trail (nearest 3 pixels to the cursor).
const CORE_ALPHAS = [0.52, 0.36, 0.24] as const;
const CORE_LIFETIMES = [340, 300, 260] as const;

// Wide, dense field of barely-visible chunks around the moving cursor.
const HALO_RADIUS_CELLS = 5;
const HALO_RADIUS_SQ = HALO_RADIUS_CELLS * HALO_RADIUS_CELLS;
const HALO_MAX_ALPHA = 0.065;
const HALO_LIFETIME_MS = 230;

const BURST_LIFETIME_MS = 300;
const MAX_ACTIVE_CELLS = 1800;

function cellHash(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function drawRoundedChunk(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  radius: number
) {
  const r = Math.min(radius, size / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, size, size, r);
  } else {
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + size - r, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + r);
    ctx.lineTo(x + size, y + size - r);
    ctx.quadraticCurveTo(x + size, y + size, x + size - r, y + size);
    ctx.lineTo(x + r, y + size);
    ctx.quadraticCurveTo(x, y + size, x, y + size - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
  ctx.fill();
}

function initPixelTrail() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (reducedMotion || !finePointer) return;

  const canvas = document.querySelector<HTMLCanvasElement>('.pixel-trail');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const cells = new Map<string, PixelCell>();
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let lastTime = 0;
  let prevX: number | null = null;
  let prevY: number | null = null;

  const drawSize = PIXEL_SIZE - PIXEL_GAP;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const activateCell = (
    col: number,
    row: number,
    lifetime: number,
    peakAlpha: number
  ) => {
    if (col < 0 || row < 0) return;
    if (col * PIXEL_SIZE > width || row * PIXEL_SIZE > height) return;

    const key = `${col},${row}`;
    const existing = cells.get(key);
    if (existing) {
      // Only overwrite a cell if the incoming stamp is at least as bright as
      // the cell's current faded opacity, so faint halo passes never resurrect
      // a fading core trail cell to full brightness.
      const progress = existing.life / existing.maxLife;
      const currentAlpha = progress * progress * existing.peakAlpha;
      if (peakAlpha >= currentAlpha) {
        existing.peakAlpha = peakAlpha;
        existing.life = lifetime;
        existing.maxLife = lifetime;
      }
      return;
    }

    if (cells.size >= MAX_ACTIVE_CELLS) {
      const oldestKey = cells.keys().next().value;
      if (oldestKey !== undefined) cells.delete(oldestKey);
    }

    cells.set(key, {
      col,
      row,
      life: lifetime,
      maxLife: lifetime,
      peakAlpha,
    });
  };

  const stampCore = (x: number, y: number) => {
    const fx = x / PIXEL_SIZE;
    const fy = y / PIXEL_SIZE;
    const centerCol = Math.floor(fx);
    const centerRow = Math.floor(fy);

    // Pick the 3 cells whose centers are closest to the exact pointer position.
    const candidates: Array<{ col: number; row: number; distSq: number }> = [];
    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        const col = centerCol + dx;
        const row = centerRow + dy;
        const cx = col + 0.5 - fx;
        const cy = row + 0.5 - fy;
        candidates.push({ col, row, distSq: cx * cx + cy * cy });
      }
    }

    candidates.sort((a, b) => a.distSq - b.distSq);

    for (let i = 0; i < CORE_ALPHAS.length; i += 1) {
      const c = candidates[i];
      activateCell(c.col, c.row, CORE_LIFETIMES[i], CORE_ALPHAS[i]);
    }
  };

  const stampHalo = (x: number, y: number) => {
    const centerCol = Math.floor(x / PIXEL_SIZE);
    const centerRow = Math.floor(y / PIXEL_SIZE);

    for (let dy = -HALO_RADIUS_CELLS; dy <= HALO_RADIUS_CELLS; dy += 1) {
      for (let dx = -HALO_RADIUS_CELLS; dx <= HALO_RADIUS_CELLS; dx += 1) {
        const distSq = dx * dx + dy * dy;
        if (distSq > HALO_RADIUS_SQ) continue;

        const col = centerCol + dx;
        const row = centerRow + dy;
        const dist = Math.sqrt(distSq) / HALO_RADIUS_CELLS;
        const falloff = Math.pow(1 - dist, 1.8);

        // Wide field of barely-visible chunks with subtle organic variation.
        const jitter = 0.65 + cellHash(col, row) * 0.55;
        const alpha = HALO_MAX_ALPHA * falloff * jitter;
        if (alpha < 0.007) continue;

        const lifetime = HALO_LIFETIME_MS * (0.55 + 0.45 * (1 - dist));
        activateCell(col, row, lifetime, alpha);
      }
    }
  };

  const startLoop = () => {
    if (rafId) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(render);
  };

  const render = (now: number) => {
    const dt = Math.min(now - lastTime, 64);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = CHUNK_COLOR;

    for (const [key, cell] of cells) {
      cell.life -= dt;
      if (cell.life <= 0) {
        cells.delete(key);
        continue;
      }

      const progress = cell.life / cell.maxLife;
      const alpha = progress * progress * cell.peakAlpha;
      if (alpha <= 0.004) continue;

      ctx.globalAlpha = alpha;
      drawRoundedChunk(
        ctx,
        cell.col * PIXEL_SIZE,
        cell.row * PIXEL_SIZE,
        drawSize,
        CORNER_RADIUS
      );
    }

    ctx.globalAlpha = 1;

    if (cells.size > 0) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = 0;
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    const x = e.clientX;
    const y = e.clientY;

    if (prevX !== null && prevY !== null) {
      const dx = x - prevX;
      const dy = y - prevY;
      const dist = Math.hypot(dx, dy);
      if (dist < 0.5) return;

      // Dense interpolation for the crisp 3-pixel core trail.
      const coreStep = PIXEL_SIZE * 0.45;
      const coreSteps = Math.min(Math.ceil(dist / coreStep), 48);
      for (let i = 1; i <= coreSteps; i += 1) {
        const t = i / coreSteps;
        stampCore(prevX + dx * t, prevY + dy * t);
      }

      // Lighter interpolation for the wide barely-visible surrounding halo.
      const haloStep = PIXEL_SIZE * 1.1;
      const haloSteps = Math.min(Math.ceil(dist / haloStep), 20);
      for (let i = 1; i <= haloSteps; i += 1) {
        const t = i / haloSteps;
        stampHalo(prevX + dx * t, prevY + dy * t);
      }
    } else {
      stampCore(x, y);
      stampHalo(x, y);
    }

    prevX = x;
    prevY = y;
    startLoop();
  };

  const onPointerDown = (e: PointerEvent) => {
    const col = Math.floor(e.clientX / PIXEL_SIZE);
    const row = Math.floor(e.clientY / PIXEL_SIZE);

    for (let dy = -1; dy <= 1; dy += 1) {
      for (let dx = -1; dx <= 1; dx += 1) {
        const isCenter = dx === 0 && dy === 0;
        activateCell(
          col + dx,
          row + dy,
          BURST_LIFETIME_MS,
          isCenter ? 0.6 : 0.28
        );
      }
    }
    startLoop();
  };

  const resetPointer = () => {
    prevX = null;
    prevY = null;
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('blur', resetPointer, { passive: true });
  document.addEventListener('pointerleave', resetPointer, { passive: true });
}

initPixelTrail();
