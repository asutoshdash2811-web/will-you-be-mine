import React, { useEffect, useState } from "react";
import { PROPOSAL_PHOTO } from "../config/loveStoryConfig";

/**
 * STAGE 5: The Final Proposal 💍.
 * Features glowing hearts, rose petals (from AmbientBackdrop), an animated white cat
 * holding a sparkling engagement ring, the decorative photo frame, and the celebration finale.
 */
export default function FinalProposalStage({
  onCelebrate,
  onRestart,
  onSparkleFirework,
  onRainConfetti,
}) {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (!accepted) return undefined;
    const interval = window.setInterval(() => {
      if (onRainConfetti) onRainConfetti(28);
      if (onSparkleFirework) {
        onSparkleFirework(
          window.innerWidth * (0.2 + Math.random() * 0.6),
          window.innerHeight * (0.18 + Math.random() * 0.28)
        );
      }
    }, 2200);
    return () => window.clearInterval(interval);
  }, [accepted, onRainConfetti, onSparkleFirework]);

  const handleAccept = (e) => {
    if (accepted) return;
    setAccepted(true);
    const rect = e.currentTarget.getBoundingClientRect();
    if (onCelebrate) {
      onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  };

  return (
    <section className="card proposal-card" aria-labelledby="proposal-title">
      <span className="badge badge-celebration">💍 Stage 5 • Forever &amp; Always</span>

      {/* Animated White Cat Holding Diamond Ring */}
      <div className="proposal-showcase">
        <div className={`cat-ring-wrap ${accepted ? "is-happy" : ""}`} aria-hidden="true">
          <svg viewBox="0 0 260 230" className="svg-art cat-mascot" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="catGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff4fa" />
                <stop offset="100%" stopColor="#f6e7ff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="ringBand" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff3b0" />
                <stop offset="50%" stopColor="#ffd166" />
                <stop offset="100%" stopColor="#f4a261" />
              </linearGradient>
              <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#bfefff" />
                <stop offset="100%" stopColor="#87d8ff" />
              </linearGradient>
            </defs>

            <circle cx="130" cy="118" r="95" fill="url(#catGlow)" />
            <ellipse cx="130" cy="206" rx="56" ry="10" fill="#e5c6dc" opacity="0.55" />

            <path
              className="cat-tail"
              d="M174 180 Q218 166 212 132 Q208 118 196 126"
              stroke="#ffffff"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
            />

            <g className="cat-bob">
              <ellipse cx="130" cy="164" rx="48" ry="40" fill="#ffffff" stroke="#f7cfe2" strokeWidth="3" />
              <path d="M97 136 Q130 148 163 136" stroke="#ff74aa" strokeWidth="7" strokeLinecap="round" fill="none" />
              <path
                d="M130 154 C130 154 121 147 121 142 C121 139 124 137 126.5 137 C128 137 129.3 138 130 139.5 C130.7 138 132 137 133.5 137 C136 137 139 139 139 142 C139 147 130 154 130 154 Z"
                fill="#ff4d8d"
              />

              {/* Ears */}
              <path d="M84 72 L76 32 L112 56 Z" fill="#ffffff" stroke="#f7cfe2" strokeWidth="3" strokeLinejoin="round" />
              <path d="M87 65 L83 41 L104 56 Z" fill="#ffb8d4" />
              <path d="M176 72 L184 32 L148 56 Z" fill="#ffffff" stroke="#f7cfe2" strokeWidth="3" strokeLinejoin="round" />
              <path d="M173 65 L177 41 L156 56 Z" fill="#ffb8d4" />

              {/* Head */}
              <ellipse cx="130" cy="92" rx="52" ry="43" fill="#ffffff" stroke="#f7cfe2" strokeWidth="3" />

              {/* Eyes: Joyful curves when accepted, wide puppy eyes before */}
              {accepted ? (
                <g>
                  <path d="M98 92 Q108 81 118 92" stroke="#46203f" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                  <path d="M142 92 Q152 81 162 92" stroke="#46203f" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                </g>
              ) : (
                <g>
                  <circle cx="108" cy="90" r="8" fill="#46203f" />
                  <circle cx="105" cy="87" r="3" fill="#ffffff" />
                  <circle cx="111" cy="93" r="1.4" fill="#ffffff" />
                  <circle cx="152" cy="90" r="8" fill="#46203f" />
                  <circle cx="149" cy="87" r="3" fill="#ffffff" />
                  <circle cx="155" cy="93" r="1.4" fill="#ffffff" />
                </g>
              )}

              {/* Cheeks & Nose/Smile */}
              <ellipse cx="92" cy="102" rx="9" ry="5" fill="#ff9ec7" opacity={accepted ? 0.95 : 0.78} />
              <ellipse cx="168" cy="102" rx="9" ry="5" fill="#ff9ec7" opacity={accepted ? 0.95 : 0.78} />
              <polygon points="126,98 134,98 130,103" fill="#ff73a8" />

              {accepted ? (
                <path d="M120 105 Q130 118 140 105 Z" fill="#ff7aa8" stroke="#46203f" strokeWidth="2.2" strokeLinejoin="round" />
              ) : (
                <path d="M122 106 Q126 111 130 105 Q134 111 138 106" stroke="#46203f" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              )}

              <path d="M86 96 L64 92 M86 103 L64 105" stroke="#d9b4cb" strokeWidth="2" strokeLinecap="round" />
              <path d="M174 96 L196 92 M174 103 L196 105" stroke="#d9b4cb" strokeWidth="2" strokeLinecap="round" />

              <ellipse cx="103" cy="166" rx="14" ry="11" fill="#ffffff" stroke="#f7cfe2" strokeWidth="2.5" />
              <ellipse cx="157" cy="166" rx="14" ry="11" fill="#ffffff" stroke="#f7cfe2" strokeWidth="2.5" />

              <g className="ring-float" transform="translate(130, 162)">
                <rect x="-18" y="4" width="36" height="16" rx="7" fill="#ff6ca4" stroke="#e44282" strokeWidth="2" />
                <circle cx="0" cy="-6" r="13" fill="none" stroke="url(#ringBand)" strokeWidth="4.5" />
                <polygon points="0,-31 11,-21 6,-13 -6,-13 -11,-21" fill="url(#diamondGrad)" stroke="#7ac7ef" strokeWidth="1.5" />
                <polyline points="-11,-21 11,-21" stroke="#ffffff" strokeWidth="1.2" opacity="0.85" />
                <polyline points="-6,-13 0,-21 6,-13" stroke="#ffffff" strokeWidth="1.2" opacity="0.85" />
                <path d="M-24 -26 L-22 -21 L-17 -19 L-22 -17 L-24 -12 L-26 -17 L-31 -19 L-26 -21 Z" fill="#fff078" className="twinkle" />
                <path d="M24 -28 L26 -23 L31 -21 L26 -19 L24 -14 L22 -19 L17 -21 L22 -23 Z" fill="#ffffff" className="twinkle-delay" />
                <path d="M0 -44 L2 -39 L7 -37 L2 -35 L0 -30 L-2 -35 L-7 -37 L-2 -39 Z" fill="#b8f2ff" className="twinkle" />
              </g>
            </g>
          </svg>
        </div>

        {/* Decorative Frame Displaying the Supplied Proposal Photograph */}
        <div className="proposal-photo-frame">
          <span className="washi-tape tape-left tape-pink" aria-hidden="true" />
          <span className="washi-tape tape-right tape-lavender" aria-hidden="true" />
          <img src={PROPOSAL_PHOTO.src} alt={PROPOSAL_PHOTO.alt} />
          <span className="frame-caption">Us Forever 💕</span>
        </div>
      </div>

      {!accepted ? (
        <>
          <p className="proposal-lead">One Last Question...</p>
          <h2 id="proposal-title" className="proposal-title">
            WILL YOU MARRY ME? ❤️
          </h2>
          <div className="proposal-buttons">
            <button
              type="button"
              className="btn btn-glow btn-big"
              onClick={handleAccept}
            >
              <span>YES! ❤️</span>
            </button>
            <button
              type="button"
              className="btn btn-glow btn-big btn-ofcourse"
              onClick={handleAccept}
            >
              <span>OF COURSE! 💍</span>
            </button>
          </div>
        </>
      ) : (
        <div className="proposal-celebration-view">
          <h2 id="proposal-title" className="celebration-title">
            YOU JUST MADE THIS MOMENT EXTRA SPECIAL! ❤️
          </h2>
          <p className="forever-heading">Our Forever Starts Here...</p>
          <div className="stage-actions">
            <button
              type="button"
              className="btn btn-glow"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                if (onCelebrate) {
                  onCelebrate(rect.left + rect.width / 2, rect.top + rect.height / 2);
                }
              }}
            >
              <span>More Sparkles ✨💖</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onRestart}
            >
              <span>Replay Our Story ↺</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
