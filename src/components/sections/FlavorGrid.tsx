"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FLAVORS } from "@/lib/constants";

export function FlavorGrid() {
  return (
    <section className="py-24 px-6 bg-background/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Rengarenk Tatların Dünyası
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            On bir farklı tat, on bir farklı mutluluk. Her boncukta yeni bir
            deneyim sizi bekliyor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {FLAVORS.map((flavor) => (
            <motion.div
              key={flavor.id}
              whileHover={{ y: -8 }}
              className="group relative rounded-3xl overflow-hidden border border-border/50 bg-white shadow-sm transition-all hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={flavor.image}
                  alt={flavor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className={`absolute top-3 left-3 w-10 h-10 rounded-full flex items-center justify-center ${flavor.color} shadow-lg`}>
                  <span className="text-[10px] font-bold text-white">{flavor.name.charAt(0)}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-lg text-foreground mb-1">
                  {flavor.name}
                </h3>
                <p className="text-sm text-muted-foreground">{flavor.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}