'use client';

import { useState, useEffect, useMemo } from 'react';
import type { Order } from '@/lib/types';
import { MOCK_ORDERS } from '@/data/mockOrders';
import { PageHeader } from '@/components/PageHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ORDER_SOURCES, ORDER_STATUSES } from '@/lib/constants';
import { format, formatDistanceStrict } from 'date-fns';
import { Download, Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from '@/lib/utils';

export default function ReportsPage() {
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setAllOrders(MOCK_ORDERS.sort((a,b) => b.receivedAt - a.receivedAt));
      setIsLoading(false);
    }, 500);
  }, []);

  const filteredOrders = useMemo(() => {
    return allOrders
      .filter(order => {
        const searchLower = searchTerm.toLowerCase();
        return (
          order.shortId.toLowerCase().includes(searchLower) ||
          (order.customerName || '').toLowerCase().includes(searchLower) ||
          order.items.some(item => item.name.toLowerCase().includes(searchLower))
        );
      })
      .filter(order => sourceFilter === 'all' || order.source === sourceFilter)
      .filter(order => statusFilter === 'all' || order.status === statusFilter);
  }, [allOrders, searchTerm, sourceFilter, statusFilter]);

  const calculateDuration = (start?: number, end?: number): string => {
    if (!start || !end || end < start) return 'N/A';
    try {
      return formatDistanceStrict(new Date(start), new Date(end));
    } catch (e) {
      return "N/A";
    }
  };

  const handleExport = () => {
    // Basic CSV export simulation
    const headers = ['ID', 'Source', 'Status', 'Customer', 'Received', 'Completed', 'Picked Up', 'Prep Time', 'Driver Wait Time', 'Items'];
    const rows = filteredOrders.map(order => [
      order.shortId,
      order.source,
      order.status,
      order.customerName || 'N/A',
      order.receivedAt ? format(new Date(order.receivedAt), 'Pp') : 'N/A',
      order.completedAt ? format(new Date(order.completedAt), 'Pp') : 'N/A',
      order.pickedUpAt ? format(new Date(order.pickedUpAt), 'Pp') : 'N/A',
      calculateDuration(order.progressAt || order.receivedAt, order.completedAt),
      calculateDuration(order.completedAt, order.pickedUpAt),
      order.items.map(i => `${i.quantity}x ${i.name}`).join('; ')
    ]);
    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `kitchensync_reports_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    console.log("Exporting data:", csvContent);
  };

  if (isLoading) {
     return (
      <div className="space-y-6">
        <PageHeader title="Order Reports" />
        <div className="animate-pulse">
          <div className="flex gap-2 mb-4">
            <div className="h-10 bg-muted rounded w-1/3"></div>
            <div className="h-10 bg-muted rounded w-1/4"></div>
            <div className="h-10 bg-muted rounded w-1/4"></div>
          </div>
          <div className="rounded-md border">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center p-4 border-b last:border-b-0">
                <div className="h-6 bg-muted rounded w-1/6 mr-4"></div>
                <div className="h-6 bg-muted rounded w-1/6 mr-4"></div>
                <div className="h-6 bg-muted rounded w-1/4 mr-4"></div>
                <div className="h-6 bg-muted rounded w-1/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="space-y-6">
      <PageHeader
        title="Order Reports"
        description="View and analyze historical order data."
        action={
          <Button onClick={handleExport}>
            <Download className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        }
      />
      <Card>
        <CardContent className="p-0">
          <div className="p-4 flex flex-col sm:flex-row gap-2 border-b">
            <div className="relative flex-grow">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search orders (ID, customer, item)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 w-full"
              />
            </div>
            <Select value={sourceFilter} onValueChange={setSourceFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  {Object.entries(ORDER_SOURCES).map(([key, {name}]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                   {Object.entries(ORDER_STATUSES).map(([key, {name}]) => (
                    <SelectItem key={key} value={key as string}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Received</TableHead>
                  <TableHead>Prep Time</TableHead>
                  <TableHead>Driver Wait</TableHead>
                  <TableHead className="text-right">Items</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.shortId}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(ORDER_SOURCES[order.source]?.colorClass, "border-current/50")}>
                          {ORDER_SOURCES[order.source]?.Icon && <ORDER_SOURCES[order.source].Icon className="mr-1.5 h-3.5 w-3.5" />}
                          {order.source}
                        </Badge>
                      </TableCell>
                      <TableCell>
                         <Badge className={cn(ORDER_STATUSES[order.status]?.colorClass, "capitalize")}>
                            {ORDER_STATUSES[order.status]?.Icon && <ORDER_STATUSES[order.status].Icon className="mr-1.5 h-3.5 w-3.5"/>}
                            {ORDER_STATUSES[order.status]?.name || order.status}
                          </Badge>
                      </TableCell>
                      <TableCell>{order.customerName || 'N/A'}</TableCell>
                      <TableCell>
                        {order.receivedAt ? format(new Date(order.receivedAt), 'MMM d, HH:mm') : 'N/A'}
                      </TableCell>
                      <TableCell>{calculateDuration(order.progressAt || order.receivedAt, order.completedAt)}</TableCell>
                      <TableCell>{calculateDuration(order.completedAt, order.pickedUpAt)}</TableCell>
                      <TableCell className="text-right">{order.items.length}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center">
                      No orders found matching your criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
