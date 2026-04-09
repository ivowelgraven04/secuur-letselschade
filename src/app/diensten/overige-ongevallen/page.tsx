"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  AlertTriangle,
  Phone,
  ArrowRight,
  ChevronRight,
  Shield,
  Scale,
  ClipboardCheck,
  FileSearch,
  MessageSquare,
  Calculator,
  HeartHandshake,
  CheckCircle2,
  Stethoscope,
  Dog,
  Dumbbell,
  ArrowDownToLine,
  Syringe,
  Eye,
  Banknote,
  Brain,
  Home,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const accidentCategories = [
  {
    icon: Syringe,
    title: "Medische fouten",
    description:
      "Een verkeerde diagnose, een fout tijdens een operatie of gebrekkige nazorg. Als een zorgverlener een beroepsfout maakt, kunt u recht hebben op schadevergoeding.",
    details: [
      "Foute diagnose of te late diagnose",
      "Fouten tijdens operaties of behandelingen",
      "Verkeerde medicatie of dosering",
      "Onvoldoende informatie over risico\u2019s (informed consent)",
    ],
  },
  {
    icon: Dumbbell,
    title: "Sportongevallen",
    description:
      "Letsel tijdens sport kan vergoed worden als een ander onrechtmatig of buitensporig heeft gehandeld, of als de sportaccommodatie onveilig was.",
    details: [
      "Grove overtreding door een tegenstander",
      "Onveilige sportaccommodatie of materiaal",
      "Gebrekkig toezicht door trainer of begeleider",
      "Ongeval bij een georganiseerd sportevenement",
    ],
  },
  {
    icon: Dog,
    title: "Hondenbeten",
    description:
      "De eigenaar van een hond is altijd risicoaansprakelijk voor het gedrag van het dier. Bij een hondenbeet kunt u de schade verhalen via de AVP van de eigenaar.",
    details: [
      "Risicoaansprakelijkheid van de eigenaar (art. 6:179 BW)",
      "Zowel fysiek letsel als psychisch trauma",
      "Littekens en cosmetische schade",
      "Kosten voor kleding en beschadigde eigendommen",
    ],
  },
  {
    icon: ArrowDownToLine,
    title: "Val-ongevallen",
    description:
      "Gevallen door een gladde vloer, slecht onderhouden stoep of gebrekkige trap? De eigenaar of beheerder kan aansprakelijk zijn voor uw letsel.",
    details: [
      "Gladde vloeren in winkels of openbare gebouwen",
      "Onveilige stoepen of trottoirs door de gemeente",
      "Gebrekkige trappen of ontbrekende leuningen",
      "Onvoldoende verlichting of waarschuwingsborden",
    ],
  },
];

const processSteps = [
  {
    icon: MessageSquare,
    title: "Gratis intakegesprek",
    description:
      "Wij luisteren naar uw verhaal en beoordelen de mogelijkheden van uw zaak.",
  },
  {
    icon: FileSearch,
    title: "Onderzoek & bewijs",
    description:
      "Alle relevante documenten, getuigenverklaringen en rapporten worden verzameld.",
  },
  {
    icon: Scale,
    title: "Aansprakelijkheid vaststellen",
    description:
      "Wij bepalen wie aansprakelijk is en stellen deze partij in gebreke.",
  },
  {
    icon: Calculator,
    title: "Schadebegroting",
    description:
      "Alle materiële en immateriële schadeposten worden nauwkeurig berekend.",
  },
  {
    icon: Shield,
    title: "Onderhandeling",
    description:
      "Wij voeren stevige onderhandelingen met de verzekeraar van de tegenpartij.",
  },
  {
    icon: HeartHandshake,
    title: "Uitbetaling & nazorg",
    description:
      "Na akkoord ontvangt u uw vergoeding. Wij blijven beschikbaar voor nazorg.",
  },
];

const compensationTypes = [
  { icon: Stethoscope, label: "Medische kosten en revalidatie" },
  { icon: Banknote, label: "Inkomstenderving en verlies verdienvermogen" },
  { icon: Brain, label: "Smartengeld voor pijn en leed" },
  { icon: Home, label: "Huishoudelijke hulp en aanpassingen" },
  { icon: Eye, label: "Cosmetische schade en littekens" },
  { icon: ClipboardCheck, label: "Buitengerechtelijke kosten" },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.23, 1, 0.32, 1] as [number, number, number, number],
    },
  }),
};

function SectionBadge({ text }: { text: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
    >
      {text}
    </motion.span>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
    >
      {children}
    </motion.h2>
  );
}

function SectionBar() {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function OverigeOngevallenPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-br from-secondary via-[#001040] to-primary pb-20 pt-16 sm:pb-24 sm:pt-20"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          {/* Breadcrumbs */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            aria-label="Breadcrumb"
            className="mb-8 flex items-center justify-center gap-1 text-sm text-white/50"
          >
            <Link href="/" className="transition-colors hover:text-white/80">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href="/#diensten"
              className="transition-colors hover:text-white/80"
            >
              Diensten
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/90">Overige Ongevallen</span>
          </motion.nav>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-sm"
          >
            <AlertTriangle className="h-4 w-4 text-primary-light" />
            <span className="text-sm font-medium text-white/80">
              Diverse letselschadezaken
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Overige <span className="text-gradient">Ongevallen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Letselschade ontstaat niet alleen in het verkeer of op het werk.
            Van medische fouten tot hondenbeten en sportongevallen &mdash;
            Secuur Letselschade helpt u bij iedere situatie.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <Link
              href="/contact"
              className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-heading text-base font-bold text-primary transition-all hover:bg-blue-50 hover:shadow-[0_0_40px_rgba(17,135,199,0.3)]"
            >
              Gratis Adviesgesprek
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:0852127508"
              className="magnetic-btn inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-heading text-base font-bold text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              085 212 7508
            </a>
          </motion.div>
        </div>
      </section>

      {/* ===== ACCIDENT CATEGORIES (expanded cards) ===== */}
      <section className="relative bg-light-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Soorten ongevallen" />
            <SectionHeading>Waar wij u mee helpen</SectionHeading>
            <SectionBar />
          </div>

          <div className="grid gap-10 lg:grid-cols-2">
            {accidentCategories.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="group overflow-hidden rounded-2xl border border-secondary/5 bg-white shadow-lg shadow-primary/5"
                >
                  {/* Header */}
                  <div className="flex items-center gap-4 border-b border-secondary/5 bg-gradient-to-r from-primary/5 to-transparent px-8 py-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-secondary">
                      {cat.title}
                    </h3>
                  </div>
                  {/* Body */}
                  <div className="p-8">
                    <p className="mb-6 text-secondary/70 leading-relaxed">
                      {cat.description}
                    </p>
                    <ul className="space-y-3">
                      {cat.details.map((detail, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <span className="text-sm text-secondary/80">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== COMPENSATION TYPES ===== */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Schadevergoeding" />
            <SectionHeading>Welke schadeposten vergoeden wij?</SectionHeading>
            <SectionBar />
          </div>

          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {compensationTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.label}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="flex items-center gap-4 rounded-xl border border-secondary/5 bg-light-bg p-6"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium text-secondary sm:text-base">
                    {type.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="relative overflow-hidden bg-secondary py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
            >
              Ons Proces
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl"
            >
              Hoe Secuur uw zaak behandelt
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
                >
                  <div
                    className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(17,135,199,0.15), rgba(61,165,222,0.1))",
                    }}
                  />
                  <span className="absolute right-4 top-4 font-heading text-4xl font-extrabold text-white/[0.04]">
                    0{i + 1}
                  </span>
                  <div className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="relative mb-2 font-heading text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="relative text-sm leading-relaxed text-white/60">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative py-24 sm:py-32">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#0e6fa8] to-secondary">
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative px-8 py-16 sm:px-16 sm:py-20">
              <div className="mx-auto max-w-2xl text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl"
                >
                  Letselschade opgelopen?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mx-auto mt-5 max-w-lg text-lg text-white/75"
                >
                  Ongeacht het type ongeval, Secuur Letselschade staat voor u
                  klaar. Neem vandaag nog contact op voor een gratis en
                  vrijblijvend adviesgesprek.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
                >
                  <Link
                    href="/contact"
                    className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-heading text-base font-bold text-primary transition-all hover:bg-blue-50 hover:shadow-[0_0_40px_rgba(17,135,199,0.3)]"
                  >
                    Neem Contact Op
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="tel:0852127508"
                    className="magnetic-btn inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-heading text-base font-bold text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4" />
                    085 212 7508
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
