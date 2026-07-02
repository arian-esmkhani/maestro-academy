import { Card, CardContent } from "@/app/components/ui/card";
import { Quote, Sparkles } from "lucide-react";

export function QuoteCard() {
  return (
    <Card className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground border-none shadow-2xl shadow-primary/20 overflow-hidden">
      <div className="relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-4">
            <Sparkles className="h-8 w-8" />
          </div>
          <div className="absolute bottom-4 right-4">
            <Sparkles className="h-6 w-6" />
          </div>
          <div className="absolute top-1/2 left-1/4">
            <Sparkles className="h-4 w-4" />
          </div>
        </div>
        
        <CardContent className="p-6 sm:p-8 md:p-12 lg:p-16 text-center relative z-10">
          {/* Quote Icon */}
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="relative">
              <Quote className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 text-accent" />
              <div className="absolute inset-0 text-accent/20 animate-pulse">
                <Quote className="h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14" />
              </div>
            </div>
          </div>
          
          {/* Quote Text */}
          <blockquote className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-headline italic leading-tight sm:leading-relaxed md:leading-relaxed">
            "Music gives a soul to the universe, wings to the mind, flight to the imagination and life to everything."
          </blockquote>
          
          {/* Author */}
          <div className="mt-6 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <div className="w-12 h-0.5 bg-accent/30 sm:hidden"></div>
            <p className="text-base sm:text-lg md:text-xl font-bold text-accent font-sans">
              - Plato
            </p>
            <div className="w-12 h-0.5 bg-accent/30 sm:hidden"></div>
          </div>
          
          {/* Decorative Elements */}
          <div className="flex justify-center items-center gap-4 mt-6 sm:mt-8 opacity-50">
            <div className="w-8 h-0.5 bg-accent hidden sm:block"></div>
            <Sparkles className="h-4 w-4 text-accent" />
            <div className="w-8 h-0.5 bg-accent hidden sm:block"></div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}