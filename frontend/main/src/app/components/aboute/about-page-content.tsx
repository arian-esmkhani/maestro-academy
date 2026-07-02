'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import Image from 'next/image';
import type { ImagePlaceholder } from "@/app/lib/placeholder-images";

export function AboutPageContent({ aboutImage }: { aboutImage: ImagePlaceholder }) {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 max-w-4xl">
      <div className="text-center space-y-4 mb-8 sm:mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary">
          About Harmonia Hub
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Discover our story and passion for music education
        </p>
      </div>
      
      <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
        <CardHeader className="pb-4">
          <CardTitle className="font-headline text-2xl sm:text-3xl text-center">
            Our Mission
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 sm:space-y-8">
          <div className="space-y-4 text-base sm:text-lg leading-relaxed">
            <p className="text-muted-foreground">
              At Harmonia Hub, we believe that music is a universal language that connects us all. Our mission is to provide accessible, high-quality music education to students of all ages and skill levels. We foster a supportive and inspiring environment where creativity can flourish.
            </p>
          <div className="relative h-48 sm:h-64 md:h-96 rounded-lg overflow-hidden my-6 sm:my-8">
            <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                fill
                className="object-cover"
                priority
            />
          </div>
            <p className="text-muted-foreground">
              Founded by a team of passionate musicians and educators, Harmonia Hub combines traditional teaching methods with innovative technology to create a unique and effective learning experience. From our world-class instructors to our AI-powered assistant, every aspect of our institution is designed to help you achieve your musical goals.
            </p>
            
            <p className="text-muted-foreground font-medium">
              Join us and become part of a vibrant community dedicated to the love of music.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}