import type { Config } from '@device/types';
import type { HaFormSchema } from '@homeassistant-extras/hass/components/ha-form/types';
import type { IntegrationManifest } from '@homeassistant-extras/hass/data/integration';
import type { HomeAssistant } from '@homeassistant-extras/hass/types';
import { localize } from '@localize/localize';
import { getDeviceEntities } from './card-entities';

type EditorSchema = HaFormSchema;

const sectionOptions = (hass: HomeAssistant) => [
  { label: localize(hass, 'sections.controls'), value: 'controls' },
  { label: localize(hass, 'sections.configuration'), value: 'configurations' },
  { label: localize(hass, 'sections.sensors'), value: 'sensors' },
  { label: localize(hass, 'sections.diagnostic'), value: 'diagnostics' },
];

/**
 * Common interaction settings shared by Device Card and Integration Card.
 */
const interactionsSchema = (hass: HomeAssistant): EditorSchema => ({
  name: 'interactions',
  label: localize(hass, 'editor.interactions'),
  type: 'expandable',
  flatten: true,
  icon: 'mdi:gesture-tap',
  schema: [
    {
      name: 'tap_action',
      label: localize(hass, 'editor.tap_action'),
      selector: { ui_action: {} },
    },
    {
      name: 'hold_action',
      label: localize(hass, 'editor.hold_action'),
      selector: { ui_action: {} },
    },
    {
      name: 'double_tap_action',
      label: localize(hass, 'editor.double_tap_action'),
      selector: { ui_action: {} },
    },
  ],
});

const contentSchema = (hass: HomeAssistant): EditorSchema => ({
  name: 'content',
  label: localize(hass, 'editor.content'),
  type: 'expandable',
  flatten: true,
  icon: 'mdi:text-short',
  schema: [
    {
      name: 'title',
      required: false,
      label: localize(hass, 'editor.card_title'),
      selector: { text: {} },
    },
    {
      name: 'icon',
      required: false,
      label: localize(hass, 'editor.heading_icon'),
      selector: { icon: {} },
    },
    {
      name: 'preview_count',
      required: false,
      label: localize(hass, 'editor.preview_count'),
      selector: { text: { type: 'number' as const } },
    },
    {
      name: 'exclude_sections',
      label: localize(hass, 'editor.sections_to_exclude'),
      required: false,
      selector: {
        select: {
          multiple: true,
          mode: 'list' as const,
          options: sectionOptions(hass),
        },
      },
    },
    {
      name: 'section_order',
      label: localize(hass, 'editor.section_display_order'),
      required: false,
      selector: {
        select: {
          multiple: true,
          mode: 'list' as const,
          options: sectionOptions(hass),
        },
      },
    },
  ],
});

const sortSchema = (hass: HomeAssistant): EditorSchema => ({
  name: 'sort',
  label: localize(hass, 'editor.sort_options'),
  type: 'expandable',
  flatten: false,
  icon: 'mdi:sort',
  schema: [
    {
      type: 'grid',
      name: '',
      schema: [
        {
          name: 'type',
          label: localize(hass, 'editor.sort_type'),
          required: true,
          selector: {
            select: {
              options: [
                { value: 'domain', label: localize(hass, 'editor.sort_domain') },
                {
                  value: 'entity_id',
                  label: localize(hass, 'editor.sort_entity_id'),
                },
                { value: 'name', label: localize(hass, 'editor.sort_name') },
                { value: 'state', label: localize(hass, 'editor.sort_state') },
              ],
              mode: 'dropdown' as const,
            },
          },
        },
        {
          name: 'direction',
          label: localize(hass, 'editor.sort_direction'),
          selector: {
            select: {
              options: [
                {
                  value: 'asc',
                  label: localize(hass, 'editor.sort_ascending'),
                },
                {
                  value: 'desc',
                  label: localize(hass, 'editor.sort_descending'),
                },
              ],
              mode: 'dropdown' as const,
            },
          },
        },
      ],
    },
  ],
});

const layoutSchema = (
  hass: HomeAssistant,
  integration?: string,
): EditorSchema => ({
  name: 'layout',
  label: localize(hass, 'editor.integration_layout'),
  type: 'expandable',
  flatten: true,
  icon: 'mdi:view-grid-plus',
  schema: [
    {
      type: 'grid',
      name: '',
      schema: [
        {
          name: 'columns',
          required: false,
          label: localize(hass, 'editor.number_of_columns'),
          selector: {
            number: {
              min: 1,
              max: 6,
              mode: 'box' as const,
            },
          },
        },
        {
          name: 'hide_integration_title',
          label: localize(hass, 'editor.hide_title'),
          selector: { boolean: {} },
        },
      ],
    },
    {
      name: 'include_devices',
      label: localize(hass, 'editor.devices_to_include'),
      required: false,
      selector: {
        device: {
          multiple: true,
          filter: { integration },
        },
      },
    },
    {
      name: 'exclude_devices',
      label: localize(hass, 'editor.devices_to_exclude'),
      required: false,
      selector: {
        device: {
          multiple: true,
          filter: { integration },
        },
      },
    },
    {
      name: 'sort_devices',
      label: localize(hass, 'editor.device_sort'),
      type: 'expandable',
      flatten: false,
      icon: 'mdi:sort',
      schema: [
        {
          type: 'grid',
          name: '',
          schema: [
            {
              name: 'type',
              label: localize(hass, 'editor.sort_by'),
              required: true,
              selector: {
                select: {
                  options: [
                    { value: 'name', label: localize(hass, 'editor.sort_name') },
                  ],
                  mode: 'dropdown' as const,
                },
              },
            },
            {
              name: 'direction',
              label: localize(hass, 'editor.sort_direction'),
              selector: {
                select: {
                  options: [
                    {
                      value: 'asc',
                      label: localize(hass, 'editor.sort_ascending'),
                    },
                    {
                      value: 'desc',
                      label: localize(hass, 'editor.sort_descending'),
                    },
                  ],
                  mode: 'dropdown' as const,
                },
              },
            },
          ],
        },
      ],
    },
  ],
});

const featuresSchema = (
  hass: HomeAssistant,
  integration?: string,
  entities?: string[],
): EditorSchema => ({
  name: 'features',
  label: localize(hass, 'editor.features'),
  type: 'expandable',
  flatten: true,
  icon: 'mdi:list-box',
  schema: [
    {
      name: 'features',
      label: localize(hass, 'editor.enable_features'),
      required: false,
      selector: {
        select: {
          multiple: true,
          mode: 'list' as const,
          options: [
            {
              label: localize(hass, 'editor.feature_entity_picture'),
              value: 'entity_picture',
            },
            {
              label: localize(hass, 'editor.feature_hide_device_model'),
              value: 'hide_device_model',
            },
            {
              label: localize(hass, 'editor.feature_hide_title'),
              value: 'hide_title',
            },
            {
              label: localize(hass, 'editor.feature_hide_entity_state'),
              value: 'hide_entity_state',
            },
            {
              label: localize(hass, 'editor.feature_hide_icon'),
              value: 'hide_icon',
            },
            {
              label: localize(hass, 'editor.feature_compact'),
              value: 'compact',
            },
            {
              label: localize(hass, 'editor.feature_expanded'),
              value: 'expanded',
            },
            {
              label: localize(hass, 'editor.feature_collapse'),
              value: 'collapse',
            },
            {
              label: localize(hass, 'editor.feature_show_hidden_entities'),
              value: 'show_hidden_entities',
            },
            {
              label: localize(hass, 'editor.feature_flag_unavailable'),
              value: 'flag_unavailable',
            },
          ],
        },
      },
    },
    {
      name: 'exclude_entities',
      label: localize(hass, 'editor.entities_to_exclude'),
      required: false,
      selector: {
        entity: {
          multiple: true,
          include_entities: entities,
          filter: { integration },
        },
      },
    },
    {
      name: 'inverse_percent',
      label: localize(hass, 'editor.entities_with_inverted_percent_colors'),
      required: false,
      selector: {
        entity: {
          multiple: true,
          include_entities: entities,
          filter: { integration },
        },
      },
    },
  ],
});

/**
 * Builds the configuration schema for an Integration Card.
 */
export const getIntegrationSchema = async (
  hass: HomeAssistant,
  integration: string,
): Promise<EditorSchema[]> => {
  const manifests = (
    await hass.callWS<IntegrationManifest[]>({
      type: 'manifest/list',
    })
  ).filter((manifest) =>
    ['device', 'hub', 'service', 'integration'].includes(
      manifest.integration_type ?? 'unknown',
    ),
  );

  manifests.sort((a, b) => a.name.localeCompare(b.name));

  return [
    {
      name: 'integration',
      selector: {
        select: {
          options: manifests.map((manifest) => ({
            value: manifest.domain,
            label: manifest.name,
          })),
          mode: 'dropdown' as const,
        },
      },
      required: true,
      label: localize(hass, 'editor.integration'),
    },
    contentSchema(hass),
    layoutSchema(hass, integration),
    featuresSchema(hass, integration),
    sortSchema(hass),
    interactionsSchema(hass),
  ];
};

/**
 * Builds the configuration schema for a Device Card.
 */
export const getDeviceSchema = (
  hass: HomeAssistant,
  config: Config,
): EditorSchema[] => {
  const entities = config.device_id
    ? getDeviceEntities(hass, config, config.device_id).map(
        (entity) => entity.entity_id,
      )
    : [];

  return [
    {
      name: 'device_id',
      selector: { device: {} },
      required: false,
      label: localize(hass, 'editor.device'),
    },
    {
      name: 'entity_id',
      required: false,
      label: localize(hass, 'editor.entity'),
      selector: {
        entity: { multiple: false },
      },
    },
    contentSchema(hass),
    featuresSchema(hass, undefined, entities),
    sortSchema(hass),
    interactionsSchema(hass),
  ];
};
