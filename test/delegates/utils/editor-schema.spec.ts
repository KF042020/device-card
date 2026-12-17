import * as cardEntitiesModule from '@delegates/utils/card-entities';
import {
  getDeviceSchema,
  getIntegrationSchema,
} from '@delegates/utils/editor-schema';
import type { HomeAssistant } from '@homeassistant-extras/hass/types';
import { expect } from 'chai';
import { stub } from 'sinon';

const sectionLabels = ['Sterowanie', 'Konfiguracja', 'Sensory', 'Diagnostyka'];

describe('editor-schema.ts', () => {
  let mockHass: HomeAssistant;

  describe('getIntegrationSchema', () => {
    let callWSStub: sinon.SinonStub;

    beforeEach(() => {
      mockHass = {
        language: 'pl',
        callWS: () => Promise.resolve([]),
      } as unknown as HomeAssistant;
      callWSStub = stub(mockHass, 'callWS');
    });

    afterEach(() => {
      callWSStub.restore();
    });

    it('filters out integrations with non-approved integration_types', async () => {
      callWSStub.resolves([
        { name: 'Valid Device', domain: 'valid_device', integration_type: 'device' },
        { name: 'Valid Hub', domain: 'valid_hub', integration_type: 'hub' },
        { name: 'Valid Service', domain: 'valid_service', integration_type: 'service' },
        { name: 'Valid Integration', domain: 'valid_integration', integration_type: 'integration' },
        { name: 'No Type', domain: 'no_type', integration_type: undefined },
        { name: 'Invalid Type', domain: 'invalid_type', integration_type: 'not_approved' },
      ]);

      const schema = await getIntegrationSchema(mockHass, 'zwave_js');
      const options = (schema[0] as any).selector.select.options;

      expect(options).to.have.lengthOf(4);
      expect(options.map((option: any) => option.value)).to.include.members([
        'valid_device',
        'valid_hub',
        'valid_integration',
        'valid_service',
      ]);
      expect(options.map((option: any) => option.value)).to.not.include('invalid_type');
    });

    it('sorts integrations alphabetically by name', async () => {
      callWSStub.resolves([
        { name: 'Z Integration', domain: 'z_domain', integration_type: 'device' },
        { name: 'A Integration', domain: 'a_domain', integration_type: 'device' },
        { name: 'M Integration', domain: 'm_domain', integration_type: 'device' },
      ]);

      const schema = await getIntegrationSchema(mockHass, 'zwave_js');
      const options = (schema[0] as any).selector.select.options;

      expect(options.map((option: any) => option.label)).to.deep.equal([
        'A Integration',
        'M Integration',
        'Z Integration',
      ]);
    });

    it('uses translation keys for all editor labels and Polish text for selector options', async () => {
      callWSStub.resolves([
        { name: 'Device One', domain: 'device_one', integration_type: 'device' },
      ]);

      const schema = await getIntegrationSchema(mockHass, 'test_integration');
      expect(schema).to.have.lengthOf(6);

      expect(schema[0]!.label).to.equal('editor.integration');

      const content = schema[1] as any;
      expect(content.label).to.equal('editor.content');
      expect(content.schema.map((field: any) => field.label)).to.deep.equal([
        'editor.card_title',
        'editor.heading_icon',
        'editor.preview_count',
        'editor.sections_to_exclude',
        'editor.section_display_order',
      ]);
      expect(content.schema[3].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);
      expect(content.schema[4].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);

      const layout = schema[2] as any;
      expect(layout.label).to.equal('editor.integration_layout');
      expect(layout.schema[0].schema[0].label).to.equal('editor.number_of_columns');
      expect(layout.schema[0].schema[1].label).to.equal('editor.hide_title');
      expect(layout.schema[1].label).to.equal('editor.devices_to_include');
      expect(layout.schema[2].label).to.equal('editor.devices_to_exclude');
      expect(layout.schema[3].label).to.equal('editor.device_sort');
      expect(layout.schema[3].schema[0].schema[0].label).to.equal('editor.sort_by');
      expect(layout.schema[3].schema[0].schema[0].selector.select.options[0].label)
        .to.equal('Nazwa');

      const features = schema[3] as any;
      expect(features.label).to.equal('editor.features');
      expect(features.schema[0].label).to.equal('editor.enable_features');
      const featureOptions = features.schema[0].selector.select.options;
      expect(featureOptions.find((option: any) => option.value === 'flag_unavailable'))
        .to.deep.equal({
          label: 'Wyróżniaj niedostępne encje',
          value: 'flag_unavailable',
        });
      expect(features.schema[1].label).to.equal('editor.entities_to_exclude');
      expect(features.schema[2].label)
        .to.equal('editor.entities_with_inverted_percent_colors');

      const sort = schema[4] as any;
      expect(sort.label).to.equal('editor.sort_options');
      expect(sort.schema[0].schema[0].label).to.equal('editor.sort_type');
      expect(sort.schema[0].schema[0].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(['Domena', 'ID encji', 'Nazwa', 'Stan']);
      expect(sort.schema[0].schema[1].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(['Rosnąco', 'Malejąco']);

      const interactions = schema[5] as any;
      expect(interactions.label).to.equal('editor.interactions');
      expect(interactions.schema.map((field: any) => field.label)).to.deep.equal([
        'editor.tap_action',
        'editor.hold_action',
        'editor.double_tap_action',
      ]);
    });
  });

  describe('getDeviceSchema', () => {
    let getDeviceEntitiesStub: sinon.SinonStub;

    beforeEach(() => {
      mockHass = { language: 'pl' } as unknown as HomeAssistant;
      getDeviceEntitiesStub = stub(cardEntitiesModule, 'getDeviceEntities');
      getDeviceEntitiesStub.returns([
        { entity_id: 'light.test_light' },
        { entity_id: 'sensor.test_sensor' },
        { entity_id: 'switch.test_switch' },
      ]);
    });

    afterEach(() => {
      getDeviceEntitiesStub.restore();
    });

    it('uses translation keys for schema labels and Polish text for selector options', () => {
      const schema = getDeviceSchema(mockHass, {
        device_id: 'device_1',
        title: 'My Device',
      });

      expect(schema).to.have.lengthOf(6);
      expect(schema[0]!.label).to.equal('editor.device');
      expect(schema[1]!.label).to.equal('editor.entity');

      const content = schema[2] as any;
      expect(content.label).to.equal('editor.content');
      expect(content.schema.map((field: any) => field.label)).to.deep.equal([
        'editor.card_title',
        'editor.heading_icon',
        'editor.preview_count',
        'editor.sections_to_exclude',
        'editor.section_display_order',
      ]);
      expect(content.schema[3].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);
      expect(content.schema[4].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);

      const features = schema[3] as any;
      expect(features.label).to.equal('editor.features');
      expect(features.schema[0].label).to.equal('editor.enable_features');
      const featureOptions = features.schema[0].selector.select.options;
      expect(featureOptions.map((option: any) => option.label)).to.deep.equal([
        'Użyj zdjęcia encji',
        'Ukryj model urządzenia',
        'Ukryj tytuł',
        'Ukryj stan encji',
        'Ukryj ikonę',
        'Układ kompaktowy',
        'Domyślnie rozwiń sekcje',
        'Rozpocznij od zwiniętej karty',
        'Pokaż ukryte encje',
        'Wyróżniaj niedostępne encje',
      ]);
      expect(features.schema[1].label).to.equal('editor.entities_to_exclude');
      expect(features.schema[2].label)
        .to.equal('editor.entities_with_inverted_percent_colors');

      const sort = schema[4] as any;
      expect(sort.label).to.equal('editor.sort_options');
      expect(sort.schema[0].schema[0].label).to.equal('editor.sort_type');

      const interactions = schema[5] as any;
      expect(interactions.label).to.equal('editor.interactions');
      expect(interactions.schema.map((field: any) => field.label)).to.deep.equal([
        'editor.tap_action',
        'editor.hold_action',
        'editor.double_tap_action',
      ]);
    });
  });
});
