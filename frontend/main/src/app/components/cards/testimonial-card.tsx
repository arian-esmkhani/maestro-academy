import Image from 'next/image';
import { Card, CardContent } from '@/app/components/ui/card';
import { Quote, Star } from 'lucide-react';
import { useState } from 'react';

interface TestimonialCardProps {
  name: string;
  quote: string;
  imageUrl: string;
  imageHint: string;
  rating?: number;
  role?: string;
}

export function TestimonialCard({ name, quote, imageUrl, imageHint, rating = 5, role }: TestimonialCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Card className="h-full bg-card/50 backdrop-blur-sm border-2 border-transparent hover:border-accent/30 hover:shadow-xl transition-all duration-300 flex flex-col group overflow-hidden">
      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <CardContent className="p-4 xs:p-5 sm:p-6 flex flex-col items-center text-center flex-grow relative z-10">
        {/* Image with Border Animation */}
        <div className="relative mb-4 xs:mb-5 sm:mb-6">
          <div className="relative h-20 w-20 xs:h-24 xs:w-24 sm:h-28 sm:w-28 md:h-24 md:w-24 rounded-full p-0.5 bg-gradient-to-r from-primary to-accent group-hover:from-accent group-hover:to-primary transition-all duration-500">
            <div className="relative h-full w-full rounded-full overflow-hidden bg-muted">
              <Image
                src={imageUrl}
                alt={name}
                fill
                className={`rounded-full object-cover transition-all duration-500 ${
                  imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                } group-hover:scale-105`}
                onLoad={() => setImageLoaded(true)}
                sizes="(max-width: 480px) 80px, (max-width: 640px) 96px, (max-width: 768px) 112px, 96px"
              />
              {!imageLoaded && (
                <div className="absolute inset-0 bg-muted animate-pulse rounded-full" />
              )}
            </div>
          </div>
          
          {/* Quote Icon Badge */}
          <div className="absolute -bottom-2 -right-2 bg-accent text-accent-foreground rounded-full p-1.5 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
            <Quote className="h-3 w-3 xs:h-4 xs:w-4" />
          </div>
        </div>

        {/* Rating Stars */}
        {rating > 0 && (
          <div className="flex items-center gap-0.5 mb-3 xs:mb-4 sm:mb-5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 xs:h-4 xs:w-4 sm:h-5 sm:w-5 ${
                  i < rating
                    ? 'fill-accent text-accent'
                    : 'fill-muted text-muted-foreground'
                } transition-colors duration-300`}
              />
            ))}
          </div>
        )}

        {/* Quote */}
        <blockquote className="italic text-muted-foreground flex-grow text-sm xs:text-base sm:text-lg md:text-base leading-relaxed xs:leading-relaxed sm:leading-relaxed mb-4 xs:mb-5 sm:mb-6 line-clamp-5 group-hover:line-clamp-none transition-all duration-300">
          "{quote}"
        </blockquote>

        {/* Name and Role */}
        <div className="w-full border-t border-border/50 pt-3 xs:pt-4 sm:pt-5">
          <p className="font-bold text-primary text-sm xs:text-base sm:text-lg md:text-base mb-0.5 xs:mb-1">
            {name}
          </p>
          {role && (
            <p className="text-muted-foreground text-xs xs:text-sm sm:text-base md:text-sm">
              {role}
            </p>
          )}
        </div>
      </CardContent>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-accent/10 transition-all duration-300 pointer-events-none" />
    </Card>
  );
}