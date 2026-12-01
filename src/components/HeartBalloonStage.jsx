import React, { useEffect, useRef, useState } from "react";

/**
 * STAGE 1: Interactive Heart Balloon Shooting Game.
 * Mouse + touch aiming from bottom-left bow, real collision detection,
 * balloon pop animation, heart particles, and reveal popup.
 */
export default function HeartBalloonStage({ onNext, onBurstHearts }) {
  const arenaRef = useRef(null);
  const canvasRef = useRef(null);
  const [popped, setPopped] = useState(false);

  const stateRef = useRef({
    width: 640,
    height: 390,
    aimAngle: -Math.PI / 4,
    lastShoot: 0,
    hit: false,
    popProgress: 0,
    arrows: [],
    hearts: [],
    balloon: {
      x: 420,
      y: 140,
      vx: 1.75,
      vy: 1.2,
      radius: 34,
      phase: 0,
    },
  });

  useEffect(() => {
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;
    const ctx = canvas.getContext("2d");

    const syncSize = () => {
      const rect = arena.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stateRef.current.width = rect.width;
      stateRef.current.height = rect.height;
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const b = stateRef.current.balloon;
      b.x = Math.min(Math.max(b.x, 140), rect.width - 52);
      b.y = Math.min(Math.max(b.y, 60), rect.height - 86);
    };

    syncSize();
    window.addEventListener("resize", syncSize);

    const drawHeart = (cx, cy, size, fill, stroke) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.beginPath();
      ctx.moveTo(0, size * 0.85);
      ctx.bezierCurveTo(-size * 1.35, size * 0.05, -size * 1.15, -size * 0.95, 0, -size * 0.35);
      ctx.bezierCurveTo(size * 1.15, -size * 0.95, size * 1.35, size * 0.05, 0, size * 0.85);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
    };

    const getBowOrigin = (w, h) => ({
      x: Math.min(70, w * 0.14),
      y: h - Math.min(60, h * 0.17),
    });

    let rafId = null;

    const tick = () => {
      const s = stateRef.current;
      const { width: w, height: h, balloon: b } = s;
      ctx.clearRect(0, 0, w, h);

      if (!s.hit) {
        b.phase += 0.055;
        b.x += b.vx;
        b.y += b.vy;

        const minX = Math.max(150, w * 0.32);
        const maxX = w - 48;
        const minY = 54;
        const maxY = h - 84;

        if (b.x < minX) {
          b.x = minX;
          b.vx = Math.abs(b.vx);
        } else if (b.x > maxX) {
          b.x = maxX;
          b.vx = -Math.abs(b.vx);
        }
        if (b.y < minY) {
          b.y = minY;
          b.vy = Math.abs(b.vy);
        } else if (b.y > maxY) {
          b.y = maxY;
          b.vy = -Math.abs(b.vy);
        }
      } else if (s.popProgress < 1) {
        s.popProgress = Math.min(1, s.popProgress + 0.055);
      }

      const bobY = Math.sin(b.phase) * 7;

      // Update arrows and test collision against floating heart balloon
      if (!s.hit) {
        const remaining = [];
        for (let i = 0; i < s.arrows.length; i += 1) {
          const arrow = s.arrows[i];
          arrow.x += arrow.vx;
          arrow.y += arrow.vy;

          const tipX = arrow.x + Math.cos(arrow.angle) * 20;
          const tipY = arrow.y + Math.sin(arrow.angle) * 20;
          const dist = Math.hypot(tipX - b.x, tipY - (b.y + bobY));

          if (dist <= b.radius + 10) {
            s.hit = true;
            s.popProgress = 0;
            s.arrows = [];
            const palette = ["#ff4d79", "#ff7eb3", "#ffc2dc", "#d5b8ff", "#fff0f6"];
            for (let k = 0; k < 28; k += 1) {
              const ang = (Math.PI * 2 * k) / 28 + (Math.random() - 0.5) * 0.28;
              const spd = 2 + Math.random() * 4.5;
              s.hearts.push({
                x: b.x,
                y: b.y + bobY,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd - 1.2,
                size: 8 + Math.random() * 10,
                alpha: 1,
                color: palette[k % palette.length],
              });
            }
            const rect = arena.getBoundingClientRect();
            if (onBurstHearts) {
              onBurstHearts(rect.left + b.x, rect.top + b.y + bobY, 44);
            }
            window.setTimeout(() => setPopped(true), 440);
            break;
          }

          if (arrow.x >= -40 && arrow.x <= w + 40 && arrow.y >= -40 && arrow.y <= h + 40) {
            remaining.push(arrow);
          }
        }
        if (!s.hit) s.arrows = remaining;
      }

      // Draw Balloon or Pop Ring
      if (!s.hit) {
        const bx = b.x;
        const by = b.y + bobY;

        // Balloon string
        ctx.save();
        ctx.strokeStyle = "rgba(182, 102, 152, 0.72)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx, by + 28);
        ctx.quadraticCurveTo(bx - 10, by + 48, bx + 6, by + 68);
        ctx.stroke();
        ctx.restore();

        // Outer glow
        const glow = ctx.createRadialGradient(bx, by, 10, bx, by, 52);
        glow.addColorStop(0, "rgba(255, 110, 155, 0.35)");
        glow.addColorStop(1, "rgba(255, 110, 155, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(bx, by, 52, 0, Math.PI * 2);
        ctx.fill();

        // Red/pink heart balloon
        const grad = ctx.createRadialGradient(bx - 10, by - 12, 4, bx, by, 42);
        grad.addColorStop(0, "#ffb8d2");
        grad.addColorStop(0.55, "#ff5484");
        grad.addColorStop(1, "#e63265");
        drawHeart(ctx, bx, by, 32, grad, "#ffd4e5");

        // Glossy highlight
        ctx.save();
        ctx.translate(bx - 13, by - 11);
        ctx.rotate(-0.45);
        ctx.fillStyle = "rgba(255, 255, 255, 0.52)";
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (s.popProgress < 1) {
        const bx = b.x;
        const by = b.y + bobY;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - s.popProgress);
        ctx.strokeStyle = "#ff4f86";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(bx, by, b.radius + s.popProgress * 48, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Draw Flying Arrows
      s.arrows.forEach((arrow) => {
        ctx.save();
        ctx.translate(arrow.x, arrow.y);
        ctx.rotate(arrow.angle);
        ctx.strokeStyle = "#c084fc";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(-24, -5);
        ctx.moveTo(-18, 0);
        ctx.lineTo(-24, 5);
        ctx.stroke();

        ctx.strokeStyle = "#7a3b69";
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(-20, 0);
        ctx.lineTo(16, 0);
        ctx.stroke();

        ctx.fillStyle = "#ff477e";
        ctx.beginPath();
        ctx.moveTo(24, 0);
        ctx.lineTo(13, -6);
        ctx.lineTo(15, 0);
        ctx.lineTo(13, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });

      // Draw Bow & Aim Guide in bottom-left corner
      const bow = getBowOrigin(w, h);
      if (!s.hit) {
        ctx.save();
        ctx.setLineDash([5, 7]);
        ctx.strokeStyle = "rgba(233, 50, 117, 0.36)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bow.x + Math.cos(s.aimAngle) * 34, bow.y + Math.sin(s.aimAngle) * 34);
        ctx.lineTo(bow.x + Math.cos(s.aimAngle) * 165, bow.y + Math.sin(s.aimAngle) * 165);
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(bow.x, bow.y);
      ctx.rotate(s.aimAngle);
      ctx.strokeStyle = "#b583d6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-6, -26);
      ctx.lineTo(-14, 0);
      ctx.lineTo(-6, 26);
      ctx.stroke();

      ctx.strokeStyle = "#e84a84";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(-8, 0, 27, -Math.PI * 0.46, Math.PI * 0.46);
      ctx.stroke();

      if (!s.hit) {
        ctx.strokeStyle = "#7a3b69";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(28, 0);
        ctx.stroke();

        ctx.fillStyle = "#ff4d8d";
        ctx.beginPath();
        ctx.moveTo(35, 0);
        ctx.lineTo(24, -6);
        ctx.lineTo(27, 0);
        ctx.lineTo(24, 6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Update & draw local pop heart particles
      s.hearts = s.hearts.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.09;
        p.alpha -= 0.017;
        if (p.alpha <= 0.02) return false;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        drawHeart(ctx, p.x, p.y, p.size * 0.55, p.color);
        ctx.restore();
        return true;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("resize", syncSize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [onBurstHearts]);

  const updateAim = (clientX, clientY) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const s = stateRef.current;
    const bowX = Math.min(70, s.width * 0.14);
    const bowY = s.height - Math.min(60, s.height * 0.17);
    const rawAngle = Math.atan2(clientY - rect.top - bowY, clientX - rect.left - bowX);
    s.aimAngle = Math.max(-Math.PI * 0.48, Math.min(0.18, rawAngle));
  };

  const shootArrow = () => {
    const s = stateRef.current;
    if (s.hit) return;
    const now = Date.now();
    if (now - s.lastShoot < 220) return;
    s.lastShoot = now;

    const bowX = Math.min(70, s.width * 0.14);
    const bowY = s.height - Math.min(60, s.height * 0.17);
    const speed = Math.max(9.5, s.width * 0.017);

    s.arrows.push({
      x: bowX + Math.cos(s.aimAngle) * 28,
      y: bowY + Math.sin(s.aimAngle) * 28,
      vx: Math.cos(s.aimAngle) * speed,
      vy: Math.sin(s.aimAngle) * speed,
      angle: s.aimAngle,
    });
  };

  return (
    <section className="card game-card" aria-labelledby="balloon-title">
      <span className="badge">💘 Stage 1 • Catch My Heart</span>
      <h1 id="balloon-title" className="stage-title">
        A Little Journey to My Heart ❤️
      </h1>
      <p className="stage-subtitle">
        Move your mouse (or drag on mobile) to aim the bow in the corner, then click or tap to pop the floating heart balloon!
      </p>

      <div
        ref={arenaRef}
        className="balloon-arena"
        onMouseMove={(e) => updateAim(e.clientX, e.clientY)}
        onClick={(e) => {
          if (e.target.closest(".popup-overlay")) return;
          updateAim(e.clientX, e.clientY);
          shootArrow();
        }}
        onTouchStart={(e) => {
          if (e.target.closest(".popup-overlay")) return;
          const t = e.touches[0];
          if (t) updateAim(t.clientX, t.clientY);
        }}
        onTouchMove={(e) => {
          if (e.target.closest(".popup-overlay")) return;
          const t = e.touches[0];
          if (t) updateAim(t.clientX, t.clientY);
        }}
        onTouchEnd={(e) => {
          if (e.target.closest(".popup-overlay")) return;
          const t = e.changedTouches[0];
          if (t) updateAim(t.clientX, t.clientY);
          shootArrow();
        }}
      >
        <canvas ref={canvasRef} className="balloon-canvas" />
        {!popped && <div className="arena-hint">Aim &amp; click/tap to shoot 🏹</div>}

        {popped && (
          <div className="popup-overlay visible" role="dialog" aria-modal="false">
            <div className="popup-card">
              <div className="popup-heart-badge" aria-hidden="true">❤️</div>
              <p className="popup-message">
                You just popped the first little piece of my heart! ❤️
              </p>
              <p className="popup-submessage">
                But wait... something special is waiting for you.
              </p>
              <button className="btn btn-glow" type="button" onClick={onNext}>
                <span>NEXT 💌</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
