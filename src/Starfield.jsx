import { useEffect, useRef } from 'react';

const STAR_COUNT = 100;
const GRID_SIZE  = 48;

export default function Starfield() {
  const canvasRef = useRef(null);
  const starsRef  = useRef([]);
  const rafRef    = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-init stars on resize
      starsRef.current = Array.from({ length: STAR_COUNT }, () => ({
        x:    Math.random() * canvas.width,
        y:    Math.random() * canvas.height,
        r:    Math.random() * 1.2 + 0.2,
        vx:   (Math.random() - 0.5) * 0.15,
        vy:   (Math.random() - 0.5) * 0.15,
        alpha: Math.random() * 0.6 + 0.2,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    let gridOffset = 0;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      // ── Scrolling grid ──
      gridOffset = (gridOffset + 0.18) % GRID_SIZE;
      ctx.strokeStyle = 'rgba(138,43,226,0.06)';
      ctx.lineWidth   = 1;
      for (let x = -GRID_SIZE + (gridOffset % GRID_SIZE); x < W + GRID_SIZE; x += GRID_SIZE) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = -GRID_SIZE + (gridOffset % GRID_SIZE); y < H + GRID_SIZE; y += GRID_SIZE) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // ── Stars ──
      starsRef.current.forEach((s) => {
        s.x = (s.x + s.vx + W) % W;
        s.y = (s.y + s.vy + H) % H;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,208,232,${s.alpha})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
