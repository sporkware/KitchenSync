export type OrderSource = 'Grubhub' | 'DoorDash' | 'Uber Eats' | 'Internal';

export type OrderStatus =
  | 'New'
  | 'Received'
  | 'In Progress'
  | 'Ready for Pickup'
  | 'Picked Up'
  | 'Cancelled';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  shortId: string; // e.g., #GH123
  source: OrderSource;
  items: OrderItem[];
  status: OrderStatus;
  receivedAt: number; // Unix timestamp
  progressAt?: number; // Unix timestamp
  completedAt?: number; // Unix timestamp
  pickedUpAt?: number; // Unix timestamp
  customerName?: string;
  specialInstructions?: string;
  estimatedPrepTime?: number; // from AI, in minutes
  prepTimeReasoning?: string; // from AI
  currentTimer?: 'kitchen' | 'driver' | null;
}
