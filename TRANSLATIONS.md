# Translating the Device Card

Thank you for your interest in helping translate the Device Card! Translations make this card accessible to users around the world.

## Currently Supported Languages

- English (en)
- French (fr)
- Portuguese (pt)
- Russian (ru)
- Polish (pl)
- _Your language could be next!_

## How to Add a Translation

Only native speakers should translate to ensure high-quality and natural translations.

### Step 1: Create a Translation File

1. Copy `src/translations/en.json`
2. Name it with the appropriate language code following BCP 47 standards (e.g., `fr.json` for French, `de.json` for German, `zh-Hans.json` for Simplified Chinese)
3. Translate the values only — keep every key unchanged

Example (`fr.json`):

```json
{
  "card": {
    "device_name": "Nom de l'appareil",
    "expand": "Développer",
    "collapse": "Réduire"
  }
}
```

### Step 2: Register the Language

Open `src/localize/localize.ts` and:

1. Import your new translation file
2. Add it to the object passed to `createLocalize`

```typescript
import * as de from '../translations/de.json';

export const localize = createLocalize({
  en,
  fr,
  pt,
  ru,
  de, // Add your language here
});
```

Translation keys are derived automatically from `en.json`. You do not need to update any TypeScript types when adding keys or languages.

### Step 3: Update Documentation

Add your language to the supported languages list in this file and in `docs/device-card/index.md`. Update `README.md` as well if it contains a language list.

### Step 4: Test Your Translation

1. Confirm that every key in `en.json` has a translated value in your language file and that the JSON is valid.
2. Run the automated checks (`yarn pass`) and add or update tests for any new or changed UI text.
3. Change your Home Assistant language to your translated language and inspect the card, both visual editors, card picker suggestions, and expandable section controls.
4. Switch Home Assistant to English and confirm that the English text and fallback behavior work correctly.
5. Check that translated labels fit the UI and read naturally in their actual context.

### Step 5: Submit Your Translation

1. Fork the repository
2. Create a new branch for your translation
3. Commit your changes with a descriptive message
4. Open a Pull Request

## Translating UI Text

All text visible to users must come from the translation files. Do not hardcode user-facing English (or any other language) in TypeScript or Lit templates, including button text, labels, tooltips, empty-state messages, and expandable-section controls.

- Add or update the key in `src/translations/en.json` first; this file defines the source keys and their intended meaning.
- Add the corresponding translation to every language registered in `src/localize/localize.ts`.
- Use the `localize(hass, 'namespace.key')` helper in components rather than embedding the text directly.
- For dynamic values, keep the full phrase in the translation and replace a placeholder. This lets each language choose a natural word order without requiring grammar rules in the code.

For example, the expandable-section footer uses a complete phrase with a count placeholder:

```typescript
localize(hass, 'card.show_more', '{count}', String(hiddenCount));
```

English and Polish can therefore use different natural wording (for example, `Show {count} more...` and `Pokaż jeszcze {count}...`) without code-side plural or numeral inflection.

For labels in Home Assistant `ha-form` schemas, resolve translations while building the schema, when the current `hass` object is available. The `computeLabel` callback receives the schema; do not assume Home Assistant passes `hass` as a second callback argument.

## Translation Tips

- Keep translations concise to fit within the card's limited space
- Maintain the same meaning and tone as the original text
- Consider how the language will appear in different contexts
- Test your translations in the actual card UI if possible

## Need Help?

If you have any questions or need help with your translation, please:

- Open an issue with the "translation" label
- Join our Discord server for real-time support

Thank you for helping make the Device Card more accessible to everyone!

## Translation Status

| Language             | Code   | Status     | Maintainer   |
| -------------------- | ------ | ---------- | ------------ |
| English              | en     | 100%       | @warmfire540 |
| French               | fr     | 100%       | @warmfire540 |
| Portuguese           | pt     | _progress_ | _your name_  |
| Russian              | ru     | _progress_ | _your name_  |
| Polish               | pl     | 100%       | @KF042020    |
| _Your language here_ | _code_ | _progress_ | _your name_  |

_Completion percentages refer to coverage of the keys defined in `en.json`. All user-visible strings must also use the localization helper; check the rendered UI for hardcoded text that is not represented by a translation key._

## Files Overview

### Translation files (`src/translations/`)

Each language has its own JSON file named with the language code (e.g., `en.json`, `fr.json`). The structure is a nested JSON object: keys are translation paths, values are the translated strings. English is the source of truth for key structure.

### Localization wrapper (`src/localize/localize.ts`)

This thin wrapper imports all language JSON files and registers them with `createLocalize` from `@homeassistant-extras/hass`. The exported `localize()` function handles language lookup, English fallback, and optional string replacement.

### Using translations in components

```typescript
import { localize } from '@localize/localize';

const translatedText = localize(hass, 'card.device_name');

// Optional string replacement
const message = localize(
  hass,
  'card.no_devices_found',
  'integration',
  integrationName,
);
```

## Guidelines for Good Translations

- **Be concise** — UI space is limited
- **Be consistent** — maintain the same terminology throughout
- **Maintain context** — understand how the string is used in the UI
- **Keep placeholders** — don't remove or change `{number}` or similar placeholders
- **Natural language** — translation should read naturally in your language, not as a direct word-for-word translation

Thank you for helping make Device Card accessible to more users around the world!
