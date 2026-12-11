"use client";

import { BAYILIK_CONTENT } from "@/lib/constants";

export function BayilikSection() {
  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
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
          <div className="rounded-3xl p-8 bg-white shadow-sm border border-border/50">
            <h3 className="font-display text-xl font-bold text-foreground mb-4">
              Global Miras
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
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

          <div className="rounded-3xl p-8 bg-white shadow-sm border border-border/50">
            <h3 className="font-display text-xl font-bold text-foreground mb-4">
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
        </div>

        <div className="rounded-3xl p-8 bg-white shadow-sm border border-border/50">
          <h3 className="font-display text-xl font-bold text-foreground mb-4">
            {BAYILIK_CONTENT.supportTitle}
          </h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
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
      </div>
    </section>
  );
}