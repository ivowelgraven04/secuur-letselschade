"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Building2,
  HardHat,
  Flame,
  Zap,
  Truck,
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
  Banknote,
  Brain,
  Stethoscope,
  Briefcase,
  AlertTriangle,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const workplaceAccidentTypes = [
  {
    icon: HardHat,
    title: "Bouwplaatsongevallen",
    description:
      "Vallen van hoogte, vallende objecten of instortingen op de bouwplaats. Uw werkgever moet zorgen voor veilige werkomstandigheden.",
  },
  {
    icon: Truck,
    title: "Ongevallen met machines",
    description:
      "Letsel door defecte of onveilige machines en gereedschap. Onvoldoende instructie of onderhoud maakt uw werkgever aansprakelijk.",
  },
  {
    icon: Flame,
    title: "Brand- en explosie-ongevallen",
    description:
      "Brandwonden of letsel door onveilige opslag van gevaarlijke stoffen of gebrekkige brandpreventie op de werkplek.",
  },
  {
    icon: Zap,
    title: "Uitglijden en struikelen",
    description:
      "Gladde vloeren, losse kabels of slechte verlichting. De meest voorkomende bedrijfsongevallen met soms ernstig letsel.",
  },
];

const employeeRights = [
  "Uw werkgever is verplicht een veilige werkomgeving te bieden",
  "Bij een bedrijfsongeval moet uw werkgever bewijzen dat hij alles heeft gedaan om het te voorkomen",
  "U heeft recht op volledige schadevergoeding, ook als u een tijdelijk contract heeft",
  "Uw werkgever mag u niet ontslaan vanwege een letselschadeclaim",
  "U hoeft de kosten van een letselschadespecialist niet zelf te betalen",
  "Ook bij uitzendwerk of als ZZP-er kunt u mogelijk een claim indienen",
];

const processSteps = [
  {
    icon: MessageSquare,
    title: "Gratis intakegesprek",
    description:
      "Wij bespreken uw situatie en beoordelen de haalbaarheid van uw claim.",
  },
  {
    icon: FileSearch,
    title: "Bewijs verzamelen",
    description:
      "Getuigenverklaringen, arbeidsinspectierapporten en medische documenten.",
  },
  {
    icon: Scale,
    title: "Aansprakelijkheid vaststellen",
    description:
      "Wij stellen vast dat uw werkgever niet heeft voldaan aan zijn zorgplicht.",
  },
  {
    icon: Calculator,
    title: "Schade berekenen",
    description:
      "Alle schadeposten worden zorgvuldig in kaart gebracht en becijferd.",
  },
  {
    icon: Shield,
    title: "Onderhandelen met verzekeraar",
    description:
      "Wij voeren de onderhandeling met de aansprakelijkheidsverzekeraar van uw werkgever.",
  },
  {
    icon: HeartHandshake,
    title: "Uitbetaling",
    description:
      "Na akkoord ontvangt u uw volledige schadevergoeding.",
  },
];

const compensationItems = [
  { icon: Stethoscope, label: "Medische kosten en revalidatie" },
  { icon: Banknote, label: "Inkomstenderving en verlies verdienvermogen" },
  { icon: Brain, label: "Smartengeld voor pijn en leed" },
  { icon: Briefcase, label: "Kosten voor omscholing of re-integratie" },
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

export default function BedrijfsongevallenPage() {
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
            <span className="text-white/90">Bedrijfsongevallen</span>
          </motion.nav>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-sm"
          >
            <Building2 className="h-4 w-4 text-primary-light" />
            <span className="text-sm font-medium text-white/80">
              Letselschade op de werkvloer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Bedrijfs
            <span className="text-gradient">ongevallen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Letsel opgelopen op de werkvloer? Uw werkgever heeft een
            zorgplicht. Secuur Letselschade helpt u bij het claimen van de
            schadevergoeding waar u recht op heeft.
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

      {/* ===== WERKGEVERSAANSPRAKELIJKHEID ===== */}
      <section className="relative bg-light-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <SectionBadge text="Werkgeversaansprakelijkheid" />
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl"
              >
                Uw werkgever is verantwoordelijk
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 text-secondary/70 leading-relaxed"
              >
                Op basis van artikel 7:658 BW is uw werkgever verplicht te
                zorgen voor een veilige werkplek. Doet hij dit niet, dan is hij
                aansprakelijk voor uw schade. De bewijslast ligt bij de
                werkgever: hij moet aantonen dat hij er alles aan heeft gedaan
                om het ongeval te voorkomen.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-4 text-secondary/70 leading-relaxed"
              >
                Dit geldt ook voor uitzendkrachten, stagiaires en vrijwilligers
                die werkzaamheden verrichten. Secuur Letselschade kent de wet en
                weet precies hoe uw werkgever aansprakelijk gesteld kan worden.
              </motion.p>
            </div>

            {/* Key info card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="overflow-hidden rounded-2xl border border-secondary/5 bg-white shadow-xl shadow-primary/5"
            >
              <div className="bg-gradient-to-r from-primary to-primary-dark px-8 py-5">
                <h3 className="flex items-center gap-3 font-heading text-lg font-bold text-white">
                  <AlertTriangle className="h-5 w-5 text-primary-light" />
                  Wist u dat?
                </h3>
              </div>
              <div className="space-y-4 p-8">
                {[
                  "De werkgever heeft een omgekeerde bewijslast",
                  "Ruim 80% van de bedrijfsongevallen is te voorkomen",
                  "Ook psychisch letsel door werkdruk kan vergoed worden",
                  "Een RI&E (risico-inventarisatie) is wettelijk verplicht",
                ].map((fact, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <p className="text-sm text-secondary/80 sm:text-base">
                      {fact}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== ACCIDENT TYPES ===== */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Soorten bedrijfsongevallen" />
            <SectionHeading>Veelvoorkomende bedrijfsongevallen</SectionHeading>
            <SectionBar />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {workplaceAccidentTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="group relative overflow-hidden rounded-2xl border border-secondary/5 bg-light-bg p-8 shadow-lg shadow-primary/5 transition-shadow hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-bold text-secondary">
                    {type.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary/60">
                    {type.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== EMPLOYEE RIGHTS ===== */}
      <section className="relative bg-light-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Uw rechten" />
            <SectionHeading>Uw rechten als werknemer</SectionHeading>
            <SectionBar />
          </div>

          <div className="mx-auto max-w-3xl space-y-4">
            {employeeRights.map((right, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                className="flex items-start gap-4 rounded-xl border border-secondary/5 bg-white p-5 shadow-sm"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm leading-relaxed text-secondary/80 sm:text-base">
                  {right}
                </p>
              </motion.div>
            ))}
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
              Hoe wij uw zaak behandelen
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

      {/* ===== COMPENSATION OVERVIEW ===== */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Schadevergoeding" />
            <SectionHeading>Waar kunt u aanspraak op maken?</SectionHeading>
            <SectionBar />
          </div>

          <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
            {compensationItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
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
                    {item.label}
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
                  Ongeval op het werk gehad?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mx-auto mt-5 max-w-lg text-lg text-white/75"
                >
                  Uw werkgever is aansprakelijk voor een onveilige werkplek.
                  Laat ons kosteloos uw zaak beoordelen en neem vandaag nog
                  contact op.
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
