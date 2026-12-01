# Our Little Love Story ❤️

A 5-stage interactive romantic proposal game built with **React**, **Vite**, JavaScript, and CSS using your personal photographs and song pre-bundled into `public/assets/`.

## Project Structure

- `public/assets/memories/` — 12 scrapbook memory photographs (`memory-01.jpg` – `memory-12.jpg`)
- `public/assets/puzzle/puzzle-photo.jpg` — Photograph used for the 3×3 sliding puzzle
- `public/assets/proposal/proposal-photo.jpg` — Photograph displayed on the final proposal screen
- `public/assets/audio/our-song.mp3` — Background song for the experience
- `src/config/loveStoryConfig.js` — Photo order, captions, and asset paths
- `src/components/` — Reusable stage and effect components:
  - `HeartBalloonStage.jsx` (Stage 1: Heart Balloon Shooting)
  - `SecretLetterStage.jsx` (Stage 2: Secret Love Letter with typing animation)
  - `MemoriesScrapbookStage.jsx` (Stage 3: Polaroid Scrapbook Slideshow + persistent song controls)
  - `PhotoPuzzleStage.jsx` (Stage 4: Solvable 3×3 Sliding Photo Puzzle)
  - `FinalProposalStage.jsx` (Stage 5: Animated White Cat & Ring + Proposal Finale)

## Running Locally

Requires **Node.js** (18+) and **npm**:

```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (typically `http://localhost:5173/`).

To create a production build:

```bash
npm run build
npm run preview
```
