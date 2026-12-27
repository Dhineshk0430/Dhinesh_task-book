# Interactive 3D Task Notebook (`d:\SLA\Task_Book`)

A standalone, tactile 3D **Daily Task Notebook** web application built with React, Vite, Tailwind CSS, Framer Motion, CSS 3D transforms, and HTML5 Audio — linked directly to the 74 Frontend and Backend (MERN) tasks from `https://protfolio-mern.vercel.app/#daily-tasks`.

## Features

- **3D Hardcover Closed Notebook on Wooden Study Desk**: Textured leather cover, raised spine ribs, stitched border, gold-embossed `"Daily Task Notebook — My Learning Journal"`, visible stacked paper edges, crimson ribbon bookmark, and cursor-reactive 3D tilt.
- **Cinematic Zoom & Book-Opening Sequence**: Clicking the closed notebook smoothly zooms and straightens it toward the camera while dimming the background; clicking the cover opens it left-to-right in 3D with book-opening sound.
- **Two-Section Handwritten Index Page**:
  - **Section 1: Frontend (`Pages 1–57`)**: HTML (`1–10`), CSS (`11–18`), Bootstrap (`19–20`), Tailwind CSS (`21`), JavaScript (`22–40`), React JS (`41–50`), SQL (`51–55`), Web Basics (`56–57`).
  - **Section 2: Backend (MERN) (`Pages 58–74`)**: JavaScript (`58–65`), React JS (`66–74`).
  - Clicking any subject cascades through physical page turns straight to its starting page.
- **Double-Sided 3D Page Turning**: Physical front/back leaf flips (`0° → -180°` forward, `-180° → 0°` backward) with paper curvature shading, cast shadows, corner curl clicks, arrow keys, and mobile swipe gestures.
- **Linked Task Pages & Task Details View**: Every task page links directly to its live deployed build on `https://protfolio-mern.vercel.app/tasks/...` and GitHub source repository. Clicking **`Click to View Task →`** opens the dedicated notebook Task Details sheet with an embedded live preview, direct open link, interactive checklist, and **`Back to Notebook`** page restoration.

## Run Locally

```bash
cd d:\SLA\Task_Book
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
