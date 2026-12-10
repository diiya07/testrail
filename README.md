# TestRail (OpenTest) — Open-Source Community Testing Platform

> **A privacy-conscious, community-driven platform for coordinating real human pre-release application testing, optimized for Google Play Closed Testing (20 testers / 14 days), Apple TestFlight, and indie beta campaigns.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Frontend](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript%20%2B%20Vite%20%28PWA%29-indigo)](frontend/)
[![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2B%20SQLAlchemy%20%2B%20Pydantic-teal)](backend/)
[![Design](https://img.shields.io/badge/Design%20System-Nordic%20Frost-cyan)](frontend/src/styles/design-tokens.css)

---

## 🌟 Why TestRail?

Android indie developers face a severe bottleneck: **Google Play requires 20 testers opted-in for at least 14 continuous days** before granting production access. Developers currently struggle with:
- Fragmented WhatsApp/Telegram groups that leak personal phone numbers
- Chaos on Reddit (`r/AndroidClosedTesting`) and untracked Google Forms
- Testers forgetting to open the app, resulting in interrupted 14-day streaks
- Lack of audit evidence showing genuine user engagement for Google Play review

**TestRail solves this end-to-end without charging money or compromising tester privacy.**

---

## 🚀 Key Features

- **Google Play Closed Testing Template**: Pre-configured for 20 testers and 14 days with an interactive daily check-in matrix.
- **Zero-Friction Tester Participation**: Directly invited testers access campaigns via secure cryptographic tokens **without being forced to register an account**.
- **Automated Reminder Engine**: Background scheduler dispatches daily or custom reminder emails so testers keep their streaks alive.
- **Pluggable Email Service**: Zero vendor lock-in. Works out of the box with `Console/Mock`, `Resend`, `Brevo`, or standard `SMTP`.
- **Structured Bug & Feedback Tracker**: Captures bug severity, device details, reproduction steps, and threaded discussions.
- **Developer ↔ Tester Chat**: Campaign-wide discussion boards and private 1-on-1 direct messaging without exposing personal email addresses.
- **Community Discovery ("Test-for-Test")**: Opt-in directory for indie developers to volunteer and exchange testing mutual pledges.
- **Google Play Compliance Audit Report**: Generates exportable CSV/JSON summaries of genuine testing participation ready for store reviews.
- **Nordic Frost Visual Aesthetics**: Ultra-responsive PWA with rich frosted glassmorphism, deep obsidian navy surfaces, and crisp status glows.

---

## 🏗️ Repository Layout

```text
testrail/
├── frontend/               # React 19 + TypeScript + Vite + PWA
│   ├── src/
│   │   ├── components/     # Nordic Frost UI components (Navbar, Modals, Cards)
│   │   ├── pages/          # Developer Dashboard, Tester Portal, Community Directory
│   │   ├── services/       # Typed API client & state handlers
│   │   └── styles/         # Nordic Frost design tokens & CSS system
│   └── package.json
├── backend/                # Python FastAPI + SQLAlchemy + Pydantic
│   ├── app/
│   │   ├── models/         # Database entities (Campaigns, CheckIns, Feedback, etc.)
│   │   ├── schemas/        # Pydantic validation schemas
│   │   ├── services/       # Email adapters, scheduler, token encryption
│   │   ├── routers/        # REST endpoints (auth, campaigns, invite, feedback, reports)
│   │   ├── database.py     # SQLAlchemy session & SQLite/Postgres engine
│   │   └── main.py         # Application entrypoint & background scheduler lifespan
│   └── requirements.txt
├── docs/
│   ├── URS.md              # Unified User Requirements Specification (No V1/V2 stubs)
│   └── ARCHITECTURE.md     # Architectural blueprints & data model diagrams
├── docker-compose.yml      # Single-command full stack deployment
└── .env.example            # Environment configuration template
```

---

## ⚡ Quick Start (Local Development)

### 1. Backend (FastAPI)
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
*API interactive documentation will be live at `http://localhost:8000/docs`.*

### 2. Frontend (React + Vite PWA)
```bash
cd frontend
npm install
npm run dev
```
*Frontend will be live at `http://localhost:5173`.*

---

## 🐳 Docker Deployment
```bash
docker-compose up --build
```
