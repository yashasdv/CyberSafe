# CyberSafe — Agent Instructions

> Read this file first in every session. Keep context lean: read only this file, `TASKS.md`, and the active phase section of `PHASES.md`.

## Project Identity
- **App Name:** CyberSafe
- **Tagline:** Understand threats. Identify risks. Stay protected.
- **Purpose:** Defensive, offline-first, Android-first cybersecurity awareness and digital fraud prevention app built for Indian smartphone users (college students, senior citizens, working professionals, limited digital literacy).
- **Stack:** React Native + Expo (managed workflow), **JavaScript** (not TypeScript), React Navigation, `@react-native-async-storage/async-storage`, built-in `Linking` API, local JS/JSON data modules.

## Hard Guardrails (Never Violate)
1. **Defensive only:** No hacking, malware, phishing kits, credential capture, surveillance, background SMS monitoring, call recording, or offensive security code.
2. **Privacy-first:**
   - Do **not** store submitted messages or URLs in AsyncStorage, files, or logs by default.
   - Store only UI preferences (`language`, `fontScale`, `highContrast`, `voiceEnabled`).
   - Do **not** collect passwords, OTPs, UPI PINs, bank numbers, or any PII.
   - Do **not** add authentication, login, registration, backend servers, analytics SDKs, or paid API keys.
   - Do **not** request unnecessary Android permissions (no `READ_SMS`, `READ_CALL_LOG`, `CONTACTS`, `LOCATION`, `RECORD_AUDIO`, etc.).
3. **Honest, Non-Alarmist Messaging:**
   - Message Analyzer & URL Checker must **never** claim a message/URL is *definitely fraudulent* or *guaranteed safe*.
   - Always disclose that local keyword/pattern matching can produce false positives and false negatives, and is **not** real-time threat intelligence.
   - Never automatically open, fetch, execute, or download anything from a user-submitted URL.
   - Never claim CyberSafe can freeze bank accounts, file official complaints, recover money, or is affiliated with/endorsed by any government agency.
   - In Threat Alerts, **do not fabricate** live alerts, official warnings, or fake official publication dates — clearly label curated local advisories as **Sample Educational Advisory**.
4. **Scope Discipline:** No quizzes/gamification bloat, no childish illustrations, no heavy animations, no unnecessary gradients, no placeholder-only screens.
5. **Localization Discipline:** Every user-facing string MUST come from `src/translations/en.js` and `src/translations/kn.js` (and structured data modules supporting both `en` and `kn`). Zero hardcoded UI labels in screens or components.
6. **External Links:** Open links or dial `1930` **only** when the user taps an explicit button. Wrap `Linking.openURL` in safe error handling with user feedback.

## Exact Risk Labels (Required)
Use these exact conceptual labels (localized in `en.js` / `kn.js`):
- `High-risk indicators detected`
- `Suspicious indicators detected`
- `No obvious warning signs found`

## Working Loop (Minimize Credits / Tokens)
1. Read `TASKS.md` to find the **first unchecked phase**.
2. Read only that phase in `PHASES.md` (and relevant sections of `PLAN.md` if creating theme/components/data).
3. Implement all files for that phase cleanly in batched edits.
4. Run verification checks for that phase (`npm test` / Node unit tests, JSON/translation key parity, Expo/Metro syntax check as applicable).
5. Update `TASKS.md` checkboxes and status header immediately before ending your turn.
6. Write a concise summary of what was built, what was tested, and the exact next task.

## Environment Snapshot
- **OS:** Windows (PowerShell 5.1 — use `;`, not `&&`).
- **Workspace:** `c:\Users\yasha\OneDrive\Documents\CyberSecurity` (initially empty).
- **Node:** `v26.2.0` | **npm:** `11.13.0` (verify Expo SDK compatibility during Phase 1; if Expo CLI hits Node v26 issues, use Node 22 LTS).
- **Test Runner:** Node built-in `node --test` (for pure JS logic in `src/logic/` and translation parity checks).

## Documentation Map
- `PLAN.md` — Full requirements analysis, tech stack, design system, architecture, data schemas.
- `PHASES.md` — Detailed 10-phase implementation blueprint with exact files and exit criteria.
- `TASKS.md` — Live execution checklist (`[ ]` / `[x]`) and current handoff state.
- `TEST_PLAN.md` — Required unit tests, manual screen tests, accessibility & privacy checks, APK/AAB build checks.
- `WORKFLOW.md` — Session startup, Windows/Expo run commands, handoff protocol, troubleshooting.
- `README.md` — Project overview, feature list, verified help resources, quick start.
