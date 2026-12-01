import React, { useEffect, useRef, useState } from "react";
import { MEMORIES_PHOTOS } from "../config/loveStoryConfig";

/**
 * STAGE 3: Cute Scrapbook-Style "Our Beautiful Memories 📸" Slideshow.
 * Uses only the bundled personal photographs and background song.
 * Audio is controlled via App-level props so playback never restarts between slides.
 */
export default function MemoriesScrapbookStage({
  onNext,
  onBurstHearts,
  musicPlaying,
  musicVolume,
  onToggleMusic,
  onChangeVolume,
}) {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [showFinale, setShowFinale] = useState(false);

  const touchStartRef = useRef({ x: null, y: null });
  const finaleRef = useRef(null);

  const total = MEMORIES_PHOTOS.length;
  const currentPhoto = MEMORIES_PHOTOS[index];

  useEffect(() => {
    if (!autoPlay || showFinale) return undefined;

    const timer = window.setTimeout(() => {
      if (index >= total - 1) {
        setShowFinale(true);
      } else {
        setIndex((prev) => prev + 1);
      }
    }, 4800);

    return () => window.clearTimeout(timer);
  }, [index, autoPlay, showFinale, total]);

  useEffect(() => {
    if (showFinale && finaleRef.current && onBurstHearts) {
      const rect = finaleRef.current.getBoundingClientRect();
      onBurstHearts(rect.left + rect.width / 2, rect.top + rect.height * 0.45, 30);
    }
  }, [showFinale, onBurstHearts]);

  const handlePrev = () => {
    if (showFinale) {
      setShowFinale(false);
      setIndex(total - 1);
      return;
    }
    setIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const handleNext = () => {
    if (index >= total - 1) {
      setShowFinale(true);
    } else {
      setIndex((prev) => prev + 1);
    }
  };

  const handleReplay = () => {
    setShowFinale(false);
    setIndex(0);
    setAutoPlay(true);
  };

  const handleTouchStart = (e) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e) => {
    const { x, y } = touchStartRef.current;
    if (x === null || y === null) return;
    const t = e.changedTouches[0];
    touchStartRef.current = { x: null, y: null };
    if (!t) return;

    const dx = t.clientX - x;
    const dy = t.clientY - y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section className="card scrapbook-card" aria-labelledby="memories-title">
      <span className="badge">📸 Stage 3 • Our Little Scrapbook</span>
      <h2 id="memories-title" className="stage-title">
        Our Beautiful Memories ❤️
      </h2>

      {/* Persistent Scrapbook Song Controls (never restarts on slide changes) */}
      <div className="scrapbook-music-bar" aria-label="Background song controls">
        <button
          type="button"
          className={`mini-btn ${musicPlaying ? "is-playing" : ""}`}
          onClick={onToggleMusic}
        >
          {musicPlaying ? "⏸ Pause Our Song" : "▶ Play Our Song 🎵"}
        </button>

        <label className="volume-control">
          <span>Volume</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={musicVolume}
            onChange={(e) => onChangeVolume(Number(e.target.value))}
          />
        </label>
      </div>

      {!showFinale ? (
        <div
          className="scrapbook-paper"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Decorative Floating Scrapbook Stickers & Stars */}
          <span className="scrapbook-sticker st-1" aria-hidden="true">🌸</span>
          <span className="scrapbook-sticker st-2" aria-hidden="true">✨</span>
          <span className="scrapbook-sticker st-3" aria-hidden="true">💗</span>
          <span className="scrapbook-sticker st-4" aria-hidden="true">⭐</span>

          <div className="scrapbook-topbar">
            <span className="status-pill">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              className="mini-btn"
              onClick={() => setAutoPlay((prev) => !prev)}
            >
              {autoPlay ? "⏸ Auto-Play On" : "▶ Auto-Play Off"}
            </button>
          </div>

          <div className="polaroid-stage">
            <button
              type="button"
              className="slide-nav-btn slide-prev"
              aria-label="Previous memory"
              onClick={handlePrev}
              disabled={index === 0}
            >
              ❮
            </button>

            <figure
              key={currentPhoto.id}
              className="polaroid-frame"
              style={{ "--polaroid-tilt": currentPhoto.tilt }}
            >
              {/* Washi Tape Corners */}
              <span className={`washi-tape tape-left tape-${currentPhoto.tape}`} aria-hidden="true" />
              <span className={`washi-tape tape-right tape-${currentPhoto.tape}`} aria-hidden="true" />
              <span className="polaroid-corner-sticker" aria-hidden="true">
                {currentPhoto.sticker}
              </span>

              <div className="polaroid-photo-box">
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.caption}
                  className="polaroid-img"
                />
              </div>

              <figcaption className="polaroid-caption">
                {currentPhoto.caption}
              </figcaption>
            </figure>

            <button
              type="button"
              className="slide-nav-btn slide-next"
              aria-label="Next memory"
              onClick={handleNext}
            >
              ❯
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="slide-dots" aria-label="Memory navigation dots">
            {MEMORIES_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className={`slide-dot ${idx === index ? "active" : ""}`}
                aria-label={`Memory ${idx + 1}`}
                onClick={() => setIndex(idx)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div ref={finaleRef} className="memories-finale">
          <div className="finale-glow-box">
            <div className="finale-hearts" aria-hidden="true">
              🌸 ✨ ❤️ ✨ 🌸
            </div>
            <blockquote className="finale-quote">
              Every picture has a memory...
              <br />
              Every memory has a story...
              <br />
              And my favourite story is the one I want to write with you. ❤️
            </blockquote>
            <div className="stage-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleReplay}
              >
                <span>Replay Memories ↺</span>
              </button>
              <button type="button" className="btn btn-glow" onClick={onNext}>
                <span>NEXT 🧩</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
