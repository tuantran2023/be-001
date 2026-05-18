import { Injectable } from '@nestjs/common';
import { Vehicle, VehicleCondition, SearchResult } from './interfaces/vehicle.interface';
import { MOCK_VEHICLES } from './data/vehicles.mock';
import { DEFAULT_SUGGESTIONS } from './constants/vehicles.constants';

@Injectable()
export class VehiclesService {
  private readonly vehicles: Vehicle[] = MOCK_VEHICLES;

  search(query: string, condition?: VehicleCondition): SearchResult {
    const normalizedQuery = query.trim().toLowerCase();

    let results = this.vehicles.filter(
      (vehicle) =>
        vehicle.make.toLowerCase().includes(normalizedQuery) ||
        vehicle.model.toLowerCase().includes(normalizedQuery) ||
        `${vehicle.make} ${vehicle.model}`.toLowerCase().includes(normalizedQuery),
    );

    if (condition) {
      results = results.filter((vehicle) => vehicle.condition === condition);
    }

    const suggestions = results.length === 0 ? DEFAULT_SUGGESTIONS : [];

    return {
      vehicles: results,
      total: results.length,
      suggestions,
    };
  }
}
