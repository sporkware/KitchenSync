import type { Order } from '@/lib/types';

const now = Date.now();

export const MOCK_ORDERS: Order[] = [
  {
    id: 'order-1',
    shortId: '#GH789',
    source: 'Grubhub',
    items: [
      { id: 'item-1a', name: 'Classic Burger', quantity: 1, notes: 'No onions' },
      { id: 'item-1b', name: 'Fries', quantity: 1 },
      { id: 'item-1c', name: 'Coke', quantity: 1 },
    ],
    status: 'New',
    receivedAt: now - 5 * 60 * 1000, // 5 minutes ago
    customerName: 'Alice Johnson',
    specialInstructions: 'Please include extra ketchup.',
    currentTimer: 'kitchen',
  },
  {
    id: 'order-2',
    shortId: '#DD234',
    source: 'DoorDash',
    items: [
      { id: 'item-2a', name: 'Pepperoni Pizza', quantity: 1 },
      { id: 'item-2b', name: 'Garlic Knots', quantity: 1, notes: 'Extra garlic' },
    ],
    status: 'In Progress',
    receivedAt: now - 15 * 60 * 1000, // 15 minutes ago
    progressAt: now - 10 * 60 * 1000, // started 10 mins ago
    customerName: 'Bob Smith',
    currentTimer: 'kitchen',
  },
  {
    id: 'order-3',
    shortId: '#UE567',
    source: 'Uber Eats',
    items: [{ id: 'item-3a', name: 'Sushi Platter', quantity: 1 }],
    status: 'Ready for Pickup',
    receivedAt: now - 25 * 60 * 1000, // 25 minutes ago
    progressAt: now - 20 * 60 * 1000,
    completedAt: now - 2 * 60 * 1000, // completed 2 mins ago
    customerName: 'Carol White',
    specialInstructions: 'Soy sauce on the side.',
    currentTimer: 'driver',
  },
  {
    id: 'order-4',
    shortId: '#IN001',
    source: 'Internal',
    items: [
      { id: 'item-4a', name: 'Caesar Salad', quantity: 2, notes: 'Dressing on side' },
      { id: 'item-4b', name: 'Iced Tea', quantity: 2 },
    ],
    status: 'Picked Up',
    receivedAt: now - 60 * 60 * 1000, // 1 hour ago
    progressAt: now - 55 * 60 * 1000,
    completedAt: now - 40 * 60 * 1000,
    pickedUpAt: now - 35 * 60 * 1000,
    customerName: 'David Brown',
    currentTimer: null,
  },
  {
    id: 'order-5',
    shortId: '#GH800',
    source: 'Grubhub',
    items: [
        { id: 'item-5a', name: 'Vegan Tacos', quantity: 3, notes: 'Spicy' },
        { id: 'item-5b', name: 'Guacamole', quantity: 1 },
    ],
    status: 'New',
    receivedAt: now - 2 * 60 * 1000, // 2 minutes ago
    customerName: 'Eve Green',
    currentTimer: 'kitchen',
  },
];
