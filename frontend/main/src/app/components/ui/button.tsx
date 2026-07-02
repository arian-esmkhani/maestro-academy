"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/app/lib/utils"

const buttonVariants = cva(
"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: 
          "h-8 px-2.5 text-xs " +
          "xs:h-9 xs:px-3 xs:text-sm " +
          "sm:h-10 sm:px-4 sm:text-base " +
          "md:h-11 md:px-5 " +
          "lg:h-12 lg:px-6 lg:text-lg " +
          "xl:h-14 xl:px-8 xl:text-xl " +
          "2xl:h-16 2xl:px-10 2xl:text-2xl",

        sm: 
          "h-7 px-2 text-xs " +
          "xs:h-8 xs:px-2.5 " +
          "sm:h-9 sm:px-3 sm:text-sm " +
          "md:h-10 md:px-4 " +
          "lg:h-11 lg:px-5 lg:text-base",
        
        lg: 
          "h-10 px-4 text-sm " +
          "xs:h-11 xs:px-5 xs:text-base " +
          "sm:h-12 sm:px-6 sm:text-lg " +
          "md:h-14 md:px-8 md:text-xl " +
          "lg:h-16 lg:px-10 lg:text-2xl " +
          "xl:h-20 xl:px-12 xl:text-3xl",
        
        icon: 
          "h-8 w-8 [&_svg]:size-3 " +
          "xs:h-9 xs:w-9 xs:[&_svg]:size-3.5 " +
          "sm:h-10 sm:w-10 sm:[&_svg]:size-4 " +
          "md:h-11 md:w-11 md:[&_svg]:size-5 " +
          "lg:h-12 lg:w-12 lg:[&_svg]:size-6",
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }