---
name: Security and Development Workflow
globs:
  - "**/*"
alwaysApply: false
description: Secret handling, dependency changes, and safe development workflow
---

# Security and Development Workflow

- Never commit, print, or embed API keys, JWT values, passwords, or environment secrets.
- Application runtime API configuration belongs in environment variables such as `EXPO_PUBLIC_API_URL`.
- Continue secrets belong in `.continue/.env` and use `${{ secrets.VARIABLE_NAME }}` in `config.yaml`.
- Do not add secret values to `app.json`, source constants, README examples, prompts, or memory.
- Before dependency changes, inspect `package.json` and explain the need.
- Preserve `package-lock.json` consistency by using npm for dependency updates.
- Review `git diff` before completion, especially in a pre-existing dirty worktree.
- Do not reset or discard unrelated user changes.
