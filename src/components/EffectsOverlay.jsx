import React, { useEffect, useImperativeHandle, useRef, forwardRef } from "react";

const COLORS = [
  "#ff4d7e",
  "#ff7aa8",
  "#ffb7d6",
  "#c99eff",
  "#a87cff",
  "#ffe066",
  "#ffffff",
];

function drawHeart(ctx, size) {
  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.75);
  ctx.bezierCurveTo(-s * 1.35, -s * 0.15, -s * 0.9, -s * 1.15, 0, -s * 0.42);
  ctx.bezierCurveTo(s * 0.9, -s * 1.15, s * 1.35, -s * 0.15, 0, s * 0.75);
  ctx.closePath();
}

/**
 * Full-screen canvas overlay for heart confetti bursts, fireworks, and sparkles.
 */
const EffectsOverlay = forwardRef(function EffectsOverlay(_, ref) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  const startLoop = () => {
    if (rafRef.current) return;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext("2d");
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);

      const alive = [];
      for (let i = 0; i < particlesRef.current.length; i += 1) {
        const p = particlesRef.current[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02 || p.y > height + 60) continue;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.kind === "heart") {
          drawHeart(ctx, p.size);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
        alive.push(p);
      }

      particlesRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = window.requestAnimationFrame(render);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafRef.current = window.requestAnimationFrame(render);
  };

  useImperativeHandle(ref, () => ({
    burstHearts(originX, originY, count = 40) {
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = 2.8 + Math.random() * 7.5;
        particlesRef.current.push({
          kind: "heart",
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2,
          gravity: 0.11,
          drag: 0.985,
          size: 11 + Math.random() * 14,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.12,
          color: COLORS[i % 5],
          alpha: 1,
          decay: 0.008 + Math.random() * 0.007,
        });
      }
      startLoop();
    },
    rainHeartConfetti(count = 85) {
      const w = window.innerWidth;
      for (let i = 0; i < count; i += 1) {
        particlesRef.current.push({
          kind: "heart",
          x: Math.random() * w,
          y: -20 - Math.random() * 160,
          vx: (Math.random() - 0.5) * 3.8,
          vy: 2.3 + Math.random() * 3.6,
          gravity: 0.035,
          drag: 0.994,
          size: 11 + Math.random() * 11,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.12,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 1,
          decay: 0.0035 + Math.random() * 0.003,
        });
      }
      startLoop();
    },
    sparkleFirework(x, y) {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const sparks = 34;
      for (let i = 0; i < sparks; i += 1) {
        const angle = (Math.PI * 2 * i) / sparks;
        const speed = 2.2 + Math.random() * 5.2;
        particlesRef.current.push({
          kind: i % 4 === 0 ? "heart" : "spark",
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.075,
          drag: 0.975,
          size: i % 4 === 0 ? 11 : 4.2,
          rotation: Math.random() * Math.PI * 2,
          vRot: 0.08,
          color,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.007,
        });
      }
      startLoop();
    },
    clear() {
      particlesRef.current = [];
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    },
  }));

  useEffect(() => {
    const syncSize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();
    window.addEventListener("resize", syncSize);
    return () => {
      window.removeEventListener("resize", syncSize);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <canvas id="fx-canvas" ref={canvasRef} aria-hidden="true" />;
});

export default EffectsOverlay;
