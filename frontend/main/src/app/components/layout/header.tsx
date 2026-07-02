'use client';

import { CartTrigger } from '@/app/components/cards/carr-trigger';
import { ThemeToggle } from './theme-toggle';
import { useEffect, useState } from 'react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`
        sticky top-0 z-40 hidden h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 md:flex
        transition-all duration-200 ease-out
        ${isScrolled ? 'shadow-sm border-border/80' : 'border-transparent'}
      `}>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <CartTrigger />
          <ThemeToggle />
        </div>
      </header>

      {/* Mobile Header */}
      <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b bg-background/95 backdrop-blur-sm px-4 md:hidden">
        <div className="flex flex-1 items-center justify-end space-x-2">
          <CartTrigger />
          <ThemeToggle />
        </div>
      </header>
    </>
  );
}