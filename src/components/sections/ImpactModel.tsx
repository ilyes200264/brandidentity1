"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function ImpactModel() {
  const steps = [
    "Niyyah (intention)",
    "Compatibilité",
    "Validation (mahram)",
    "Encadrement & pudeur",
    "Nikah",
  ];

  return (
    <SectionContainer>
      <div className="flex flex-col items-center justify-center space-y-16">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-12" style={{ fontFamily: "var(--font-display), serif" }}>
            Le Flux <span className="text-sinntrag-red">(Stack Vertical)</span>
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center space-y-6">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center">
              <FadeIn delay={0.2 + index * 0.2} direction="up">
                <div className="text-2xl md:text-4xl font-light text-foreground border border-border px-8 py-4 rounded-sm bg-card/30 min-w-[300px] text-center">
                  {step}
                </div>
              </FadeIn>

              {index < steps.length - 1 && (
                <FadeIn delay={0.3 + index * 0.2} direction="none">
                  <div className="h-8 w-px bg-sinntrag-red my-2" />
                  <div className="text-sinntrag-red text-xl font-bold">↓</div>
                </FadeIn>
              )}
            </div>
          ))}
        </div>

        <FadeIn delay={1.4} className="pt-6 text-center text-2xl md:text-3xl text-foreground/80 font-light">
          <p>Pas de raccourcis. Pas de contournement.</p>
        </FadeIn>
      </div>
    </SectionContainer>
  );
}
