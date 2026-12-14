"use client";

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-background focus:text-foreground focus:border focus:border-ring focus:rounded-md focus:shadow-lg font-medium text-sm"
    >
      İçeriğe Geç
    </a>
  );
}