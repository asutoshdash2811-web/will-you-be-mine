import React, { useEffect, useRef, useState } from "react";
import { BACKGROUND_SONG, STAGE_LIST } from "./config/loveStoryConfig";
import AmbientBackdrop from "./components/AmbientBackdrop";
import EffectsOverlay from "./components/EffectsOverlay";
import HeartBalloonStage from "./components/HeartBalloonStage";
import SecretLetterStage from "./components/SecretLetterStage";
import MemoriesScrapbookStage from "./components/MemoriesScrapbookStage";
import PhotoPuzzleStage from "./components/PhotoPuzzleStage";
import FinalProposalStage from "./components/FinalProposalStage";

export default function App() {
  const [stage, setStage] = useState("balloon");
  const [unlocked, setUnlocked] = useState(() => new Set(["balloon"]));
  const [gameRunKey, setGameRunKey] = useState(1);

  // Persistent background audio state (keeps song playing seamlessly across slides & stages)
  const audioRef = useRef(null);
  const effectsRef = useRef(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.75);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = musicVolume;
    }
  }, [musicVolume]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.volume = musicVolume;
      audio
        .play()
        .then(() => setMusicPlaying(true))
        .catch(() => setMusicPlaying(false));
    } else {
      audio.pause();
      setMusicPlaying(false);
    }
  };

  const goToStage = (nextStage) => {
    setUnlocked((prev) => {
      const next = new Set(prev);
      next.add(nextStage);
      return next;
    });
    setStage(nextStage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const restartStory = () => {
    if (effectsRef.current) effectsRef.current.clear();
    setUnlocked(new Set(["balloon"]));
    setStage("balloon");
    setGameRunKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBurstHearts = (x, y, count) => {
    if (effectsRef.current) effectsRef.current.burstHearts(x, y, count);
  };

  const handleCelebrateProposal = (x, y) => {
    if (!effectsRef.current) return;
    effectsRef.current.burstHearts(x, y, 54);
    effectsRef.current.rainHeartConfetti(90);
    effectsRef.current.sparkleFirework(window.innerWidth * 0.25, window.innerHeight * 0.3);
    effectsRef.current.sparkleFirework(window.innerWidth * 0.75, window.innerHeight * 0.28);
    window.setTimeout(() => {
      if (effectsRef.current) {
        effectsRef.current.sparkleFirework(window.innerWidth * 0.5, window.innerHeight * 0.22);
      }
    }, 360);
  };

  const activeStageIndex = STAGE_LIST.findIndex((s) => s.id === stage);

  return (
    <div className="app-shell">
      <AmbientBackdrop showPetals={stage === "proposal"} />
      <EffectsOverlay ref={effectsRef} />

      {/* Persistent Background Song Element (OFF until user clicks Play) */}
      <audio
        ref={audioRef}
        src={BACKGROUND_SONG.src}
        loop
        preload="metadata"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* Top Navigation Stepper + Persistent Music Toggle */}
      <header className="top-bar">
        <nav className="stage-stepper" aria-label="Story progress">
          {STAGE_LIST.map((item, idx) => {
            const isUnlocked = unlocked.has(item.id);
            const isActive = item.id === stage;
            const isCompleted = isUnlocked && idx < activeStageIndex;
            return (
              <React.Fragment key={item.id}>
                {idx > 0 && <span className="step-line" aria-hidden="true" />}
                <button
                  type="button"
                  disabled={!isUnlocked}
                  title={item.title}
                  className={`step-dot ${isUnlocked ? "unlocked" : ""} ${
                    isActive ? "active" : ""
                  } ${isCompleted ? "completed" : ""}`}
                  onClick={() => isUnlocked && goToStage(item.id)}
                >
                  {item.label}
                </button>
              </React.Fragment>
            );
          })}
        </nav>

        <button
          type="button"
          className={`music-btn ${musicPlaying ? "playing" : ""}`}
          aria-pressed={musicPlaying}
          onClick={toggleMusic}
        >
          <span className="music-icon" aria-hidden="true">
            🎵
          </span>
          <span className="music-label">
            {musicPlaying ? "Song On" : "Song Off"}
          </span>
          <span className="music-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>

      <main className="stage">
        {stage === "balloon" && (
          <HeartBalloonStage
            key={`balloon-${gameRunKey}`}
            onBurstHearts={handleBurstHearts}
            onNext={() => goToStage("letter")}
          />
        )}

        {stage === "letter" && (
          <SecretLetterStage
            key={`letter-${gameRunKey}`}
            onBurstHearts={handleBurstHearts}
            onNext={() => goToStage("memories")}
          />
        )}

        {stage === "memories" && (
          <MemoriesScrapbookStage
            key={`memories-${gameRunKey}`}
            onBurstHearts={handleBurstHearts}
            musicPlaying={musicPlaying}
            musicVolume={musicVolume}
            onToggleMusic={toggleMusic}
            onChangeVolume={setMusicVolume}
            onNext={() => goToStage("puzzle")}
          />
        )}

        {stage === "puzzle" && (
          <PhotoPuzzleStage
            key={`puzzle-${gameRunKey}`}
            onBurstHearts={handleBurstHearts}
            onNext={() => goToStage("proposal")}
          />
        )}

        {stage === "proposal" && (
          <FinalProposalStage
            key={`proposal-${gameRunKey}`}
            onCelebrate={handleCelebrateProposal}
            onRainConfetti={(c) => effectsRef.current?.rainHeartConfetti(c)}
            onSparkleFirework={(x, y) => effectsRef.current?.sparkleFirework(x, y)}
            onRestart={restartStory}
          />
        )}
      </main>
    </div>
  );
}
