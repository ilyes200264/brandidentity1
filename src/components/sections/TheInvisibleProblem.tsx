"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function TheInvisibleProblem() {
  return (
    <SectionContainer>
      <div className="space-y-12 max-w-4xl text-left w-full">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8" style={{ fontFamily: "var(--font-display), serif" }}>
            Quand le Cadre Disparaît,{" "}
            <span className="text-sinntrag-red">les Conséquences Commencent</span>
          </h2>
        </FadeIn>

        <FadeIn
          delay={0.2}
          className="text-2xl md:text-3xl font-light text-foreground/80 leading-relaxed"
        >
          <p className="mb-8">Chaque jour, des échanges naissent sans responsabilité.</p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xl md:text-2xl text-muted-foreground font-medium">
          {[
            "Sans protection.",
            "Sans limites.",
            "La pudeur (haya) recule.",
            "La confiance s’abîme.",
          ].map((item, i) => (
            <FadeIn key={i} delay={0.4 + i * 0.15}>
              <span className="block border-l-2 border-sinntrag-red pl-4">
                {item}
              </span>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={1.2} className="mt-12 text-3xl font-normal text-foreground">
          <p>
            Les intentions se mélangent.{" "}
            <span className="italic text-sinntrag-red">
              Quand le halal n’est plus structuré, les conséquences sont réelles.
            </span>
          </p>
        </FadeIn>
      </div>
    </SectionContainer>
  );
}
