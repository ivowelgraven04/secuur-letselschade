"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform, animate } from "framer-motion";
import {
  Scale,
  Target,
  Eye,
  CheckCircle,
  ArrowRight,
  Phone,
  Shield,
  Users,
  Clock,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const kernwaarden = [
  {
    icon: Scale,
    title: "Juridisch onderlegd",
    description:
      "Onze letselschade-experts beschikken over diepgaande juridische kennis en jarenlange ervaring. Wij kennen de wet, de jurisprudentie en de technieken om uw rechten optimaal te beschermen.",
  },
  {
    icon: Target,
    title: "Resultaatgericht",
    description:
      "Wij werken doelgericht aan het beste resultaat voor u. Elke zaak wordt strategisch aangepakt met als enige doel: de maximale schadevergoeding waar u recht op heeft.",
  },
  {
    icon: Eye,
    title: "Open en eerlijk",
    description:
      "Transparantie staat bij ons voorop. U wordt altijd eerlijk ge\u00efnformeerd over de voortgang, kansen en risico\u2019s van uw zaak. Geen verborgen kosten, geen kleine lettertjes.",
  },
];

const stats = [
  { value: 500, suffix: "+", label: "Zaken behandeld", icon: Shield },
  { value: 100, suffix: "%", label: "Kosteloos voor u", icon: Users },
  { value: 15, suffix: "+", label: "Jaar ervaring", icon: Clock },
];

/* ------------------------------------------------------------------ */
/*  Counter (animated number)                                          */
/* ------------------------------------------------------------------ */

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function OverOnsPage() {
  /* Parallax for hero */
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  /* Section refs */
  const kernRef = useRef<HTMLDivElement>(null);
  const kernInView = useInView(kernRef, { once: true, margin: "-100px" });

  const missieRef = useRef<HTMLDivElement>(null);
  const missieInView = useInView(missieRef, { once: true, margin: "-100px" });

  const kostenRef = useRef<HTMLDivElement>(null);
  const kostenInView = useInView(kostenRef, { once: true, margin: "-100px" });

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <>
      {/* ============================================================ */}
      {/*  HERO / PAGE HEADER                                          */}
      {/* ============================================================ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-secondary py-20 sm:py-28"
      >
        {/* Parallax gradient background */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 -top-20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-[#041a3d] to-primary/40" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(17,135,199,0.35),transparent)]" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-secondary to-transparent" />

          {/* Decorative orbs */}
          <motion.div
            className="absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-primary/10 blur-[100px]"
            animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[10%] top-[40%] h-56 w-56 rounded-full bg-primary-light/10 blur-[100px]"
            animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
              backgroundSize: "48px 48px",
            }}
          />
        </motion.div>

        {/* Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-6"
        >
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-sm text-white/50"
          >
            <Link href="/" className="transition-colors hover:text-white/80">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white/90">Over Ons</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="font-heading text-4xl font-extrabold text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Over{" "}
            <span className="text-gradient">Secuur Letselschade</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="mt-5 max-w-2xl text-lg text-white/60 sm:text-xl"
          >
            Wij staan voor een menselijke aanpak bij letselschade. Uw belangen
            staan altijd centraal — zonder compromissen.
          </motion.p>
        </motion.div>

        {/* Bottom curve */}
        <div className="absolute -bottom-px left-0 right-0 z-20">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            className="w-full text-white"
            preserveAspectRatio="none"
          >
            <path
              d="M0 48h1440V24C1200 0 960 0 720 24 480 48 240 48 0 24v24z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  KERNWAARDEN                                                  */}
      {/* ============================================================ */}
      <section ref={kernRef} className="relative bg-white py-24 sm:py-32">
        {/* Background accent blob */}
        <div className="pointer-events-none absolute left-0 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Section header */}
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={kernInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
            >
              Onze Waarden
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={kernInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
            >
              Onze Kernwaarden
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={kernInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
            />
          </div>

          {/* Cards */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {kernwaarden.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.15,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg shadow-primary/5 ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
                >
                  {/* Gradient top border on hover */}
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary-light to-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Icon */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-3 font-heading text-xl font-bold text-secondary">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-secondary/60">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  MISSIE EN VISIE                                              */}
      {/* ============================================================ */}
      <section
        ref={missieRef}
        className="relative overflow-hidden bg-light-bg py-24 sm:py-32"
      >
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />
        <div className="pointer-events-none absolute -left-32 bottom-20 h-64 w-64 rounded-full bg-primary-light/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl">
            {/* Section header */}
            <div className="mb-14 text-center">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={missieInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
              >
                Wie wij zijn
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={missieInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
              >
                Onze Missie &amp; Visie
              </motion.h2>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={missieInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
              />
            </div>

            {/* Missie text blocks */}
            <div className="space-y-8">
              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-lg leading-relaxed text-secondary/80 sm:text-xl sm:leading-relaxed"
              >
                Wij vinden het heel belangrijk om de belangen van slachtoffers op
                een{" "}
                <span className="font-semibold text-primary">
                  menselijke manier
                </span>{" "}
                te behartigen. In de letselschadebranche gaat het vaak om de
                belangen van het kantoor en onvoldoende om de belangen van het
                slachtoffer.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg leading-relaxed text-secondary/80 sm:text-xl sm:leading-relaxed"
              >
                In veel organisaties draait het alleen maar om geld, dus veel
                dossiers moeten door weinig mensen worden behandeld.{" "}
                <span className="font-semibold text-secondary">
                  Niet bij ons.
                </span>{" "}
                Wij zeggen niet alleen dat we doen wat we beloven, wij doen het
                ook.
              </motion.p>

              {/* Highlighted quote */}
              <motion.blockquote
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="relative border-l-4 border-primary pl-6 py-2"
              >
                <p className="text-lg font-medium italic text-secondary/90 sm:text-xl">
                  &ldquo;Wij vinden het heel belangrijk dat u vertrouwen in ons
                  hebt als degene die voor uw belangen opkomt.&rdquo;
                </p>
              </motion.blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  KOSTEN GEDEKT                                                */}
      {/* ============================================================ */}
      <section ref={kostenRef} className="relative bg-white py-24 sm:py-32">
        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={kostenInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#0e6fa8] to-[#083a5c]"
          >
            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />

            {/* Animated orbs */}
            <motion.div
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-[60px]"
              animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-primary-light/10 blur-[60px]"
              animate={{ x: [0, -15, 0], y: [0, 20, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Content */}
            <div className="relative grid items-center gap-10 px-8 py-14 sm:px-14 sm:py-16 lg:grid-cols-[auto_1fr] lg:gap-14">
              {/* Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={kostenInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-sm"
              >
                <CheckCircle className="h-10 w-10 text-primary-light" />
              </motion.div>

              <div>
                <motion.h3
                  initial={{ opacity: 0, y: 15 }}
                  animate={kostenInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="font-heading text-2xl font-extrabold text-white sm:text-3xl"
                >
                  Kosten gedekt door de verzekeraar
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={kostenInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 }}
                  className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
                >
                  Financi&euml;le zorgen mogen nooit een drempel vormen voor
                  herstel. Onze juridische ondersteuning is daarom volledig
                  kosteloos voor u. De kosten voor onze hulp worden verhaald op
                  de aansprakelijke partij of diens verzekeraar.
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  STATS / TRUST                                                */}
      {/* ============================================================ */}
      <section ref={statsRef} className="relative bg-light-bg py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(17,135,199,0.06),transparent)]" />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Header */}
          <div className="mb-16 text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
            >
              Bewezen resultaat
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
            >
              Vertrouwd door honderden
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={statsInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
            />
          </div>

          {/* Stat cards */}
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.12,
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  className="group rounded-2xl bg-white p-8 text-center shadow-lg shadow-primary/5 ring-1 ring-black/[0.04] transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-heading text-4xl font-extrabold text-primary sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </span>
                  <p className="mt-2 text-sm font-medium text-secondary/60">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CTA                                                          */}
      {/* ============================================================ */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#0e6fa8] to-secondary">
            {/* Background shapes */}
            {[
              { size: 300, x: "5%", y: "10%", opacity: 0.06 },
              { size: 200, x: "80%", y: "60%", opacity: 0.04 },
              { size: 250, x: "50%", y: "-10%", opacity: 0.05 },
            ].map((shape, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: shape.size,
                  height: shape.size,
                  left: shape.x,
                  top: shape.y,
                  opacity: shape.opacity,
                  filter: "blur(60px)",
                }}
                animate={{ x: [0, 20, -15, 0], y: [0, -25, 15, 0] }}
                transition={{
                  duration: 12 + i * 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
              }}
            />

            {/* Content */}
            <div className="relative px-8 py-16 sm:px-16 sm:py-20">
              <div className="mx-auto max-w-2xl text-center">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl"
                >
                  Klaar om uw verhaal te delen?
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mx-auto mt-5 max-w-lg text-lg text-white/75"
                >
                  Neem vrijblijvend contact met ons op. Wij luisteren, adviseren
                  en helpen u verder.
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
