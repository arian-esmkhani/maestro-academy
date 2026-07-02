'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { InstrumentInstructorsModal } from '@/app/components/modals/instrument-instructors-modal';
import { instrumentCategories } from '@/app/lib/data';
import { Music } from 'lucide-react';

interface HexagonCardProps {
  icon: React.ReactNode;
  title: string;
  imageUrl: string;
  imageHint: string;
  index: number;
}

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.8
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94]
    }
  })
};

const hoverVariants = {
  rest: {
    scale: 1,
    zIndex: 1,
    rotate: 0
  },
  hover: {
    scale: 1.1,
    zIndex: 20,
    rotate: 2,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export function HexagonCard({ icon, title, imageUrl, imageHint, index }: HexagonCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const category = instrumentCategories.find(c => c.name === title);

  const handleClick = () => {
    setIsModalOpen(true);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <>
      <motion.div
        className="relative group w-[140px] h-[162px] xs:w-[160px] xs:h-[185px] sm:w-[180px] sm:h-[208px] md:w-[200px] md:h-[231px] flex items-center justify-center cursor-pointer"
        style={{
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        }}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        custom={index}
        whileHover="hover"
        animate="rest"
        onClick={handleClick}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[20px]">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className={`object-cover transition-all duration-700 ease-out ${
              imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
            } group-hover:scale-115`}
            onLoad={handleImageLoad}
            sizes="(max-width: 480px) 140px, (max-width: 640px) 160px, (max-width: 768px) 180px, 200px"
          />
          
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/70" />
          <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-all duration-500" />
          
          {!imageLoaded && (
            <div className="absolute inset-0 bg-muted animate-pulse flex items-center justify-center">
              <Music className="h-8 w-8 text-muted-foreground" />
            </div>
          )}
        </div>

        <motion.div 
          className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground p-4 text-center z-10"
          variants={{
            rest: { y: 0 },
            hover: { y: -5 }
          }}
        >
          <motion.div 
            className="text-white mb-2 sm:mb-3"
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.2 }
            }}
          >
            {icon}
          </motion.div>
          <motion.h3 
            className="text-sm xs:text-base sm:text-lg font-headline font-bold text-white drop-shadow-lg"
            variants={{
              rest: { opacity: 0.9 },
              hover: { opacity: 1 }
            }}
          >
            {title}
          </motion.h3>
        </motion.div>

        <div className="absolute inset-0 rounded-[20px] border-2 border-transparent group-hover:border-white/50 transition-all duration-300" style={{
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
        }} />
      </motion.div>

      {category && (
        <InstrumentInstructorsModal
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
          instrumentName={category.name}
          instrumentId={category.id}
          instructorIds={category.instructorIds}
        />
      )}
    </>
  );
}