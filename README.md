# Raksha Chhetri — BIM Student Portfolio

Personal portfolio website for **Raksha Chhetri** (`Raksha123isavailable`), Bachelor of Information Management (BIM) student at **Janapriya Multiple Campus (Tribhuvan University)**, Pokhara, Nepal, and **3rd Semester Nepal Topper (2083)**.

## Highlights

- **No-Scroll Single-Screen Experience**: Instant tab & keyboard navigation across Home, About, Education, Skills, Projects, Certificates, and Contact (`Ctrl+K` quick command palette + bottom switcher dock).
- **3D Flowing Red Rose Petals**: Interactive Three.js petal stream drifting over the hero portrait (`src/components/RosePetals3D.jsx`).
- **Automatic Semester Progression**: Automatically advances BIM semester status (`5th` -> `6th` -> `7th` -> `8th` -> `BIM Graduate`) on a 6-month schedule (`src/utils/portfolioEngine.js`) plus a built-in **Portfolio Studio** customizer for live updates.
- **Featured Project — Community Issue Tracker**: Interactive role simulation (`Citizen`, `Admin`, `Supervisor & Cleaner/Worker`) built with React.js frontend, Python backend architecture, and SQLite database design.
- **Verified Certificates Showcase**: Enhanced high-clarity previews with `1.5x` zoom modal for **Codefest 2026 (Gandaki Province 2nd Runner-Up)** and **Hult Prize OnCampus Organizing Committee**.

## Tech Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS v4
- **3D & Motion**: Three.js, Framer Motion, GSAP
- **Icons**: Lucide React

## Customization

All personal details, semester auto-schedule (`bimSchedule`), projects, skills, and achievements live in:
- `src/data/portfolioData.js`

Or click the **Portfolio Studio** sliders button in the navbar to preview future semesters and customize content live.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
