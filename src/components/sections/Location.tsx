"use client";

import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, slideInLeft, slideInRight } from "@/lib/animations";
import { location, siteConfig } from "@/lib/constants";
import { Clock, MapPin, Navigation } from "lucide-react";

export function Location() {
  return (
    <section id="localizacao" className="py-20 sm:py-28">
      <Container>
        <AnimatedSection variants={fadeUp} className="mb-14">
          <SectionHeading
            eyebrow="Localização"
            title="Estamos na Av. Paulista"
            description="Fácil acesso por metrô, ônibus e estacionamentos nas proximidades."
          />
        </AnimatedSection>

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10">
          <AnimatedSection variants={slideInLeft} className="lg:col-span-2">
            <div className="space-y-4">
              <div className="rounded-2xl border border-teal/10 bg-surface p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                  <MapPin size={22} />
                </div>
                <h3 className="text-lg font-bold text-navy">Endereço</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}
                  <br />
                  CEP {siteConfig.address.zip}
                </p>
              </div>

              <div className="rounded-2xl border border-teal/10 bg-surface p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal">
                  <Clock size={22} />
                </div>
                <h3 className="text-lg font-bold text-navy">Horário</h3>
                <p className="mt-2 text-sm text-muted">{siteConfig.hours}</p>
              </div>

              <Button
                href={location.directionsUrl}
                external
                className="w-full"
                size="lg"
              >
                <Navigation size={18} />
                Como chegar
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection variants={slideInRight} className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-teal/10 shadow-lg">
              <iframe
                title={`Mapa — ${siteConfig.name}`}
                src={location.mapEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full sm:h-[400px] lg:h-[480px]"
              />
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
