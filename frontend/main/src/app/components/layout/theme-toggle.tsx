'use client'
import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/app/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip"

export function ThemeToggle() {
  const [isMounted, setIsMounted] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);
  
  React.useEffect(() => {
    setIsMounted(true);
    const storedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialIsDark = storedTheme === 'dark' || (!storedTheme && systemPrefersDark);
    
    setIsDark(initialIsDark);
    if (initialIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    
    if (newIsDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }

  if (!isMounted) {
    return (
      <Button 
        variant="outline" 
        size="icon" 
        className="w-full justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:p-2"
        aria-label="Loading theme"
      >
        <div className="h-5 w-5" />
      </Button>
    );
  }
  
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  const Icon = isDark ? Sun : Moon;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button 
          variant="outline"
          onClick={toggleTheme}
          className="w-full justify-center group-data-[collapsible=icon]:w-auto group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:p-2 hover:bg-accent/50 transition-all duration-200 hover:scale-105 active:scale-95 border-2 shadow-sm"
          aria-label={label}
          size="sm"
        >
          <Icon className="h-5 w-5 transition-transform hover:rotate-12" />
          <span className="group-data-[collapsible=icon]:hidden ml-2 font-medium">
            {isDark ? 'Light' : 'Dark'}
          </span>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="right" align="center">
        {label}
      </TooltipContent>
    </Tooltip>
  )
}