"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function HumanDimension() {
  return (
    <SectionContainer className="bg-card/40">
      {" "}
      {/* Very subtle lighten from pure black if global is black */}
      <div className="flex flex-col items-start justify-center max-w-5xl space-y-16">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground" style={{ fontFamily: "var(--font-display), serif" }}>
            L’Engagement Ne S’Arrête Pas <br /> à un Match.
          </h2>
        </FadeIn>

        <div className="text-xl md:text-3xl text-muted-foreground font-light space-y-10 leading-relaxed max-w-3xl">
          <FadeIn delay={0.2} direction="up">
            <p>
              Un match n’est pas un objectif.{" "}
              <span className="text-sinntrag-red">C’est un filtre.</span>
            </p>
          </FadeIn>

          <FadeIn delay={0.4} direction="up">
            <p className="text-foreground border-l-4 border-sinntrag-red pl-6">
              Ce qui compte après le consentement : Validation. Encadrement.
              Protection. Responsabilité.
            </p>
          </FadeIn>

          <FadeIn delay={0.6} direction="up">
            <p>
              Sans cadre, l’échange est bloqué.{" "}
              <span className="text-sinntrag-red">Sans validation, rien ne commence.</span>
            </p>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
}
