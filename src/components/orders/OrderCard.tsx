'use client';

import type { Order } from '@/lib/types';
import { ORDER_SOURCES, ORDER_STATUSES } from '@/lib/constants';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { OrderStatusBadge } from './OrderStatusBadge';
import { Timer } from '../Timer';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Printer, MessageSquareText } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from '@/lib/utils';

interface OrderCardProps {
  order: Order;
  onUpdateStatus: (orderId: string, newStatus: Order['status']) => void;
  onPrintReceipt: (orderId: string) => void;
}

export function OrderCard({ order, onUpdateStatus, onPrintReceipt }: OrderCardProps) {
  const sourceInfo = ORDER_SOURCES[order.source];
  const statusInfo = ORDER_STATUSES[order.status];

  const handleStatusUpdate = () => {
    if (statusInfo.nextStatus) {
      onUpdateStatus(order.id, statusInfo.nextStatus);
    }
  };

  const kitchenTimerActive = order.status !== 'Ready for Pickup' && order.status !== 'Picked Up' && order.status !== 'Cancelled';
  const driverTimerActive = order.status === 'Ready for Pickup';

  return (
    <Card className="flex flex-col shadow-md hover:shadow-lg transition-shadow duration-200 rounded-lg overflow-hidden">
      <CardHeader className="bg-card-foreground/5 p-4 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {sourceInfo && <sourceInfo.Icon className={cn("h-6 w-6", sourceInfo.colorClass)} />}
            <CardTitle className="font-headline text-lg">{order.shortId} - {order.customerName || 'N/A'}</CardTitle>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <div className="mb-3">
          <h4 className="font-semibold text-sm mb-1">Items:</h4>
          <ScrollArea className="h-24 pr-3">
            <ul className="list-disc list-inside text-sm space-y-0.5">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.quantity}x {item.name}
                  {item.notes && <span className="text-xs text-muted-foreground"> ({item.notes})</span>}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
        {order.specialInstructions && (
           <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="mb-3 flex items-start gap-2 text-sm cursor-help">
                  <MessageSquareText className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <p className="text-muted-foreground italic truncate">
                    {order.specialInstructions}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs">
                <p className="text-sm">{order.specialInstructions}</p>
              </TooltipContent>
            </Tooltip>
           </TooltipProvider>
        )}
        <Separator className="my-3" />
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="font-medium">Kitchen Time:</p>
            <Timer startTime={order.receivedAt} isActive={kitchenTimerActive} />
          </div>
          <div>
            <p className="font-medium">Driver Wait:</p>
            <Timer startTime={order.completedAt || 0} isActive={driverTimerActive} />
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-3 border-t bg-card-foreground/5 flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={() => onPrintReceipt(order.id)}>
          <Printer className="mr-2 h-4 w-4" />
          Print
        </Button>
        {statusInfo.nextStatus && statusInfo.actionText && statusInfo.actionIcon && (
          <Button size="sm" onClick={handleStatusUpdate} className="bg-accent hover:bg-accent/90 text-accent-foreground">
            {statusInfo.actionIcon && <statusInfo.actionIcon className="mr-2 h-4 w-4" />}
            {statusInfo.actionText}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
