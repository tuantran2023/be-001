import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { VehiclesService } from './vehicles.service';
import { VehicleCondition } from './interfaces/vehicle.interface';
import { SEARCH_CONSTRAINTS, VALID_CONDITIONS } from './constants/vehicles.constants';

@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly vehiclesService: VehiclesService) {}

  @Get('search')
  search(
    @Query('q') query: string,
    @Query('condition') condition?: string,
  ) {
    if (!query || query.trim().length < SEARCH_CONSTRAINTS.MIN_QUERY_LENGTH) {
      throw new BadRequestException('Search query is required');
    }

    const vehicleCondition = this.parseCondition(condition);
    return this.vehiclesService.search(query.trim(), vehicleCondition);
  }

  private parseCondition(condition?: string): VehicleCondition | undefined {
    if (!condition) return undefined;
    const lower = condition.toLowerCase();
    return VALID_CONDITIONS.includes(lower as VehicleCondition)
      ? (lower as VehicleCondition)
      : undefined;
  }
}
