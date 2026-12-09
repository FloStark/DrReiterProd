# AGENTS.md – Ordination Dr. Reiter Web Development

## Executive Overview
Vollständiges Node.js/Express-Webprojekt für die Arztpraxis "Ordination Dr. Reiter". Ziel ist eine schlichte, performante und benutzerfreundliche Praxis-Website mit dynamischen Leistungsseiten, Multi-Step-Terminbuchung und Rezeptbestellung.

## Technical Stack
- **Backend:** Node.js, Express.js (Modular Routes)
- **Frontend / Templating:** EJS (Server-Side Rendering)
- **Styling:** Tailwind CSS (Konfiguration für Custom-Farbe `#C3CFDB`)
- **JavaScript:** Vanilla JS (Client-side Interaktivität, Dynamic Scrolling, Multi-Step Forms)

## Brand & Design System
- **Hauptweiß:** `#FFFFFF` (oder `#FEFEFE`)
- **Hauptschwarz:** `#000000`
- **Blaugrau (Accent):** `#C3CFDB`

## Coding Rules & Instructions
- Express routes live in `/routes`.
- Reusable UI components live in `/views/partials`.
- Prefer Tailwind CSS utilities and use the `reiter` color from `tailwind.config.js`.
- Prescription medication data is mocked in `/data/medications.json`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
