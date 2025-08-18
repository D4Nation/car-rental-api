import { db } from '../store.js';
import { v4 as uuid } from 'uuid';

export const createCustomer = (req, res) => {
  const { name, email, phone } = req.body;
  const customer = { id: uuid(), name, email, phone, createdAt: new Date().toISOString() };
  db.customers.push(customer);
  res.status(201).json({ customer });
};

export const listCustomers = (req, res) => {
  res.json({ customers: db.customers });
};

export const getCustomer = (req, res) => {
  const customer = db.customers.find(c => c.id === req.params.id);
  if (!customer) return res.status(404).json({ error: 'Customer not found' });
  res.json({ customer });
};

export const updateCustomer = (req, res) => {
  const customer = db.customers.find(c => c.id === req.params.id);
  if (!customer) return res.status(404).json({ error: 'Customer not found' });
  const { name, email, phone } = req.body;
  if (name !== undefined) customer.name = name;
  if (email !== undefined) customer.email = email;
  if (phone !== undefined) customer.phone = phone;
  res.json({ customer });
};

export const deleteCustomer = (req, res) => {
  const idx = db.customers.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Customer not found' });
  const [removed] = db.customers.splice(idx, 1);
  res.json({ customer: removed });
};
