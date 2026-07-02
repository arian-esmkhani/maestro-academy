import * as React from "react"

import { cn } from "@/app/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "border bg-card text-card-foreground",
      
      "w-full",
      "max-w-[90vw]",
      "rounded-lg sm:rounded-xl md:rounded-2xl",
      "p-4 sm:p-6 md:p-8",
      "shadow-sm sm:shadow-md md:shadow-lg lg:shadow-xl",
      "text-sm sm:text-base md:text-lg",
      "mx-auto", 
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex flex-col space-y-1.5 sm:space-y-2 md:space-y-3",
      "p-4 sm:p-5 md:p-6 lg:p-8",
      className
    )}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "font-semibold leading-tight sm:leading-snug",
      "text-xl sm:text-2xl md:text-3xl lg:text-4xl",
      "tracking-tight sm:tracking-normal",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-muted-foreground",
      "text-xs sm:text-sm md:text-base lg:text-lg",
      "leading-relaxed sm:leading-loose",
      className
    )}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div 
    ref={ref} 
    className={cn(
      "p-4 sm:p-5 md:p-6 lg:p-8",
      "pt-0 sm:pt-0 md:pt-0 lg:pt-0",
      "space-y-3 sm:space-y-4 md:space-y-6",
      className
    )} 
    {...props} 
  />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "flex items-center",
      "p-4 sm:p-5 md:p-6 lg:p-8",
      "pt-0 sm:pt-0 md:pt-0 lg:pt-0",
      "gap-2 sm:gap-3 md:gap-4",
      className
    )}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }