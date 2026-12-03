# 🚀 Premium Full-Stack Developer & Digital Growth Strategist Portfolio

A world-class, ultra-modern portfolio website engineered for high performance, visual immersion, and client conversions. Built with **React 18, TypeScript, Tailwind CSS, Framer Motion**, and an interactive canvas particle physics engine.

---

## 🌟 Key Features

* **360° Value Proposition:** Seamlessly bridges **1.5+ Years of Custom Full-Stack Development** with **Meta Ads Growth Marketing**, **Social Media Page & Client Handling**, and **Canva & CapCut Video Production**.
* **Apple & Linear-Inspired Bento Grid:** Modular, scannable layout showcasing tech stack, live timezone clock (PKT / UTC), marketing funnels, and agile SLA metrics.
* **Interactive Particle Canvas Background:** High-performance 60fps canvas particles connecting dynamically with cursor proximity.
* **Filterable Projects Showcase:** Multi-category filtering (`All`, `Full-Stack Custom Dev`, `Meta Ads & Growth`, `Canva & CapCut Creative`) with modal deep-dives.
* **Interactive CLI / Mini-Terminal:** Built-in interactive console where tech recruiters and clients can type commands (`skills`, `experience`, `services`, `hire`, `contact`, `clear`) or tap quick-action chips.
* **High-Converting Contact Section:** Form validation, confetti celebration (`canvas-confetti`), instant WhatsApp direct chat, and one-click copy email button.
* **100% Responsive & Accessible:** Designed for mobile, tablet, laptop, and ultra-wide desktop screens.

---

## 🛠️ Tech Stack

* **Framework:** React 18 & TypeScript (Vite bundler)
* **Styling:** Tailwind CSS with custom glassmorphism and glowing gradients
* **Animations:** Framer Motion & CSS keyframe animations
* **Icons:** Lucide React
* **Effects:** Canvas Particle System & Canvas Confetti

---

## 📂 Project Structure

```text
├── src/
│   ├── components/
│   │   ├── Navbar.tsx               # Glassmorphic header with mobile drawer
│   │   ├── Hero.tsx                 # Dynamic rotating role cycler & stats strip
│   │   ├── BentoGrid.tsx            # Modular bento grid with live clock & code preview
│   │   ├── ServicesMatrix.tsx       # 4-pillar detailed service breakdown
│   │   ├── ProjectsShowcase.tsx     # Filterable project gallery with case modals
│   │   ├── InteractiveTerminal.tsx  # In-browser interactive command terminal
│   │   ├── WorkflowProcess.tsx      # 4-step execution roadmap
│   │   ├── Testimonials.tsx         # Client reviews with 5-star ratings
│   │   ├── ContactSection.tsx       # Interactive form & WhatsApp quick chat
│   │   ├── Footer.tsx               # Social links & back-to-top button
│   │   └── ParticleBackground.tsx   # Interactive canvas particle network
│   ├── data/
│   │   └── portfolioData.ts         # Central data source (Edit your info here!)
│   ├── types.ts                     # TypeScript data interfaces
│   ├── App.tsx                      # Root composition
│   ├── main.tsx                     # Entry point
│   └── index.css                    # Tailwind directives & custom glass effects
├── public/                          # Static assets & icons
├── scripts/
│   └── patch-rollup.js              # Automatic cross-platform WASM fallback
├── package.json
└── tailwind.config.js
```

---

## ⚡ Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
```
Creates an optimized, production-ready bundle in the `dist/` directory.

---

## ✏️ How to Customize Your Information

All your personal details, services, projects, and contact info are neatly organized in one single file:
👉 **`src/data/portfolioData.ts`**

Simply update:
- `PERSONAL_INFO.whatsapp`: Enter your personal WhatsApp number (e.g. `https://wa.me/923001234567`).
- `PERSONAL_INFO.email`: Enter your email address.
- `PROJECTS_DATA`: Add or update your own project titles, links, screenshots, and metrics.
- `SERVICES_DATA`: Fine-tune any service descriptions or deliverables.
