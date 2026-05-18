import { VehicleCondition } from '../interfaces/vehicle.interface';

export const SEARCH_CONSTRAINTS = {
  MIN_QUERY_LENGTH: 1,
  MAX_RESULTS: 50,
} as const;

export const DEFAULT_SUGGESTIONS = [
  'Toyota Camry',
  'Honda Civic',
  'Ford F-150',
  'Chevrolet Silverado',
  'BMW 3 Series',
  'Mercedes-Benz C-Class',
  'Audi A4',
  'Nissan Altima',
];

export const VALID_CONDITIONS = Object.values(VehicleCondition);
