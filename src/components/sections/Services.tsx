"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { services } from "@/lib/constants";
import { motion } from "framer-motion";
import {
  Baby,
  Heart,
  Shield,
  Smile,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<(typeof services)[number]["icon"], LucideIcon> = {
  sparkles: Sparkles,
  shield: Shield,
  smile: Smile,
  heart: Heart,
  zap: Zap,
  baby: Baby,
};

export function Services() {
  return (
    <section id="servicos" className="py-20 sm:py-28">
      <Container>
        <AnimatedSection variants={fadeUp} className="mb-14">
          <SectionHeading
            eyebrow="Serviços"
            title="Tratamentos completos para seu sorriso"
            description="Oferecemos uma gama completa de serviços odontológicos, do preventivo ao estético, com as melhores técnicas do mercado."
          />
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-2xl border border-teal/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-lg"
              >
                <div className="card-shine pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
