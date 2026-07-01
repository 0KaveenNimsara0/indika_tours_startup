import React from "react";
import Link from "next/link";
import { CORAL, CORAL_DARK } from "../icons";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export default function Button({ href, variant = "primary", children, className = "", ...props }: ButtonProps) {
  const baseStyle = "inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full text-sm transition-all duration-200 hover:scale-105";
  
  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    
    if (variant === "primary") {
      const cls = `${baseStyle} text-white ${className}`;
      const style = { backgroundColor: CORAL };
      const onEnter = (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.backgroundColor = CORAL_DARK);
      const onLeave = (e: React.MouseEvent<HTMLElement>) => (e.currentTarget.style.backgroundColor = CORAL);

      if (isExternal) {
        return <a href={href} className={cls} style={style} onMouseEnter={onEnter} onMouseLeave={onLeave}>{children}</a>;
      }
      return <Link href={href} className={cls} style={style} onMouseEnter={onEnter} onMouseLeave={onLeave}>{children}</Link>;
    }
    
    const cls2 = `${baseStyle} text-white border border-white/30 hover:bg-white/10 backdrop-blur-sm ${className}`;
    if (isExternal) {
      return <a href={href} className={cls2}>{children}</a>;
    }
    return <Link href={href} className={cls2}>{children}</Link>;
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
