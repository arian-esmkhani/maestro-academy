'use client';

import { useCart } from '@/app/context/cart-context';
import { Button } from '@/app/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip';
import { cn } from '@/app/lib/utils';
import { Badge } from '../ui/badge';

interface CartTriggerProps {
  isMobile?: boolean;
  className?: string;
  showLabel?: boolean;
}

export function CartTrigger({ 
  isMobile = false, 
  className,
  showLabel = true 
}: CartTriggerProps) {
  const { setCartOpen, getCartItemCount } = useCart();
  const itemCount = getCartItemCount();

  const handleCartOpen = () => {
    setCartOpen(true);
  };

  const badgeContent = itemCount > 99 ? '99+' : itemCount;

  if (isMobile) {
    return (
      <button
        onClick={handleCartOpen}
        className={cn(
          'flex flex-col items-center gap-1 p-2 rounded-md transition-colors',
          'text-muted-foreground hover:text-foreground hover:bg-accent/50',
          'relative focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
          'active:scale-95 transform transition-transform',
          className
        )}
        aria-label={`Open cart with ${itemCount} items`}
      >
        {itemCount > 0 && (
          <Badge 
            variant="destructive" 
            className={cn(
              'absolute -top-1 -right-1 h-5 w-5 min-w-5 p-0',
              'flex items-center justify-center rounded-full text-xs font-bold',
              'animate-pulse-scale'
            )}
          >
            {badgeContent}
          </Badge>
        )}
        <ShoppingCart className="w-6 h-6" />
        {showLabel && (
          <span className="text-xs font-medium">Cart</span>
        )}
      </button>
    );
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={cn(
            'relative group-data-[collapsible=icon]:w-auto',
            'group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:p-2',
            'transition-all duration-200 hover:shadow-md',
            'focus:ring-2 focus:ring-primary focus:ring-offset-2',
            className
          )}
          onClick={handleCartOpen}
          aria-label={`Shopping cart with ${itemCount} items`}
        >
          {itemCount > 0 && (
            <Badge 
              variant="destructive"
              className={cn(
                'absolute -top-2 -right-2 h-5 w-5 min-w-5 p-0',
                'flex items-center justify-center rounded-full text-xs font-bold',
                'group-data-[collapsible=icon]:-top-1 group-data-[collapsible=icon]:-right-1',
                'animate-bounce-scale'
              )}
            >
              {badgeContent}
            </Badge>
          )}
          <ShoppingCart className={cn(
            "h-5 w-5 text-accent transition-transform hover:scale-110",
            "group-data-[collapsible=expanded]:mr-2"
          )} />
          {showLabel && (
            <span className="group-data-[collapsible=icon]:hidden">
              Cart {itemCount > 0 && `(${itemCount})`}
            </span>
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right" align="center" sideOffset={8}>
        <div className="text-center">
          <p>Shopping Cart</p>
          {itemCount > 0 ? (
            <p className="text-sm text-muted-foreground">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
          ) : (
            <p className="text-sm text-muted-foreground">Empty</p>
          )}
        </div>
      </TooltipContent>
    </Tooltip>
  );
}