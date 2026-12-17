# AGENTS.md

Project instructions for AI coding agents (Claude Code, Cursor, Codex, etc.). All agents working in this repo should read this file. For deeper architecture and conventions, see [CLAUDE.md](./CLAUDE.md).

Run `yarn pass` (format + typecheck + lint + test) before shipping changes. Use `yarn lint:fix` for import/type-import cleanups.

## User-facing text and localization

- All user-facing UI text must come from the translation files under `src/translations/`. Do not hardcode user-facing copy in TypeScript or Lit templates.
- Use the project's `localize(hass, 'namespace.key')` helper to render translated text.
- Keep complete phrases in translation files and use placeholders for dynamic values. Do not assemble language-dependent sentences from translated fragments or implement language-specific grammar or plural rules in code.
- Read `src/translations/AGENTS.md` for translation-file rules and `src/cards/AGENTS.md` for card and editor implementation guidance.

## Scoped Guidance

Read the nearest `AGENTS.md` before changing files in a subdirectory. Scoped files exist under `test/`, `src/cards/`, `src/common/`, `src/config/`, `src/delegates/`, `src/hass/`, `src/helpers/`, `src/html/`, `src/localize/`, `src/translations/`, and `src/types/`.

## Docs images (WebP)

Marketing/docs screenshots live under `assets/` and `docs/assets/`. Store them as **`.webp` only** (animated WebP for former GIFs). Do not add `.png` / `.gif` / `.jpg` there. Runtime card art under `src/assets/` is exempt (e.g. Whisker AVIF).

If you only have a PNG/GIF, run `./scripts/convert-docs-images.sh` from the repo root (needs `cwebp` / `gif2webp` from `brew install webp`). See `.claude/skills/convert-docs-images/SKILL.md` and `.cursor/skills/convert-docs-images/SKILL.md`.
