"use client";

import Image from "next/image";
import { BAYILIK_CONTENT } from "@/lib/constants";
import { imagePath } from "@/lib/basePath";

export function BayilikSection() {
  return (
    <section className="min-h-dvh section-padding relative overflow-hidden overflow-x-safe">
      <Image
        src={imagePath("/images/mmworld-1024x586.png")}
        alt="Dünya çapında minimelts"
        fill
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        priority
        sizes="100vw"
      />
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Dünyada / Franchise Bayilik
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            50 ülkede, 25 yılı aşkın deneyimle Mini Melts iş ortaklığı
            fırsatları.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <article className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-white/20 transition-shadow hover:shadow-lg">
            <div className="p-4">
              <h3 className="text-sm font-medium text-foreground mb-4">
                Global Miras
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                {BAYILIK_CONTENT.global}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {BAYILIK_CONTENT.stats.map((stat, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-gradient-primary text-white text-center">
                    <div className="text-2xl font-display font-bold">{stat.label}</div>
                    <div className="text-sm opacity-90">{stat.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-white/20 transition-shadow hover:shadow-lg">
            <div className="p-4">
              <h3 className="text-sm font-medium text-foreground mb-4">
                İş Ortaklığı Avantajları
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                {BAYILIK_CONTENT.advantages.map((adv, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-primary mt-1.5 flex-shrink-0" />
                    {adv}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <article className="group relative overflow-hidden rounded-xl bg-white/10 shadow-xs ring-1 ring-white/20 transition-shadow hover:shadow-lg">
          <div className="p-4">
            <h3 className="text-sm font-medium text-foreground mb-4">
              {BAYILIK_CONTENT.supportTitle}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {BAYILIK_CONTENT.supportIntro}
            </p>
            <ul className="grid md:grid-cols-2 gap-4 text-muted-foreground">
              {BAYILIK_CONTENT.support.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-secondary mt-1.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}