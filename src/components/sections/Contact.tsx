"use client";

import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, slideInLeft, slideInRight } from "@/lib/animations";
import { siteConfig } from "@/lib/constants";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="contato" className="bg-surface py-20 sm:py-28">
      <Container>
        <AnimatedSection variants={fadeUp} className="mb-14">
          <SectionHeading
            eyebrow="Contato"
            title="Agende sua consulta"
            description="Entre em contato conosco. Responderemos o mais breve possível."
          />
        </AnimatedSection>

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-12">
          <AnimatedSection variants={slideInLeft} className="lg:col-span-2">
            <div className="space-y-5">
              {[
                {
                  icon: MapPin,
                  label: "Endereço",
                  value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
                },
                {
                  icon: Phone,
                  label: "Telefone",
                  value: siteConfig.phone,
                  href: `tel:${siteConfig.phone}`,
                },
                {
                  icon: Mail,
                  label: "E-mail",
                  value: siteConfig.email,
                  href: `mailto:${siteConfig.email}`,
                },
                {
                  icon: Clock,
                  label: "Horário",
                  value: siteConfig.hours,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-xl border border-teal/10 bg-white p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-light text-teal">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 text-sm font-medium text-navy hover:text-teal"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-navy">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              <Button
                href={`https://wa.me/${siteConfig.whatsapp}?text=Olá! Gostaria de agendar uma consulta.`}
                external
                className="w-full"
              >
                Falar no WhatsApp
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection variants={slideInRight} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-teal/10 bg-white p-6 shadow-sm sm:p-8"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-light text-2xl">
                    ✓
                  </div>
                  <h3 className="text-xl font-bold text-navy">
                    Mensagem enviada!
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Entraremos em contato em breve.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-navy"
                      >
                        Nome
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="Seu nome"
                        className="w-full rounded-xl border border-teal/15 bg-surface px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-navy"
                      >
                        Telefone
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="(11) 99999-9999"
                        className="w-full rounded-xl border border-teal/15 bg-surface px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/20"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="seu@email.com"
                      className="w-full rounded-xl border border-teal/15 bg-surface px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/20"
                    />
                  </div>
                  <div className="mt-4">
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-navy"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Como podemos ajudar?"
                      className="w-full resize-none rounded-xl border border-teal/15 bg-surface px-4 py-3 text-sm text-navy outline-none transition-colors placeholder:text-muted/60 focus:border-teal focus:ring-2 focus:ring-teal/20"
                    />
                  </div>
                  <Button type="submit" className="mt-6 w-full" size="lg">
                    Enviar mensagem
                    <Send size={16} />
                  </Button>
                </>
              )}
            </form>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}
