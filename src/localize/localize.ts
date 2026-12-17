import { createLocalize } from '@homeassistant-extras/hass/localize/create-localize';
import type { HaFormSchema } from '@homeassistant-extras/hass/components/ha-form/types';
import type { HomeAssistant } from '@homeassistant-extras/hass/types';
import type { TranslationKeysFrom } from '@homeassistant-extras/hass/localize/types';

import * as en from '../translations/en.json';
import * as fr from '../translations/fr.json';
import * as pt from '../translations/pt.json';
import * as ru from '../translations/ru.json';
import * as pl from '../translations/pl.json';
// Import other languages as needed above this line and in order

/** Translation keys derived from the English source JSON. */
export type TranslationKey = TranslationKeysFrom<typeof en>;

export const localize = createLocalize<TranslationKey>({
  en,
  fr,
  pt,
  ru,
  pl,
  // Add more languages here in order
});

/**
 * Resolves a card editor label using the card's translation catalogue.
 * Do not use hass.localize here: Home Assistant does not expose that method
 * on the runtime hass object supplied to custom card editors.
 */
export const createComputeEditorLabel = (getHass: () => HomeAssistant) =>
  (schema: HaFormSchema<TranslationKey>): string =>
    schema.label ? localize(getHass(), schema.label) : '';
