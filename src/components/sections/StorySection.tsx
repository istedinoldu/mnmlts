"use client";

import Image from "next/image";
import { STORY_SECTIONS } from "@/lib/constants";
import { imagePath } from "@/lib/basePath";

export function StorySection() {
  return (
    <section className="min-h-dvh section-padding overflow-x-safe">
      <div className="section-container" style={{ maxWidth: "56rem" }}>
        {STORY_SECTIONS.map((section, idx) => (
          <div key={section.title} className="mb-16 last:mb-0">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6 border-l-4 border-gradient-primary pl-4">
              {section.title}
            </h3>
            {section.title === "Bilimle Buluşan Lezzet: Kriyojenik Dokunuş" && (
              <div className="mt-6 mb-8 flex justify-center">
                <Image
                  src={imagePath("/images/inv-tec.png")}
                  alt="Kriyojenik teknoloji"
                  width={560}
                  height={320}
                  className="max-w-full h-auto rounded-xl shadow-lg"
                  loading="lazy"
                />
              </div>
            )}
            {section.title === "Global Miras, Yerel Heyecan" && (
              <div className="mt-6 mb-8 flex justify-center">
                <Image
                  src={imagePath("/images/mmworld-1024x586.png")}
                  alt="Dünya çapında minimelts"
                  width={560}
                  height={320}
                  className="max-w-full h-auto rounded-xl shadow-lg"
                  loading="lazy"
                />
              </div>
            )}
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              {section.content}
            </p>
            {section.benefits && (
              <ul className="mt-4 space-y-2 pl-6">
                {section.benefits.map((benefit, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-gradient-primary mt-1.5 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}