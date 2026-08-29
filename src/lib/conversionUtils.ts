export class MilesKilometresUnitConverter {
  private static readonly MILES_TO_KILOMETRES = 1.60934;

  static convertMilesToKilometres(miles: number): number {
    return miles * MilesKilometresUnitConverter.MILES_TO_KILOMETRES;
  }

  static convertKilometresToMiles(kilometres: number): number {
    return kilometres / MilesKilometresUnitConverter.MILES_TO_KILOMETRES;
  }
}

export class GallonsLitresUnitConverter {
  private static readonly GALLONS_TO_LITRES = 4.54609;

  static convertGallonsToLitres(gallons: number): number {
    return gallons * GallonsLitresUnitConverter.GALLONS_TO_LITRES;
  }

  static convertLitresToGallons(litres: number): number {
    return litres / GallonsLitresUnitConverter.GALLONS_TO_LITRES;
  }
}

// mi/kWh and kWh/100km
export class MilesPerKilowattHourKilowattHoursPer100KilometresUnitConverter {
  static convertMilesPerKilowattHourToKilowattHoursPer100Kilometres(milesPerKWh: number): number {
    const kilometresPerKWh = MilesKilometresUnitConverter.convertMilesToKilometres(milesPerKWh);
    return 100 / kilometresPerKWh;
  }

  static convertKilowattHoursPer100KilometresToMilesPerKilowattHour(kWhPer100Km: number): number {
    const kilometresPerKWh = 100 / kWhPer100Km;
    return MilesKilometresUnitConverter.convertKilometresToMiles(kilometresPerKWh);
  }
}
