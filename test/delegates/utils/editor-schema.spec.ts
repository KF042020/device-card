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

    it('returns Polish labels directly and Polish text for selector options', async () => {
      callWSStub.resolves([
        { name: 'Device One', domain: 'device_one', integration_type: 'device' },
      ]);

      const schema = await getIntegrationSchema(mockHass, 'test_integration');
      expect(schema).to.have.lengthOf(6);

      expect(schema[0]!.label).to.equal("Integracja");

      const content = schema[1] as any;
      expect(content.label).to.equal("Zawartość");
      expect(content.schema.map((field: any) => field.label)).to.deep.equal([
        "Tytuł karty",
        "Ikona nagłówka",
        "Liczba encji w podglądzie",
        "Sekcje do pominięcia",
        "Kolejność wyświetlania sekcji (klikaj w kolejności)",
      ]);
      expect(content.schema[3].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);
      expect(content.schema[4].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);

      const layout = schema[2] as any;
      expect(layout.label).to.equal("Układ integracji");
      expect(layout.schema[0].schema[0].label).to.equal("Liczba kolumn");
      expect(layout.schema[0].schema[1].label).to.equal("Ukryj tytuł");
      expect(layout.schema[1].label).to.equal("Urządzenia do uwzględnienia");
      expect(layout.schema[2].label).to.equal("Urządzenia do wykluczenia");
      expect(layout.schema[3].label).to.equal("Sortowanie urządzeń");
      expect(layout.schema[3].schema[0].schema[0].label).to.equal("Sortuj według");
      expect(layout.schema[3].schema[0].schema[0].selector.select.options[0].label)
        .to.equal('Nazwa');

      const features = schema[3] as any;
      expect(features.label).to.equal("Funkcje");
      expect(features.schema[0].label).to.equal("Włącz funkcje");
      const featureOptions = features.schema[0].selector.select.options;
      expect(featureOptions.find((option: any) => option.value === 'flag_unavailable'))
        .to.deep.equal({
          label: 'Wyróżniaj niedostępne encje',
          value: 'flag_unavailable',
        });
      expect(features.schema[1].label).to.equal("Encje do pominięcia");
      expect(features.schema[2].label)
        .to.equal("Encje z odwróconymi kolorami pasków procentowych (zielony dla niskich, czerwony dla wysokich)");

      const sort = schema[4] as any;
      expect(sort.label).to.equal("Opcje sortowania");
      expect(sort.schema[0].schema[0].label).to.equal("Kryterium sortowania");
      expect(sort.schema[0].schema[0].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(['Domena', 'ID encji', 'Nazwa', 'Stan']);
      expect(sort.schema[0].schema[1].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(['Rosnąco', 'Malejąco']);

      const interactions = schema[5] as any;
      expect(interactions.label).to.equal("Interakcje");
      expect(interactions.schema.map((field: any) => field.label)).to.deep.equal([
        "Akcja po kliknięciu",
        "Akcja po przytrzymaniu",
        "Akcja po podwójnym kliknięciu",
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

    it('returns Polish schema labels and Polish text for selector options', () => {
      const schema = getDeviceSchema(mockHass, {
        device_id: 'device_1',
        title: 'My Device',
      });

      expect(schema).to.have.lengthOf(6);
      expect(schema[0]!.label).to.equal("Urządzenie");
      expect(schema[1]!.label).to.equal("Encja (zamiast wyboru urządzenia lub do wyświetlania stanu)");

      const content = schema[2] as any;
      expect(content.label).to.equal("Zawartość");
      expect(content.schema.map((field: any) => field.label)).to.deep.equal([
        "Tytuł karty",
        "Ikona nagłówka",
        "Liczba encji w podglądzie",
        "Sekcje do pominięcia",
        "Kolejność wyświetlania sekcji (klikaj w kolejności)",
      ]);
      expect(content.schema[3].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);
      expect(content.schema[4].selector.select.options.map((option: any) => option.label))
        .to.deep.equal(sectionLabels);

      const features = schema[3] as any;
      expect(features.label).to.equal("Funkcje");
      expect(features.schema[0].label).to.equal("Włącz funkcje");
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
      expect(features.schema[1].label).to.equal("Encje do pominięcia");
      expect(features.schema[2].label)
        .to.equal("Encje z odwróconymi kolorami pasków procentowych (zielony dla niskich, czerwony dla wysokich)");

      const sort = schema[4] as any;
      expect(sort.label).to.equal("Opcje sortowania");
      expect(sort.schema[0].schema[0].label).to.equal("Kryterium sortowania");

      const interactions = schema[5] as any;
      expect(interactions.label).to.equal("Interakcje");
      expect(interactions.schema.map((field: any) => field.label)).to.deep.equal([
        "Akcja po kliknięciu",
        "Akcja po przytrzymaniu",
        "Akcja po podwójnym kliknięciu",
      ]);
    });
  });
});
