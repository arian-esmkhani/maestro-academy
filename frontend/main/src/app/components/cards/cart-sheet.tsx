'use client';

import { useCart } from '@/app/context/cart-context';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetDescription,
} from '@/app/components/ui/sheet';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { formatPrice } from '@/app/lib/utils';
import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import { Separator } from '../ui/separator';
import { PlaceHolderImages, type ImagePlaceholder } from '@/app/lib/placeholder-images';

export function CartSheet() {
  const { isCartOpen, setCartOpen, cartItems, removeFromCart, clearCart, getTotalPrice } = useCart();
  const totalPrice = getTotalPrice();

  const handleCheckout = () => {
    // In a real app, this would navigate to a checkout page.
    alert(`Redirecting to checkout with a total of ${formatPrice(totalPrice)}...`);
    clearCart();
    setCartOpen(false);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="flex flex-col p-0">
        <SheetHeader className="p-6 pb-4">
          <SheetTitle>Your Shopping Cart</SheetTitle>
          <SheetDescription>
            Review your items and proceed to checkout.
          </SheetDescription>
        </SheetHeader>
        <Separator />
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow">
                <div className="p-6 space-y-4">
                {cartItems.map((item) => {
                    const image = PlaceHolderImages.find(p => p.id === item.imageId);
                    return (
                    <div key={item.id} className="flex items-center gap-4">
                    <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                        {image && 
                            <Image
                            src={image.imageUrl}
                            alt={item.name}
                            fill
                            className="object-cover"
                            />
                        }
                    </div>
                    <div className="flex-grow">
                        <p className="font-semibold text-sm line-clamp-1">{item.name}</p>
                        <p className="text-muted-foreground text-sm">
                        {item.quantity} x {formatPrice(item.price * 0.7)}
                        </p>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Remove item"
                    >
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                    </div>
                )})}
                </div>
            </ScrollArea>
            <Separator />
            <SheetFooter className="p-6 bg-muted/50">
              <div className="w-full space-y-4">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
                <Button className="w-full" onClick={handleCheckout}>
                  Proceed to Checkout
                </Button>
              </div>
            </SheetFooter>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-6">
            <p className="text-lg font-semibold text-muted-foreground">Your cart is empty</p>
            <p className="text-sm text-muted-foreground mt-1">Add some items to get started!</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}