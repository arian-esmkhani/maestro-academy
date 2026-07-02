'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { formatPrice } from '@/app/lib/utils';
import { ProductDetailsModal } from '@/app/components/modals/product-details-modal';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import type { CartProduct } from '@/app/types/products';

interface ProductCardProps {
  product: CartProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const discountPercentage = Math.round(((product.price - product.new_price) / product.price) * 100);

  const handleCardClick = () => {
    setIsModalOpen(true);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Added to cart:', product.name);
  };

  return (
    <>
      <Card 
        className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl group cursor-pointer bg-card border-2 border-transparent hover:border-primary/20"
        onClick={handleCardClick}
      >
        <CardHeader className="p-0 relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              className={`object-cover transition-transform duration-500 group-hover:scale-110 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
            />
            
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            
            {discountPercentage > 0 && (
              <div className="absolute top-2 left-2 bg-destructive text-destructive-foreground font-bold px-2 py-1 rounded-md text-xs shadow-lg">
                -{discountPercentage}%
              </div>
            )}
            
            <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground font-semibold px-2 py-1 rounded-md text-xs backdrop-blur-sm">
              {product.type === 'instrument' ? 'Instrument' : 'Book'}
            </div>
            
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <div className="flex gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <Button 
                  size="sm" 
                  className="bg-white/90 hover:bg-white text-black backdrop-blur-sm"
                  onClick={handleQuickAdd}
                >
                  <ShoppingCart className="h-4 w-4" />
                </Button>
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="bg-white/90 hover:bg-white backdrop-blur-sm"
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-4 flex-grow flex flex-col">
          <CardTitle className="font-body font-bold line-clamp-2 text-base leading-snug mb-2 flex-grow">
            {product.name}
          </CardTitle>
          
          <div className="space-y-1 text-xs text-muted-foreground">
            {product.type === 'instrument' ? (
              <>
                <p className="font-semibold text-primary">Brand: {product.data}</p>
                <p className="capitalize">Made in: {product.dataTow}</p>
              </>
            ) : (
              <>
                <p className="font-semibold text-primary">By: {product.dataTow}</p>
                <p className="capitalize">For: {product.data}</p>
              </>
            )}
            
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-xs font-medium">4.8</span>
              <span className="text-xs text-muted-foreground">(128)</span>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 flex flex-col xs:flex-row xs:justify-between xs:items-center gap-3">
          <div className="flex flex-col w-full xs:w-auto">
            {product.new_price < product.price ? (
              <>
                <p className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </p>
                <p className="font-bold text-lg text-primary">
                  {formatPrice(product.new_price)}
                </p>
              </>
            ) : (
              <p className="font-bold text-lg text-primary">
                {formatPrice(product.price)}
              </p>
            )}
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full xs:w-auto gap-2 group/btn"
            onClick={handleCardClick}
          >
            <Eye className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
            Details
          </Button>
        </CardFooter>
      </Card>
      
      <ProductDetailsModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        product={product}
      />
    </>
  );
}