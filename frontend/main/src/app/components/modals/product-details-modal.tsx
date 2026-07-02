// components/modals/product-details-modal.tsx
'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';
import { Badge } from '@/app/components/ui/badge';
import { formatPrice } from '@/app/lib/utils';
import { ShoppingCart, CreditCard, MapPin } from 'lucide-react';
import { useCart } from '@/app/context/cart-context';
import { useToast } from '@/app/hooks/use-toast';
import type { CartProduct } from '@/app/types/products';

interface ProductDetailsModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  product: CartProduct;
}

type PaymentMethod = 'online' | 'in-person';

export function ProductDetailsModal({ isOpen, onOpenChange, product }: ProductDetailsModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('online');
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const discountPercentage = Math.round(((product.price - product.new_price) / product.price) * 100);

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: 'Added to Cart',
      description: `${product.name} added to cart`,
    });
    onOpenChange(false);
  };

  const handleFinalAction = () => {
    toast({
      title: paymentMethod === 'online' ? 'Redirecting to Payment' : 'Order Confirmed',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md mx-2 p-0 overflow-hidden">
        {/* Compact Image */}
        <div className="relative h-40 bg-muted/20">
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className={`object-cover transition-opacity duration-200 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            sizes="100vw"
            priority
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex gap-1">
            {discountPercentage > 0 && (
              <Badge variant="destructive" className="text-xs px-1.5 py-0">
                -{discountPercentage}%
              </Badge>
            )}
            <Badge variant="secondary" className="text-xs px-1.5 py-0">
              {product.type === 'instrument' ? 'Instrument' : 'Book'}
            </Badge>
          </div>
        </div>

        {/* Compact Content */}
        <div className="p-4 space-y-4">
          {/* Header */}
          <DialogHeader className="p-0 space-y-1">
            <DialogTitle className="text-base font-semibold leading-tight">
              {product.name}
            </DialogTitle>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {product.description || 'No description available'}
            </p>
          </DialogHeader>

          {/* Product Info - Single Row */}
          <div className="flex gap-4 text-xs">
            {product.type === 'instrument' ? (
              <>
                <div>
                  <p className="text-muted-foreground">Brand</p>
                  <p className="font-medium">{product.data}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Origin</p>
                  <p className="font-medium">{product.dataTow}</p>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-muted-foreground">Author</p>
                  <p className="font-medium">{product.dataTow}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Instrument</p>
                  <p className="font-medium">{product.data}</p>
                </div>
              </>
            )}
          </div>

          {/* Pricing & Add to Cart */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {product.new_price < product.price ? (
                <>
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(product.new_price)}
                  </span>
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                </>
              ) : (
                <span className="text-lg font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
            
            <Button 
              onClick={handleAddToCart}
              size="sm"
              className="gap-1.5"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Add to Cart
            </Button>
          </div>

          {/* Payment Method - Compact */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Payment Method</p>
            <RadioGroup 
              value={paymentMethod} 
              onValueChange={(value: PaymentMethod) => setPaymentMethod(value)} 
              className="flex gap-2"
            >
              <Label
                htmlFor="online"
                className="flex-1 flex items-center gap-2 p-2 border rounded-md cursor-pointer text-xs data-[state=checked]:border-primary data-[state=checked]:bg-primary/5"
              >
                <RadioGroupItem value="online" id="online" className="h-3 w-3" />
                <CreditCard className="h-3 w-3" />
                <span>Online</span>
              </Label>
              
              <Label
                htmlFor="in-person"
                className="flex-1 flex items-center gap-2 p-2 border rounded-md cursor-pointer text-xs data-[state=checked]:border-primary data-[state=checked]:bg-primary/5"
              >
                <RadioGroupItem value="in-person" id="in-person" className="h-3 w-3" />
                <MapPin className="h-3 w-3" />
                <span>In-Person</span>
              </Label>
            </RadioGroup>
          </div>
        </div>

        {/* Compact Footer */}
        <div className="px-4 pb-4">
          <Button 
            className="w-full gap-2 text-sm" 
            onClick={handleFinalAction}
            size="sm"
          >
            {paymentMethod === 'online' ? (
              <>
                <CreditCard className="h-3.5 w-3.5" />
                Proceed to Payment
              </>
            ) : (
              <>
                <MapPin className="h-3.5 w-3.5" />
                Confirm Pickup
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}