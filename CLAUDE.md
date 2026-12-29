# CLAUDE.md

@AGENTS.md

## Claude Code Quick Execution Rules
- On startup, read `TASKS.md` and only the **current phase** from `PHASES.md`.
- Do **not** re-read all markdown docs on every turn.
- Create/edit independent files in parallel batches to reduce turns and token cost.
- This is **JavaScript + Expo managed workflow** (no TypeScript migration, no backend, no unnecessary packages).
- Keep PowerShell 5.1 syntax in mind on Windows (avoid `&&`; chain with `;` and check `$LASTEXITCODE`).
- Run pure JS tests (`node --test`) after Phases 4, 5, 7, 9, and 10.
- Always update `TASKS.md` after completing a phase or before stopping so the next session resumes cleanly.
