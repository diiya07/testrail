# System Architecture & Design Specification — TestRail

## 1. Architectural Overview

```text
┌────────────────────────────────────────────────────────┐
│             Web & Mobile PWA (React 19)                │
│   • Developer Dashboard    • Frictionless Tester Portal│
│   • 14-Day Streak Matrix   • Community Discovery       │
└───────────────────────────┬────────────────────────────┘
                            │ HTTPS / REST JSON
┌───────────────────────────▼────────────────────────────┐
│              FastAPI Application Server                │
│   ├── Authentication & Token Verification              │
│   ├── Campaign & Application Management                │
│   ├── Check-in & Streak Processor                      │
│   ├── Bug Tracker & Threaded Discussion                │
│   └── Background Reminder Scheduler (APScheduler)      │
└──────────────┬────────────────────────────┬────────────┘
               │                            │
               ▼                            ▼
┌───────────────────────────────┐  ┌─────────────────────┐
│ Database (SQLAlchemy Engine)  │  │ Pluggable Email     │
│ • SQLite (Local Zero-Config)  │  │ • Mock / Console    │
│ • PostgreSQL (Production)     │  │ • Resend API        │
│                               │  │ • Brevo API         │
│                               │  │ • Standard SMTP     │
└───────────────────────────────┘  └─────────────────────┘
```

---

## 2. Nordic Frost Design System Tokens

The Nordic Frost design language combines deep Scandinavian polar night aesthetics with crystal-clear frosted glass surfaces and vibrant functional indicators.

| Token | Dark Mode Value | Purpose |
|---|---|---|
| `--color-canvas` | `#080D18` | Deep Obsidian Navy base |
| `--color-surface` | `rgba(15, 23, 42, 0.75)` | Frosted glass card with 16px blur |
| `--color-surface-hover` | `rgba(30, 41, 59, 0.85)` | Elevated interactive card surface |
| `--color-border` | `rgba(148, 163, 184, 0.12)` | Subtle icy perimeter border |
| `--color-accent` | `#818CF8` | Icy Violet primary brand accent |
| `--color-accent-glow` | `rgba(129, 140, 248, 0.25)` | Pulsing glowing accent aura |
| `--color-cyan` | `#38BDF8` | Arctic Cyan highlight & links |
| `--color-emerald` | `#34D399` | Confirmed daily check-in streak |
| `--color-amber` | `#FBBF24` | Pending invitation / warning state |
| `--color-rose` | `#F43F5E` | Critical bug / error state |

---

## 3. Database Schema Overview

```text
User ────< Application ────< Campaign ────< TesterInvitation
                               │   │
                               │   └──────< CampaignMember ────< CheckIn
                               │
                               ├──────────< Issue / Feedback
                               ├──────────< Message (Discussion / Private)
                               └──────────< AuditLog
```

- **User**: Developers and registered testers with hashed credentials and roles.
- **Application**: The app under test, linking to the package name and Google Play opt-in URL.
- **Campaign**: Testing window (target 20 testers, 14 days, instructions, lifecycle).
- **TesterInvitation**: Email, cryptographic token (`UUIDv4`), status, expiry date.
- **CampaignMember**: Active participant record associating tester with campaign.
- **CheckIn**: Self-reported daily testing date, optional note, timestamp.
- **Issue**: Structured bug report with severity, device details, and status.
- **Message**: Campaign announcements and direct private developer-tester threads.
- **CommunityProfile**: Opt-in tester discovery profile with device tags and pledge status.
