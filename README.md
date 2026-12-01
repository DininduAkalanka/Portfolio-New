# Dinindu Akalanka — Portfolio

A high-performance, single-page portfolio application built with React 19 and Vite. The application showcases technical projects, professional experience, certifications, and services through a modern dark-mode interface with fluid animations, an interactive neural network canvas, and a fully responsive layout optimized for all device classes.

[![CI/CD Pipeline](https://github.com/DininduAkalanka/Portfolio-New/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/DininduAkalanka/Portfolio-New/actions/workflows/ci-cd.yml)

---

## Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Testing](#testing)
- [Deployment](#deployment)
- [CI/CD Pipeline](#cicd-pipeline)
- [License](#license)

---

## Overview

This portfolio is engineered as a component-driven React single-page application that prioritizes performance, accessibility, and visual polish. It serves as both a professional portfolio and a reference implementation of modern frontend engineering practices including context-based state management, code splitting, automated testing, and continuous deployment.

---

## Technology Stack

### Core

| Layer          | Technology                                      |
|----------------|--------------------------------------------------|
| Framework      | React 19.2                                       |
| Build Tool     | Vite 8                                           |
| Routing        | React Router DOM 7                               |
| Animation      | Framer Motion 12                                 |
| Icons          | Lucide React, React Icons, Font Awesome 6        |
| Typography     | Inter, Space Grotesk, Satoshi (Google Fonts / Fontshare) |

### Development and Quality Assurance

| Category       | Technology                                       |
|----------------|--------------------------------------------------|
| Testing        | Vitest 4, React Testing Library 16, jsdom 29     |
| Linting        | ESLint 10 with React Hooks and React Refresh plugins |
| CI/CD          | GitHub Actions                                   |
| Hosting        | Vercel (Edge Network)                            |

---

## Architecture

```
Application Layer
├── React Router (SPA routing with 404 fallback)
├── Context Providers
│   ├── ThemeContext (dark/light mode with system preference detection)
│   └── PortfolioContext (read-only provider for the static content in src/data)
├── ErrorBoundary (per-section fault isolation)
└── Component Tree
    ├── Navbar (scroll-spy, intersection observer, responsive drawer)
    ├── Hero (animated roles, neural network canvas, interactive console)
    ├── About (bio, statistics, downloadable resume)
    ├── Skills (categorized grid with custom SVG skill icons)
    ├── Projects (filterable cards with modal detail views)
    ├── Experience (timeline with credential links)
    ├── Certifications (continuous accessible carousel)
    ├── Services (feature cards with hover interactions)
    ├── Contact (form with Web3Forms API integration)
    └── Footer (social links, back-to-top)
```

### Key Design Decisions

- **Context over Redux**: The application uses React Context for state management. Given the single-page scope, Context provides adequate state propagation without the overhead of external state libraries.
- **Content as Code**: All portfolio content lives in `src/data/defaultData.js`. Editing that file and pushing to `main` is the publishing workflow, so every visitor sees the same reviewed, version-controlled content and nothing is persisted in the browser.
- **Per-Section Error Boundaries**: Each section is wrapped in an ErrorBoundary component. If a single section encounters a rendering error, the remainder of the page continues to function without interruption.
- **Canvas-Based Neural Network Animation**: The hero section renders a custom HTML5 Canvas animation simulating a neural network with particle nodes, synapse connections, and signal pulses. The implementation uses requestAnimationFrame for 60fps rendering with automatic particle density reduction on mobile devices.

---

## Features

### Visual and Interaction Design

- Dark and light theme toggle with system preference auto-detection and anti-FOUC (Flash of Unstyled Content) script
- Respects the OS "reduce motion" setting (framer-motion `MotionConfig` + CSS); the hero canvas pauses when off-screen
- Scroll-triggered entrance animations via Framer Motion with viewport intersection
- Interactive neural network canvas with mouse-reactive particle physics
- Animated typing effect for role titles in the hero section
- Smooth scroll navigation with active section tracking via IntersectionObserver

### Content Sections

- **Hero**: Animated role typewriter, neural canvas background, editor card generated from portfolio data, social links, and call-to-action buttons
- **About**: Professional biography with downloadable resume integration
- **Skills**: Categorized technology proficiency grid (Languages, Frontend, Backend, AI/ML, DevOps) with 50+ custom SVG icons
- **Projects**: Filterable project showcase with category tabs (All, AI/ML, Web, Mobile, Desktop), expandable detail modals, live demo links, and GitHub repository links
- **Education & Experience**: Education-first timeline with a sticky date/type rail, highlighted degree card, labelled coursework tiles and tech chips
- **Certifications**: Continuously gliding Swiper carousel with a 'View All Certifications on LinkedIn' call to action; accessible (visible play/pause, prev/next, keyboard support, pauses on hover/focus and off-screen, no autoplay for reduced-motion users) of credentials from Coursera, HackerRank, LinkedIn Learning, and Frontend Masters
- **Services**: Four capability cards in a responsive grid; on phones a swipeable carousel (no autoplay) with pagination and prev/next controls
- **Contact**: Validated contact form with Web3Forms API integration for serverless email delivery

### Technical

- Full SEO implementation: Open Graph, Twitter Card, JSON-LD structured data, semantic HTML
- Responsive layout tested across mobile (360px), tablet (768px), and desktop (1440px+) breakpoints
- Accessibility: skip-to-content link, semantic landmarks, ARIA labels on interactive elements
- Custom 404 page with navigation back to the main portfolio

---

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── ci-cd.yml              # GitHub Actions pipeline
├── public/
│   └── projects/                  # Project screenshots and certification images
├── src/
│   ├── assets/                    # Static assets (profile photo)
│   ├── components/
│   │   ├── __tests__/             # Component unit tests
│   │   ├── Navbar.jsx             # Navigation with scroll-spy
│   │   ├── Hero.jsx               # Hero section with typewriter animation
│   │   ├── HeroCanvas.jsx         # Neural network canvas renderer
│   │   ├── InteractiveConsole.jsx  # Terminal-style code display
│   │   ├── About.jsx              # Biography and stats
│   │   ├── Skills.jsx             # Technology proficiency grid
│   │   ├── SkillIcons.jsx         # 50+ custom SVG technology icons
│   │   ├── Projects.jsx           # Filterable project showcase
│   │   ├── ProjectModal.jsx       # Project detail modal
│   │   ├── Experience.jsx         # Professional timeline
│   │   ├── Certifications.jsx     # Credential carousel
│   │   ├── Services.jsx           # Capability cards
│   │   ├── Contact.jsx            # Contact form with API submission
│   │   ├── Footer.jsx             # Footer with social links
│   │   └── ErrorBoundary.jsx      # Fault-isolating error wrapper
│   ├── context/
│   │   ├── PortfolioContext.jsx   # Centralized data provider
│   │   └── ThemeContext.jsx       # Theme state management
│   ├── data/
│   │   └── defaultData.js         # Portfolio content (projects, skills, experience)
│   ├── pages/
│   │   ├── Portfolio.jsx          # Main portfolio page layout
│   │   └── NotFound.jsx           # 404 error page
│   ├── index.css                  # Design system (tokens, utilities, components)
│   ├── App.jsx                    # Root component with routing
│   └── main.jsx                   # Application entry point
├── index.html                     # HTML entry with SEO meta tags and JSON-LD
├── vercel.json                    # Vercel deployment configuration
├── vite.config.js                 # Vite and Vitest configuration
├── vitest.setup.js                # Test environment setup
├── eslint.config.js               # ESLint configuration
└── package.json                   # Dependencies and scripts
```

---

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite 8); CI runs Node 22
- npm 9 or higher

### Installation

```bash
git clone https://github.com/DininduAkalanka/Portfolio-New.git
cd Portfolio-New
npm ci
cp .env.example .env   # then add your Web3Forms key to enable the contact form
```

### Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

The optimized bundle is output to the `dist/` directory.

---

## Testing

The project includes a unit test suite covering core components using Vitest and React Testing Library.

```bash
npm run lint   # ESLint (must pass in CI)
npm run test   # Vitest + React Testing Library
```

### Test Coverage

| Test File              | Scope                                               |
|------------------------|------------------------------------------------------|
| Hero.test.jsx          | Heading render, social links, CTA buttons, console mock |
| Navbar.test.jsx        | Navigation links, smooth scroll, IntersectionObserver active state |
| Contact.test.jsx       | Form render, field updates, validation errors, API submission |
| Projects.test.jsx      | Header render, filter categories, category filtering  |
| ThemeContext.test.jsx   | Theme provider context state                         |

---

## Deployment

The application is configured for deployment on the Vercel platform.

### Vercel Configuration

The `vercel.json` file handles SPA client-side routing rewrites and static asset cache headers:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/((?!assets/).*)", "destination": "/index.html" }
  ]
}
```

Hashed files under `/assets/` are excluded from the SPA fallback so a missing bundle returns a real 404 instead of HTML. The full file also sets long-lived caching for `/assets/`, a 7-day cache for `/projects/` images, and baseline security headers.

> **Custom domain:** the canonical URL in `index.html`, `public/robots.txt` and `public/sitemap.xml` points at the Vercel URL. Update all three if you add a custom domain.

### Deployment Steps

1. Import the repository on [vercel.com](https://vercel.com).
2. Vercel auto-detects the Vite framework and applies the correct build settings.
3. Every push to the `main` branch triggers an automatic production deployment.
4. Pull requests generate isolated preview deployments with unique URLs.

---

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci-cd.yml`) runs on every push and pull request to the `main` branch:

```
Checkout -> Setup Node.js 22 -> Install Dependencies -> Lint -> Run Unit Tests -> Build Production Bundle
```

The pipeline ensures that no code reaches production without passing the full test suite and completing a successful build.

---

## License

This project is proprietary software. All rights reserved.

Copyright 2026 Dinindu Akalanka.
