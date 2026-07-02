'use client';
import { instrumentCategories } from '@/app/lib/data';
import { HexagonCard } from '@/app/components/cards/hexagon-card';
import { PlaceHolderImages, type ImagePlaceholder } from '@/app/lib/placeholder-images';
import { Music, Keyboard, Guitar, Drum, Wind, Trophy, Mic } from 'lucide-react';
import { motion } from 'framer-motion';

const icons: { [key: string]: React.ReactNode } = {
  Strings: <Music className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
  Piano: <Keyboard className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
  Guitar: <Guitar className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
  Percussion: <Drum className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
  Woodwind: <Wind className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
  Brass: <Trophy className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
  Vocals: <Mic className="h-6 w-6 sm:h-8 sm:w-8 md:h-9 md:w-9" />,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export function InstrumentCategories() {
  const row1 = instrumentCategories.slice(0, 4);
  const row2 = instrumentCategories.slice(4);

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-background to-muted/30 dark:from-background dark:to-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12 sm:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary mb-4">
            Explore Instruments
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Discover a wide range of instrument families we teach, each with a unique voice and history. 
            Click to explore expert instructors.
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-col items-center gap-6 sm:gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* First Row */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 xl:gap-10"
            variants={containerVariants}
          >
            {row1.map((category, index) => {
              const image = PlaceHolderImages.find(p => p.id === category.imageId);
              if (!image) return null;
              return (
                <HexagonCard
                  key={category.name}
                  icon={icons[category.name]}
                  title={category.name}
                  imageUrl={image.imageUrl}
                  imageHint={image.imageHint}
                  index={index}
                />
              );
            })}
          </motion.div>

          {/* Second Row */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-8 xl:gap-10"
            variants={containerVariants}
          >
            {row2.map((category, index) => {
              const image = PlaceHolderImages.find(p => p.id === category.imageId);
              if (!image) return null;
              return (
                <HexagonCard
                  key={category.name}
                  icon={icons[category.name]}
                  title={category.name}
                  imageUrl={image.imageUrl}
                  imageHint={image.imageHint}
                  index={index + row1.length}
                />
              );
            })}
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          className="text-center mt-12 sm:mt-16 lg:mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto">
            Can't find your instrument?{' '}
            <button className="text-accent font-semibold hover:text-accent/80 transition-colors underline">
              Contact us for custom lessons
            </button>
          </p>
        </motion.div>
      </div>
    </section>
  );
}