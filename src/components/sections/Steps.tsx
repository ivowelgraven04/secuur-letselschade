"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import {
  MessageSquare,
  FileSearch,
  Scale,
  Calculator,
  FileCheck,
  HeartHandshake,
} from "lucide-react";

interface Step {
  icon: React.ElementType;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: MessageSquare,
    title: "Intakegesprek",
    description:
      "Wij luisteren naar uw verhaal en beoordelen kosteloos uw situatie.",
  },
  {
    icon: FileSearch,
    title: "Verzamelen van gegevens",
    description:
      "Alle relevante documenten en bewijsstukken worden verzameld.",
  },
  {
    icon: Scale,
    title: "Bepalen van aansprakelijkheid",
    description:
      "Wij stellen vast wie verantwoordelijk is voor uw schade.",
  },
  {
    icon: Calculator,
    title: "Voorschot op claim bepalen",
    description:
      "Waar mogelijk regelen wij een voorschot op uw schadevergoeding.",
  },
  {
    icon: FileCheck,
    title: "Definitieve claim",
    description:
      "De volledige schadevordering wordt opgesteld en ingediend.",
  },
  {
    icon: HeartHandshake,
    title: "Afwikkeling en nazorg",
    description:
      "Na uitbetaling blijven wij beschikbaar voor eventuele nazorg.",
  },
];

function StepCard({
  step,
  index,
  total,
}: {
  step: Step;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="relative flex flex-col items-center text-center"
    >
      {/* Connector line (desktop) */}
      {index < total - 1 && (
        <div className="pointer-events-none absolute left-[calc(50%+28px)] top-7 hidden h-[2px] w-[calc(100%-56px)] lg:block">
          <div className="h-full w-full bg-primary/15" />
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.12 + 0.4 }}
            className="absolute inset-0 origin-left bg-gradient-to-r from-primary to-primary/40"
          />
        </div>
      )}

      {/* Step number + icon */}
      <div className="relative mb-5">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-lg shadow-primary/10 ring-4 ring-light-bg"
        >
          <Icon className="h-6 w-6 text-primary" />
        </motion.div>
        <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
          {index + 1}
        </span>
      </div>

      <h3 className="mb-2 font-heading text-base font-bold text-secondary sm:text-lg">
        {step.title}
      </h3>
      <p className="max-w-[200px] text-sm leading-relaxed text-secondary/60">
        {step.description}
      </p>
    </motion.div>
  );
}

export default function Steps() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.6"],
  });

  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative bg-light-bg py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Ons Proces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
          >
            In 6 stappen uw schadevergoeding
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
          />
        </div>

        {/* Scroll-linked progress bar (visible on lg+) */}
        <div className="mx-auto mb-12 hidden max-w-4xl lg:block">
          <div className="h-1 overflow-hidden rounded-full bg-primary/10">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-primary-light"
            />
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {steps.map((step, i) => (
            <StepCard
              key={step.title}
              step={step}
              index={i}
              total={steps.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
