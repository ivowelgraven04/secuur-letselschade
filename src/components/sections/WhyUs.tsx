"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Headphones, MapPin, Award } from "lucide-react";

interface USP {
  icon: React.ElementType;
  title: string;
  description: string;
}

interface Stat {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
}

const usps: USP[] = [
  {
    icon: Headphones,
    title: "Direct hulp en advies",
    description:
      "Wij staan altijd voor u klaar. Neem contact op en ontvang direct persoonlijk advies van onze specialisten.",
  },
  {
    icon: MapPin,
    title: "In heel Nederland actief",
    description:
      "Of u nu in Amsterdam, Rotterdam of Groningen woont, wij komen naar u toe voor een persoonlijk gesprek.",
  },
  {
    icon: Award,
    title: "Ervaren & vakkundig",
    description:
      "Ons team van letselschade-experts beschikt over jarenlange ervaring en diepgaande juridische kennis.",
  },
];

const stats: Stat[] = [
  { value: 500, suffix: "+", label: "Zaken behandeld" },
  { value: 100, suffix: "%", label: "Kosteloos" },
  { value: 15, suffix: "+", label: "Jaar ervaring" },
];

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, stat.value, {
      duration: 2,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [isInView, stat.value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <span ref={ref} className="font-heading text-4xl font-extrabold text-primary sm:text-5xl">
        {stat.prefix}
        {display}
        {stat.suffix}
      </span>
      <p className="mt-1 text-sm font-medium text-secondary/60">{stat.label}</p>
    </motion.div>
  );
}

function USPCard({ usp, index }: { usp: USP; index: number }) {
  const Icon = usp.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg shadow-primary/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10"
    >
      {/* Gradient border top */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-primary-light to-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/30">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="mb-3 font-heading text-xl font-bold text-secondary">
        {usp.title}
      </h3>
      <p className="text-sm leading-relaxed text-secondary/60">
        {usp.description}
      </p>
    </motion.div>
  );
}

export default function WhyUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative bg-white py-24 sm:py-32">
      {/* Background accent */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Waarom wij
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
          >
            Waarom Secuur Letselschade?
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
          />
        </div>

        {/* USP cards */}
        <div className="mb-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {usps.map((usp, i) => (
            <USPCard key={usp.title} usp={usp} index={i} />
          ))}
        </div>

        {/* Stats counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl rounded-2xl bg-light-bg p-10"
        >
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat) => (
              <Counter key={stat.label} stat={stat} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
