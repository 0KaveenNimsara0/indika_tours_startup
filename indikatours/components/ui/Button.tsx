import React from "react";
import { CORAL, CORAL_DARK } from "../icons";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export default function Button({ href, variant = "primary", children, className = "", ...props }: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105";
  
  if (href) {
    if (variant === "primary") {
      return (
        <a href={href} className={`${baseStyle} text-white ${className}`} style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)}>
          {children}
        </a>
      );
    }
    return (
      <a href={href} className={`${baseStyle} text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm ${className}`}>
        {children}
      </a>
    );
  }

  if (variant === "primary") {
    return (
      <button className={`${baseStyle} text-white ${className}`} style={{ backgroundColor: CORAL }} onMouseEnter={e => (e.currentTarget.style.backgroundColor = CORAL_DARK)} onMouseLeave={e => (e.currentTarget.style.backgroundColor = CORAL)} {...props}>
        {children}
      </button>
    );
  }

  return (
    <button className={`${baseStyle} text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm ${className}`} {...props}>
      {children}
    </button>
  );
}
