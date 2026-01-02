"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function Positioning() {
  return (
    <SectionContainer>
      <div className="flex flex-col items-start justify-center max-w-4xl space-y-12">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-8" style={{ fontFamily: "var(--font-display), serif" }}>
            Pas une Plateforme <br />
            <span className="text-sinntrag-red">Un Cadre Halal.</span>
          </h2>
        </FadeIn>

        <div className="space-y-4 text-xl md:text-3xl text-muted-foreground font-light">
          <FadeIn delay={0.4}>
            <p>
              Pas du Dating. Pas un Réseau Social.{" "}
              <span className="text-sinntrag-red">Un Cadre Halal.</span>
            </p>
          </FadeIn>

          <FadeIn delay={0.6}>
            <p>
              <span className="text-foreground">AL-AQD</span> n’est pas là pour divertir.
              Il est là pour protéger.
            </p>
          </FadeIn>

          <FadeIn delay={0.8}>
            <p>
              Il ne pousse pas à l’attachement. Il structure le chemin vers le nikah.
            </p>
          </FadeIn>
        </div>

        <div className="pt-12">
          <FadeIn delay={1.5} duration={1.5}>
            <p className="text-3xl md:text-5xl italic text-foreground leading-tight" style={{ fontFamily: "var(--font-display), serif" }}>
              Un cadre pour{" "}
              <span className="text-sinntrag-red">protéger</span> — pas pour divertir.
            </p>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
}
