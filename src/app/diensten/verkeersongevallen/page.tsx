"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Car,
  Bike,
  Footprints,
  AlertTriangle,
  Phone,
  ArrowRight,
  ChevronRight,
  Shield,
  ClipboardCheck,
  FileSearch,
  MessageSquare,
  Calculator,
  HeartHandshake,
  CheckCircle2,
  Banknote,
  Brain,
  Stethoscope,
  Home,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const accidentTypes = [
  {
    icon: Car,
    title: "Auto-ongevallen",
    description:
      "Van kop-staartbotsingen tot ernstige aanrijdingen. Wij claimen uw schade bij de aansprakelijke partij of diens verzekeraar.",
  },
  {
    icon: Bike,
    title: "Fietsongevallen",
    description:
      "Fietsers zijn kwetsbaar in het verkeer. Of u nu door een auto bent aangereden of door een onveilige weg bent gevallen, wij helpen u.",
  },
  {
    icon: Footprints,
    title: "Voetgangersongevallen",
    description:
      "Als voetganger aangereden op een oversteekplaats of stoep? U heeft recht op een volledige schadevergoeding.",
  },
  {
    icon: AlertTriangle,
    title: "Motorongevallen",
    description:
      "Motorrijders lopen vaak ernstig letsel op. Wij zorgen ervoor dat alle schadeposten volledig worden vergoed.",
  },
];

const afterAccidentSteps = [
  "Bel 112 bij ernstig letsel en zorg voor uw veiligheid",
  "Documenteer de situatie met foto\u2019s en getuigenverklaringen",
  "Laat uw letsel vastleggen door een arts of huisarts",
  "Erken nooit schuld ter plaatse",
  "Neem zo snel mogelijk contact op met Secuur Letselschade",
];

const compensationTypes = [
  {
    icon: Stethoscope,
    title: "Medische kosten",
    description: "Alle zorgkosten, revalidatie en toekomstige behandelingen.",
  },
  {
    icon: Banknote,
    title: "Inkomstenderving",
    description: "Gemist loon, verlies aan verdienvermogen en pensioenopbouw.",
  },
  {
    icon: Brain,
    title: "Smartengeld",
    description: "Vergoeding voor pijn, verdriet en verminderde levensvreugde.",
  },
  {
    icon: Home,
    title: "Huishoudelijke hulp",
    description:
      "Kosten voor hulp bij huishoudelijke taken die u niet meer kunt doen.",
  },
];

const processSteps = [
  {
    icon: MessageSquare,
    title: "Gratis intakegesprek",
    description: "Wij luisteren naar uw verhaal en beoordelen uw zaak.",
  },
  {
    icon: FileSearch,
    title: "Onderzoek & bewijs",
    description: "Wij verzamelen alle bewijsstukken en medische rapporten.",
  },
  {
    icon: ClipboardCheck,
    title: "Aansprakelijkstelling",
    description: "De tegenpartij wordt aansprakelijk gesteld voor uw schade.",
  },
  {
    icon: Calculator,
    title: "Schadebegroting",
    description: "Alle schadeposten worden zorgvuldig berekend en onderbouwd.",
  },
  {
    icon: Shield,
    title: "Onderhandeling",
    description:
      "Wij onderhandelen met de verzekeraar voor de maximale vergoeding.",
  },
  {
    icon: HeartHandshake,
    title: "Uitbetaling & nazorg",
    description: "Na akkoord ontvangt u uw schadevergoeding. Wij blijven bereikbaar.",
  },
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

export default function VerkeersongevallenPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-br from-secondary via-[#001040] to-primary pb-20 pt-16 sm:pb-24 sm:pt-20"
      >
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Radial glow */}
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
            <span className="text-white/90">Verkeersongevallen</span>
          </motion.nav>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-sm"
          >
            <Car className="h-4 w-4 text-primary-light" />
            <span className="text-sm font-medium text-white/80">
              Letselschade na verkeersongeval
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-heading text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Verkeers
            <span className="text-gradient">ongevallen</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-white/70"
          >
            Bent u betrokken geraakt bij een verkeersongeval en heeft u
            letselschade opgelopen? Secuur Letselschade helpt u kosteloos bij
            het verkrijgen van de maximale schadevergoeding.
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

      {/* ===== ACCIDENT TYPES ===== */}
      <section className="relative bg-light-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Soorten verkeersongevallen" />
            <SectionHeading>
              Welk type verkeersongeval had u?
            </SectionHeading>
            <SectionBar />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {accidentTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="group relative overflow-hidden rounded-2xl border border-secondary/5 bg-white p-8 shadow-lg shadow-primary/5 transition-shadow hover:shadow-xl"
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

      {/* ===== WHAT TO DO ===== */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left content */}
            <div>
              <SectionBadge text="Direct na het ongeval" />
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl"
              >
                Wat moet u doen na een verkeersongeval?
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
                De eerste stappen na een verkeersongeval zijn cruciaal voor uw
                letselschadeclaim. Hoe beter u het ongeval documenteert, hoe
                sterker uw zaak.
              </motion.p>
            </div>

            {/* Right checklist */}
            <div className="space-y-4">
              {afterAccidentSteps.map((step, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-40px" }}
                  className="flex items-start gap-4 rounded-xl border border-secondary/5 bg-light-bg p-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-relaxed text-secondary/80 sm:text-base">
                    {step}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW SECUUR HELPS (Process) ===== */}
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
              Hoe Secuur u helpt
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
                  <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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

      {/* ===== COMPENSATION TYPES ===== */}
      <section className="relative bg-light-bg py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <SectionBadge text="Schadevergoeding" />
            <SectionHeading>Waar heeft u recht op?</SectionHeading>
            <SectionBar />
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-secondary/70"
            >
              Na een verkeersongeval kunt u aanspraak maken op verschillende
              schadeposten. Secuur Letselschade zorgt ervoor dat geen enkele
              post over het hoofd wordt gezien.
            </motion.p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {compensationTypes.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="rounded-2xl border border-secondary/5 bg-white p-8 shadow-lg shadow-primary/5 text-center"
                >
                  <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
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
                  Verkeersongeval gehad?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mx-auto mt-5 max-w-lg text-lg text-white/75"
                >
                  Neem vandaag nog contact met ons op voor een gratis en
                  vrijblijvend adviesgesprek. Wij beoordelen uw zaak en
                  vertellen u precies waar u recht op heeft.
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
