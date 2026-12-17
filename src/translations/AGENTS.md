# AGENTS.md - Translations

This folder contains the JSON translation files used by the card and its visual editors.

## Translation keys and UI text

- Treat `en.json` as the source of truth for translation keys and their meaning.
- Every user-visible string must be represented by a translation key. Do not hardcode UI copy in TypeScript or Lit templates (including labels, button text, tooltips, empty states, and expandable-section controls).
- Use `localize(hass, 'namespace.key')` from `@localize/localize` wherever the current Home Assistant instance is available.
- When adding or changing a key, update every locale registered in `src/localize/localize.ts`. If a locale cannot be completed in the same change, document the missing translation explicitly rather than silently relying on the English fallback.
- Keep dynamic phrases translator-friendly: put the complete phrase in the JSON file and use placeholders for values. Do not build language-dependent sentences by concatenating translated fragments or implementing language-specific plural rules in code.
- Keep translation keys stable once used by released card config or UI.
- Do not change key names just to improve wording; add compatibility or migrate callers first.
- Keep JSON grouped according to the existing file style.

## Home Assistant form schemas

- Localize `ha-form` schema labels while constructing the schema, using the current `hass` instance.
- Home Assistant's `computeLabel` callback receives the schema only. Do not assume it receives `hass` as a second argument or call the localizer from that callback without a valid `hass` reference.
- Keep the callback itself independent of localization when labels have already been localized in the schema.

## Tests

- Add or update tests whenever a translation key or its use changes.
- Test the intended localized wording and the English fallback where relevant.
- Test the actual callback contract for form labels by invoking `computeLabel(schema)` with one argument.
- Run `yarn pass` before shipping translation changes.
