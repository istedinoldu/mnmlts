"use client";

import { motion } from "framer-motion";
import { Snowflake, Zap, Leaf, Droplets } from "lucide-react";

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
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="min-h-dvh section-padding relative overflow-hidden overflow-x-safe bg-gradient-to-b from-white via-brand-melts-50 to-brand-melts-100"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-brand-melts-200/30 rounded-full blur-[140px]" />
      </div>

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Bilimle Buluşan Lezzet
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kriyojenik dokunuş sayesinde her boncukta yoğun aroma ve ferahlatıcı
            doku.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {techFeatures.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="rounded-3xl p-8 bg-white/80 backdrop-blur-sm border border-white/50 shadow-sm text-center transition-all hover:shadow-lg"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
