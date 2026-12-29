# CyberSafe

**Understand threats. Identify risks. Stay protected.**

- **Live Web App (Mobile & Desktop):** https://yashasdv.github.io/CyberSafe/
- **GitHub Repository:** https://github.com/yashasdv/CyberSafe

CyberSafe is a defensive, offline-first, privacy-first **Android mobile application** built with **React Native + Expo (JavaScript)** to help everyday smartphone users in India — including senior citizens, college students, working professionals, and users with limited digital literacy — recognize online scams, inspect suspicious messages and URLs locally, learn preventive habits, and respond calmly during cyber fraud incidents.

---

## Key Highlights

- **100% Offline-First Core:** All message analysis, URL pattern inspection, educational guides, emergency checklists, and situational guidance run locally on the device.
- **Privacy-First by Design:** Zero backend servers, zero login/registration, zero SMS/call monitoring, and **zero storage** of user-submitted messages or URLs. Only UI preferences (`language`, `fontScale`, `highContrast`, `voiceEnabled`) are persisted locally.
- **Senior-Citizen & Student Friendly UX:** Organized into **4 calm, focused dashboards** (`Home`, `Check`, `Learn`, `Help`) with large `48dp+` touch targets, adjustable text sizes (`Normal`, `Large`, `Extra Large`), **High-Contrast Mode**, and optional **Voice Readout**.
- **Full Bilingual Support:** Complete **English** and **Kannada (`ಕನ್ನಡ`)** localization across all 16 screens and educational datasets.
- **Honest, Non-Alarmist Reporting:** Local rule-based checks clearly disclose that pattern matching can produce false positives/negatives and is *not* real-time threat intelligence.

---

## 4-Dashboard Architecture

To keep the interface uncluttered for senior citizens and first-time smartphone users, CyberSafe groups related tools into four bottom-tabbed dashboards:

| Dashboard | Purpose | Included Features |
|---|---|---|
| **Home** | Quick check & urgent help | **Smart Message Analyzer**, **Suspicious URL Checker**, urgent **Call 1930 / Portal** card, and shortcuts to the 3 hubs |
| **Check** | Inspect & verify before acting | **Smart Message Analyzer**, **Suspicious URL Checker**, **What Should I Do?**, **Verify Before You Trust** |
| **Learn** | Awareness & prevention library | **Cyber Fraud Knowledge Centre** (10 topics), **Security & Prevention Centre** (10 guides), **Cyber Threat Alerts** (7 sample advisories) |
| **Help** | Emergency & official resources | **Emergency Fraud Response Assistant** (8 scenarios), **Official Help Directory**, quick **1930** & portal access |

---

## Core Features

1. **Smart Message Analyzer (Flagship):** Local explainable rule matching across 10 scam indicator categories (account-blocking urgency, OTP/UPI PIN requests, unexpected payments, fake KYC, prize/lottery claims, fake jobs, bank/govt impersonation, unknown APK/remote-access requests, embedded links, threats/manipulation). Highlights suspicious phrases in-place, explains why each indicator is risky, lists actions/things to avoid, and never stores input.
2. **Suspicious URL Checker:** Inspects URL structure locally across 8+ pattern checks (invalid syntax, non-HTTPS, IP-address hosts, URL shorteners, lookalike brand names, brand-in-subdomain tricks, risky TLDs, punycode/`@` characters, and sensitive query parameters). Displays submitted URLs as plain text only — **never opens, fetches, or executes** submitted links.
3. **Cyber Fraud Knowledge Centre:** 10 Indian fraud categories (UPI & QR Code, OTP & Banking, Phishing Links, Fake Jobs/Internships, Digital Arrest, Investment & Trading, Social Media Impersonation, Fake Customer Care, Loan Apps, Remote Access Apps), each with 6 structured sections and clearly labelled educational examples.
4. **Emergency Fraud Response Assistant:** 8 incident scenarios with step-by-step checklists, evidence preservation lists, and financial fraud reporting guidance (`1930`, bank contact, `cybercrime.gov.in`).
5. **Security & Prevention Centre:** 10 practical digital safety guides (Safe UPI, Passwords, 2FA, Smartphone Security, Social Privacy, Email Security, Safe Browsing, Safe Shopping, Suspicious Apps, Personal Info) with Do's, Don'ts, and examples.
6. **Cyber Threat Alerts:** 7 curated local **Sample Educational Advisories** (no fabricated live alerts or official dates) backed by a remote-ready `advisoryService.js` adapter.
7. **What Should I Do? Assistant:** Offline keyword-based situational search linking ordinary-language queries directly to relevant guidance and Knowledge Centre topics.
8. **Official Cybercrime Help Directory:** Verified Indian resources with explicit user-initiated actions:
   - **National Cybercrime Helpline:** `1930` (opens phone dialler on tap)
   - **National Cyber Crime Reporting Portal:** https://www.cybercrime.gov.in/
   - **Sanchar Saathi:** https://sancharsaathi.gov.in/
   - **Chakshu (Report Suspected Fraud Communications):** https://sancharsaathi.gov.in/sfc/
9. **Accessibility & Language Settings:** Instant English / Kannada switching, 3 font-size scales, High-Contrast Mode, optional `expo-speech` voice readout, privacy summary, and preference reset.
10. **Verify Before You Trust:** Independent verification checklist covering bank calls, government messages, customer care numbers, job offers, websites, payments, and investments.

---

## Tech Stack

- **Framework:** React Native + Expo (SDK 52, managed workflow, JavaScript)
- **Navigation:** `@react-navigation/native` + `@react-navigation/native-stack` + custom accessible bottom tab bar
- **Storage:** `@react-native-async-storage/async-storage` (preferences only)
- **Utilities:** React Native `Linking`, `@expo/vector-icons`, `expo-clipboard`, `expo-speech`
- **Testing:** Node.js built-in test runner (`node --test`) + static integrity script

---

## Project Structure

```text
CyberSafe/
├── App.js                        # Root providers & navigation container
├── app.json                      # Expo config (minimal Android permissions: [])
├── eas.json                      # EAS Build profiles (preview APK, production AAB)
├── package.json
├── assets/icons/                 # Generated Navy shield app, adaptive & splash icons
├── scripts/
│   ├── generate-icons.js         # Pure-Node PNG icon generator
│   └── verify-integrity.js       # Static checks: imports, routes, keys, assets, safety
├── src/
│   ├── components/               # BottomTabBar, Header, Card, Button, InputField, etc.
│   ├── context/SettingsContext.js
│   ├── data/                     # Bilingual { en, kn } local educational & rule datasets
│   ├── logic/                    # Pure-JS analyzers (messageAnalyzer, urlAnalyzer, guidanceSearch)
│   ├── navigation/AppNavigator.js
│   ├── screens/                  # 4 Hub dashboards + 12 feature/detail screens
│   ├── services/advisoryService.js
│   ├── storage/settingsStorage.js
│   ├── theme/                    # Standard + High-Contrast colors, en/kn typography, spacing
│   ├── translations/             # en.js & kn.js (1:1 key parity)
│   └── utils/                    # linking.js, speech.js, textHighlight.js
└── tests/                        # Pure-JS unit tests (30/30 passing)
```

---

## Installation & Running

### Prerequisites
- Node.js (v18+ / v22 LTS recommended; verified with Node `v26.2.0`)
- npm
- Android phone with **Expo Go** (SDK 52) or Android Emulator

### Run Locally
```powershell
git clone <your-repo-url>
cd CyberSafe
npm install

# Run automated unit tests & integrity checks
npm test
node scripts/verify-integrity.js

# Start Expo dev server (scan QR code in Expo Go on Android)
npx expo start

# Or test in desktop browser (simulate mobile width via DevTools)
npx expo start --web --port 8081
```

---

## Testing Summary

| Check | Result |
|---|---|
| `node --test tests/*.test.js` | **30 / 30 passed** (`messageAnalyzer`, `urlAnalyzer`, `guidanceSearch`, `en`/`kn` parity) |
| `node scripts/verify-integrity.js` | **Passed** (`52` files, `13` stack routes, `10` fraud topics, all relative imports, `t()` keys, assets & safety checks) |
| Privacy & Permission Audit | `AsyncStorage.setItem` used only for UI preferences; `android.permissions: []` with SMS/call-log/contacts/mic/location/camera explicitly blocked |
| `npx expo export --platform android` | **Passed** (`900` modules bundled into a **2.75 MB Hermes `.hbc`** production JS bundle with zero errors) |

---

## Building Android APK / App Bundle (AAB)

```powershell
npm install -g eas-cli
eas login

# Installable Android APK for testing & demo
eas build -p android --profile preview

# Android App Bundle (.aab) for Google Play Store
eas build -p android --profile production
```

---

## Documentation

- [`USER_MANUAL.md`](./USER_MANUAL.md) — Step-by-step guide on how to use CyberSafe and what every feature does
- [`TASKS.md`](./TASKS.md) — Live phase checklist & current verification status
- [`TEST_PLAN.md`](./TEST_PLAN.md) — Unit tests, privacy/safety checks, and manual Android QA checklist

---

## Disclaimer & Known Limitations

- **No Government Affiliation:** CyberSafe is an independent educational awareness tool and is not affiliated with, operated by, or endorsed by any government agency. It cannot freeze bank accounts, file official complaints, or recover stolen money.
- **Local Analysis Only:** Message Analyzer and URL Checker use local keyword/pattern matching. They can produce false positives and false negatives and do not provide real-time threat intelligence or website reputation verification.
- **Sample Advisories:** Threat Alerts in v1 are curated local educational samples with no fabricated official dates.
- **Voice Readout:** Depends on the Android device having English/Kannada Text-to-Speech voice packs installed.
