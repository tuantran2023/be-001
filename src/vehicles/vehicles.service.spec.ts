import { Test, TestingModule } from '@nestjs/testing';
import { VehiclesService } from './vehicles.service';
import { VehicleCondition } from './interfaces/vehicle.interface';

describe('VehiclesService', () => {
  let service: VehiclesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VehiclesService],
    }).compile();

    service = module.get<VehiclesService>(VehiclesService);
  });

  describe('search()', () => {
    it('AC-1: returns matching vehicles for a valid keyword', () => {
      const result = service.search('toyota');
      expect(result.vehicles.length).toBeGreaterThan(0);
      expect(
        result.vehicles.every(
          (v) =>
            v.make.toLowerCase().includes('toyota') ||
            v.model.toLowerCase().includes('toyota'),
        ),
      ).toBe(true);
    });

    it('AC-1: search is case-insensitive', () => {
      const lower = service.search('toyota');
      const upper = service.search('TOYOTA');
      expect(lower.total).toBe(upper.total);
    });

    it('AC-1: matches on make + model combined string', () => {
      const result = service.search('toyota camry');
      expect(result.vehicles.length).toBeGreaterThan(0);
    });

    it('AC-2: filters results by NEW condition', () => {
      const result = service.search('toyota', VehicleCondition.NEW);
      expect(result.vehicles.every((v) => v.condition === VehicleCondition.NEW)).toBe(true);
    });

    it('AC-2: filters results by USED condition', () => {
      const result = service.search('toyota', VehicleCondition.USED);
      expect(result.vehicles.every((v) => v.condition === VehicleCondition.USED)).toBe(true);
    });

    it('AC-2: returns both conditions when no filter applied', () => {
      const result = service.search('honda');
      const conditions = new Set(result.vehicles.map((v) => v.condition));
      expect(conditions.size).toBeGreaterThan(1);
    });

    it('AC-3: returns empty vehicles array for unknown keyword', () => {
      const result = service.search('xyznonexistentcar123');
      expect(result.vehicles).toHaveLength(0);
      expect(result.total).toBe(0);
    });

    it('AC-3: returns suggestions when no results found', () => {
      const result = service.search('xyznonexistentcar123');
      expect(result.suggestions.length).toBeGreaterThan(0);
    });

    it('AC-3: returns no suggestions when results are found', () => {
      const result = service.search('toyota');
      expect(result.suggestions).toHaveLength(0);
    });

    it('AC-4: each result includes price, mileage, and year', () => {
      const result = service.search('honda');
      result.vehicles.forEach((vehicle) => {
        expect(typeof vehicle.price).toBe('number');
        expect(typeof vehicle.mileage).toBe('number');
        expect(typeof vehicle.year).toBe('number');
      });
    });

    it('total count matches vehicles array length', () => {
      const result = service.search('ford');
      expect(result.total).toBe(result.vehicles.length);
    });
  });
});
