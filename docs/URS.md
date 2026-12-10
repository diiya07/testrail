# User Requirements Specification (URS) — TestRail

## 1. Document Control & Scope
- **Document Title**: TestRail Community Testing Platform — User Requirements Specification
- **Product Model**: Free, Open-Source, Self-Hostable
- **Architecture**: Unified Specification (NO MVP / V1 / V2 phasing; all features defined are delivered as one cohesive system)
- **Primary Design Principle**: Privacy-first, zero-friction tester onboarding, automated participation tracking, and authentic compliance evidence.

---

## 2. Product Vision & Non-Goals

### Goals
1. Make tester onboarding effortless: invited participants join via secure token without forced account creation.
2. Provide pre-configured Google Play Closed Testing templates (configurable duration, e.g. 14 days, and target tester count, e.g. 20 testers).
3. Automate respectful check-in reminders via email and in-app notifications to maintain active testing streaks.
4. Centralize bug reports, reproduction steps, device specifications, and private developer-tester discussions.
5. Provide an opt-in Community Directory for indie developers to exchange "Test-for-Test" mutual testing commitments.
6. Generate exportable compliance audit logs to demonstrate authentic human testing participation during Google Play production reviews.

### Non-Goals
1. Guarantee Google Play production access or simulate app usage (no bots, no artificial engagement).
2. Require personal phone numbers or unconsented WhatsApp integration.
3. Charge developers or pay testers for reviews/ratings.

---

## 3. Users & Personas
- **Developer**: Creates applications, launches campaigns, imports tester lists, configures reminders, reviews bug reports, and exports audit summaries.
- **Invited Tester**: Receives a secure link, confirms participation, accesses the store testing URL, completes daily self-reported check-ins, and logs issues without mandatory registration.
- **Community Tester**: Opts into the public directory, registers supported Android/iOS devices and versions, and volunteers for community testing.
- **Administrator / Moderator**: Platform health, campaign moderation, and audit log inspection.

---

## 4. Functional Requirements

### 4.1 Authentication & Accounts
- `AUTH-01`: Email and password authentication with secure JWT tokens for developers.
- `AUTH-02`: Zero-account invitation access: invited testers participate using high-entropy cryptographic tokens.
- `AUTH-03`: Optional account claiming: an invited tester can later convert their participation into a full community account.
- `AUTH-04`: Privacy protection: personal email addresses and contact information are never displayed publicly.

### 4.2 Application Management
- `APP-01`: Developers can create, edit, archive, and view applications under test.
- `APP-02`: Support for Application Name, Description, App Icon URL, Platform (Android, iOS, Web), Package / Bundle ID, and Testing Track URL (Google Play Opt-in link).

### 4.3 Campaign Management
- `CAM-01`: Campaigns linked to specific applications with configurable rules (target tester count, start date, duration in days, test instructions).
- `CAM-02`: Pre-built template for **Google Play Closed Testing** (20 testers, 14 continuous days) with customizable overrides.
- `CAM-03`: Lifecycle management: `Draft`, `Recruiting`, `Active`, `Completed`, and `Archived`.
- `CAM-04`: Real-time dashboard showing recruitment progress, active 14-day streak matrix, confirmed check-ins, and unread tester messages.

### 4.4 Tester Import & Invitations
- `TST-01`: Multiple tester entry modes: single entry, bulk comma/newline separated paste, and CSV upload.
- `TST-02`: Automatic email validation, normalization, and deduplication against active campaign members.
- `TST-03`: Automated invitation dispatch with individual expiring tokens and custom welcome notes.
- `TST-04`: Tracking invitation status: `Pending`, `Accepted`, `Declined`, `Expired`, `Revoked`.
- `TST-05`: Bulk and individual reminder resend and revocation actions.

### 4.5 Check-ins & Streak Matrix
- `CHK-01`: One-tap daily check-in confirmation for testers ("I tested the app today").
- `CHK-02`: Optional daily testing session note (e.g., "Tested checkout flow, worked smoothly").
- `CHK-03`: Visual 14-day calendar matrix for developers showing daily check-in activity per tester.
- `CHK-04`: Strict labeling: all check-ins are explicitly labeled as self-reported testing participation.

### 4.6 Feedback & Issue Tracker
- `FDB-01`: Testers can submit structured bug reports with Title, Severity (`Low`, `Medium`, `High`, `Critical`), Steps to Reproduce, Device Model, and OS Version.
- `FDB-02`: Issue status lifecycle: `New`, `Investigating`, `Resolved`, `Closed`.
- `FDB-03`: Threaded discussion on each feedback item between developer and tester.
- `FDB-04`: Export all campaign feedback to CSV / JSON for issue tracking.

### 4.7 Communication & Messaging
- `MSG-01`: Private, campaign-scoped 1-on-1 messaging between developer and tester without sharing personal emails.
- `MSG-02`: Campaign-wide announcement and discussion feed for developer updates and release notes.

### 4.8 Automated Reminder Engine
- `REM-01`: Pluggable email service adapter supporting `Mock/Console`, `Resend`, `Brevo`, and `SMTP`.
- `REM-02`: Background scheduler with idempotency checks to prevent duplicate sends on the same calendar day.
- `REM-03`: Targeted manual reminders for testers whose check-in has not been recorded today.

### 4.9 Community Discovery ("Test-for-Test")
- `COM-01`: Opt-in directory of community testers with availability toggles and device specifications.
- `COM-02`: Filter community testers by Android OS version, manufacturer, and testing pledge status.
- `COM-03`: 1-click invitation of community testers through the platform without leaking email addresses.

### 4.10 Google Play Compliance & Audit Reports
- `RPT-01`: Comprehensive campaign summary aggregating target testers, accepted participants, daily check-in logs, and feedback history.
- `RPT-02`: 1-click export to CSV, JSON, and print-ready summary designed for submission to Google Play Console review appeals.

---

## 5. Non-Functional Requirements
- `NFR-01`: **PWA Ready**: Responsive mobile-first interface installable on Android / iOS home screens.
- `NFR-02`: **Nordic Frost Aesthetics**: Rich frosted glassmorphism, deep obsidian navy palette (`#080D18`), icy violet accents (`#818CF8`), and crisp status indicators.
- `NFR-03`: **Zero-Config Local Setup**: Runs with SQLite out of the box; switches to PostgreSQL seamlessly via environment variables.
- `NFR-04`: **Performance**: Fast initial load (<150 KB gzip), instant UI interactions, and optimistic state updates.
