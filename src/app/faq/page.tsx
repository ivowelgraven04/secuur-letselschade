"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "Wat kost een letselschadespecialist?",
    answer:
      "Niets! De kosten worden verhaald op de aansprakelijke partij. U hoeft zelf dus niets te betalen voor onze juridische bijstand.",
  },
  {
    question: "Hoe lang duurt een letselschadezaak?",
    answer:
      "Dit verschilt per zaak. Eenvoudige zaken worden doorgaans binnen 6 tot 12 maanden afgerond. Complexe zaken kunnen soms meerdere jaren in beslag nemen.",
  },
  {
    question: "Wanneer moet ik een letselschadespecialist inschakelen?",
    answer:
      "Zo snel mogelijk na het ongeval. Hoe eerder u ons inschakelt, hoe beter wij uw belangen kunnen behartigen en bewijs kunnen veiligstellen.",
  },
  {
    question: "Wat voor soort schade kan ik claimen?",
    answer:
      "U kunt zowel materi\u00eble schade (medische kosten, inkomensverlies, huishoudelijke hulp) als immateri\u00eble schade (smartengeld) claimen.",
  },
  {
    question: "Moet de tegenpartij schuldig zijn?",
    answer:
      "Ja, er moet sprake zijn van aansprakelijkheid van een andere partij. Wij onderzoeken dit voor u en stellen de aansprakelijkheid vast.",
  },
  {
    question: "Kan ik ook na langere tijd nog een claim indienen?",
    answer:
      "Ja, maar er geldt een verjaringstermijn van 5 jaar na het moment dat u bekend bent geworden met de schade. Wacht dus niet te lang.",
  },
  {
    question: "Wat is smartengeld?",
    answer:
      "Smartengeld is een financi\u00eble vergoeding voor pijn, verdriet en gederfde levensvreugde als gevolg van het letsel dat u heeft opgelopen.",
  },
  {
    question: "Hoe werkt de samenwerking met Secuur Letselschade?",
    answer:
      "Na een gratis en vrijblijvend intakegesprek beoordelen wij uw zaak. Wanneer wij uw zaak aannemen, nemen wij alles uit handen: van contact met de verzekeraar tot het regelen van medische expertise.",
  },
];

function FAQItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="group"
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-4 rounded-2xl bg-white px-6 py-5 text-left shadow-md shadow-primary/5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
      >
        <span className="font-heading text-base font-bold text-secondary sm:text-lg">
          {faq.question}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-2 pt-3 text-sm leading-relaxed text-secondary/70 sm:text-base">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <>
      {/* ── Page Header ── */}
      <section
        ref={headerRef}
        className="relative overflow-hidden bg-gradient-to-br from-secondary via-[#05103a] to-primary py-16 sm:py-20"
      >
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-primary-light/10 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-primary/20 blur-[100px]" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/80 backdrop-blur-sm"
          >
            Veelgestelde vragen
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl font-extrabold text-white sm:text-5xl md:text-6xl"
          >
            Veelgestelde vragen
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-lg text-white/70"
          >
            Alles wat u wilt weten over letselschade en onze werkwijze.
          </motion.p>
        </div>
      </section>

      {/* ── FAQ Items ── */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.question} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="pb-24 sm:pb-32">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#0e6fa8] to-secondary"
          >
            {/* Accent blobs */}
            <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/5 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-20 right-0 h-48 w-48 rounded-full bg-primary-light/10 blur-[60px]" />

            {/* Grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.3) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.3) 1px,transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />

            <div className="relative px-8 py-14 text-center sm:px-16 sm:py-20">
              <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl md:text-4xl">
                Staat uw vraag er niet bij?
              </h2>
              <p className="mx-auto mt-4 max-w-md text-white/70">
                Neem gerust contact met ons op. Wij beantwoorden graag al uw
                vragen in een vrijblijvend gesprek.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link
                  href="/contact"
                  className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-heading text-base font-bold text-primary transition-all hover:bg-blue-50 hover:shadow-[0_0_40px_rgba(17,135,199,0.3)]"
                >
                  Neem contact op
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="tel:0852127508"
                  className="magnetic-btn inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 font-heading text-base font-bold text-white backdrop-blur-sm transition-all hover:border-white/60 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  085 212 7508
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
