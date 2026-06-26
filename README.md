# 👑 The Legacy of Lionel Messi

A premium, cinematic, interactive digital museum built with Next.js 14, Three.js, Framer Motion, and GSAP.

---

## ✨ Features

- **4 Era Cards** — Barcelona, Argentina, Inter Miami, King Messi (locked until all 3 eras explored)
- **3D Mouse-tracking tilt** on every card with dynamic shimmer reflections
- **Three.js ambient scene** — rotating star field and glowing rings in the background
- **Animated particle field** — floating gold & white particles
- **King Messi unlock sequence** — golden flash + reveal animation after visiting all eras
- **Animated stat counters** — numbers count up on scroll-enter
- **Scroll-reveal sections** — cinematic reveal as you scroll each era
- **Progress indicator** — dots show which eras you've visited
- **Themed era environments** — unique color palettes, gradients, and ambient lighting per era
- **Loading screen** with progress bar
- **Responsive** — works on desktop and mobile

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Three.js scene + loading screen
│   ├── page.tsx            # Main page orchestrating landing ↔ era views
│   └── globals.css         # Global styles, animations, CSS variables
├── components/
│   ├── cards/
│   │   ├── EraCard.tsx     # Individual 3D tilt card with shimmer + ring
│   │   └── CardsArena.tsx  # Positions all 4 cards, handles unlock sequence
│   ├── eras/
│   │   ├── BarcaEra.tsx    # Barcelona era full-page experience
│   │   ├── ArgEra.tsx      # Argentina era with World Cup timeline
│   │   ├── MiamiEra.tsx    # Inter Miami era
│   │   ├── KingEra.tsx     # King Messi — the final chapter
│   │   └── EraView.tsx     # Wrapper with enter/exit animations + back button
│   └── ui/
│       ├── ParticleField.tsx   # Canvas-based floating particle system
│       ├── ThreeScene.tsx      # Three.js star field + floating rings
│       ├── AnimatedCounter.tsx # Intersection-observer triggered count-up
│       └── LoadingScreen.tsx   # Entry loading animation
├── hooks/
│   ├── useMouseTilt.ts     # requestAnimationFrame mouse-tilt for cards
│   ├── useScrollReveal.ts  # IntersectionObserver scroll reveal
│   └── useCounter.ts       # Animated number counter hook
└── lib/
    └── eraData.ts          # All era content, stats, timelines, records
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--gold` | `#D4AF37` | King Messi, accents, particles |
| `--gold2` | `#F5D06E` | Shimmer highlights |
| `--barca-blue` | `#004D98` | Barcelona primary |
| `--barca-red` | `#A50044` | Barcelona secondary |
| `--barca-gold` | `#EDBB00` | Barcelona accent |
| `--arg-blue` | `#74ACDF` | Argentina primary |
| `--arg-gold` | `#F6B40E` | Argentina accent |
| `--miami-pink` | `#F7B5CD` | Inter Miami signature |

---

## 🔒 King Messi Unlock

Visit Barcelona, Argentina, and Inter Miami eras in any order, then return to the landing page. The King Messi card:
1. Darkens the environment
2. Emits a golden radial flash
3. Rises and scales up
4. Unlocks with full glow

---

## 🛠 Tech Stack

| Library | Purpose |
|---------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Utility classes |
| Framer Motion | Page/card transitions, AnimatePresence |
| React Three Fiber | Three.js in React |
| Three.js / @react-three/drei | 3D star field, rings |
| Lucide React | Icons (Trophy, ArrowLeft, Lock) |
| CSS Animations | Float, shimmer, ring pulse, crown glow |

---

## 📱 Responsive

- Desktop: full 3D card arena with hover effects
- Mobile: cards stack responsively, touch-friendly

---

*"There is no debate. There is no argument. There is only one name."*
