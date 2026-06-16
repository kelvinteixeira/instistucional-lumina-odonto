"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal to-navy px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-gold/20 blur-2xl" />

          <div className="relative">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Pronto para iluminar seu sorriso?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/80 sm:text-base">
              Agende sua avaliação gratuita e descubra o tratamento ideal para
              você.
            </p>
            <Button
              href={`https://wa.me/${siteConfig.whatsapp}?text=Olá! Gostaria de agendar uma avaliação.`}
              external
              variant="secondary"
              size="lg"
              className="mt-6 bg-white text-navy hover:bg-white/90"
            >
              Agendar avaliação gratuita
              <ArrowRight size={18} />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
