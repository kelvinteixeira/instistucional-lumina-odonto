"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { siteConfig, stats } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pt-44"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/20 bg-teal-light/60 px-4 py-1.5 text-sm font-medium text-teal-dark">
            <Sparkles size={14} className="text-gold" />
            {siteConfig.tagline}
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl"
          >
            Seu sorriso merece{" "}
            <span className="gradient-text">brilhar</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Na {siteConfig.name}, unimos tecnologia de ponta, equipe
            especializada e um ambiente acolhedor para transformar sua saúde
            bucal.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button
              href={`https://wa.me/${siteConfig.whatsapp}?text=Olá! Gostaria de agendar uma consulta.`}
              external
              size="lg"
            >
              Agendar consulta
              <ArrowRight size={18} />
            </Button>
            <Button href="#servicos" variant="outline" size="lg">
              Conhecer serviços
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-teal/10 bg-white/80 p-4 text-center shadow-sm backdrop-blur-sm transition-shadow hover:shadow-md sm:p-5"
            >
              <p className="text-2xl font-bold text-teal sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
