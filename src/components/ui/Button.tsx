"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-xl font-display font-semibold transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary:
        "bg-gradient-primary text-white shadow-lg shadow-brand-mini-600/20 hover:shadow-brand-mini-600/40 hover:-translate-y-1 active:scale-95",
      secondary:
        "bg-gradient-secondary text-white shadow-lg shadow-brand-melts-500/20 hover:shadow-brand-melts-500/40 hover:-translate-y-1 active:scale-95",
      outline:
        "border-2 border-primary/30 bg-transparent text-primary hover:bg-primary hover:text-primary-foreground active:scale-95",
      ghost:
        "bg-transparent text-foreground hover:bg-accent active:scale-95",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };