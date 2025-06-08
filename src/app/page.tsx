'use client';

import { useState, useEffect, useRef } from 'react';
import type { Order } from '@/lib/types';
import { MOCK_ORDERS } from '@/data/mockOrders';
import { PageHeader } from '@/components/PageHeader';
import { OrderCard } from '@/components/orders/OrderCard';
import { Button } from '@/components/ui/button';
import { PlusCircle, Volume2, VolumeX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';

export default function OrderQueuePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("active");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setOrders(MOCK_ORDERS.sort((a, b) => a.receivedAt - b.receivedAt));
      setIsLoading(false);
    }, 500);

    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('/sounds/order-alert.mp3'); 
    }
  }, []);

  const playSound = () => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.play().catch(error => console.error("Error playing sound:", error));
    }
  };

  const handleUpdateStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => {
        if (order.id === orderId) {
          const updatedOrder = { ...order, status: newStatus };
          const now = Date.now();
          if (newStatus === 'In Progress') updatedOrder.progressAt = now;
          if (newStatus === 'Ready for Pickup') updatedOrder.completedAt = now;
          if (newStatus === 'Picked Up') {
            updatedOrder.pickedUpAt = now;
            updatedOrder.currentTimer = null;
          } else if (newStatus === 'Ready for Pickup') {
            updatedOrder.currentTimer = 'driver';
          } else {
            updatedOrder.currentTimer = 'kitchen';
          }
          toast({
            title: `Order ${order.shortId} Updated`,
            description: `Status changed to ${newStatus}.`,
          });
          // Simulate API call for status update
          console.log(`API CALL: Update order ${orderId} to ${newStatus}`);
          return updatedOrder;
        }
        return order;
      })
    );
  };

  const handlePrintReceipt = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    toast({
      title: `Printing Receipt for ${order?.shortId}`,
      description: `Items: ${order?.items.map(i => i.name).join(', ')}`,
    });
    // Simulate receipt printing
    console.log(`PRINT RECEIPT: Order ${orderId}`);
  };

  const handleAddNewOrder = () => {
    const newOrderId = `order-${Date.now()}`;
    const sources: Order['source'][] = ['Grubhub', 'DoorDash', 'Uber Eats', 'Internal'];
    const randomSource = sources[Math.floor(Math.random() * sources.length)];
    const newOrder: Order = {
      id: newOrderId,
      shortId: `#${randomSource.substring(0,2).toUpperCase()}${String(Date.now()).slice(-3)}`,
      source: randomSource,
      items: [
        { id: 'item-new-1', name: 'Random Dish', quantity: 1 },
        { id: 'item-new-2', name: 'Side Item', quantity: 1, notes: 'Extra spicy' },
      ],
      status: 'New',
      receivedAt: Date.now(),
      customerName: `Customer ${String(Date.now()).slice(-4)}`,
      currentTimer: 'kitchen',
    };
    setOrders((prevOrders) => [newOrder, ...prevOrders].sort((a,b) => a.receivedAt - b.receivedAt));
    playSound();
    toast({
      title: 'New Order Received!',
      description: `${newOrder.shortId} from ${newOrder.source}.`,
      variant: 'default',
    });
  };

  const filteredOrders = orders.filter(order => {
    if (filterStatus === "active") {
      return order.status !== 'Picked Up' && order.status !== 'Cancelled';
    }
    if (filterStatus === "picked-up") {
      return order.status === 'Picked Up';
    }
    if (filterStatus === "all") {
      return true;
    }
    return order.status.toLowerCase().replace(' ', '-') === filterStatus.toLowerCase().replace(' ', '-');
  });


  if (isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Order Queue" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="h-16 bg-muted/50"></CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="h-4 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-10 bg-muted rounded"></div>
              </CardContent>
              <CardFooter className="h-14 bg-muted/50"></CardFooter>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Order Queue"
        description="Manage incoming and active kitchen orders."
        action={
          <div className="flex items-center gap-2">
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active Orders</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Ready for Pickup">Ready for Pickup</SelectItem>
                <SelectItem value="picked-up">Picked Up</SelectItem>
                <SelectItem value="all">All Orders</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setSoundEnabled(!soundEnabled)} variant="outline" size="icon">
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              <span className="sr-only">{soundEnabled ? 'Disable Sound' : 'Enable Sound'}</span>
            </Button>
            <Button onClick={handleAddNewOrder}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Test Order
            </Button>
          </div>
        }
      />
      
      {filteredOrders.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-xl text-muted-foreground">No orders match the current filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-8">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onUpdateStatus={handleUpdateStatus}
              onPrintReceipt={handlePrintReceipt}
            />
          ))}
        </div>
      )}
    </div>
  );
}
