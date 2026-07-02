'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Button } from '@/app/components/ui/button';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import type { OrderDto } from '@/app/types/order';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  orders: OrderDto[];
}

const ITEMS_PER_PAGE = 5;

export function OrderHistoryModal({ isOpen, onOpenChange, orders }: OrderHistoryModalProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentOrders = orders.slice(startIndex, endIndex);

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-3xl md:h-[600px] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="text-xl font-headline text-center">Order History</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full px-6">
            <div className="space-y-4 py-4">
              {currentOrders.length > 0 ? (
                currentOrders.map((order) => (
                  <div 
                    key={order.id} 
                    className="bg-muted/50 p-4 rounded-lg border flex gap-4"
                  >
                    <div className="bg-secondary p-2 rounded-full h-fit">
                      <ShoppingCart className="w-5 h-5 text-secondary-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{order.product_name}</p>
                      <p className="text-sm text-muted-foreground mt-1 mb-3 line-clamp-2">
                        {order.description || 'No description available'}
                      </p>
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <Badge variant={order.settlement ? "secondary" : "destructive"}>
                            {order.settlement ? 'Paid' : 'Unpaid'}
                          </Badge>
                          {order.message && (
                            <Badge variant="outline" className="text-xs">
                              {order.message}
                            </Badge>
                          )}
                        </div>
                        <p className="font-mono text-sm font-semibold">QTY: {order.amount}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No orders found.</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center p-4 border-t">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={goToPreviousPage} 
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="mx-4 text-sm font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={goToNextPage} 
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
