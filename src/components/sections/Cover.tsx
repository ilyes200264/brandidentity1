"use client";

import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";
import { motion } from "framer-motion";
import Image from "next/image";

export function Cover() {
  const letters = "AL-AQD".split("");

  return (
    <SectionContainer>
      {/* Logo watermark (blended into background) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="relative w-[420px] h-[420px] md:w-[640px] md:h-[640px] opacity-[0.10] mix-blend-soft-light blur-[0.3px]"
          style={{
            maskImage:
              "radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 78%)",
            WebkitMaskImage:
              "radial-gradient(circle at center, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 55%, rgba(0,0,0,0) 78%)",
          }}
        >
          <Image
            src="/logo.png"
            alt=""
            aria-hidden="true"
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col items-center justify-center space-y-12">
        {/* Name and Slogan - Close together */}
        <div className="flex flex-col items-center text-center space-y-4">
          <FadeIn delay={0.2} duration={1.2}>
            <div className="flex space-x-2 md:space-x-8 overflow-hidden">
              {letters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                  className="text-5xl md:text-9xl font-bold text-foreground tracking-tighter"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={1.0} duration={1.0}>
            <p className="text-xl md:text-2xl font-light text-muted-foreground tracking-widest uppercase">
              Le nikah n’est pas une rencontre.{" "}
              <span className="text-sinntrag-red">C’est un engagement.</span>
            </p>
          </FadeIn>
        </div>

        {/* Etymology / Definition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left w-full max-w-4xl mt-20">
          <div className="space-y-6">
            <FadeIn delay={0.8} direction="none">
              <div className="border-l-4 border-sinntrag-red pl-6 py-2">
                <h3
                  className="text-3xl text-foreground font-bold mb-2"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  ʿAqd (العقد)
                </h3>
                <p className="text-lg text-muted-foreground">
                  Engagement. Pacte. Responsabilité.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="flex items-center justify-center md:justify-start">
            <FadeIn delay={1.4} className="text-center md:text-left">
              <p className="text-xl text-muted-foreground uppercase tracking-widest mb-4">
                <span className="text-sinntrag-red">Al-Aqd</span> signifie :
              </p>
              <p className="text-4xl text-foreground italic" style={{ fontFamily: "var(--font-display), serif" }}>
                Ce qui rend l’union valable et claire.
              </p>
              <p className="text-xl md:text-2xl text-muted-foreground mt-6 leading-relaxed">
                Un cadre halal où l’intention précède l’échange.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
