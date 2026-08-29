import { describe, expect, it } from 'vitest';

import { CostPerDistanceUnitCalculator } from './calculationUtils';

describe('calculationUtils', () => {
  describe('CostPerDistanceUnitCalculator', () => {
    it('should calculate cost per mile correctly for mpg', () => {
      // Given/When
      const result = CostPerDistanceUnitCalculator.calculate({
        type: 'mpg',
        milesPerGallon: 30,
        pencePerLitre: 120,
      });

      // Then
      expect(result).toBeCloseTo(18.18436, 4);
    });

    it('should calculate cost per kilometre correctly for kWh/100km', () => {
      // Given/When
      const result = CostPerDistanceUnitCalculator.calculate({
        type: 'kWh/100km',
        kWhPer100Km: 20,
        pencePerKWh: 36,
      });

      // Then
      expect(result).toBeCloseTo(7.2, 4);
    });

    it('should calculate cost per distance unit correctly for generic input', () => {
      // Given/When
      const result = CostPerDistanceUnitCalculator.calculate({
        type: 'generic',
        distanceUnitsPerFuelUnit: 4, // 4mi/kWh
        costPerFuelUnit: 50, // 50p/kWh
      });

      // Then
      expect(result).toBeCloseTo(12.5, 1);
    });
  });
});
