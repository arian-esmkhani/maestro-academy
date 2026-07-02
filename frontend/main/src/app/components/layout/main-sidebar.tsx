'use client';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/app/components/ui/sidebar';
import { Home, Music, BookOpen, LayoutDashboard, Info, Music2 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import { CartTrigger } from '@/app/components/cards/carr-trigger';
import { useState, useEffect } from 'react';

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/instruments', label: 'Instruments', icon: Music },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/about', label: 'About Us', icon: Info },
];

export function MainSidebar() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    setMounted(true);
    setCurrentPath(pathname);
  }, [pathname]);

  if (!mounted) {
    return (
      <>
        <SidebarHeader className="p-4 border-b">
          <Link 
            href="/" 
            className="flex items-center gap-2 hover:opacity-80 transition-opacity" 
            aria-label="Harmonia Hub Home"
          >
            <Music2 className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl group-data-[collapsible=icon]:hidden">
              Harmonia
            </span>
          </Link>
        </SidebarHeader>
        
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={false}
                    tooltip={{ children: item.label, side: 'right' }}
                  >
                    <Link 
                      href={item.href}
                      className="flex items-center gap-3 transition-colors hover:bg-accent/50"
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.label}
                      </span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarContent>
        
        <SidebarFooter className="p-4 border-t space-y-2">
          <div className="hidden md:flex flex-col gap-2">
            <ThemeToggle />
            <CartTrigger />
          </div>
          <div className="flex md:hidden justify-between gap-2">
            <ThemeToggle />
            <CartTrigger />
          </div>
        </SidebarFooter>
      </>
    );
  }

  return (
    <>
      <SidebarHeader className="p-4 border-b">
        <Link 
          href="/" 
          className="flex items-center gap-2 hover:opacity-80 transition-opacity" 
          aria-label="Harmonia Hub Home"
        >
          <Music2 className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl group-data-[collapsible=icon]:hidden">
            Harmonia
          </span>
        </Link>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.href;
            
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={{ children: item.label, side: 'right' }}
                >
                  <Link 
                    href={item.href}
                    className="flex items-center gap-3 transition-colors hover:bg-accent/50"
                  >
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    <span className="group-data-[collapsible=icon]:hidden">
                      {item.label}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarFooter className="p-4 border-t space-y-2">
        <div className="hidden md:flex flex-col gap-2">
          <ThemeToggle />
          <CartTrigger />
        </div>
        <div className="flex md:hidden justify-between gap-2">
          <ThemeToggle />
          <CartTrigger />
        </div>
      </SidebarFooter>
    </>
  );
}