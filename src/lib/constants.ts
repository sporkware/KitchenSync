import type { OrderSource, OrderStatus } from './types';
import type { LucideIcon } from 'lucide-react';
import { ChefHat, UtensilsCrossed, ShoppingCart, Ship, AlertTriangle, Hourglass, CheckCircle2, PackageCheck, Inbox, Play, ThumbsUp } from 'lucide-react';

export const ORDER_SOURCES: Record<
  OrderSource,
  { name: string; Icon: LucideIcon; colorClass: string }
> = {
  Grubhub: { name: 'Grubhub', Icon: ChefHat, colorClass: 'text-green-500' },
  DoorDash: { name: 'DoorDash', Icon: Ship, colorClass: 'text-red-500' },
  'Uber Eats': { name: 'Uber Eats', Icon: UtensilsCrossed, colorClass: 'text-black dark:text-white' },
  Internal: { name: 'Internal', Icon: ShoppingCart, colorClass: 'text-blue-500' },
};

export const ORDER_STATUSES: Record<
  OrderStatus,
  { name: string; Icon: LucideIcon; colorClass: string; nextStatus?: OrderStatus, actionText?: string, actionIcon?: LucideIcon }
> = {
  New: { name: 'New', Icon: Inbox, colorClass: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300', nextStatus: 'In Progress', actionText: 'Start Prep', actionIcon: Play },
  Received: { name: 'Received', Icon: Inbox, colorClass: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300', nextStatus: 'In Progress', actionText: 'Start Prep', actionIcon: Play },
  'In Progress': { name: 'In Progress', Icon: Hourglass, colorClass: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300', nextStatus: 'Ready for Pickup', actionText: 'Mark Ready', actionIcon: PackageCheck },
  'Ready for Pickup': {
    name: 'Ready for Pickup',
    Icon: PackageCheck,
    colorClass: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
    nextStatus: 'Picked Up',
    actionText: 'Hand to Driver',
    actionIcon: ThumbsUp
  },
  'Picked Up': { name: 'Picked Up', Icon: CheckCircle2, colorClass: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  Cancelled: { name: 'Cancelled', Icon: AlertTriangle, colorClass: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
};
