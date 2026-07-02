'use client';
import { SalesSliders } from "@/app/components/carousels/sales-carousel";
import { CampaignCard } from "@/app/components/instruments/campaign-card";
import { ProductFilters } from "@/app/components/instruments/product-filters";

export function InstrumentsPageContent() {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-12 space-y-12 md:space-y-16 lg:space-y-20">
      <div className="text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary">
          Instruments & Gear
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our curated collection of musical instruments and accessories
        </p>
      </div>
      
      <section className="space-y-8">
        <CampaignCard />
      </section>

      <section className="space-y-8">
        <ProductFilters />
      </section>
      
      <section className="pt-8 border-t">
        <SalesSliders />
      </section>
    </div>
  );
}