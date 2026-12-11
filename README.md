<a id="top"></a>

<div align="center">
  <img src="./public/favicon.svg" width="104" alt="RoboLab robot logo" />

  # Virtual IoT & Robotics Learning Lab

  **A hands-on digital lab for learning electronics, coding, IoT, and robotics.**

  Built for students in **Classes 1–9** with interactive simulations, guided lessons, quizzes, and browser-based progress tracking.

  <p>
    <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=0f172a" alt="React 19.3" />
    <img src="https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=ffffff" alt="Vite 8.3" />
    <img src="https://img.shields.io/badge/Storage-LocalStorage-16A085?style=for-the-badge&logo=googlechrome&logoColor=ffffff" alt="LocalStorage" />
    <img src="https://img.shields.io/badge/License-MIT-F4B942?style=for-the-badge" alt="MIT License" />
  </p>

  [Overview](#overview) · [Features](#features) · [Experiments](#virtual-experiments) · [Learning Flow](#learning-flow) · [Quick Start](#quick-start) · [Deployment](#deployment)
</div>

---

<div align="center">
  <img src="./docs/robolab-preview.png" alt="Virtual IoT and Robotics Learning Lab homepage" width="100%" />
</div>

---

## Overview

Virtual IoT & Robotics Learning Lab turns beginner electronics and programming concepts into activities students can see and control. Learners can switch circuits, adjust sensors, move a servo, automate a smart room, complete lessons, and test their understanding without requiring physical hardware.

> [!NOTE]
> The experiments are educational simulations. They do not connect to real Arduino boards, ESP32 devices, Wi-Fi networks, or external hardware.

<div align="center">

| 12 component guides | 6 virtual experiments | 8 coding lessons | 15 quiz questions |
|:---:|:---:|:---:|:---:|
| Illustrated explanations | Immediate visual feedback | Beginner-friendly examples | Three difficulty levels |

</div>

## Features

| Area | What it provides |
|---|---|
| **Class selector** | Recommendations suited to Classes 1–9 without locking other content |
| **Learning dashboard** | Completion totals, recent activity, recommended lessons, and progress summaries |
| **Component library** | Twelve illustrated parts with working principles, uses, and applications |
| **Virtual experiments** | Responsive controls, live status, reset actions, explanations, and completion tracking |
| **Coding lessons** | Everyday examples, readable code samples, practice questions, and completion controls |
| **Quizzes** | Junior, Intermediate, and Advanced Beginner levels with instant answer feedback |
| **Progress dashboard** | Subject progress, quiz scores, achievement badges, and confirmed reset |
| **Local persistence** | Progress saved in the current browser with no account or personal data required |

## Virtual Experiments

| Experiment | Recommended classes | Main controls | Concept demonstrated |
|---|:---:|---|---|
| **LED ON/OFF** | 1–3 | Circuit switch | Closed and open circuits |
| **Traffic Light Simulator** | 1–5 | Start, stop, reset | Timed output sequences |
| **Automatic Street Light** | 4–6 | Brightness slider | LDR threshold automation |
| **Ultrasonic Distance Sensor** | 5–7 | Distance and warning sliders | Echo-based distance estimation |
| **Servo Motor Controller** | 6–8 | Angle slider and presets | Accurate position control |
| **Smart Home Automation** | 7–9 | Light, fan, temperature, automatic mode | Sensor-driven automation |

<details>
  <summary><strong>Explore the electronic component library</strong></summary>
  <br />

  The library includes:

  - LED
  - Resistor
  - Battery
  - Push Button
  - Buzzer
  - Breadboard
  - Arduino Uno
  - ESP32
  - Ultrasonic Sensor
  - LDR Sensor
  - Servo Motor
  - DC Motor

  Each guide explains what the component does, how it works, where it is used, and which classes it is best suited for.
</details>

<details>
  <summary><strong>View the coding lesson syllabus</strong></summary>
  <br />

  1. What is Programming?
  2. What is an Algorithm?
  3. Input and Output
  4. What is a Variable?
  5. Understanding IF / ELSE
  6. Understanding Loops
  7. Introduction to Arduino
  8. Introduction to ESP32
</details>

## Learning Flow

```mermaid
flowchart LR
    A[Select a class] --> B[Open dashboard]
    B --> C{Choose an activity}
    C --> D[Explore components]
    C --> E[Run experiments]
    C --> F[Read coding lessons]
    C --> G[Take a quiz]
    D --> H[Review progress]
    E --> H
    F --> H
    G --> H
    H --> B

    classDef start fill:#13203c,color:#ffffff,stroke:#13203c;
    classDef activity fill:#e7f8f6,color:#13203c,stroke:#43c7c9;
    classDef progress fill:#f0edff,color:#13203c,stroke:#7a69ee;
    class A,B start;
    class C,D,E,F,G activity;
    class H progress;
```

### Learning levels

| Level | Classes | Focus |
|---|:---:|---|
| **Junior** | 1–3 | Components, lights, switches, and cause-and-effect activities |
| **Intermediate** | 4–6 | Circuits, sensors, input/output, and simple coding logic |
| **Advanced Beginner** | 7–9 | Arduino, ESP32, automation, IoT, and robotics concepts |

Students receive recommendations for their selected class while remaining free to explore every activity.

## Technology

| Tool | Role |
|---|---|
| **React 19** | Component-based interface and application state |
| **React Router 7** | Client-side page navigation |
| **Vite 8** | Development server and production bundling |
| **Lucide React** | Interface icons |
| **Plain CSS** | Responsive layouts, illustrations, and simulation animations |
| **LocalStorage** | Browser-local progress persistence |

No backend, database, authentication service, or paid API is required.

## Quick Start

### Requirements

- Node.js 20.19+ or 22.12+
- npm

### Install and run

```bash
npm install
npm run dev
```

Vite will print the local development address in the terminal.

### Production build

```bash
npm run build
npm run preview
```

The deployable files are generated in `dist/`.

<details>
  <summary><strong>Available npm commands</strong></summary>
  <br />

  | Command | Purpose |
  |---|---|
  | `npm run dev` | Start the development server |
  | `npm run build` | Create an optimized production build |
  | `npm run preview` | Preview the production build locally |
</details>

## Project Structure

<details open>
  <summary><strong>Open the source map</strong></summary>
  <br />

```text
virtual-iot-robotics-lab/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/       Shared interface components
│   ├── context/          Progress state and actions
│   ├── data/             Components, experiments, lessons, and quizzes
│   ├── experiments/      Six independent simulator components
│   ├── pages/            Routed application pages
│   ├── styles/           Global, page, simulation, and responsive styles
│   ├── utils/            LocalStorage validation and persistence
│   ├── App.jsx           Routes and application layout
│   └── main.jsx          React entry point
├── index.html
├── package.json
├── vite.config.js
└── LICENSE
```
</details>

## Progress Storage

The application stores only learning progress:

- selected class;
- completed lesson IDs;
- completed experiment IDs;
- quiz attempts and scores;
- recent learning activity.

Duplicate completions are prevented, malformed saved data is handled safely, and reset requires confirmation.

> [!IMPORTANT]
> Progress belongs to the current browser and website address. It does not synchronize between devices, browsers, students, or different domains.

## Deployment

The project can be deployed as a static frontend. Cloudflare Pages works without application changes.

| Setting | Value |
|---|---|
| Framework preset | React (Vite) |
| Build command | `npm run build` |
| Output directory | `dist` |
| Root directory | Project root |

For a manual upload, run `npm install` followed by `npm run build`, then upload the generated `dist/` directory.

<details>
  <summary><strong>Client-side routing note</strong></summary>
  <br />

  The application uses `BrowserRouter`. Cloudflare Pages serves `index.html` for unmatched application routes automatically. Other hosting providers may require an SPA rewrite so that routes such as `/dashboard` and `/experiments/led-switch` continue to work after a direct refresh.
</details>

## Browser Support

The interface is designed for current desktop and mobile versions of Chrome, Edge, Firefox, and Safari. Native buttons, links, sliders, labels, visible focus states, and reduced-motion preferences support keyboard and accessible use.

## License

Released under the [MIT License](LICENSE).

---

<div align="center">
  <strong>Explore circuits. Test ideas. Build confidence.</strong>
  <br /><br />
  <a href="#top">Back to top</a>
</div>
