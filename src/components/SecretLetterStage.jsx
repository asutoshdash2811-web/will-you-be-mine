import React, { useEffect, useRef, useState } from "react";

const LETTER_TEXT = `Hey you! ❤️

Some people enter our lives and slowly become our favourite part of every day.

You are one of those beautiful surprises.

I've prepared something special for you. Let's take a little walk through our memories...`;

/**
 * STAGE 2: Secret Love Letter.
 * Pink envelope with heart seal; clicking opens the flap, slides out the letter,
 * and reveals the handwritten message with a smooth typing animation.
 */
export default function SecretLetterStage({ onNext, onBurstHearts }) {
  const [isOpen, setIsOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const envelopeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    let timer = null;
    const startDelay = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= LETTER_TEXT.length) {
            window.clearInterval(timer);
            return prev;
          }
          return prev + 1;
        });
      }, 28);
    }, 620);

    return () => {
      window.clearTimeout(startDelay);
      if (timer) window.clearInterval(timer);
    };
  }, [isOpen]);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    if (envelopeRef.current && onBurstHearts) {
      const rect = envelopeRef.current.getBoundingClientRect();
      onBurstHearts(rect.left + rect.width / 2, rect.top + rect.height * 0.45, 24);
    }
  };

  const displayedText = LETTER_TEXT.slice(0, typedCount);
  const isDoneTyping = typedCount >= LETTER_TEXT.length;

  return (
    <section className="card letter-stage-card" aria-labelledby="letter-title">
      <span className="badge">💌 Stage 2 • Secret Love Letter</span>
      <h2 id="letter-title" className="stage-title">
        A Little Note From My Heart
      </h2>
      <p className="stage-subtitle">
        {isOpen
          ? "Read every word written just for you ✨"
          : "Click or tap the pink envelope with the heart seal to open it"}
      </p>

      <div className="envelope-scene">
        <div
          ref={envelopeRef}
          className={`envelope ${isOpen ? "is-open" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Open secret love letter"
          onClick={handleOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpen();
            }
          }}
        >
          <div className="envelope-back" />
          <div className="letter-paper">
            <div className="letter-paper-inner">
              <div className="letter-ornament" aria-hidden="true">
                ✿ 💗 ✿
              </div>
              <p className="letter-typed-text">
                {displayedText}
                {isOpen && !isDoneTyping && <span className="typing-caret">|</span>}
              </p>
            </div>
          </div>
          <div className="envelope-pocket" />
          <div className="envelope-flap" />
          <div className="wax-seal" aria-hidden="true">
            ❤️
          </div>
        </div>
      </div>

      <div className="stage-actions">
        {!isOpen && (
          <button className="btn btn-secondary" type="button" onClick={handleOpen}>
            <span>Open Envelope 💌</span>
          </button>
        )}
        <button
          className="btn btn-glow"
          type="button"
          disabled={!isOpen}
          onClick={onNext}
        >
          <span>NEXT 📸</span>
        </button>
      </div>
    </section>
  );
}
