# Car Rental Service API

A simple Node.js Express REST API for a car rental service. Uses in-memory storage, no database required. Great for assignments and demos.

## Features
- Cars, Customers, Rentals resources with CRUD
- Rent a car, return a car, availability checks
- Basic validation with `express-validator`
- Clear folder structure, .env support
- Ready for Postman, includes a collection

## Endpoints
Base path: `/api`

### Cars
- `POST /api/cars` create a car
- `GET /api/cars` list cars with optional filters `make`, `model`, `available`
- `GET /api/cars/:id` get one
- `PUT /api/cars/:id` update
- `DELETE /api/cars/:id` delete

### Customers
- `POST /api/customers` create a customer
- `GET /api/customers` list customers
- `GET /api/customers/:id` get one
- `PUT /api/customers/:id` update
- `DELETE /api/customers/:id` delete

### Rentals
- `POST /api/rentals` create a rental, body: `{ carId, customerId, startDate, endDate }`
- `POST /api/rentals/:id/return` return a car now, calculates basic fee
- `GET /api/rentals` list rentals with optional `status` filter
- `GET /api/rentals/:id` get one
- `DELETE /api/rentals/:id` cancel a pending rental

## Quick Start
```bash
# 1. install deps
npm install

# 2. set envs
cp .env.example .env

# 3. run
npm run start
# or auto-reload during dev
npm run dev
```

Server runs at `http://localhost:4000` by default.

## Postman
Import `postman/Car-Rental-API.postman_collection.json` into Postman.

## Notes
- In-memory storage resets when the server restarts.
- Pricing is simple: `dailyRate` on the car multiplied by number of days. If `endDate` is before `startDate` the request fails.
