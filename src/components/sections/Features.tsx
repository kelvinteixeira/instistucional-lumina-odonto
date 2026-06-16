"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { features } from "@/lib/constants";
import { motion } from "framer-motion";

export function Features() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(38,181,169,0.15),_transparent_60%)]" />

      <Container className="relative">
        <AnimatedSection variants={fadeUp} className="mb-14">
          <SectionHeading
            eyebrow="Diferenciais"
            title="Por que escolher a Lumina?"
            description="Combinamos expertise clínica, tecnologia e um cuidado genuíno com cada paciente."
            className="[&_h2]:text-white [&_p]:text-white/70 [&_span]:text-gold"
          />
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              variants={fadeUp}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:border-teal/40 hover:bg-white/10 sm:p-8"
            >
              <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-teal/20 text-sm font-bold text-teal">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-bold text-white">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
