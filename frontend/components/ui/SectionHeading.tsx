import React from "react";

interface SectionHeadingProps {
  subtitle: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({ subtitle, title, description, align = "center", className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${align === "center" ? "text-center mx-auto max-w-2xl" : ""} ${className}`}>
      <span className={`text-xs font-bold tracking-widest uppercase block mb-2 text-teal-600`}>
        {subtitle}
      </span>
      <h2 className="font-bold text-4xl md:text-5xl text-teal-950 leading-tight" style={{ fontFamily: "var(--font-display)" }}>
        {title}
      </h2>
      {description && (
        <p className={`text-teal-700/60 mt-3 ${align === "center" ? "mx-auto" : "max-w-md"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
