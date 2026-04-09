"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Na mijn verkeersongeval wist ik niet waar ik moest beginnen. Secuur heeft alles uit handen genomen en binnen een paar maanden had ik mijn schadevergoeding. Ontzettend professioneel en betrokken.",
    name: "Jan V.",
    rating: 5,
  },
  {
    quote:
      "Ik had nooit gedacht dat ik zoveel recht had op vergoeding na mijn bedrijfsongeval. Het team van Secuur heeft mij daar echt bij geholpen. Alles werd helder uitgelegd en ik voelde me gehoord.",
    name: "Maria K.",
    rating: 5,
  },
  {
    quote:
      "Vanaf het eerste telefoontje voelde ik me op mijn gemak. Ze zijn eerlijk, transparant en doen precies wat ze beloven. Ik zou Secuur Letselschade aan iedereen aanraden.",
    name: "Ahmed B.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star
          key={i}
          className="h-4 w-4 fill-primary text-primary"
        />
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="relative rounded-2xl border border-primary/5 bg-white p-8 shadow-lg shadow-primary/5"
    >
      {/* Quote icon */}
      <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
        <Quote className="h-4 w-4 text-primary" />
      </div>

      <Stars count={testimonial.rating} />

      <p className="mt-4 text-base leading-relaxed text-secondary/70">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-primary/5 pt-5">
        {/* Avatar placeholder */}
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-dark text-sm font-bold text-white">
          {testimonial.name.charAt(0)}
        </div>
        <span className="font-heading text-sm font-bold text-secondary">
          {testimonial.name}
        </span>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section
      ref={sectionRef}
      className="relative bg-light-bg py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Ervaringen
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl font-extrabold text-secondary sm:text-4xl md:text-5xl"
          >
            Wat onze cli&euml;nten zeggen
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
          />
        </div>

        {/* Desktop: grid of 3 cards */}
        <div className="hidden gap-6 md:grid md:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              >
                <TestimonialCard
                  testimonial={testimonials[active]}
                  index={0}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              aria-label="Vorige review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Ga naar review ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active
                      ? "w-6 bg-primary"
                      : "w-2 bg-primary/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Volgende review"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
