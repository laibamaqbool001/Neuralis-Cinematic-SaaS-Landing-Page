# Neuralis — Cinematic SaaS Landing Page

<div align="center">

**A scroll-reactive, cinematic SaaS landing page built to demonstrate production-grade front-end engineering.**

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square)](https://greensock.com/scrolltrigger/)
[![Lenis](https://img.shields.io/badge/Lenis-Smooth%20Scroll-black?style=flat-square)](https://github.com/studio-freight/lenis)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-white?style=flat-square)](./LICENSE)

</div>

---

## Overview

Neuralis is a fully designed, scroll-reactive marketing site for a fictional AI SaaS platform — built as a **portfolio centerpiece** to showcase cinematic front-end engineering. Every section is purposefully crafted: from a 3D neural core hero to a parallax dashboard preview, animated pricing tiers, and a glass-card testimonial strip.

The project demonstrates mastery of **scroll-driven animation**, **conversion-focused SaaS design**, and **clean React architecture** — the skills most in-demand for senior front-end and product engineering roles.

---

## Features

### Animations & Motion
- **Hero 3D scene** — neural core rotation, orbiting rings with live color shifts, particle drift, and an evolving background gradient, all driven by GSAP timelines
- **Scroll-triggered reveals** — every section animates in via GSAP ScrollTrigger with staggered children
- **Lenis smooth scrolling** — buttery momentum scroll synced to GSAP's ticker for zero jitter
- **Parallax dashboard** — the mission control mockup tilts and scales on scroll
- **Hover depth** — product cards and testimonials use Framer Motion for 3D perspective tilt on hover

### Sections
- **Navbar** — sticky with blur backdrop, responsive mobile menu
- **Hero** — full-viewport 3D canvas, headline with color-cycling word, dual CTAs
- **TrustedBy marquee** — infinite animated wordmark strip for social proof
- **Product Suite** — four interactive module cards (Composer, Conversa, Render, Sentinel) with glow-on-hover
- **Dashboard Preview** — parallax "mission control" section with live indicator badge
- **Platform Features** — 6-item grid with sequential fade-in: sub-100ms inference, versioned prompts, SOC2+GDPR, 24 regions, unified SDK, cost analytics
- **Pricing** — monthly/yearly toggle, three tiers (Starter · Studio · Enterprise) with glowing accents
- **Testimonials** — three glass cards with gradient avatar initials
- **CTA** — scroll-synced radial glow, 14-day trial + walkthrough booking
- **Footer** — structured 4-column links, newsletter subscribe, social icons, large watermark wordmark

---

## Tech Stack

| Technology | Role |
|-----------|------|
| **React 18** | Component architecture, hooks |
| **TailwindCSS 3** | Utility-first styling, responsive layout |
| **GSAP + ScrollTrigger** | Scroll-driven and timeline animations |
| **Lenis** | Smooth scroll momentum |
| **Framer Motion** | Entry animations, hover interactions |
| **Vite 5** | Dev server, HMR, production build |

---

## Setup & Run

```bash
# 1. Clone
git clone https://github.com/yourusername/neuralis-landing.git
cd neuralis-landing

# 2. Install
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```

---

## Project Structure

```
neuralis-landing/
│
├── public/
│   └── assets/            # Static images, fonts
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx           # 3D neural core scene
│   │   ├── TrustedBy.jsx      # Marquee strip
│   │   ├── ProductSuite.jsx   # Module cards
│   │   ├── Dashboard.jsx      # Parallax mission control
│   │   ├── Features.jsx       # 6-item platform grid
│   │   ├── Pricing.jsx        # Toggle pricing tiers
│   │   ├── Testimonials.jsx   # Glass card quotes
│   │   ├── CTA.jsx            # Final conversion section
│   │   └── Footer.jsx
│   │
│   ├── hooks/
│   │   ├── useLenis.js        # Smooth scroll setup
│   │   └── useScrollTrigger.js
│   │
│   ├── utils/
│   │   └── animations.js      # Shared GSAP helpers
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── screenshots/               # README preview images
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## Design System

| Token | Value |
|-------|-------|
| Background | `#040C10` |
| Surface | `#0D1F2D` |
| Accent Cyan | `#00D4E8` |
| Accent Pink | `#E040FB` |
| Accent Purple | `#9B59FF` |
| Text Primary | `#FFFFFF` |
| Text Muted | `#6B7F8A` |
| Border | `rgba(255,255,255,0.08)` |

**Typography:** Display — `Syne` · Body — `DM Sans`

---

## Pricing Tiers (as designed)

| Plan | Price | Highlights |
|------|-------|-----------|
| **Starter** | Free | 10K tokens/mo, 1 workspace, Composer + Conversa |
| **Studio** | $39/mo (yearly) | 2M tokens, 5 workspaces, all 4 modules, Sentinel threat scoring |
| **Enterprise** | Custom | Unlimited workspaces, private VPC, SOC2 + HIPAA + GDPR, 24/7 SLA |

---

## Case Study

This project was designed to demonstrate:

- **Scroll-driven motion design** — GSAP ScrollTrigger orchestration across 9 sections
- **3D front-end work** — canvas-based neural core without a WebGL framework
- **Conversion-focused SaaS patterns** — above-the-fold hierarchy, trust signals, pricing psychology
- **Clean component architecture** — custom hooks for scroll and animation concerns
- **Production build discipline** — Vite config, code splitting, asset optimization

---

## Author

Laiba Maqbool

---

## License

MIT License © Laiba Maqbool 2026

---

<div align="center">
  <sub>Engineered in low-earth orbit 🛸</sub>
</div>
