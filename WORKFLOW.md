# CyberSafe — Execution Workflow & Agent Handoff Guide

## 1. How This Repo Is Structured for Low-Credit Multi-Session Work
Because building all 10 phases of CyberSafe in one session can hit usage limits, work is broken into **self-contained phases** tracked in `TASKS.md`:
- **`AGENTS.md` / `CLAUDE.md`** → Rules & guardrails (read first, very short).
- **`TASKS.md`** → Single source of truth for progress (`[ ]` / `[x]`).
- **`PHASES.md`** → Exact file list and exit criteria per phase.
- **`PLAN.md`** → Design system, schemas, folder layout (read only as needed).
- **`TEST_PLAN.md`** → Exact test cases and manual/privacy audit.

> **Golden rule to save credits:** Do **1–2 phases per session**, run the phase's test command, update `TASKS.md`, commit to git, and start fresh if context gets long.

---

## 2. Starting a New Session (Claude Code, Codex, or Antigravity)
1. Open the folder `c:\Users\yasha\OneDrive\Documents\CyberSecurity` in your chosen agent.
2. Point it to `AGENTS.md`, `TASKS.md`, and `PHASES.md` using the prompt template from the setup summary.
3. Let it complete the current unchecked phase(s), run checks, and update `TASKS.md`.
4. Commit after every completed phase so nothing is lost:
   ```powershell
   git status
   git add -A
   git commit -m "Phase N: short description"
   ```

---

## 3. Running & Testing on Windows (PowerShell 5.1)
> Note: PowerShell 5.1 does not support `&&`. Use `;` between commands.

```powershell
# Install dependencies (first time after Phase 1 package.json exists)
npm install

# Run pure-JS unit tests & translation parity check (no emulator needed!)
node --test tests/*.test.js

# Start Expo development server (scan QR code in Expo Go on Android)
npx expo start

# Verify Android bundle compiles cleanly with zero syntax/import errors
npx expo export --platform android

# Verify resolved Expo config and permissions
npx expo config --type public
```

---

## 4. Handoff Checklist Between Agents / Sessions
Before switching tools (Antigravity ↔ Claude Code ↔ Codex):
- [ ] Save all open files.
- [ ] Verify `TASKS.md` reflects the exact completed items and the next pending step.
- [ ] Note any blocker, error message, or Expo/Node warning under `Environment Notes` in `TASKS.md`.
- [ ] Run `node --test tests/*.test.js` if logic/translation files changed.

---

## 5. Common Windows / Expo Troubleshooting
| Issue | Fix |
|---|---|
| `npx expo start` complains about Node v26 | Install Node `22 LTS` (via nvm-windows or official installer) and re-run `npm install`. |
| OneDrive locks files / slows `node_modules` | If Metro/npm throws `EPERM`/`EBUSY`, pause OneDrive sync while running `npm install` or move the folder outside OneDrive (e.g., `C:\dev\CyberSafe`). |
| Kannada glyphs look clipped on Android | Keep `lineHeight >= fontSize * 1.55` when `language === 'kn'` (handled in `src/theme/typography.js`). |
| `expo-speech` silent in Kannada | Many Android devices need the Google Speech Services Kannada voice pack downloaded in device Settings; always handle gracefully with a user-friendly note. |
| Expo Go cannot connect on phone | Try `npx expo start --tunnel` or verify phone & PC share the same Wi-Fi network. |
| Dependency version mismatch | Use `npx expo install <pkg>` instead of plain `npm install <pkg>` for React Native / Expo packages. |
| PowerShell `&&` syntax error | Use `;` instead of `&&`. |

---

## 6. Recommended Build Order (if prioritizing limited credits)
If you want a working MVP running as quickly as possible before polishing:
1. **Phases 1 + 2** → App boots, theme/components, Home, Help Directory.
2. **Phases 4 + 5** → Core differentiators: Smart Message Analyzer + URL Checker + unit tests.
3. **Phases 3 + 6** → Knowledge Centre + Emergency Assistant.
4. **Phases 7 + 8** → Prevention + What Should I Do? + Verify + Threat Alerts.
5. **Phases 9 + 10** → Full Kannada parity audit, Settings polish, full testing, APK/AAB build guide.

*(Default recommended order remains 1 → 10 sequentially as listed in `PHASES.md`.)*
