D:\DiyaWorkSpace\MyProjects\testrail/
├── frontend/                                # React 19 + TypeScript + Vite + PWA
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx                   # Brand header, mode switcher, theme toggle
│   │   │   ├── CreateCampaignModal.tsx      # Google Play 20-tester / 14-day blueprint
│   │   │   ├── AddTestersModal.tsx          # Bulk paste & CSV import with deduplication
│   │   │   ├── BugReportModal.tsx           # Structured bug tracker with device/severity fields
│   │   │   └── ComplianceReportModal.tsx    # Google Play store review audit log & CSV exporter
│   │   ├── pages/
│   │   │   ├── DeveloperDashboard.tsx       # 4 KPI cards + interactive 14-Day Check-in Matrix
│   │   │   ├── TesterPortal.tsx             # Frictionless no-account portal (1-tap daily check-in)
│   │   │   └── CommunityDirectory.tsx       # Opt-in "Test-for-Test" indie tester directory
│   │   ├── services/
│   │   │   └── api.ts                       # Typed REST client with instant fallback data
│   │   ├── styles/
│   │   │   └── design-tokens.css            # Nordic Frost CSS tokens and frosted utilities
│   │   ├── types/index.ts                   # Complete TypeScript data model
│   │   └── App.tsx                          # App shell & responsive routing
│   ├── public/manifest.json                 # PWA manifest for Android "Add to Home Screen"
│   └── package.json
│
├── backend/                                 # Python FastAPI + SQLAlchemy + Pydantic
│   ├── app/
│   │   ├── models/models.py                 # Users, Applications, Campaigns, CheckIns, Issues
│   │   ├── schemas/schemas.py               # Pydantic validation schemas
│   │   ├── services/
│   │   │   ├── email_service.py             # Pluggable EmailService (Mock, Resend, Brevo, SMTP)
│   │   │   ├── scheduler_service.py         # Automated daily reminder scheduler (APScheduler)
│   │   │   └── token_service.py             # Cryptographic token generator for frictionless invites
│   │   ├── routers/                         # Clean REST endpoints (auth, campaigns, invite, etc.)
│   │   ├── config.py                        # Pydantic environment configuration
│   │   ├── database.py                      # SQLAlchemy session & SQLite/Postgres engine
│   │   └── main.py                          # Application entrypoint & scheduler lifespan
│   ├── requirements.txt                     # FastAPI, SQLAlchemy, APScheduler, etc.
│   └── venv/                                # Ready-to-use virtual environment
│
├── docs/
│   ├── URS.md                               # Complete URS (unified product specification)
│   └── ARCHITECTURE.md                      # System blueprints, data models, design tokens
├── docker-compose.yml                       # 1-command containerized production stack
├── .env.example                             # Environment variable template
└── README.md                                # Project documentation & developer guide
