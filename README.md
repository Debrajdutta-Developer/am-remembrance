# রাগ কোরো না প্লিজ... — A Digital Scrapbook Apology

An immersive, intimate, handmade digital scrapbook apology experience. It creates a warm, cinematic keepsake space for a visitor to read custom memories, listen to soft rain and music box notes, and explore desk secrets.

---

## 📖 What It Works (Features)

- **Atmospheric Intro**: Gentle, handwriting-styled intro screens that transition into a sealed wax envelope.
- **Interactive Desk Environment**: A cozy room scene set against background rain sounds, a warm flickering candle, and a customizable music box.
- **Realistic Page-Flipping Scrapbook**: A 3D-perspective book that the reader can manually swipe or tap to turn pages, containing customized text, photos, and drawings.
- **Ambient Post-Book Exploration**: After reading the book, the room enters dawn. The visitor can explore the desk to find secrets: tap the candle for wishes, open a drawer to find a hidden ticket, read a private letter, or upload/listen to a voice cassette.

---

## 🛠️ How It Works (Architecture & Mechanics)

The project is built on **TanStack Start**, **React**, and **Framer Motion**:

1. **State-Driven Storytelling (`Experience.tsx`)**:
   An orchestration component manages the user's journey using a sequential state machine (`Stage`):
   `intro` ➔ `desk` ➔ `opening` ➔ `reading` ➔ `ending`
   
2. **Smooth Page Turns (`Book.tsx`)**:
   Uses `framer-motion` with `rotateY` transforms, custom easing, and pointer tracking to simulate real 3D page-flipping physics.
   
3. **Synthesis & Audio Mix (`AudioController.tsx` & `AmbientDesk.tsx`)**:
   Uses standard browser HTML5 audio for ambient loops (rain, background song) and maps frequencies to dynamically play chime melodies on a virtual music box via the browser's native **Web Audio API**.

---

## ⚡ Why It Works (Performance & Design Rationale)

- **Early Asset Preloading**:
  Large graphic assets (such as the `book-closed.png` book cover and the high-resolution `desk-scene.jpg`) are preloaded asynchronously inside a `useEffect` hook as soon as the app mounts. This ensures that they are fully downloaded and cached in the browser by the time the intro finishes, preventing any loading delays, empty text-only states, or jarring image pops on the desk screen.
  
- **Vignette & Blend Modes**:
  Uses CSS blend modes (`mix-blend-mode: screen`), gradients, and custom blur filters to overlay dust motes, candle glows, and light washes over image binaries without needing heavy videos or large dynamic visual renders.

---

## 🚀 Getting Started

To run the project locally, install dependencies and start the development server:

```bash
# Install dependencies
bun install   # or npm install

# Start local server
bun dev       # or npm run dev
```
