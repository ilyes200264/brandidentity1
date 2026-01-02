"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function FinalStatement() {
  return (
    <SectionContainer>
      <div className="flex flex-col items-center justify-center text-center space-y-12 max-w-4xl">
        <FadeIn>
          <h2
            className="text-5xl md:text-7xl font-bold text-foreground tracking-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            AL-AQD
          </h2>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p
            className="text-2xl md:text-4xl italic text-foreground"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Un cadre halal pour le mariage.
          </p>
        </FadeIn>

        <div className="text-xl md:text-2xl text-foreground/80 font-light leading-relaxed space-y-3">
          <FadeIn delay={0.5}>
            <p>Le nikah commence</p>
          </FadeIn>
          <FadeIn delay={0.7}>
            <p>quand l’intention est sincère</p>
          </FadeIn>
          <FadeIn delay={0.9}>
            <p>et que la responsabilité est respectée.</p>
          </FadeIn>
        </div>

        <FadeIn delay={1.4}>
          <p className="pt-16 opacity-40 text-sm font-mono text-muted-foreground">
            © AL-AQD 2026
          </p>
        </FadeIn>
      </div>
    </SectionContainer>
  );
}


