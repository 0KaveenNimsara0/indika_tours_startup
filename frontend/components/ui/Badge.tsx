import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export default function Badge({ children, color, className = "" }: BadgeProps) {
  return (
    <span 
      className={`text-white text-xs font-bold px-3 py-1.5 rounded-full ${className}`} 
      style={{ backgroundColor: color || "#0D6E6E" }}
    >
      {children}
    </span>
  );
}
