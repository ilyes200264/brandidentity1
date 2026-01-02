"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function Philosophy() {
  return (
    <SectionContainer>
      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8 flex flex-col justify-center space-y-12 text-left">
          <FadeIn>
            <h2 className="text-5xl md:text-7xl font-bold text-foreground leading-tight" style={{ fontFamily: "var(--font-display), serif" }}>
              La Responsabilité A du <span className="text-sinntrag-red">Poids</span>.
            </h2>
          </FadeIn>

          <div className="space-y-8 text-2xl md:text-4xl font-light text-foreground/80">
            <FadeIn delay={0.3}>
              <p>
                Ce qui est permis au départ définit ce qui arrivera ensuite.
              </p>
            </FadeIn>

            <FadeIn delay={0.6}>
              <p>
                Le halal n’est pas un sentiment.{" "}
                <span className="text-sinntrag-red">C’est une structure.</span>
              </p>
            </FadeIn>

            <FadeIn delay={0.9}>
              <p className="pt-8 text-foreground">
                Ce qui protège l’union, commence avant l’attachement.
              </p>
            </FadeIn>
          </div>
        </div>

        {/* Negative space on the right (implicit) */}
      </div>
    </SectionContainer>
  );
}
