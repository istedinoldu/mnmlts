"use client";

import Link from "next/link";
import React from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: { name: string; href: string }[];
}

export function PageHeader({ title, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <section className="page-header-height page-header-padding relative overflow-hidden overflow-x-safe text-white bg-gradient-hero">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-400 blob-shape opacity-20 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-brand-melts-500 blob-shape-2 opacity-20 blur-[120px]" />
      </div>
      <div className="section-container page-header-flex h-full">
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-1">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg text-brand-mini-100 max-w-2xl mx-auto">{subtitle}</p>
          )}
        </div>
        <nav className="flex items-center gap-2 justify-center text-sm text-white/90 mb-2">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.name}>
              {idx > 0 && <span className="mx-1 text-white/60">/</span>}
              <Link
                href={crumb.href}
                className="hover:text-brand-mini-200 transition-colors text-white/80"
                aria-current={idx === breadcrumbs.length - 1 ? "page" : undefined}
              >
                {crumb.name}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>
    </section>
  );
}