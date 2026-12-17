# AGENTS.md - Cards

This folder contains Lit-based card UI, editors, and card-specific components. Shared Lit mixins live in `@homeassistant-extras/hass/mixins/`.

- Keep rendering logic declarative and close to the component that owns the UI state.
- Use delegates, helpers, or common utilities for business logic that can be tested without DOM rendering.
- Preserve Home Assistant custom element registration patterns used by the repo.
- Keep editor components focused on config editing and emitting config change events.
- Prefer existing local component, mixin, and style patterns before adding new abstractions.

## Editor localization

- Localize `ha-form` schema labels while constructing the schema, using the current `hass` instance, before passing the schema to `ha-form`.
- Home Assistant's `computeLabel` callback receives the schema only. Do not assume it receives `hass` as a second argument.
- When schema labels have already been localized, keep `computeLabel` independent of localization (for example, return `schema.label`). Do not call the localizer from the callback unless a valid `hass` reference is available in its closure.
- When changing editor label handling, test the actual callback contract by invoking `computeLabel(schema)` with one argument. Cover both Device Card and Integration Card editors when the change affects both.
