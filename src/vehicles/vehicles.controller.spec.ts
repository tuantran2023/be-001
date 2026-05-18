import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { VehiclesController } from './vehicles.controller';
import { VehiclesService } from './vehicles.service';
import { VehicleCondition } from './interfaces/vehicle.interface';

describe('VehiclesController', () => {
  let controller: VehiclesController;
  let service: VehiclesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VehiclesController],
      providers: [VehiclesService],
    }).compile();

    controller = module.get<VehiclesController>(VehiclesController);
    service = module.get<VehiclesService>(VehiclesService);
  });

  describe('search()', () => {
    it('calls service with trimmed query', () => {
      const spy = jest.spyOn(service, 'search');
      controller.search('  toyota  ');
      expect(spy).toHaveBeenCalledWith('toyota', undefined);
    });

    it('passes NEW condition to service when provided', () => {
      const spy = jest.spyOn(service, 'search');
      controller.search('honda', 'new');
      expect(spy).toHaveBeenCalledWith('honda', VehicleCondition.NEW);
    });

    it('passes USED condition to service when provided', () => {
      const spy = jest.spyOn(service, 'search');
      controller.search('ford', 'used');
      expect(spy).toHaveBeenCalledWith('ford', VehicleCondition.USED);
    });

    it('throws BadRequestException when query is empty string', () => {
      expect(() => controller.search('')).toThrow(BadRequestException);
    });

    it('throws BadRequestException when query is undefined', () => {
      expect(() => controller.search(undefined as any)).toThrow(BadRequestException);
    });

    it('ignores invalid condition values and passes undefined', () => {
      const spy = jest.spyOn(service, 'search');
      controller.search('ford', 'invalid');
      expect(spy).toHaveBeenCalledWith('ford', undefined);
    });

    it('condition matching is case-insensitive', () => {
      const spy = jest.spyOn(service, 'search');
      controller.search('bmw', 'NEW');
      expect(spy).toHaveBeenCalledWith('bmw', VehicleCondition.NEW);
    });
  });
});
