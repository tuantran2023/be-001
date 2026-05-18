# car-search-backend

NestJS REST API for BAScar vehicle search (Story BAS1-6).

Provides `GET /api/vehicles/search?q=&condition=` for searching new or used vehicles by keyword, returning price, mileage, and year for each result.

## Stack
- NestJS 10 + TypeScript
- In-memory mock data (no database required)
- Jest for unit and integration tests

## Getting started
```bash
npm install
npm run start:dev   # http://localhost:3001
npm test            # run Jest suite
npm run test:cov    # with coverage
```

### API
`GET /api/vehicles/search?q=toyota&condition=new`

| Param | Required | Values |
|---|---|---|
| `q` | ✅ | keyword (make, model, or both) |
| `condition` | ❌ | `new` or `used` |
