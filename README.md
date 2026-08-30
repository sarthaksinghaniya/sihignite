# 🏎️ TECHNEEKX // SIH 2026 Problem Statements Command Center

<div align="center">

![TECHNEEKX](https://img.shields.io/badge/TECHNEEKX-F1%20RACE%20CONTROL-FF2D3D?style=for-the-badge&logo=formula1&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js%2016-Turbopack-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS v4](https://img.shields.io/badge/TailwindCSS%20v4-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-00D4FF?style=for-the-badge)
![Deployment](https://img.shields.io/badge/Deploy-Netlify%20Ready-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

**BUILD. COMPETE. INNOVATE. — ENGINEER THE FUTURE.**

*A high-performance F1-inspired telemetry command center and intelligent search engine for all 226 Smart India Hackathon (SIH) 2026 Problem Statements.*

[🚀 Live Demo](https://sih2026.vuce.in) • [📖 Documentation](#-getting-started) • [🤝 Contributing](CONTRIBUTING.md) • [⚖️ License](LICENSE)

</div>

---

## ⚡ Overview

**TECHNEEKX SIH 2026 Problem Statements Portal** is an ultra-fast, community-driven dashboard combining **Apple iOS precision aesthetics** with an **F1 Pit-Wall Telemetry Command Center**. It enables hackathon participants, mentors, and developers to explore, analyze, search, filter, and shortlist official SIH 2026 problem statements with zero latency.

### 🌟 Key Highlights

- 🏎️ **F1 Telemetry Dashboard**: Real-time category breakdown (172 Software, 54 Hardware), ministry distributions, and interactive domain metrics.
- ⚡ **Spotlight Fuzzy Search**: Blazing-fast client-side search across titles, descriptions, IDs, themes, and organizations with `⌘K` command palette.
- 📱 **Apple iOS Liquid Glass UI**: Ultra-clean frosted glass surfaces, backdrop blurs, fluid micro-interactions, and refined typography.
- ⭐ **Shortlist & Local Storage**: Bookmark problem statements, track team selections, and export shortlist directly to WhatsApp.
- 📝 **Private In-Browser Notes**: Take private Markdown notes directly on any problem statement—persisted locally with 100% privacy.
- 🌐 **Multilingual Support**: Seamless English (`/en`) and Hindi (`/hi`) localization powered by `next-intl`.
- 📊 **Open Data Distribution**: Complete structured datasets accessible in both JSON and CSV formats.
- 🚀 **100% Static & SEO Optimized**: Pre-rendered static pages (SSG) for all 562+ routes with Schema.org dataset metadata and dynamic OpenGraph social cards.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router + Turbopack)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom iOS Glassmorphism Tokens
- **Icons**: [Geist Icons](https://vercel.com/geist) & [Lucide React](https://lucide.dev/)
- **Localization**: [next-intl](https://next-intl-docs.vercel.app/)
- **Fuzzy Search Engine**: [Fuse.js](https://www.fusejs.io/) & [cmdk](https://cmdk.paco.me/)
- **State & Storage**: Custom reactive hooks with `localStorage` persistence
- **Deployment**: Netlify (`@netlify/plugin-nextjs`) / Vercel

---

## 📁 Repository Structure

```tree
sih-2026-problem-statements/
├── data/                       # Scraped dataset files
│   ├── sih2026_ps.json         # Master problem statements JSON
│   └── sih2026_ps.csv          # Master problem statements CSV
├── ps_2026/                    # Raw crawler data dumps
├── scripts/                    # Python data extraction & parser scripts
├── web/                        # Next.js 16 Web Application
│   ├── messages/               # i18n translation dictionaries (en.json, hi.json)
│   ├── src/
│   │   ├── app/                # Next.js App Router ([locale], sitemap, robots)
│   │   ├── components/         # UI components, cards, search, telemetry HUD
│   │   │   ├── ui/             # Reusable primitives (Buttons, Badges, Tabs, etc.)
│   │   │   ├── explorer.tsx    # Problem statement grid/list filtering engine
│   │   │   ├── ps-card.tsx     # Apple iOS glassmorphic PS challenge card
│   │   │   ├── search-bar.tsx  # Spotlight search with live popover suggestions
│   │   │   └── site-footer.tsx # TechNeekX race telemetry footer
│   │   ├── hooks/              # Custom React hooks (useExplorer, useShortlist, etc.)
│   │   └── lib/                # Search algorithms, routing helpers, constants
│   ├── netlify.toml            # Web sub-directory Netlify configuration
│   └── package.json            # Dependencies and npm build scripts
├── netlify.toml                # Root Netlify CI/CD build configuration
├── CONTRIBUTING.md             # Contribution guide & code standards
└── LICENSE                     # MIT License
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v20.x` or higher
- **npm**: `v10.x` or higher (or `pnpm` / `bun`)

### 1. Clone the Repository

```bash
git clone https://github.com/sarthaksinghaniya/sih-2026-problem-statements.git
cd sih-2026-problem-statements/web
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en) in your browser.

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 🌐 Deployment

### Deploy to Netlify

This repository includes deployment configurations ([`netlify.toml`](netlify.toml)):

1. Push your repository to GitHub.
2. Link the repository in [Netlify](https://app.netlify.com/).
3. Netlify will auto-detect Next.js via `@netlify/plugin-nextjs` and build the application cleanly.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Please check the [CONTRIBUTING.md](CONTRIBUTING.md) guide before opening a Pull Request.

---

## 📄 License & Attribution

- **Code License**: Distributed under the **MIT License**. See [`LICENSE`](LICENSE) for details.
- **Data License**: Content & problem statement datasets licensed under [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/).
- **Rights**: © 2026 **TECHNEEKX**. All rights reserved.
- **Maintainer**: Maintained by [**sarthaksinghaniya**](https://github.com/sarthaksinghaniya).

---

<div align="center">
  <sub>TECHNEEKX // F1 RACE CONTROL • TECH × INNOVATION × COMPETITION</sub>
</div>
