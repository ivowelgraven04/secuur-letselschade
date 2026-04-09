"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Car,
  Building2,
  Shield,
  AlertTriangle,
  ArrowRight,
  CheckCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";

const diensten = [
  {
    icon: Car,
    title: "Verkeersongevallen",
    href: "/diensten/verkeersongevallen",
    description:
      "Betrokken bij een verkeersongeval? Of het nu gaat om een auto-ongeluk, fietsongeluk of als voetganger — wij helpen u bij het claimen van uw volledige schadevergoeding.",
    items: [
      "Auto-ongevallen",
      "Fietsongevallen",
      "Voetgangersongevallen",
      "Motorongevallen",
    ],
  },
  {
    icon: Building2,
    title: "Bedrijfsongevallen",
    href: "/diensten/bedrijfsongevallen",
    description:
      "Letsel opgelopen op de werkvloer? Uw werkgever heeft een zorgplicht. Wij zorgen ervoor dat u de schadevergoeding krijgt waar u recht op heeft.",
    items: [
      "Bouwplaatsongevallen",
      "Machine-ongevallen",
      "Val-ongevallen op werk",
      "Blootstelling gevaarlijke stoffen",
    ],
  },
  {
    icon: Shield,
    title: "AVP",
    href: "/diensten/avp",
    description:
      "Schade door toedoen van een ander? Via de aansprakelijkheidsverzekering particulieren van de veroorzaker verhalen wij uw schade volledig.",
    items: [
      "Hondenbeten",
      "Schade door derden",
      "Uitglijden bij anderen thuis",
      "Schade door kinderen",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Overige ongevallen",
    href: "/diensten/overige-ongevallen",
    description:
      "Medische fouten, sportongevallen of andere situaties? Onze experts beoordelen elke zaak op zijn merites en zorgen voor de maximale vergoeding.",
    items: [
      "Medische fouten",
      "Sportongevallen",
      "Val-ongevallen",
      "Overige aansprakelijkheid",
    ],
  },
];

export default function DienstenPage() {
  const heroRef = useRef(null);
  const cardsRef = useRef(null);
  const cardsInView = useInView(cardsRef, { once: true, margin: "-80px" });

  return (
    <>
      {/* ── Hero ── */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-br from-[#001a33] via-[#001040] to-[#1187C7] py-20 sm:py-28"
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(17,135,199,0.3),transparent)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <nav className="mb-8 flex items-center gap-2 text-sm text-white/40">
            <Link href="/" className="transition-colors hover:text-white/70">
              Home
            </Link>
            <span>/</span>
            <span className="text-white/70">Letselschade</span>
          </nav>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="font-heading text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
          >
            Onze{" "}
            <span className="text-gradient">letselschade</span>{" "}
            expertise
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 max-w-2xl text-lg text-white/60"
          >
            Wij zijn gespecialiseerd in verschillende vormen van letselschade.
            Ontdek hieronder hoe wij u kunnen helpen bij uw specifieke situatie.
          </motion.p>
        </div>
      </section>

      {/* ── Diensten cards ── */}
      <section ref={cardsRef} className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          {/* Section header */}
          <div className="mb-16 text-center">
            <span className="inline-block rounded-full bg-[#f0f7fc] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1187C7]">
              Onze specialisaties
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold text-[#001a33] sm:text-4xl">
              Waar kunnen wij u mee helpen?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#001a33]/50">
              Selecteer het type letselschade dat op uw situatie van toepassing
              is voor meer informatie over hoe wij u kunnen bijstaan.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {diensten.map((dienst, i) => (
              <motion.div
                key={dienst.href}
                initial={{ opacity: 0, y: 30 }}
                animate={cardsInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: i * 0.1,
                  ease: [0.23, 1, 0.32, 1],
                }}
              >
                <Link
                  href={dienst.href}
                  className="group relative block overflow-hidden rounded-2xl border border-[#f0f7fc] bg-white p-8 transition-all duration-300 hover:border-[#1187C7]/20 hover:shadow-xl hover:shadow-[#1187C7]/[0.06]"
                >
                  {/* Icon */}
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f0f7fc] text-[#1187C7] transition-colors duration-300 group-hover:bg-[#1187C7] group-hover:text-white">
                    <dienst.icon className="h-6 w-6" />
                  </div>

                  {/* Title */}
                  <h3 className="mb-3 font-heading text-xl font-bold text-[#001a33] transition-colors group-hover:text-[#1187C7]">
                    {dienst.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-5 text-[15px] leading-relaxed text-[#001a33]/55">
                    {dienst.description}
                  </p>

                  {/* Items */}
                  <ul className="mb-6 grid grid-cols-2 gap-x-4 gap-y-2">
                    {dienst.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[13px] text-[#001a33]/50"
                      >
                        <CheckCircle className="h-3.5 w-3.5 flex-shrink-0 text-[#1187C7]/60" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* Link arrow */}
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-[#1187C7]">
                    Meer informatie
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="bg-[#f0f7fc] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { value: "100%", label: "Kosteloos voor u" },
              { value: "500+", label: "Zaken behandeld" },
              { value: "24u", label: "Reactietijd" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="font-heading text-3xl font-extrabold text-[#1187C7]">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-[#001a33]/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-heading text-3xl font-extrabold text-[#001a33]">
            Weet u niet zeker welk type van toepassing is?
          </h2>
          <p className="mt-4 text-[#001a33]/50">
            Geen zorgen. Neem contact met ons op en wij beoordelen uw situatie
            kosteloos. Wij vertellen u precies wat uw mogelijkheden zijn.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/contact"
              className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-[#1187C7] px-8 py-3.5 font-heading text-[15px] font-semibold text-white transition-all hover:bg-[#0a5f8f]"
            >
              Neem contact op
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:0852127508"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1187C7]/20 px-8 py-3.5 font-heading text-[15px] font-semibold text-[#1187C7] transition-all hover:border-[#1187C7]/40 hover:bg-[#f0f7fc]"
            >
              <Phone className="h-4 w-4" />
              085 212 7508
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
