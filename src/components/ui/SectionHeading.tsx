"use client";

import React from "react";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${center ? "text-center" : ""}`}>
      {badge && (
        <span
          className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-4 ${
            light
              ? "bg-white/20 text-white"
              : "bg-primary-light text-primary"
          }`}
        >
          {badge}
        </span>
      )}
      <h2
        className={`font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-tight ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg max-w-2xl leading-relaxed ${
            center ? "mx-auto" : ""
          } ${light ? "text-white/80" : "text-muted"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
