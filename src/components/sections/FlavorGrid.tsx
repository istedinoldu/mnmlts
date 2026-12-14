"use client";

import Image from "next/image";
import { FLAVORS } from "@/lib/constants";

export function FlavorGrid() {
  return (
    <section className="min-h-dvh section-padding bg-flavor-gradient text-white overflow-x-safe">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Rengarenk Tatların Dünyası
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            On bir farklı tat, on bir farklı mutluluk. Her boncukta yeni bir
            deneyim sizi bekliyor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
          {FLAVORS.map((flavor) => (
            <article
              key={flavor.id}
              className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-white/20 transition-shadow hover:shadow-lg"
            >
              <div className="relative bg-white/5 aspect-square">
                <Image
                  src={flavor.image}
                  alt={flavor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover"
                  loading="lazy"
                />
                <div className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center ${flavor.color} shadow-lg`}>
                  <span className="text-[10px] font-bold text-white">{flavor.name.charAt(0)}</span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-medium text-white">{flavor.name}</h3>
                </div>
                <p className="mt-1 text-sm text-white/80">{flavor.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}