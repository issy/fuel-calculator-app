import { describe, expect, it } from 'vitest';

import {
  GallonsLitresUnitConverter,
  MilesKilometresUnitConverter,
  MilesPerKilowattHourKilowattHoursPer100KilometresUnitConverter,
} from './conversionUtils';

describe('conversionUtils', () => {
  describe('MilesKilometresUnitConverter', () => {
    it('should convert miles to kilometres correctly', () => {
      // Given
      const miles = 10;

      // When
      const kilometres = MilesKilometresUnitConverter.convertMilesToKilometres(miles);

      // Then
      expect(kilometres).toBeCloseTo(16.0934, 4);
    });

    it('should convert kilometres to miles correctly', () => {
      const kilometres = 10;

      // When
      const miles = MilesKilometresUnitConverter.convertKilometresToMiles(kilometres);

      // Then
      expect(miles).toBeCloseTo(6.2137, 4);
    });
  });

  describe('GallonsLitresUnitConverter', () => {
    it('should convert gallons to litres correctly', () => {
      // Given
      const gallons = 10;

      // When
      const litres = GallonsLitresUnitConverter.convertGallonsToLitres(gallons);

      // Then
      expect(litres).toBeCloseTo(45.4609, 4);
    });

    it('should convert litres to gallons correctly', () => {
      // Given
      const litres = 10;

      // When
      const gallons = GallonsLitresUnitConverter.convertLitresToGallons(litres);

      // Then
      expect(gallons).toBeCloseTo(2.19969, 5);
    });
  });

  describe('MilesPerKilowattHourKilowattHoursPer100KilometresUnitConverter', () => {
    it('should convert mi/kWh to kWh/100km correctly', () => {
      // Given
      const milesPerKWh = 3;

      // When
      const kWhPer100Km =
        MilesPerKilowattHourKilowattHoursPer100KilometresUnitConverter.convertMilesPerKilowattHourToKilowattHoursPer100Kilometres(
          milesPerKWh,
        );

      // Then
      expect(kWhPer100Km).toBeCloseTo(20.712, 3);
    });

    it('should convert kWh/100km to mi/kWh correctly', () => {
      // Given
      const kWhPer100Km = 20;

      // When
      const milesPerKWh =
        MilesPerKilowattHourKilowattHoursPer100KilometresUnitConverter.convertKilowattHoursPer100KilometresToMilesPerKilowattHour(
          kWhPer100Km,
        );

      // Then
      expect(milesPerKWh).toBeCloseTo(3.10686, 4);
    });
  });
});
