/**
 * Configuration for all bundled personal photographs, captions, order, and audio.
 * Assets live under public/assets/ and are served directly by Vite.
 */
export const STAGE_LIST = [
  { id: "balloon", label: "1", title: "Heart Balloon" },
  { id: "letter", label: "2", title: "Love Letter" },
  { id: "memories", label: "3", title: "Our Memories" },
  { id: "puzzle", label: "4", title: "Photo Puzzle" },
  { id: "proposal", label: "5", title: "The Proposal" },
];

export const BACKGROUND_SONG = {
  src: `${import.meta.env.BASE_URL}assets/audio/our song.mp3`,
  title: "Our Song ❤️",
};

export const PUZZLE_PHOTO = {
  src: `${import.meta.env.BASE_URL}assets/puzzle/puzzle-photo.jpg`,
  alt: "Our sweet puzzle memory",
};

export const PROPOSAL_PHOTO = {
  src: `${import.meta.env.BASE_URL}assets/proposal/proposal-photo.jpg`,
  alt: "Us together in matching hoodies",
};

export const MEMORIES_PHOTOS = [
  {
    id: 1,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-01.jpg`,
    caption: "The beginning of something beautiful ❤️",
    tilt: "-2deg",
    tape: "pink",
    sticker: "🌸",
  },
  {
    id: 2,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-02.jpg`,
    caption: "Holding your hand feels like home.",
    tilt: "1.8deg",
    tape: "lavender",
    sticker: "💗",
  },
  {
    id: 3,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-03.jpg`,
    caption: "Wrapped in your smile, nothing else matters ✨",
    tilt: "-1.5deg",
    tape: "cream",
    sticker: "⭐",
  },
  {
    id: 4,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-04.jpg`,
    caption: "One of my favourite memories with you.",
    tilt: "2.2deg",
    tape: "pink",
    sticker: "🦋",
  },
  {
    id: 5,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-05.jpg`,
    caption: "Right here in your arms is my favourite place.",
    tilt: "-1.8deg",
    tape: "lavender",
    sticker: "🌷",
  },
  {
    id: 6,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-06.jpg`,
    caption: "Every moment with you is special. 🖤",
    tilt: "1.6deg",
    tape: "cream",
    sticker: "✨",
  },
  {
    id: 7,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-07.jpg`,
    caption: "Two hearts glowing a little brighter together 💕",
    tilt: "-2.1deg",
    tape: "pink",
    sticker: "💖",
  },
  {
    id: 8,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-08.jpg`,
    caption: "That look and laugh I fall in love with every day.",
    tilt: "1.9deg",
    tape: "lavender",
    sticker: "🌼",
  },
  {
    id: 9,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-09.jpg`,
    caption: "Never letting go of this hand. ❤️",
    tilt: "-1.4deg",
    tape: "cream",
    sticker: "💫",
  },
  {
    id: 10,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-10.jpg`,
    caption: "I wish I could relive this moment forever.",
    tilt: "2deg",
    tape: "pink",
    sticker: "🌺",
  },
  {
    id: 11,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-11.jpg`,
    caption: "Side by side through every crowd and every season.",
    tilt: "-1.6deg",
    tape: "lavender",
    sticker: "💞",
  },
  {
    id: 12,
    src: `${import.meta.env.BASE_URL}assets/memories/memory-12.jpg`,
    caption: "And I want a million more memories with you. ❤️",
    tilt: "1.5deg",
    tape: "pink",
    sticker: "🎀",
  },
];
