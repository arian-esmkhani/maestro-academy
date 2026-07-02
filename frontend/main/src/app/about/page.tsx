import { Suspense } from 'react';
import { AboutPageContent } from '@/app/components/aboute/about-page-content';
import { AboutSkeleton } from '@/app/components/skeletons/about-skeleton';
import { PlaceHolderImages } from '@/app/lib/placeholder-images';
import type { ImagePlaceholder } from '@/app/lib/placeholder-images';

export default function AboutPage() {
    // Fetch data on the server
    const aboutImage = PlaceHolderImages.find(p => p.id === 'heroImage') as ImagePlaceholder;

    return (
        <Suspense fallback={<AboutSkeleton />}>
            <AboutPageContent aboutImage={aboutImage} />
        </Suspense>
    );
}