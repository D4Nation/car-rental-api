import { db } from '../store.js';
import { v4 as uuid } from 'uuid';
import { parseDate, daysBetween } from '../utils/date.js';

export const createRental = (req, res) => {
  const { carId, customerId, startDate, endDate } = req.body;

  const car = db.cars.find(c => c.id === carId);
  if (!car) return res.status(404).json({ error: 'Car not found' });
  if (!car.available) return res.status(400).json({ error: 'Car is not available' });

  const customer = db.customers.find(c => c.id === customerId);
  if (!customer) return res.status(404).json({ error: 'Customer not found' });

  const start = parseDate(startDate);
  const end = parseDate(endDate);
  if (!start || !end) return res.status(400).json({ error: 'Invalid dates' });
  if (end <= start) return res.status(400).json({ error: 'endDate must be after startDate' });

  // check for overlapping rentals for this car
  const overlaps = db.rentals.some(r => r.carId === carId && r.status !== 'returned' && !(new Date(r.endDate) <= start || new Date(r.startDate) >= end));
  if (overlaps) return res.status(400).json({ error: 'Car is already rented in the selected period' });

  const rental = {
    id: uuid(),
    carId,
    customerId,
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    status: 'active',
    createdAt: new Date().toISOString(),
    totalFee: null
  };
  car.available = false;
  db.rentals.push(rental);
  res.status(201).json({ rental });
};

export const listRentals = (req, res) => {
  const { status } = req.query;
  let rentals = [...db.rentals];
  if (status) rentals = rentals.filter(r => r.status === status);
  res.json({ rentals });
};

export const getRental = (req, res) => {
  const rental = db.rentals.find(r => r.id === req.params.id);
  if (!rental) return res.status(404).json({ error: 'Rental not found' });
  res.json({ rental });
};

export const cancelRental = (req, res) => {
  const idx = db.rentals.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Rental not found' });
  const rental = db.rentals[idx];
  if (rental.status !== 'active') return res.status(400).json({ error: 'Only active rentals can be cancelled' });
  rental.status = 'cancelled';
  // free the car
  const car = db.cars.find(c => c.id === rental.carId);
  if (car) car.available = true;
  res.json({ rental });
};

export const returnRental = (req, res) => {
  const rental = db.rentals.find(r => r.id === req.params.id);
  if (!rental) return res.status(404).json({ error: 'Rental not found' });
  if (rental.status !== 'active') return res.status(400).json({ error: 'Only active rentals can be returned' });

  const car = db.cars.find(c => c.id === rental.carId);
  if (!car) return res.status(404).json({ error: 'Car not found' });

  const start = new Date(rental.startDate);
  const end = new Date(rental.endDate);
  const today = new Date();
  // actual end is the earlier of planned endDate or now, to keep it simple
  const actualEnd = today < end ? today : end;
  const days = Math.max(1, daysBetween(start, actualEnd));
  const totalFee = days * Number(car.dailyRate);

  rental.status = 'returned';
  rental.returnedAt = new Date().toISOString();
  rental.totalFee = totalFee;
  car.available = true;

  res.json({ rental, feeBreakdown: { days, dailyRate: car.dailyRate, totalFee } });
};
