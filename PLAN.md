# CyberSafe — Architecture & Implementation Plan

## 1. Problem Statement Analysis
Ordinary smartphone users in India — especially senior citizens, college students, working professionals, and users with limited digital literacy — are routinely targeted by digital fraud: fake KYC alerts, OTP/UPI/QR scams, digital arrest impersonation calls, fake job/internship fees, malicious APKs, and lookalike links. Existing resources are either too technical, scattered across websites, English-only, or require online tools that risk leaking sensitive content.

**CyberSafe** solves this as a **free, offline-first, privacy-first Android application** that lets users:
1. **Locally inspect** suspicious messages and URLs with explainable rule-based indicators (no data leaves the device, nothing is stored).
2. **Learn** how common Indian digital frauds work and how to prevent them in plain English and Kannada.
3. **Act calmly in an emergency** using step-by-step response checklists and direct access to verified Indian cybercrime resources (`1930`, `cybercrime.gov.in`, `sancharsaathi.gov.in`, `Chakshu`).

---

## 2. Target Users & Accessibility Goals
| Persona | Key Needs |
|---|---|
| Senior citizens | Large readable text, high-contrast option, simple jargon-free language, clear 1930 call button, zero clutter. |
| College students | Job/internship scam detection, QR/UPI safety, social media impersonation, fast URL/message paste-and-check. |
| Working professionals | Phishing/email inspection, investment scam awareness, 2FA/password guides. |
| Limited digital literacy | Kannada + English support, optional voice readout (`expo-speech`), big touch targets (≥ 48dp), consistent icons + labels. |

---

## 3. Feature Inventory (All 9 Core Features + Additions)
1. **Smart Message Analyzer (Flagship):** Local explainable rule matching across 10 indicator categories (account-blocking urgency, OTP/UPI PIN requests, unexpected payment requests, fake KYC, prize/lottery claims, fake jobs/internships, bank/govt impersonation, unknown APK/app install requests, suspicious links, threatening/manipulative language). Shows risk label, highlighted phrases, per-indicator explanation, why suspicious, recommended actions, things to avoid, false-positive/negative disclaimer, and privacy warning (do not paste real OTP/PIN/passwords).
2. **Suspicious URL Checker:** Local inspection across 8 indicator categories (invalid URL structure, suspicious domains/TLDs, unusual subdomain structures, IP-address URLs, URL shorteners, lookalike brand names, unusual chars/misleading patterns like `@`/punycode/excess hyphens, suspicious parameters). Shows submitted URL, risk label, detected indicators, explanation, next steps. Never opens/fetches/executes URLs. Clearly distinguishes local pattern analysis from real-time threat intelligence.
3. **Cyber Fraud Knowledge Centre:** 10 categories: UPI & QR Code Fraud, OTP & Banking Fraud, Phishing & Malicious Links, Fake Job & Internship Scams, Digital Arrest Scams, Investment & Trading Scams, Social Media Impersonation, Fake Customer Care Scams, Loan Application Scams, Remote Access Application Scams. Each has 6 structured sections + clearly labelled educational example.
4. **Emergency Fraud Response Assistant:** 8 incident choices (money deducted, OTP/credentials shared, suspicious link clicked, unknown app installed, social media compromised, suspicious bank/govt call, online blackmail/threats, other). Step-by-step instructions. Financial fraud includes all 5 required steps (bank via verified contact, call `1930`, National Cyber Crime Reporting Portal, preserve evidence, follow authorities). Honest disclaimers.
5. **Security and Prevention Centre:** 10 guides (safe UPI/banking, password security, 2FA, smartphone security, social media privacy, email security, safe browsing, safe online shopping, recognizing suspicious apps, protecting personal info). Each has: intro, safety practices, do's & don'ts, practical examples.
6. **Cyber Threat Alerts:** 7 advisory topics (fake KYC, fake customer care numbers, digital arrest, fake job ads, investment scams, suspicious APK files, UPI collection requests). Fields: title, description, publicationDate (explicitly marked as curated sample / educational date label — NOT fabricated official dates), source (`CyberSafe Curated Educational Advisory (Sample)`), precautions, `isSample: true`. Adapter-ready `src/services/advisoryService.js` stub for future remote updates / push notifications (no network call in v1).
7. **What Should I Do? Assistant:** Local keyword-based situation search (e.g., QR code to receive money, police call, job registration fee, shared OTP, install APK, clicked suspicious link). Returns fraud category, explanation, actions, things to avoid, related Knowledge Centre topic links.
8. **Official Cybercrime Help Directory:** Verified Indian resources:
   - **National Cybercrime Helpline:** `1930` (`tel:1930` button)
   - **National Cyber Crime Reporting Portal:** `https://www.cybercrime.gov.in/`
   - **Sanchar Saathi:** `https://sancharsaathi.gov.in/`
   - **Chakshu:** `https://sancharsaathi.gov.in/sfc/`
   With clear purpose explanations, confirmation/user-initiated opening, and non-affiliation disclaimer.
9. **Accessibility and Language Settings:** English (`en`) & Kannada (`kn`), adjustable text size (`normal` 1.0x, `large` 1.18x, `xlarge` 1.35x), high-contrast mode toggle, optional voice readout toggle (`expo-speech`, gracefully disabled if unavailable on device), persisted via AsyncStorage only.
10. **Verify Before You Trust (Additional):** Practical verification guide covering 7 areas (bank communications, government messages, customer care numbers, job offers, websites, payment requests, investment opportunities).
11. **Privacy-First Design (Cross-cutting):** No backend, no auth, no SMS/call monitoring, zero persistence of analyzed messages/URLs, only settings persisted.

---

## 4. Non-Goals / Explicit Exclusions
- No login, accounts, cloud sync, or backend API.
- No AI/LLM/chatbot API calls or paid threat-intelligence keys.
- No real-time URL reputation verification in v1 (disclosed clearly in UI).
- No SMS reading, call interception/recording, overlay permissions, or background services.
- No automatic opening of pasted URLs.
- No quizzes, badges, streaks, or heavy animations.

---

## 5. Technology Stack & Compatibility
| Layer | Choice | Notes |
|---|---|---|
| Framework | Expo (managed workflow, latest stable SDK compatible with Expo Go) | Create in Phase 1 with `npx create-expo-app@latest` (blank JS template) or install cleanly into workspace root. |
| Language | JavaScript (ES6+) | Matches master prompt. Keep logic modules pure JS (no React Native imports) so `node --test` runs them directly. |
| Navigation | `@react-navigation/native` + `@react-navigation/native-stack` | Paired with `react-native-screens` & `react-native-safe-area-context` via `npx expo install`. |
| Storage | `@react-native-async-storage/async-storage` | Preferences ONLY (`@cybersafe_settings_v1`). |
| Icons | `@expo/vector-icons` (`Ionicons` / `MaterialCommunityIcons`) | Bundled with Expo — zero extra setup. |
| Clipboard (optional) | `expo-clipboard` | Optional paste button helper (convenient on Android, no permission prompt needed for paste on most flows; guard with try/catch). |
| Voice Readout (optional) | `expo-speech` | Graceful check via `Speech.getAvailableVoicesAsync()` for `en-IN` / `kn-IN` fallback messaging. |
| External Links | React Native `Linking` | User-initiated `tel:1930` and `https://...` only. |
| Unit Tests | Node built-in `node:test` + `node:assert/strict` | Zero extra dev dependencies. |

> **Environment Note:** Current machine has Node `v26.2.0` and npm `11.13.0`. When initializing Expo in Phase 1, confirm Expo CLI installs and starts cleanly. If any transitive dependency rejects Node v26, install/switch to Node `22 LTS` before building Android binaries.

---

## 6. Design System (Navy, White, Light Blue)
Professional, calm, high-trust aesthetic suitable for both students and senior citizens.

### Standard Palette
| Token | Hex | Usage |
|---|---|---|
| `primary` | `#0F2C59` | Deep Navy — header, primary buttons, key headings |
| `primaryLight` | `#1E4A8A` | Pressed/accent navy |
| `accent` | `#2563EB` | Action links, focused inputs, active states |
| `accentSoft` | `#E8F1FD` | Light blue tinted icon badges & callout backgrounds |
| `accentBorder` | `#BFDBFE` | Subtle card highlight border |
| `background` | `#F4F7FB` | Subtle neutral screen background |
| `surface` | `#FFFFFF` | Cards, inputs, sheets |
| `text` | `#111827` | Primary body copy |
| `textSecondary` | `#4B5563` | Supporting descriptions |
| `textMuted` | `#6B7280` | Meta labels, dates |
| `border` | `#D1D9E6` | Dividers, card outlines |
| `riskHighBg` / `riskHighText` / `riskHighBorder` | `#FEF2F2` / `#991B1B` / `#FCA5A5` | High-risk indicators detected |
| `riskMedBg` / `riskMedText` / `riskMedBorder` | `#FFFBEB` / `#92400E` / `#FCD34D` | Suspicious indicators detected |
| `riskLowBg` / `riskLowText` / `riskLowBorder` | `#EFF6FF` / `#1E40AF` / `#93C5FD` | No obvious warning signs found (deliberately **blue, NOT green**, so it doesn't falsely imply "100% safe"!) |
| `emergency` | `#B91C1C` | 1930 Emergency CTA & critical warning banners |
| `successText` / `successBg` | `#166534` / `#F0FDF4` | "Do's" checklist markers only |

### High-Contrast Palette (Toggle in Settings)
- `background`: `#FFFFFF`, `surface`: `#FFFFFF`, `text`: `#000000`, `textSecondary`: `#1F2937`, `primary`: `#001F4D`, `border`: `#000000` (borderWidth `1.5`), stronger risk contrast colors with thick borders and explicit icons + text labels (never color-only meaning!).

### Typography & Sizing
- Base sizes multiplied by `fontScale` (`normal: 1.0`, `large: 1.18`, `xlarge: 1.35`):
  - `display`: 24 | `h1`: 20 | `h2`: 17 | `body`: 15 | `small`: 13 | `caption`: 12
- Line height: `1.45×` for English, `1.55×` for Kannada (prevents vertical clipping of Kannada vowel/conjunct diacritics).
- Touch targets: minimum `48×48dp` for every button, card link, and header icon.
- Spacing scale: `4, 8, 12, 16, 20, 24, 32`.
- Radii: cards `14`, buttons/inputs `10`, pills `999`. Restrained elevation (`elevation: 2` on Android, subtle shadow).

---

## 7. Project Folder Structure
```text
CyberSecurity/
├── App.js                        # Root: SafeAreaProvider, SettingsProvider, AppNavigator
├── app.json                      # Expo config (Android package, minimal permissions: [])
├── package.json
├── assets/
│   ├── icons/                    # App icon & adaptive icon (generated clean navy shield)
│   └── images/                   # Minimal splash graphic if needed
├── src/
│   ├── theme/
│   │   ├── colors.js             # Standard + high-contrast palettes
│   │   ├── typography.js         # Font scale helpers (en/kn line-height aware)
│   │   └── spacing.js            # Spacing, radii, shadows
│   ├── context/
│   │   └── SettingsContext.js    # language, fontScale, highContrast, voiceEnabled, t(), theme
│   ├── storage/
│   │   └── settingsStorage.js    # AsyncStorage wrapper (ONLY preferences, never user inputs)
│   ├── translations/
│   │   ├── en.js                 # Complete English UI & feature strings
│   │   └── kn.js                 # Complete Kannada UI & feature strings (1:1 key parity)
│   ├── components/
│   │   ├── Header.js             # Reusable app/screen header with back, title, settings/speak
│   │   ├── Card.js               # Rounded accessible surface card
│   │   ├── Button.js             # Primary, secondary, emergency, outline buttons (>=48dp)
│   │   ├── InputField.js         # Accessible multiline/single-line input with clear button
│   │   ├── SearchBar.js          # Reusable search input with clear icon
│   │   ├── RiskIndicator.js      # Risk banner with icon + exact localized label + disclaimer
│   │   ├── DisclaimerBanner.js   # Compact privacy / honest-analysis notice
│   │   ├── HighlightedText.js    # Renders pasted message with suspicious span highlights
│   │   └── EmptyState.js         # Consistent empty/no-result state
│   ├── navigation/
│   │   └── AppNavigator.js       # Native stack covering all 12+ screens
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── MessageAnalyzerScreen.js
│   │   ├── URLCheckerScreen.js
│   │   ├── KnowledgeCentreScreen.js
│   │   ├── FraudDetailScreen.js
│   │   ├── EmergencyScreen.js
│   │   ├── PreventionScreen.js
│   │   ├── PreventionDetailScreen.js
│   │   ├── AlertsScreen.js
│   │   ├── WhatShouldIDoScreen.js
│   │   ├── VerifyScreen.js
│   │   ├── HelpDirectoryScreen.js
│   │   └── SettingsScreen.js
│   ├── logic/                    # PURE JS — zero React Native imports (unit-testable!)
│   │   ├── messageAnalyzer.js
│   │   ├── urlAnalyzer.js
│   │   └── guidanceSearch.js
│   ├── data/                     # Bilingual { en, kn } structured local content
│   │   ├── detectionRules.js     # Message rules, URL TLDs/shorteners/brands, weights
│   │   ├── fraudTopics.js        # 10 Knowledge Centre categories
│   │   ├── emergencyGuides.js    # 8 emergency scenarios
│   │   ├── preventionGuides.js   # 10 prevention guides
│   │   ├── advisories.js         # 7 sample educational advisories
│   │   ├── verifyGuides.js       # 7 Verify Before You Trust guides
│   │   ├── guidanceScenarios.js  # What Should I Do? keyword scenarios
│   │   └── helpDirectory.js      # 4 verified Indian cybercrime resources
│   ├── services/
│   │   └── advisoryService.js    # Local-only provider (ready for future remote/push updates)
│   └── utils/
│       ├── linking.js            # Safe user-initiated Linking wrappers (dial 1930, open URL)
│       ├── speech.js             # Optional expo-speech wrapper (graceful fallback)
│       └── textHighlight.js      # Span merger for non-overlapping highlight segments
├── tests/                        # Node --test pure JS test suite
│   ├── messageAnalyzer.test.js
│   ├── urlAnalyzer.test.js
│   ├── guidanceSearch.test.js
│   └── translationsParity.test.js
├── AGENTS.md / CLAUDE.md
├── PLAN.md / PHASES.md / TASKS.md / TEST_PLAN.md / WORKFLOW.md / README.md
```

---

## 8. Key Logic & Data Schemas

### A. `messageAnalyzer.js` Output Contract
```js
{
  riskLevel: 'high' | 'suspicious' | 'none',
  labelKey: 'risk.high' | 'risk.suspicious' | 'risk.none',
  score: number,
  indicators: [
    {
      id: string,
      category: string,          // matches one of the 10 indicator categories
      severity: 'high' | 'medium',
      titleKey: string,
      explanationKey: string,
      whySuspiciousKey: string,
      matches: [{ text: string, start: number, end: number }]
    }
  ],
  recommendedActionKeys: string[],
  avoidActionKeys: string[],
  extractedUrls: string[]        // flagged for optional copy/check in URLChecker, never opened
}
```
Scoring guideline:
- `high`: any critical single indicator (e.g., OTP/UPI PIN request + action, remote access APK request, threat/digital arrest) OR total score ≥ 60.
- `suspicious`: 1+ moderate indicators OR total score 20–59.
- `none`: score < 20 (still displays honest disclaimer that lack of patterns ≠ guaranteed safe).

### B. `urlAnalyzer.js` Output Contract
```js
{
  submittedUrl: string,
  normalizedUrl: string | null,
  isValidStructure: boolean,
  hostname: string | null,
  riskLevel: 'high' | 'suspicious' | 'none',
  labelKey: 'risk.high' | 'risk.suspicious' | 'risk.none',
  indicators: [
    { id: string, severity: 'high' | 'medium', titleKey: string, explanationKey: string, detail?: string }
  ],
  nextStepKeys: string[]
}
```
Checks: invalid syntax/missing protocol handling (inspect without throwing), non-HTTPS (`http://`), IP-address host (IPv4/hex/IPv6), known URL shorteners (`bit.ly`, `tinyurl.com`, `t.co`, `cutt.ly`, `rb.gy`, `is.gd`, `shorturl.at`, etc.), excessive subdomains (>3 labels or brand placed in subdomain like `sbi.login.evil.com`), lookalike brands (homoglyphs/typosquats/hyphenated brand lures for SBI, HDFC, ICICI, Axis, Paytm, PhonePe, GPay, India Post, UIDAI, Income Tax, etc.), suspicious TLDs (`.xyz`, `.top`, `.click`, `.loan`, `.zip`, `.shop`, `.buzz`, `.info` when combined with finance/govt terms), unusual chars (`@` authority trick, `xn--` punycode, encoded slashes, excessive digits/hyphens), suspicious query params (`otp`, `pin`, `kyc`, `password`, `cvv`, `token`, `redirect`, `login`, `verify`, `upi`).

### C. Bilingual Content Pattern
Every data item uses `{ en: ..., kn: ... }` (or helper `pickLang(field, lang)` falling back safely to `en` only if missing — parity test enforces zero missing keys). Keep explanations short, concrete, and culturally grounded for India (e.g., UPI collect request vs PIN to receive money, `.gov.in` domains, `1930` helpline).

### D. Privacy & Android Permissions (`app.json`)
- Explicitly declare minimal permissions: `"permissions": []` under `android` (Expo defaults to safe standard permissions; avoid adding SMS, phone state, contacts, storage, camera, microphone, or location).
- Do NOT persist any message or URL text in AsyncStorage. State resets cleanly on Clear button or screen unmount (`useState('')`).
- Note: `tel:` uses `Linking.openURL('tel:1930')` which launches the system dialler (no `CALL_PHONE` permission needed).

### E. Home Dashboard Layout
1. **Header:** CyberSafe shield wordmark, short welcome line (`Understand threats. Identify risks. Stay protected.`), Settings icon button.
2. **Primary Tools Section:** Prominent side-by-side or stacked high-contrast cards:
   - **Smart Message Analyzer** (flagship)
   - **Suspicious URL Checker**
3. **Emergency Access Banner:** High-visibility card with **Call 1930** button + **Report Portal** shortcut (`cybercrime.gov.in`) + concise "Not affiliated with government; opens official services" subtitle.
4. **Main Feature Cards Grid/List:**
   - Cyber Fraud Knowledge Centre
   - Emergency Fraud Response Assistant
   - Security & Prevention Centre
   - Cyber Threat Alerts
   - What Should I Do?
   - Verify Before You Trust
   - Official Help Directory
5. **Footer Privacy Note:** "All message and URL checks run locally on your phone. Nothing is stored or uploaded."
