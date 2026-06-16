"use client";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { galleryPhotos } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Image from "next/image";

export function Gallery() {
  return (
    <section id="galeria" className="bg-surface py-20 sm:py-28">
      <Container>
        <AnimatedSection variants={fadeUp} className="mb-14">
          <SectionHeading
            eyebrow="Galeria"
            title="Conheça nossa clínica"
            description="Ambientes modernos, equipamentos de ponta e uma equipe dedicada ao seu bem-estar."
          />
        </AnimatedSection>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[220px]"
        >
          {galleryPhotos.map((photo, index) => (
            <motion.div
              key={photo.src}
              variants={fadeUp}
              className={cn(
                "group relative overflow-hidden rounded-2xl",
                photo.span,
              )}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={index < 2}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <p className="absolute bottom-0 left-0 right-0 translate-y-full p-4 text-sm font-medium text-white transition-transform duration-300 group-hover:translate-y-0">
                {photo.alt}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
