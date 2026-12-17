"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Snowflake, Zap, Leaf, Droplets } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const techFeatures = [
  {
    icon: Snowflake,
    title: "-197C Sıvı Nitrojen",
    description:
      "Kriyojenik dondurma teknolojisi ile çok düşük sıcaklıklarda hızla dondurulur.",
  },
  {
    icon: Zap,
    title: "Patentli Teknoloji",
    description:
      "rünün arkasındaki yenilikçi teknoloji, yüksek kalitenin garantisidir.",
  },
  {
    icon: Leaf,
    title: "Doğal çerik",
    description:
      "Yapay koruyucu madde yok, genetiği değiştirilmiş içerik maddesi yok.",
  },
  {
    icon: Droplets,
    title: "Doğal Renkler",
    description:
      "Muhteşem renkler yalnızca doğal gıda boyalarının kullanımından gelir.",
  },
];

export function TechSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        sectionRef.current.querySelectorAll(".tech-card"),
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
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-dvh section-padding relative overflow-hidden overflow-x-safe bg-gradient-to-b from-white via-brand-melts-50 to-brand-melts-100"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-brand-melts-200/30 rounded-full blur-[140px]" />
      </div>

      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bilimle Buluşan Lezzet
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kriyojenik dokunuş sayesinde her boncukta yoğun aroma ve ferahlatıcı
            doku.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techFeatures.map((feature, idx) => (
            <div
              key={feature.title}
              className="tech-card rounded-3xl p-8 bg-white/80 backdrop-blur-sm border border-white/50 shadow-sm text-center transition-all hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto mb-6 shadow-lg shadow-brand-mini-600/30">
                <feature.icon size={32} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
