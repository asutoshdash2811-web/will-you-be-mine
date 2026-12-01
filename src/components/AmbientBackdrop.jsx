import React, { useMemo } from "react";

/**
 * Romantic pastel background with glowing blobs, floating SVG hearts/sparkles,
 * and optional falling rose petals (enabled on the final proposal stage).
 */
export default function AmbientBackdrop({ showPetals = false }) {
  const floatingItems = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const types = ["heart", "sparkle", "flower"];
        const colors = ["#ff9ac6", "#ffb8d8", "#d7b9ff", "#ff75a8", "#ffffff"];
        return {
          id: i,
          type: types[i % types.length],
          color: colors[i % colors.length],
          left: `${(i * 5.7 + 3) % 95}%`,
          size: 18 + (i % 4) * 6,
          duration: `${12 + (i % 6) * 2.5}s`,
          delay: `${-(i * 1.4)}s`,
          drift: `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 5) * 12)}px`,
        };
      }),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + 1.5) % 98}%`,
        duration: `${7 + (i % 5) * 1.6}s`,
        delay: `${-(i * 0.8)}s`,
        drift: `${(i % 2 === 0 ? 1 : -1) * (35 + (i % 4) * 20)}px`,
        scale: 0.75 + (i % 4) * 0.18,
      })),
    []
  );

  return (
    <>
      <div className="bg-gradient" aria-hidden="true" />
      <div className="bg-blobs" aria-hidden="true">
        <span className="blob blob-1" />
        <span className="blob blob-2" />
        <span className="blob blob-3" />
      </div>

      <div className="floating-elements" aria-hidden="true">
        {floatingItems.map((item) => (
          <div
            key={item.id}
            className="floating-item"
            style={{
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
              "--drift-x": item.drift,
            }}
          >
            <svg viewBox="0 0 32 32" width="100%" height="100%">
              {item.type === "heart" && (
                <path
                  d="M16 27 C16 27 4 19 4 11 C4 7 7.2 4 10.8 4 C13 4 15 5.2 16 7 C17 5.2 19 4 21.2 4 C24.8 4 28 7 28 11 C28 19 16 27 16 27 Z"
                  fill={item.color}
                />
              )}
              {item.type === "sparkle" && (
                <path
                  d="M16 2 L19 13 L30 16 L19 19 L16 30 L13 19 L2 16 L13 13 Z"
                  fill={item.color}
                />
              )}
              {item.type === "flower" && (
                <g>
                  <circle cx="16" cy="7" r="5.5" fill={item.color} />
                  <circle cx="24.5" cy="13" r="5.5" fill={item.color} />
                  <circle cx="21.2" cy="23" r="5.5" fill={item.color} />
                  <circle cx="10.8" cy="23" r="5.5" fill={item.color} />
                  <circle cx="7.5" cy="13" r="5.5" fill={item.color} />
                  <circle cx="16" cy="16" r="4.2" fill="#fff4a8" />
                </g>
              )}
            </svg>
          </div>
        ))}
      </div>

      <div className={`petal-rain ${showPetals ? "active" : ""}`} aria-hidden="true">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="rose-petal"
            style={{
              left: petal.left,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
              "--petal-drift": petal.drift,
              transform: `scale(${petal.scale})`,
            }}
          />
        ))}
      </div>
    </>
  );
}
