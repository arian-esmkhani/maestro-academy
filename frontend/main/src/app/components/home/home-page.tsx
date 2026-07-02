'use client';
import { HeroSection } from "@/app/components/home/hero-section";
import { InstrumentCategories } from "@/app/components/home/instrument-categories";
import { QuoteCard } from "@/app/components/home/quote";
import { SalesSliders } from "@/app/components/carousels/sales-carousel";
import { Testimonials } from "@/app/components/carousels/testimonials";

export function HomePage() {
  return (
    <div className="flex flex-col items-center w-full space-y-16 md:space-y-24">
      <HeroSection />
      <InstrumentCategories />
      <SalesSliders />
      <div className="w-full max-w-4xl px-4">
        <QuoteCard />
      </div>
      <Testimonials />
    </div>
  );
}