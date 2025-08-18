import { db } from '../store.js';
import { v4 as uuid } from 'uuid';

export const createCar = (req, res) => {
  const { make, model, dailyRate } = req.body;
  const car = { id: uuid(), make, model, dailyRate: Number(dailyRate), available: true, createdAt: new Date().toISOString() };
  db.cars.push(car);
  res.status(201).json({ car });
};

export const listCars = (req, res) => {
  const { make, model, available } = req.query;
  let cars = [...db.cars];
  if (make) cars = cars.filter(c => c.make.toLowerCase().includes(make.toLowerCase()));
  if (model) cars = cars.filter(c => c.model.toLowerCase().includes(model.toLowerCase()));
  if (available !== undefined) {
    const val = String(available).toLowerCase();
    if (val === 'true' || val === 'false') {
      cars = cars.filter(c => String(c.available) === val);
    }
  }
  res.json({ cars });
};

export const getCar = (req, res) => {
  const car = db.cars.find(c => c.id === req.params.id);
  if (!car) return res.status(404).json({ error: 'Car not found' });
  res.json({ car });
};

export const updateCar = (req, res) => {
  const car = db.cars.find(c => c.id === req.params.id);
  if (!car) return res.status(404).json({ error: 'Car not found' });
  const { make, model, dailyRate, available } = req.body;
  if (make !== undefined) car.make = make;
  if (model !== undefined) car.model = model;
  if (dailyRate !== undefined) car.dailyRate = Number(dailyRate);
  if (available !== undefined) car.available = Boolean(available);
  res.json({ car });
};

export const deleteCar = (req, res) => {
  const idx = db.cars.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Car not found' });
  const [removed] = db.cars.splice(idx, 1);
  res.json({ car: removed });
};
