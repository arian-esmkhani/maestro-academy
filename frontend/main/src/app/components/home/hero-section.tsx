import Image from "next/image";
import { Card, CardContent } from "@/app/components/ui/card";
import { PlaceHolderImages, type ImagePlaceholder } from '@/app/lib/placeholder-images';
import { InstructorSlider } from "@/app/components/carousels/instructor-carousel";
import { Button } from "@/app/components/ui/button";
import Link from "next/link";
import { ArrowRight, TicketPercent, Music, Star } from "lucide-react";

export function HeroSection() {
    const heroImage = PlaceHolderImages.find(p => p.id === 'heroImage');

    return (
        <section className="w-full pt-6 sm:pt-10 lg:pt-12">
            <div className="container px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl mx-auto">
                    <Card className="relative overflow-hidden shadow-2xl dark:shadow-accent/10 border-0 bg-gradient-to-br from-background via-background to-primary/5">
                        <CardContent className="p-0">
                            <div className="relative">
                                {heroImage && (
                                    <div className="relative h-48 xs:h-56 sm:h-64 md:h-80 lg:h-96 w-full rounded-lg overflow-hidden">
                                        <Image
                                            src={heroImage.imageUrl}
                                            alt={heroImage.description}
                                            fill
                                            className="object-cover object-center"
                                            priority
                                            sizes="(max-width: 480px) 100vw, (max-width: 768px) 90vw, (max-width: 1200px) 80vw, 70vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                                    </div>
                                )}
                                
                                <div className="absolute inset-0 flex items-center">
                                    <div className="p-4 sm:p-6 md:p-8 lg:p-12 max-w-2xl space-y-4 sm:space-y-6">
                                        <div className="flex items-center gap-2 text-accent mb-2">
                                            <Music className="h-5 w-5 sm:h-6 sm:w-6" />
                                            <span className="text-sm sm:text-base font-semibold">Premium Music Education</span>
                                        </div>
                                        
                                        <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-headline text-primary font-bold leading-tight">
                                            Unlock Your{" "}
                                            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                                                Musical Potential
                                            </span>
                                        </h1>
                                        
                                        <p className="text-muted-foreground text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl">
                                            Harmonia Hub is a premier music education institution dedicated to nurturing talent and fostering a lifelong love for music through expert instruction.
                                        </p>
                                        
                                        <div className="flex flex-col xs:flex-row gap-3 sm:gap-4 pt-2">
                                            <Button asChild size="lg" className="text-base font-semibold group">
                                                <Link href="/courses">
                                                    Explore Courses
                                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                                </Link>
                                            </Button>
                                            <Button asChild variant="outline" size="lg" className="text-base">
                                                <Link href="/instructors">
                                                    Meet Instructors
                                                </Link>
                                            </Button>
                                        </div>
                                        
                                        <div className="flex items-center gap-4 pt-4 text-sm text-muted-foreground">
                                            <div className="flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star key={star} className="h-4 w-4 fill-accent text-accent" />
                                                ))}
                                                <span className="ml-1 font-medium">5.0 Rating</span>
                                            </div>
                                            <div>•</div>
                                            <div>500+ Students</div>
                                            <div>•</div>
                                            <div>Expert Instructors</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-16 sm:mt-20 lg:mt-24">
                    <div className="text-center mb-8 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-headline text-primary font-bold mb-3">
                            Meet Our Expert Instructors
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Learn from the best in the industry with years of experience and passion for teaching
                        </p>
                    </div>
                    <InstructorSlider />
                </div>

                <div className="mt-12 sm:mt-16 lg:mt-20 max-w-4xl mx-auto">
                    <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20 shadow-lg">
                        <CardContent className="p-6 sm:p-8">
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
                                <div className="flex items-center gap-4 flex-1">
                                    <div className="relative">
                                        <TicketPercent className="h-12 w-12 text-accent" />
                                        <div className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">
                                            HOT
                                        </div>
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="font-bold text-primary text-lg sm:text-xl mb-1">
                                            New Term Special Offer!
                                        </h3>
                                        <p className="text-muted-foreground text-sm sm:text-base">
                                            Get <span className="font-bold text-accent">10% off</span> all courses when you enroll this week. Limited spots available!
                                        </p>
                                    </div>
                                </div>
                                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold group flex-shrink-0">
                                    <Link href="/courses">
                                        Claim Discount
                                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}