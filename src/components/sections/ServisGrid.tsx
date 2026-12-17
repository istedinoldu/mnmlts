"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVINGS } from "@/lib/constants";

export function ServisGrid() {
  const [wishlistedIds, setWishlistedIds] = useState<Set<string>>(new Set());
  const gridRef = useRef<HTMLDivElement>(null);

  const isWishlisted = (id: string) => wishlistedIds.has(id);

  const toggleWishlist = (id: string) => {
    setWishlistedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!gridRef.current) return;

      gsap.fromTo(
        gridRef.current.querySelectorAll("article"),
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-dvh section-padding bg-gradient-primary overflow-x-safe">
      <div className="section-container">
        <div className="text-center mb-16 text-white">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Sunum Şekilleri
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Farklı boyutlarda, farklı sunumlarda Mini Melts keyfi.
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVINGS.map((serving) => {
            const wishlisted = isWishlisted(serving.id);

            return (
              <article
                key={serving.id}
                className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-white/20 transition-shadow hover:shadow-lg has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-pink-400"
              >
                <div className="relative bg-white/5 aspect-square">
                  <Image
                    src={serving.image}
                    alt={serving.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    loading="lazy"
                  />
                  <p className="absolute start-3 top-3 rounded-full bg-pink-500 px-2.5 py-1 text-xs font-semibold text-white">
                    Yeni
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(serving.id)}
                    aria-pressed={wishlisted}
                    aria-label={
                      wishlisted
                        ? `${serving.name} wishlistten çıkarıldı`
                        : `${serving.name} wishliste eklendi`
                    }
                    className={`group/wish absolute end-3 top-3 z-10 rounded-full bg-white p-2 shadow-xs hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400 transition-colors ${
                      wishlisted ? "text-rose-600" : "text-gray-700"
                    }`}
                  >
                    <span className="sr-only">
                      {wishlisted
                        ? `${serving.name} wishlistten çıkarıldı`
                        : `${serving.name} wishliste eklendi`}
                    </span>
                    <svg
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className={`size-5 transition-colors ${
                        wishlisted ? "fill-rose-600 stroke-rose-600" : ""
                      }`}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                      />
                    </svg>
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-medium text-white">
                      <a
                        href="#"
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {serving.name}
                      </a>
                    </h3>
                    <p className="text-sm font-semibold text-white">
                      {serving.weight}
                    </p>
                  </div>
                  <p className="mt-1 text-sm text-white/80">
                    {serving.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}