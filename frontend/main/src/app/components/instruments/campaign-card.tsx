import Image from 'next/image';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/app/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function CampaignCard() {
  const image = PlaceHolderImages.find(p => p.id === 'campaignCard');

  return (
    <Card className="overflow-hidden relative group hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-0">
        <div className="relative h-64 sm:h-72 md:h-80 w-full">
          {image ? (
            <Image
              src={image.imageUrl}
              alt={image.description}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
              priority
            />
          ) : (
            <div className="bg-muted h-full w-full flex items-center justify-center">
              <span className="text-muted-foreground">Campaign Image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
        </div>
        <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-8 md:p-12 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-bold drop-shadow-lg">
            New Term, New Gear!
          </h2>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary drop-shadow-md my-3 md:my-4">
            30% OFF
          </p>
          <p className="text-sm sm:text-base md:text-lg max-w-md drop-shadow-md leading-relaxed">
            Get a 30% discount on all instruments and books to kickstart your musical journey this term.
          </p>
          <Button size="lg" className="mt-6 w-fit group bg-primary hover:bg-primary/90">
            Shop Now 
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}