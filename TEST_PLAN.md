# CyberSafe — Test Plan & Release Verification

## 1. Automated Unit Tests (`node --test tests/*.test.js`)
All logic modules live in `src/logic/` as pure JS (zero React Native imports) so they run fast in Node with zero extra dependencies.

### `tests/messageAnalyzer.test.js` (Feature 1 — 7 Required Cases + Edge Cases)
| # | Test Case | Expected Result |
|---|---|---|
| 1 | Normal everyday message (e.g., *"Hi Mom, reaching home by 7 pm for dinner."*) | `riskLevel: 'none'`, 0 indicators, honest disclaimer key used |
| 2 | Suspicious OTP request (e.g., *"Share the 6-digit OTP sent to your phone to verify refund."*) | `riskLevel: 'high'`, `otp_pin_request` detected, phrase highlighted |
| 3 | Fake bank KYC message (e.g., *"URGENT: Your SBI account will be blocked today. Update KYC immediately."*) | `riskLevel: 'high'`, `urgency_block` + `fake_kyc` + `impersonation` |
| 4 | Fake prize/lottery message (e.g., *"Congratulations! You won Rs 25,00,000 lottery. Pay Rs 500 processing fee."*) | `riskLevel: 'high'` or `'suspicious'`, `prize_lottery` + `unexpected_payment` |
| 5 | Suspicious job offer (e.g., *"Earn Rs 5000/day work from home! Pay Rs 999 registration fee."*) | `riskLevel: 'suspicious'` or `'high'`, `fake_job` + `unexpected_payment` |
| 6 | Message with suspicious URL (e.g., *"Verify account at http://bit.ly/free-kyc-now"*) | `riskLevel: 'suspicious'` or `'high'`, `suspicious_link` + `extractedUrls` populated |
| 7 | Empty / whitespace-only input | Clean handled state (empty validation, no crash/throw) |
| 8 | Unknown APK / remote access lure (e.g., *"Install AnyDesk / support.apk to get refund"*) | `riskLevel: 'high'`, `unknown_app` detected |
| 9 | Digital arrest threat (e.g., *"This is CBI/Police, your Aadhaar is linked to crime, stay on video call"*) | `riskLevel: 'high'`, `threat_manipulation` + `impersonation` |
| 10 | Highlight spans check | Every `match.start`/`match.end` matches original substring accurately; merger handles overlaps without duplication |

### `tests/urlAnalyzer.test.js` (Feature 2 — 7 Required Cases + Edge Cases)
| # | Test Case | Expected Result |
|---|---|---|
| 1 | Valid ordinary website (`https://www.wikipedia.org/wiki/India`) | `isValidStructure: true`, `riskLevel: 'none'`, 0 high indicators |
| 2 | Invalid URL (`not a valid url ::: //`) | `isValidStructure: false`, invalid structure indicator, no throw |
| 3 | Shortened URL (`https://bit.ly/3xyzAbC`) | `shortener` indicator flagged (`suspicious`) |
| 4 | IP-address-based URL (`http://192.168.1.50/login/sbi`) | `ip_address` + `non_https` flagged (`high`) |
| 5 | Lookalike domain (`https://sb1-kyc-verify.xyz/login` or `https://sbi.secure-update.top`) | `lookalike_brand` / `brand_in_subdomain` / `risky_tld` flagged (`high`) |
| 6 | Unusual parameters (`https://example.com/auth?otp=123&pin=456&redirect=http://evil.com`) | `suspicious_params` flagged |
| 7 | Empty / whitespace input | Handled gracefully (validation error, no crash) |
| 8 | `@` authority trick & punycode (`https://sbi.co.in@evil.xyz`, `https://xn--sbi-9ta.com`) | `misleading_chars` / `punycode` flagged (`high`) |

### `tests/guidanceSearch.test.js` (Feature 7 — 6 Prompt Examples)
- *"Someone sent me a QR code to receive money"* → matches `upi-qr`
- *"I received a call claiming to be from the police"* → matches `digital-arrest`
- *"A job offer is asking me to pay a registration fee"* → matches `fake-jobs`
- *"I accidentally shared my OTP"* → matches `otp-banking`
- *"Someone asked me to install an APK"* → matches `remote-access` / APK guidance
- *"I clicked a suspicious link"* → matches `phishing-links`
- Gibberish / empty query → returns clean empty state suggestions without crashing.

### `tests/translationsParity.test.js` (Feature 9)
- Every nested key in `src/translations/en.js` exists in `src/translations/kn.js` (and vice versa) with non-empty strings.
- Every item in `fraudTopics.js`, `emergencyGuides.js`, `preventionGuides.js`, `advisories.js`, `verifyGuides.js`, `guidanceScenarios.js`, and `helpDirectory.js` has both `en` and `kn` populated.

---

## 2. Manual & Static Verification Checklist

### Privacy & Security Audit
- [ ] `AsyncStorage.setItem` is ONLY called in `src/storage/settingsStorage.js` for user preferences.
- [ ] Zero user-submitted messages or URLs persisted on disk, in AsyncStorage, or logged via `console.log`.
- [ ] Zero `fetch()` / `axios` / remote analytics / API key references in v1.
- [ ] `urlAnalyzer.js` and `URLCheckerScreen.js` NEVER render submitted URL as a clickable link or open it.
- [ ] `app.json` Android permissions set to `[]` (no SMS, call log, contacts, camera, mic, location).
- [ ] External links & `1930` dial open ONLY on explicit user button press.

### Honesty & Disclaimer Audit
- [ ] Message Analyzer warns users NOT to paste real OTPs, passwords, PINs, or bank details.
- [ ] Message Analyzer & URL Checker never claim "definitely fraudulent" or "100% safe".
- [ ] URL Checker explains local pattern matching ≠ real-time website reputation / threat intelligence.
- [ ] Emergency Assistant clarifies CyberSafe cannot freeze accounts, file complaints, or recover money.
- [ ] Cyber Threat Alerts clearly labelled as **curated sample educational advisories** (no fake official dates).
- [ ] Help Directory & Home clearly state no government affiliation or endorsement.

### Functional & UI Checklist (Expo Go / Android Emulator)
- [ ] Home renders cleanly on small (360dp wide) and standard Android screens without overflow.
- [ ] All 13 routes reachable from Home / sub-screens; back button works consistently.
- [ ] Smart Message Analyzer: paste, clear, sample messages, highlight, breakdown, inspect-detected-URL flow.
- [ ] Suspicious URL Checker: paste, clear, sample URLs, invalid input handling, plain-text URL display.
- [ ] Knowledge Centre: all 10 topics searchable + 6 sections + educational example label.
- [ ] Emergency Assistant: all 8 scenarios + all 5 financial fraud steps + `1930` dialler + portal link.
- [ ] Prevention Centre: all 10 guides + 4 sections each.
- [ ] Threat Alerts: all 7 advisories + filter chips + sample banner.
- [ ] What Should I Do?: all 6 sample queries + related Knowledge Centre navigation.
- [ ] Verify Before You Trust: all 7 areas expandable & readable.
- [ ] Help Directory: `1930`, `cybercrime.gov.in`, `sancharsaathi.gov.in`, `sancharsaathi.gov.in/sfc/`.
- [ ] Settings: English ↔ Kannada instant switch across ALL screens; Normal / Large / Extra Large font scaling (no clipped Kannada diacritics!); High-contrast mode legible everywhere; preferences persist after app reload.
- [ ] Voice readout gracefully works or shows helpful message if TTS voice unavailable.

---

## 3. Android APK / AAB Build Verification (Phase 10)
1. Install EAS CLI if needed: `npm install -g eas-cli` (outside project dependencies).
2. `eas login` (user's Expo account — free tier works).
3. Configure `eas.json` with:
   - `preview` profile → `"android": { "buildType": "apk" }` (installable APK for testing/demo).
   - `production` profile → `"android": { "buildType": "app-bundle" }` (Play Store AAB).
4. Run `eas build -p android --profile preview`.
5. Sideload APK on a physical Android device and re-verify offline mode (Airplane mode on!).
