"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { ChevronDown } from "lucide-react"

import { cn } from "@/app/lib/utils"

const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "border-b border-border/50",
      "last:border-b-0",
      className
    )}
    {...props}
  />
))

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between w-full",
        "font-medium transition-all hover:underline",
        
        "py-3 px-4 text-base",
        "sm:py-4 sm:px-6 sm:text-sm",
        "md:py-4 md:px-4",
        
        "min-h-[48px]",
        "active:bg-accent/50",
        
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className={cn(
        "shrink-0 transition-transform duration-200",
        "h-5 w-5",
        "sm:h-4 sm:w-4",
      )} />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      "overflow-hidden transition-all",
      "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      
      "text-base px-4",
      "sm:text-sm sm:px-6",
      "md:px-4",
    )}
    {...props}
  >
    <div className={cn(
      "pb-4 pt-0",
      "sm:pb-4",
      className
    )}>{children}</div>
  </AccordionPrimitive.Content>
))

AccordionContent.displayName = AccordionPrimitive.Content.displayName

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
