# Virtual IoT & Robotics Learning Lab

A browser-based learning platform for students in Classes 1 to 9. It introduces electronics, coding, IoT, and robotics through short lessons, component guides, quizzes, and interactive simulations.

## Features

- Class-based recommendations for Classes 1 to 9
- Library of 12 electronic components
- Six interactive virtual experiments
- Eight introductory coding lessons
- Three quiz levels with instant feedback
- Progress tracking and achievement badges
- LocalStorage persistence without accounts
- Responsive desktop, tablet, and mobile layouts

## Experiments

1. LED ON/OFF circuit
2. Traffic light sequence
3. Automatic street light using an LDR
4. Ultrasonic distance sensor
5. Servo motor controller
6. Smart-home automation

The experiments are educational simulations. They do not connect to physical hardware or external networks.

## Technology

- React
- Vite
- React Router
- Lucide React
- Plain CSS
- Browser LocalStorage

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
public/              Static assets
src/components/      Shared interface components
src/context/         Progress state
src/data/            Lessons, quizzes, experiments, and component data
src/experiments/     Interactive simulators
src/pages/           Routed pages
src/styles/          Application styles
src/utils/           Storage helpers
```

## Deployment

This is a static frontend application. Use the following settings on Cloudflare Pages, Netlify, or Vercel:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |

When using a host other than Cloudflare Pages, configure unmatched routes to serve `index.html` so that React Router pages also work when refreshed directly.

## Progress storage

Progress is stored in the current browser. It is not synchronized between devices and no personal information is collected.
