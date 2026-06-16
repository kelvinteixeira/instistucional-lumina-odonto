"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { slideInLeft, slideInRight } from "@/lib/animations";
import { siteConfig } from "@/lib/constants";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Atendimento personalizado para cada paciente",
  "Protocolos rigorosos de biossegurança",
  "Equipamentos de última geração",
  "Equipe multidisciplinar integrada",
];

export function About() {
  return (
    <section id="sobre" className="bg-surface py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection variants={slideInLeft}>
            <SectionHeading
              align="left"
              eyebrow="Sobre nós"
              title="Excelência odontológica com humanização"
              description={`Há mais de 15 anos, a ${siteConfig.name} se dedica a oferecer tratamentos de alta qualidade em um ambiente moderno e acolhedor.`}
            />

            <ul className="mt-8 space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="flex items-start gap-3 text-sm text-navy/80 sm:text-base"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-teal"
                  />
                  {item}
                </motion.li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection variants={slideInRight}>
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-teal/20 to-gold/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-teal/10 bg-white p-8 shadow-lg sm:p-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-light">
                  <span className="text-3xl">🦷</span>
                </div>
                <h3 className="text-xl font-bold text-navy">
                  Nossa missão
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  Proporcionar saúde bucal de excelência, devolvendo confiança e
                  bem-estar a cada paciente — porque um sorriso saudável
                  transforma vidas.
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-teal/10 pt-6">
                  <div className="flex -space-x-2">
                    {["DR", "CM", "AS", "LP"].map((initials) => (
                      <div
                        key={initials}
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-navy text-[10px] font-bold text-white"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted">
                    <span className="font-semibold text-navy">12 especialistas</span>{" "}
                    à sua disposição
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
