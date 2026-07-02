'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Music, BookOpen, LayoutDashboard } from 'lucide-react';
import { cn } from '@/app/lib/utils';
import { CartTrigger } from '@/app/components/cards/carr-trigger'

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/instruments', label: 'Instruments', icon: Music },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-background/95 backdrop-blur-sm border-t z-50 safe-area-inset-bottom">
      <nav className="h-full px-4">
        <ul className="flex justify-between items-center h-full max-w-md mx-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200',
                    'text-muted-foreground hover:text-foreground active:scale-95',
                    isActive && 'text-primary bg-primary/10'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
          <li className="flex-1">
            <CartTrigger isMobile />
          </li>
        </ul>
      </nav>
    </div>
  );
}