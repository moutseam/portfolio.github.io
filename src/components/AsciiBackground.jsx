import { useEffect, useRef } from 'react';

// Characters drawn in the background: code symbols, letters and digits.
const CHARS = '01{}[]()<>/=+-*;:.,_$#&|!?~"\'`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const CELL_W = 8.4; // px per character
const CELL_H = 18; // px per row
const GREEN = [34, 197, 94]; // #22c55e
const HEAD = '#bbf7d0'; // bright leading character

const pick = () => CHARS[(Math.random() * CHARS.length) | 0];
const rand = (a, b) => a + Math.random() * (b - a);

/**
 * Green code characters that stream from left to right behind the hero.
 * A faint grid of characters sits underneath; bright "streams" travel along
 * each row, leaving a fading trail. Stops when off screen or when the
 * visitor prefers reduced motion (then it draws one still frame).
 */
export default function AsciiBackground({ className = 'ascii-bg', density = 0.6 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, cols = 0, rows = 0, grid = [], streams = [];
    let raf = 0, last = 0, visible = true;

    const newStream = (row, anywhere) => {
      const len = (rand(6, 22)) | 0;
      return {
        row,
        len,
        x: anywhere ? rand(-len * CELL_W, w) : rand(-w * 0.6, -len * CELL_W),
        speed: rand(50, 170), // px per second, left to right
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `500 13px 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.textBaseline = 'top';
      cols = Math.ceil(w / CELL_W) + 1;
      rows = Math.ceil(h / CELL_H);
      grid = Array.from({ length: rows }, () => Array.from({ length: cols }, pick));
      streams = [];
      for (let r = 0; r < rows; r++) {
        // about 60% of rows carry one or two streams
        if (Math.random() < density) streams.push(newStream(r, true));
        if (Math.random() < density * 0.4) streams.push(newStream(r, true));
      }
    };

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h);

      // faint static layer
      ctx.fillStyle = `rgba(${GREEN.join(',')},0.07)`;
      for (let r = 0; r < rows; r++) {
        const line = grid[r];
        for (let c = 0; c < cols; c++) ctx.fillText(line[c], c * CELL_W, r * CELL_H);
      }

      // a few characters change every frame
      for (let i = 0; i < 40; i++) {
        const r = (Math.random() * rows) | 0;
        const c = (Math.random() * cols) | 0;
        if (grid[r]) grid[r][c] = pick();
      }

      // moving streams
      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];
        s.x += s.speed * dt;
        const headCol = Math.floor(s.x / CELL_W);
        const y = s.row * CELL_H;
        for (let k = 0; k < s.len; k++) {
          const c = headCol - k;
          if (c < 0 || c >= cols) continue;
          const ch = grid[s.row][c];
          if (k === 0) {
            ctx.fillStyle = HEAD;
            ctx.shadowColor = `rgba(${GREEN.join(',')},0.9)`;
            ctx.shadowBlur = 8;
          } else {
            const a = 0.75 * (1 - k / s.len);
            ctx.fillStyle = `rgba(${GREEN.join(',')},${a.toFixed(3)})`;
            ctx.shadowBlur = 0;
          }
          ctx.fillText(ch, c * CELL_W, y);
        }
        ctx.shadowBlur = 0;
        if ((headCol - s.len) * CELL_W > w) streams[i] = newStream(s.row, false);
      }
    };

    const loop = (t) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016;
      last = t;
      draw(dt);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    resize();
    if (reduced) draw(0); else start();

    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(0); });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible ? start() : stop();
    });
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [density]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
