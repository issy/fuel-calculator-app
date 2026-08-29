import { GallonsLitresUnitConverter } from './conversionUtils';

interface DistanceUnitsPerFuelUnit {
  // e.g. mpg or mi/kWh
  distanceUnitsPerFuelUnit: number;
}
interface CostPerFuelUnit {
  // e.g. pence per litre or pence per kWh
  costPerFuelUnit: number;
}

type CalculatorInput =
  | ({ type: 'generic' } & DistanceUnitsPerFuelUnit & CostPerFuelUnit)
  | { type: 'mpg'; milesPerGallon: number; pencePerLitre: number }
  | { type: 'kWh/100km'; kWhPer100Km: number; pencePerKWh: number };

export class CostPerDistanceUnitCalculator {
  private static calculateGivenEfficiencyAndCostPerUnit(
    distanceUnitsPerFuelUnit: number,
    costPerFuelUnit: number,
  ): number {
    return costPerFuelUnit / distanceUnitsPerFuelUnit;
  }

  static calculate(input: CalculatorInput): number {
    switch (input.type) {
      case 'generic':
        return CostPerDistanceUnitCalculator.calculateGivenEfficiencyAndCostPerUnit(
          input.distanceUnitsPerFuelUnit,
          input.costPerFuelUnit,
        );
      case 'mpg':
        // Feels like this should be the other way around, but the numbers work out correctly. Maybe a bug in my conversion logic?
        const milesPerLitre = GallonsLitresUnitConverter.convertLitresToGallons(input.milesPerGallon);
        return CostPerDistanceUnitCalculator.calculateGivenEfficiencyAndCostPerUnit(milesPerLitre, input.pencePerLitre);
      case 'kWh/100km':
        const kWhPerKm = input.kWhPer100Km / 100;
        const kmPerKWh = 1 / kWhPerKm;
        return CostPerDistanceUnitCalculator.calculateGivenEfficiencyAndCostPerUnit(kmPerKWh, input.pencePerKWh);
    }
  }
}
