# Hitesh Saha — Animated Portfolio 🚀

A personal portfolio website built with **React**, **Three.js**, and **GSAP** — featuring a fully interactive 3D animated character, physics-based tech stack balls, scroll-driven animations, and a smooth cinematic loading experience.

![Portfolio Preview](public/images/preview.png)

---

## ✨ Features

- 🎭 **Animated 3D Character** — Rigged character rendered with Three.js & Draco compression
- 🎱 **Physics Tech Stack** — Interactive ball pit with real-time physics (React Three Rapier) showcasing 13+ tech logos
- 🖱️ **Custom Cursor** — Smooth magnetic cursor with context-aware states
- 📜 **Scroll-Driven Animations** — GSAP ScrollSmoother + ScrollTrigger for cinematic transitions
- ⚡ **Animated Loading Screen** — Gamified intro with progress bar and interactive start gate
- 🌊 **Marquee Sections** — Smooth infinite-scroll tech strips
- 📱 **Fully Responsive** — Optimised layout across desktop, tablet, and mobile
- 📬 **Contact & Social** — Direct links to email, GitHub, LinkedIn, Twitter, Instagram

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript, Vite |
| **3D / Graphics** | Three.js, React Three Fiber, React Three Drei, React Three Rapier |
| **Animations** | GSAP 3, ScrollSmoother, ScrollTrigger |
| **Post-processing** | @react-three/postprocessing, N8AO |
| **Icons** | react-icons |
| **Marquee** | react-fast-marquee |
| **Analytics** | Vercel Analytics |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Character/       # 3D rigged character & scene
│   ├── styles/          # Component-scoped CSS
│   ├── About.tsx        # About me section
│   ├── Career.tsx       # Work experience timeline
│   ├── Contact.tsx      # Contact & social links
│   ├── Landing.tsx      # Hero section
│   ├── Loading.tsx      # Animated loading screen
│   ├── Navbar.tsx       # Navigation + scroll smoother
│   ├── TechStack.tsx    # Physics ball pit
│   ├── WhatIDo.tsx      # Services / skills breakdown
│   └── Work.tsx         # Projects showcase
├── context/
│   └── LoadingProvider.tsx
├── data/
│   └── boneData.ts      # Character bone animation data
└── main.tsx
public/
├── images/              # Project screenshots & tech logos
├── models/              # 3D character model (.glb) + HDR
├── draco/               # Draco decoder for mesh compression
└── resume/              # Hitesh_Saha_Resume.pdf
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `>=18`
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/Hitesh-Saha/animated-portfolio.git
cd animated-portfolio

# Install dependencies
npm install
```

### ⚠️ GSAP Club Plugins Notice

This project uses **GSAP trial plugins** (`gsap-trial`) for `ScrollSmoother`. The trial version works locally but **cannot be deployed to production**.

To deploy, you need a [GSAP Club membership](https://gsap.com/pricing/) and replace `gsap-trial` with the official club plugins.

See [GSAP installation docs](https://gsap.com/docs/v3/Installation/) for full setup.

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

```bash
npm run build
```

---

## 💼 Portfolio Sections

| Section | Description |
|---|---|
| **Landing** | Hero with animated name and role cycling |
| **About** | Bio — Software Engineer, AI Engineer, 5 years experience |
| **Career** | Timeline: Ziroh Labs → Mercedes-Benz R&D (MBRDI) → Boeing India |
| **Tech Stack** | Interactive physics ball pit with 13+ tech logos |
| **What I Do** | Frontend, Backend, and DevOps skill breakdown |
| **Work** | Featured projects: SendEase, Feast AI, ForeXast, KUCafe, Portfolio |
| **Contact** | Email, GitHub, LinkedIn, Twitter, Instagram |

---

## 📬 Contact

**Hitesh Saha**
- 📧 [hiteshsaha52@gmail.com](mailto:hiteshsaha52@gmail.com)
- 💼 [LinkedIn](https://www.linkedin.com/in/hitesh-saha-5401671b3)
- 🐙 [GitHub](https://github.com/Hitesh-Saha)
- 🐦 [Twitter / X](https://x.com/hiteshsaha03?s=21)
- 📸 [Instagram](https://www.instagram.com/its_hitesh_dev)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
