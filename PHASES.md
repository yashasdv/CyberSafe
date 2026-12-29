# CyberSafe — Phase-by-Phase Implementation Blueprint

Execute phases strictly in order. Do not skip verification gates. Update `TASKS.md` after every phase.

---

## Phase 1 — Project Inspection, Expo Setup & Design System
**Goal:** Bootstrap a clean Expo managed JavaScript project inside `c:\Users\yasha\OneDrive\Documents\CyberSecurity` (without overwriting markdown docs) and build the theme, settings context, and reusable UI primitives.

### Files to Create / Update
- Initialize Expo app in a temp subfolder or manually author `package.json`, `app.json`, `babel.config.js`, `index.js`, `App.js` (safer when docs already exist in root so `create-expo-app` doesn't complain about a non-empty folder!).
- Install dependencies with `npx expo install`:
  - `@react-navigation/native`
  - `@react-navigation/native-stack`
  - `react-native-screens`
  - `react-native-safe-area-context`
  - `@react-native-async-storage/async-storage`
  - `@expo/vector-icons`
  - `expo-speech` (optional voice readout)
  - `expo-clipboard` (optional paste button)
- `app.json`: name `CyberSafe`, slug `cybersafe`, android package `com.cybersafe.awareness`, orientation `portrait`, `android.permissions: []`, adaptiveIcon & splash colors `#0F2C59`.
- `assets/icons/`: clean Navy shield SVG/PNG app icon & adaptive icon.
- `src/theme/colors.js`, `src/theme/typography.js`, `src/theme/spacing.js`
- `src/storage/settingsStorage.js` (only `language`, `fontScale`, `highContrast`, `voiceEnabled` under `@cybersafe_settings_v1`).
- `src/translations/en.js` & `src/translations/kn.js` (initial core keys: app, nav, common, risk, home, settings).
- `src/context/SettingsContext.js` (exposes `language`, `setLanguage`, `fontScale`, `setFontScale`, `highContrast`, `setHighContrast`, `voiceEnabled`, `setVoiceEnabled`, `theme`, `type`, `t`, `pickLang`, `isReady`).
- `src/utils/linking.js`, `src/utils/speech.js`, `src/utils/textHighlight.js`
- `src/components/`: `Header.js`, `Card.js`, `Button.js`, `InputField.js`, `SearchBar.js`, `RiskIndicator.js`, `DisclaimerBanner.js`, `HighlightedText.js`, `EmptyState.js`

### Exit Criteria
- `npx expo-doctor` or `npx expo config` succeeds without errors.
- `App.js` mounts cleanly with `SafeAreaProvider` and `SettingsProvider`.
- Zero unnecessary Android permissions in `app.json`.
- Note any Node v26 warnings in `TASKS.md`.

---

## Phase 2 — Home Dashboard & Navigation
**Goal:** Build the complete navigation stack and polished Home dashboard with immediate access to both analyzers, emergency resources, and all feature sections.

### Files to Create / Update
- `src/navigation/AppNavigator.js` — Native stack with routes:
  `Home`, `MessageAnalyzer`, `URLChecker`, `KnowledgeCentre`, `FraudDetail`, `Emergency`, `Prevention`, `PreventionDetail`, `Alerts`, `WhatShouldIDo`, `Verify`, `HelpDirectory`, `Settings`.
- `src/screens/HomeScreen.js` — Exact layout from `PLAN.md` Section 8E.
- Stub screens temporarily ONLY if needed for navigation wiring (must all be replaced with full implementations by Phase 9 — never leave stubs at completion).
- `src/data/helpDirectory.js` — All 4 verified Indian resources (`1930`, `cybercrime.gov.in`, `sancharsaathi.gov.in`, `sancharsaathi.gov.in/sfc/`), bilingual descriptions.
- `src/screens/HelpDirectoryScreen.js` — Full implementation of Feature 8 (can be completed cleanly here since Home links to it!).

### Exit Criteria
- Every card/button on `HomeScreen` navigates to its screen without warnings.
- `1930` button calls `safeDial('1930')` (opens dialler only on tap).
- Portal buttons open external links only on tap with error Alert fallback.
- Non-affiliation disclaimer visible on Help Directory & Home emergency section.

---

## Phase 3 — Cyber Fraud Knowledge Centre (Feature 3)
**Goal:** Full bilingual educational library covering all 10 required fraud categories.

### Files to Create / Update
- `src/data/fraudTopics.js` — All 10 topics:
  1. `upi-qr` — UPI and QR Code Fraud
  2. `otp-banking` — OTP and Banking Fraud
  3. `phishing-links` — Phishing and Malicious Links
  4. `fake-jobs` — Fake Job and Internship Scams
  5. `digital-arrest` — Digital Arrest Scams
  6. `investment-trading` — Investment and Trading Scams
  7. `social-impersonation` — Social Media Impersonation
  8. `fake-customer-care` — Fake Customer Care Scams
  9. `loan-apps` — Loan Application Scams
  10. `remote-access` — Remote Access Application Scams
  Each item MUST include `{ id, icon, title, summary, exampleLabel, exampleText, whatIsIt, howItHappens, howScammersApproach, warningSigns[], prevention[], ifVictim[] }` in both `en` and `kn`.
- `src/screens/KnowledgeCentreScreen.js` — Searchable list/cards of all 10 categories + empty state.
- `src/screens/FraudDetailScreen.js` — Structured readable detail view with optional Listen button (if `voiceEnabled`), Emergency shortcut, and Verify shortcut.

### Exit Criteria
- All 10 categories complete in both English and Kannada.
- Every educational example is explicitly labelled as an **Educational Example**.
- Search filters cleanly by title/summary.

---

## Phase 4 — Smart Message Analyzer (Feature 1 — Flagship)
**Goal:** Explainable, local, privacy-first rule-based message analysis with highlighted suspicious phrases.

### Files to Create / Update
- `src/data/detectionRules.js` — Structured, weighted regex/phrase rules covering all 10 categories:
  1. `urgency_block` — urgent account-blocking warnings
  2. `otp_pin_request` — OTP / UPI PIN / CVV / password requests
  3. `unexpected_payment` — unexpected payment / collect / fee requests
  4. `fake_kyc` — fake KYC / PAN / Aadhaar verification requests
  5. `prize_lottery` — lottery / prize / cashback / reward claims
  6. `fake_job` — fake job / internship / work-from-home registration fee offers
  7. `impersonation` — bank / RBI / police / CBI / TRAI / govt impersonation
  8. `unknown_app` — install APK / AnyDesk / TeamViewer / QuickSupport / screen-share
  9. `suspicious_link` — embedded URLs / shorteners / IP links (also passed to URL snippet preview)
  10. `threat_manipulation` — arrest threats / legal action / blackmail / emotional manipulation
  Support English keywords + common Indian English / transliterated phrases (e.g., `kYC update`, `account band`, `khata`) + key Kannada scam words where helpful.
- `src/logic/messageAnalyzer.js` — Pure JS analyzer returning the exact contract from `PLAN.md` Section 8A. Zero React Native imports.
- `src/screens/MessageAnalyzerScreen.js`:
  - Clear privacy warning **above input**: never paste real OTPs, passwords, PINs, or bank account details.
  - Multiline input + Paste (via optional `expo-clipboard`) + Clear button + Analyze button + Load Sample Message selector (clearly labelled sample messages for quick testing/demo).
  - Empty-input validation message.
  - Results section displaying:
    1. Overall risk assessment (`RiskIndicator` with exact localized label + false-positive/negative disclaimer).
    2. Original text with suspicious phrases highlighted (`HighlightedText`).
    3. Indicator breakdown cards (explanation + why suspicious).
    4. Recommended actions checklist.
    5. Things to avoid checklist.
    6. Optional "Inspect detected URL" shortcut (navigates to `URLChecker` with URL prefilled in memory only — never auto-opened).
  - Does **NOT** save submitted content anywhere.
- `tests/messageAnalyzer.test.js` — Automated Node tests covering all 7 required test cases.

### Exit Criteria
- `node --test tests/messageAnalyzer.test.js` passes 100%.
- Never says "definitely scam" or "guaranteed safe".
- Clear button clears text + results instantly; navigating away leaves nothing in AsyncStorage.

---

## Phase 5 — Suspicious URL Checker (Feature 2)
**Goal:** Safe, local URL structure & pattern inspector that never opens or fetches submitted URLs.

### Files to Create / Update
- Expand `src/data/detectionRules.js` with `URL_SHORTENERS`, `HIGH_RISK_TLDS`, `INDIAN_BRAND_KEYWORDS`, `SUSPICIOUS_URL_PARAMS`, `HOMOGLYPH_PATTERNS`.
- `src/logic/urlAnalyzer.js` — Pure JS analyzer covering all 8 indicator types:
  1. Invalid URL structure (safe parsing without throwing).
  2. Suspicious domain names / risky TLDs.
  3. Unusual subdomain structures (brand in subdomain, excessive depth).
  4. IP-address-based URLs (IPv4, decimal/hex IP, IPv6).
  5. URL shorteners.
  6. Lookalike brand names (simple Levenshtein / digit-for-letter substitutions like `0`/`o`, `1`/`l`, hyphen lures).
  7. Unusual characters & misleading patterns (`@` symbol, `xn--` punycode, non-ASCII scripts in ASCII host, non-HTTPS, excessive hyphens/digits).
  8. Suspicious URL parameters (`otp`, `pin`, `kyc`, `cvv`, `password`, `redirect`, `login`, `verify`, `refund`, `upi`).
- `src/screens/URLCheckerScreen.js`:
  - Input + Paste + Clear + Inspect URL + clearly labelled Sample URLs.
  - Displays submitted URL (plain selectable text — **NOT** a clickable link!), risk label, detected indicators, explanation, recommended next steps.
  - Clear honest banner distinguishing **local pattern analysis** from **real-time threat intelligence / website reputation checking**.
- `tests/urlAnalyzer.test.js` — Automated Node tests covering all 7 required test cases.

### Exit Criteria
- `node --test tests/urlAnalyzer.test.js` passes 100%.
- Zero `Linking.openURL` or `fetch` calls anywhere in `urlAnalyzer.js` or `URLCheckerScreen.js`.

---

## Phase 6 — Emergency Fraud Response Assistant (Feature 4)
**Goal:** Calm, clear, situation-specific step-by-step response checklists.

### Files to Create / Update
- `src/data/emergencyGuides.js` — All 8 exact situations:
  1. Money deducted through online fraud (must include all 5 required steps: bank via independently verified contact, call `1930`, National Cyber Crime Reporting Portal, preserve evidence, follow bank/authority instructions).
  2. OTP or banking credentials shared.
  3. Suspicious link clicked.
  4. Unknown application installed.
  5. Social media account compromised.
  6. Suspicious bank or government call received.
  7. Online blackmail or threats.
  8. Other cyber fraud incidents.
- `src/screens/EmergencyScreen.js`:
  - Interactive situation picker -> expands/shows step-by-step card + "Do NOT" list + evidence checklist + quick buttons to Call `1930` and open Official Portal / Help Directory.
  - Prominent disclaimer: CyberSafe provides general educational guidance and **cannot** freeze accounts, file official complaints, or recover money.

### Exit Criteria
- All 8 scenarios work in `en` and `kn`.
- All 5 financial fraud steps present and prominently ordered.

---

## Phase 7 — Prevention, What Should I Do? & Verify Before You Trust (Features 5, 7 + Additional)
**Goal:** Practical preventive guides, local keyword guidance assistant, and independent verification guide.

### Files to Create / Update
- `src/data/preventionGuides.js` — All 10 guides (`upi_banking`, `passwords`, `two_factor`, `smartphone`, `social_privacy`, `email`, `browsing`, `shopping`, `suspicious_apps`, `personal_info`), each with intro, safety practices, do's & don'ts, practical examples.
- `src/screens/PreventionScreen.js` & `src/screens/PreventionDetailScreen.js`
- `src/data/guidanceScenarios.js` — All 6 prompt examples + 4–6 extra common scenarios (loan app harassment, fake customer care, investment group, KYC SMS, social media friend asking money).
- `src/logic/guidanceSearch.js` — Pure JS local keyword/synonym scorer linking to `fraudTopicId`s.
- `src/screens/WhatShouldIDoScreen.js` — Ordinary-language search box, clickable example chips, matched fraud category, explanation, recommended actions, things to avoid, links to related Knowledge Centre topic & Emergency Assistant. No AI/API backend.
- `src/data/verifyGuides.js` — All 7 areas (bank comms, government messages, customer care numbers, job offers, websites, payment requests, investment opportunities).
- `src/screens/VerifyScreen.js` — Interactive expandable checklist teaching independent verification.
- `tests/guidanceSearch.test.js`

### Exit Criteria
- `node --test tests/guidanceSearch.test.js` passes 100%.
- Clicking related topic navigates to `FraudDetail` with correct `topicId`.

---

## Phase 8 — Cyber Threat Alerts (Feature 6)
**Goal:** Curated educational advisories clearly labelled as samples, with remote-ready service layer.

### Files to Create / Update
- `src/data/advisories.js` — All 7 required topics (fake KYC, fake customer care, digital arrest, fake job ads, investment scams, suspicious APK files, UPI collection requests). Each contains: `id`, `category`, `isSample: true`, `title`, `description`, `dateLabel` (e.g., `"Educational Sample Advisory — Curated Reference"` — **no fabricated official dates or fake government warning IDs**), `source` (`"CyberSafe Curated Educational Content (Not a Live Official Alert)"`), `precautions[]`, `relatedTopicId`.
- `src/services/advisoryService.js` — Returns local advisories cleanly via async interface (`fetchAdvisories()`) so future remote JSON / push notifications can plug in with zero screen refactor.
- `src/screens/AlertsScreen.js` — Category filter chips, prominent "Curated Sample Educational Advisories (Offline)" banner, expandable precautions, link to related Knowledge Centre topic.

### Exit Criteria
- Zero fabricated dates or official warnings.
- Clear sample labelling on both banner and individual advisory cards.
- Ready-to-extend `advisoryService.js` documented.

---

## Phase 9 — Accessibility, Kannada Localization & Polish (Feature 9)
**Goal:** Full `en` + `kn` parity across every single screen and data file, adjustable font sizes, high-contrast mode, and optional voice readout.

### Files to Create / Update
- Audit and complete `src/translations/en.js` and `src/translations/kn.js` (zero missing keys, zero hardcoded UI strings in `src/screens/` or `src/components/`).
- Audit all `src/data/*.js` modules to ensure both `en` and `kn` are complete and natural (clear, respectful, everyday Kannada suitable for senior citizens).
- `src/screens/SettingsScreen.js`:
  - Language selector (English / ಕನ್ನಡ) — updates UI immediately and persists.
  - Text size selector (Normal / Large / Extra Large) with live preview sample sentence.
  - High-contrast mode toggle with clear visual feedback.
  - Voice readout toggle (`expo-speech`) with honest note if Kannada TTS voice isn't installed on the Android device.
  - Privacy summary section ("Zero messages or URLs stored").
  - Reset Preferences button (resets preferences only).
  - About CyberSafe + non-affiliation disclaimer + version.
- `tests/translationsParity.test.js` — Automated test verifying exact key parity between `en.js` and `kn.js` and checking bilingual fields exist across `src/data/*.js`.

### Exit Criteria
- `node --test tests/translationsParity.test.js` passes 100%.
- Switching English ↔ Kannada updates every screen instantly.
- High-contrast & Extra Large font sizes produce zero clipped text or overflowing buttons.

---

## Phase 10 — End-to-End Testing, Fixes & Build Readiness
**Goal:** Verify everything end-to-end, fix bugs, confirm privacy & disclaimers, update docs with test results and APK/AAB build guide.

### Verification Steps
1. Run full automated suite: `node --test tests/*.test.js` (all 4 test files).
2. Static hygiene checks:
   - Grep/search for any accidental `AsyncStorage.setItem` storing message/URL inputs.
   - Grep/search for any `fetch(` / `axios` / unexpected `Linking.openURL` calls.
   - Confirm `app.json` Android permissions are minimal (`[]`).
   - Remove any `console.log` debug leftovers, dead imports, or placeholder text.
3. App boot / bundling check: run `npx expo start` / `npx expo export --platform android` to verify zero Metro bundler or syntax errors across all screens & modules.
4. Walk through `TEST_PLAN.md` manual cases in Expo Go / Android Emulator (Home, Analyzers, Knowledge Centre, Emergency, Prevention, Alerts, What Should I Do, Verify, Help Directory, Settings, Language/Font/Contrast switching, External Links).
5. Finalize `README.md` with installation, run commands, test summary, known limitations, and EAS Build instructions for generating Android APK (`preview` profile) and AAB (`production` profile).
6. Update `TASKS.md` marking all phases complete.
