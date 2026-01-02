"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function IntergenerationalResponsibility() {
  return (
    <SectionContainer>
      <div className="flex flex-col items-center text-center space-y-16 max-w-4xl">
        <FadeIn>
          <h2 className="text-sm md:text-base font-bold tracking-[0.3em] uppercase text-sinntrag-red mb-4">
            Avancer Avec l’Amanah
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-foreground" style={{ fontFamily: "var(--font-display), serif" }}>
            Porter l’Amanah <span className="text-sinntrag-red">Vers l’Avant</span>
          </h3>
        </FadeIn>

        <div className="space-y-8 text-2xl md:text-3xl font-light text-foreground/80">
          <FadeIn delay={0.3}>
            <p>Ce que l’on construit aujourd’hui soutient des foyers demain.</p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <p className="text-foreground">
              Le mariage ne concerne pas seulement deux personnes. Il construit
              une famille. Il renforce une communauté.
            </p>
          </FadeIn>

          <FadeIn delay={0.9}>
            <p className="text-muted-foreground">
              Le nikah est sérieux.{" "}
              <span className="text-sinntrag-red">Le cadre doit l’être aussi.</span>
            </p>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
}
