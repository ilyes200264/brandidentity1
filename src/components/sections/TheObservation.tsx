"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function TheObservation() {
  return (
    <SectionContainer>
      <div className="space-y-16 max-w-3xl">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-wide text-foreground mb-12" style={{ fontFamily: "var(--font-display), serif" }}>
            Le Monde Est Plein de Rencontres
          </h2>
        </FadeIn>

        <div className="space-y-8 text-2xl md:text-3xl font-light text-foreground/80 leading-relaxed">
          <FadeIn delay={0.2}>
            <p>Le monde ne manque pas de contacts.</p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <p className="text-foreground">
              Il manque d’<span className="text-sinntrag-red">intentions claires</span>.
            </p>
          </FadeIn>
          <div className="h-4" /> {/* Breathing space */}
          <FadeIn delay={0.8}>
            <p className="text-muted-foreground">
              La confusion n’est pas un problème de mots.
            </p>
          </FadeIn>
          <FadeIn delay={1.0}>
            <p className="text-sinntrag-red">C’est un problème de cadre.</p>
          </FadeIn>
          <div className="h-6" />
          <FadeIn delay={1.2}>
            <p className="text-muted-foreground">
              Quand le mariage devient un divertissement, le sens du nikah
              s’efface.
            </p>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
}
