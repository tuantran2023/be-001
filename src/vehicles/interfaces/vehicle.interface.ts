export enum VehicleCondition {
  NEW = 'new',
  USED = 'used',
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  condition: VehicleCondition;
  description?: string;
}

export interface SearchResult {
  vehicles: Vehicle[];
  total: number;
  suggestions: string[];
}
