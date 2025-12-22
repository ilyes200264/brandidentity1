"use client";

import { useState } from "react";
import { SectionContainer } from "../ui/SectionContainer";
import { FadeIn } from "../ui/FadeIn";
import { motion } from "framer-motion";

export function Cover() {
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const letters = "SINNTRAG".split("");

  return (
    <SectionContainer>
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
                  className="text-5xl md:text-9xl font-bold text-white tracking-tighter"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={1.0} duration={1.0}>
            <p className="text-xl md:text-2xl font-light text-neutral-400 tracking-widest uppercase">
              Carrying <span className="text-sinntrag-red">meaning</span>. Creating <span className="text-sinntrag-red">impact</span>.
            </p>
          </FadeIn>
        </div>

        {/* Etymology / Definition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left w-full max-w-4xl mt-20">
          <div className="space-y-6">
            <FadeIn delay={0.8} direction="none">
              <div className="border-l-4 border-sinntrag-red pl-6 py-2">
                <motion.h3
                  className="text-3xl text-white font-bold mb-2 cursor-pointer"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                  onMouseEnter={() => setHoveredWord("sinn")}
                  onMouseLeave={() => setHoveredWord(null)}
                  whileHover={{ color: "#b91c1c" }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  Sinn
                </motion.h3>
                <p className="text-lg text-neutral-400">
                  Meaning, sense, understanding
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={1.0} direction="none">
              <div className="border-l-4 border-sinntrag-red/40 pl-6 py-2">
                <motion.h3
                  className="text-3xl text-white font-bold mb-2 cursor-pointer"
                  style={{ fontFamily: "var(--font-playfair), serif" }}
                  onMouseEnter={() => setHoveredWord("trag")}
                  onMouseLeave={() => setHoveredWord(null)}
                  whileHover={{ color: "#b91c1c" }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  Trag(en)
                </motion.h3>
                <p className="text-lg text-neutral-400">
                  To <span className="text-sinntrag-red/80">carry</span>, to support, to transmit
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="flex items-center justify-center md:justify-start">
            <FadeIn delay={1.4} className="text-center md:text-left">
              <p className="text-xl text-neutral-500 uppercase tracking-widest mb-4">
                <span className="text-sinntrag-red">Sinntrag</span> means:
              </p>
              <p className="text-4xl text-white italic" style={{ fontFamily: "var(--font-playfair), serif" }}>
                &quot;That which{" "}
                <motion.span
                  className="inline-block"
                  animate={{
                    color:
                      hoveredWord === "trag"
                        ? "#b91c1c"
                        : hoveredWord === "sinn"
                        ? "#ffffff"
                        : "#ffffff",
                    fontWeight: hoveredWord === "trag" ? 600 : 400,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  carries
                </motion.span>{" "}
                <motion.span
                  className="inline-block"
                  animate={{
                    color:
                      hoveredWord === "sinn"
                        ? "#b91c1c"
                        : hoveredWord === "trag"
                        ? "#ffffff"
                        : "#ffffff",
                    fontWeight: hoveredWord === "sinn" ? 600 : 400,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  meaning
                </motion.span>
                .&quot;
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
