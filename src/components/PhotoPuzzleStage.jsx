import React, { useEffect, useRef, useState } from "react";
import { PUZZLE_PHOTO } from "../config/loveStoryConfig";

const GRID_SIZE = 3;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

function getNeighbors(idx) {
  const row = Math.floor(idx / GRID_SIZE);
  const col = idx % GRID_SIZE;
  const list = [];
  if (row > 0) list.push(idx - GRID_SIZE);
  if (row < GRID_SIZE - 1) list.push(idx + GRID_SIZE);
  if (col > 0) list.push(idx - 1);
  if (col < GRID_SIZE - 1) list.push(idx + 1);
  return list;
}

function isBoardSolved(tiles) {
  return tiles.every((val, idx) => val === idx);
}

function createSolvableShuffle() {
  const tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  let blankIdx = 8;
  let prevBlank = -1;

  for (let step = 0; step < 84; step += 1) {
    const candidates = getNeighbors(blankIdx).filter((n) => n !== prevBlank);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    tiles[blankIdx] = tiles[pick];
    tiles[pick] = 8;
    prevBlank = blankIdx;
    blankIdx = pick;
  }

  if (isBoardSolved(tiles)) {
    const pick = getNeighbors(blankIdx)[0];
    tiles[blankIdx] = tiles[pick];
    tiles[pick] = 8;
  }
  return tiles;
}

/**
 * STAGE 4: 3x3 Sliding Photo Puzzle.
 * Uses the supplied puzzle photograph while preserving its natural aspect ratio and faces.
 */
export default function PhotoPuzzleStage({ onNext, onBurstHearts }) {
  const [tiles, setTiles] = useState(() => createSolvableShuffle());
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);
  const [aspectRatio, setAspectRatio] = useState("3 / 4");
  const boardRef = useRef(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      if (img.naturalWidth && img.naturalHeight) {
        setAspectRatio(`${img.naturalWidth} / ${img.naturalHeight}`);
      }
    };
    img.src = PUZZLE_PHOTO.src;
  }, []);

  const handleRestart = () => {
    setTiles(createSolvableShuffle());
    setMoves(0);
    setSolved(false);
  };

  const handleTileClick = (pos) => {
    if (solved) return;
    const blankIdx = tiles.indexOf(8);
    if (!getNeighbors(blankIdx).includes(pos)) return;

    const nextTiles = [...tiles];
    nextTiles[blankIdx] = nextTiles[pos];
    nextTiles[pos] = 8;
    setTiles(nextTiles);
    setMoves((prev) => prev + 1);

    if (isBoardSolved(nextTiles)) {
      setSolved(true);
      if (boardRef.current && onBurstHearts) {
        const rect = boardRef.current.getBoundingClientRect();
        onBurstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 38);
      }
    }
  };

  return (
    <section className="card puzzle-card" aria-labelledby="puzzle-title">
      <span className="badge">🧩 Stage 4 • A Little Memory Puzzle</span>
      <h2 id="puzzle-title" className="stage-title">
        Put Every Piece Together ❤️
      </h2>
      <p className="stage-subtitle">
        Tap or click a tile next to the empty space to slide it back into place.
      </p>

      <div className="puzzle-controls-bar">
        <span className="status-pill">Moves: {moves}</span>
        <button
          type="button"
          className="btn btn-secondary small-btn"
          onClick={handleRestart}
        >
          <span>Restart ↺</span>
        </button>
      </div>

      <div className="puzzle-workspace">
        <div
          ref={boardRef}
          className={`puzzle-board ${solved ? "solved" : ""}`}
          style={{ aspectRatio }}
          role="grid"
          aria-label="3 by 3 sliding photo puzzle"
        >
          {solved ? (
            <img
              src={PUZZLE_PHOTO.src}
              alt={PUZZLE_PHOTO.alt}
              className="puzzle-complete-img"
            />
          ) : (
            tiles.map((tileId, pos) => {
              const isBlank = tileId === 8;
              if (isBlank) {
                return (
                  <button
                    key={`blank-${pos}`}
                    type="button"
                    className="puzzle-tile blank"
                    aria-label="Empty puzzle slot"
                    disabled
                  />
                );
              }
              const origRow = Math.floor(tileId / GRID_SIZE);
              const origCol = tileId % GRID_SIZE;
              return (
                <button
                  key={`tile-${tileId}`}
                  type="button"
                  className="puzzle-tile"
                  aria-label={`Puzzle piece ${tileId + 1}`}
                  onClick={() => handleTileClick(pos)}
                  style={{
                    backgroundImage: `url("${PUZZLE_PHOTO.src}")`,
                    backgroundSize: "300% 300%",
                    backgroundPosition: `${origCol * 50}% ${origRow * 50}%`,
                  }}
                />
              );
            })
          )}
        </div>

        <div className="puzzle-reference-wrap">
          <span className="ref-label">Reference Photo</span>
          <img src={PUZZLE_PHOTO.src} alt={PUZZLE_PHOTO.alt} />
        </div>
      </div>

      {solved && (
        <div className="solved-banner">
          <p className="solved-message">
            You put every little piece together... just like you make everything feel complete. ❤️
          </p>
        </div>
      )}

      <div className="stage-actions">
        <button
          type="button"
          className="btn btn-glow"
          disabled={!solved}
          onClick={onNext}
        >
          <span>NEXT 💍</span>
        </button>
      </div>
    </section>
  );
}
