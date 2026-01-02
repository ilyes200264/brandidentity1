"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";

export function ThePostulate() {
  return (
    <SectionContainer>
      <div className="flex flex-col items-center justify-center text-center space-y-12 max-w-5xl">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground tracking-widest uppercase mb-12" style={{ fontFamily: "var(--font-display), serif" }}>
            Ce n’est pas du dating
          </h2>
        </FadeIn>

        <div className="text-2xl md:text-4xl font-light leading-relaxed text-foreground/80">
          <FadeIn delay={0.3}>
            <p className="mb-4 text-foreground" style={{ fontFamily: "var(--font-display), serif" }}>
              Le Nikah N’est Pas une Conversation
            </p>
          </FadeIn>

          <FadeIn delay={0.8} duration={1}>
            <div className="space-y-4">
              <p>Le nikah n’est pas une discussion sans fin.</p>
              <p>Ce n’est pas du “matching” pour exister.</p>
              <p>Ce n’est pas du contenu.</p>
              <div className="h-6" />
              <p className="text-foreground">
                C’est une intention, un cadre, et une{" "}
                <span className="font-semibold text-sinntrag-red">
                  amanah (responsabilité)
                </span>{" "}
                dès le début.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </SectionContainer>
  );
}
