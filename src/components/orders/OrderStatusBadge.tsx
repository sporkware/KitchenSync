import type { OrderStatus } from '@/lib/types';
import { ORDER_STATUSES } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const statusInfo = ORDER_STATUSES[status];

  if (!statusInfo) {
    return <Badge variant="outline">{status}</Badge>;
  }

  const { name, Icon, colorClass } = statusInfo;

  return (
    <Badge
      className={cn(
        'flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize',
        colorClass
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{name}</span>
    </Badge>
  );
}
