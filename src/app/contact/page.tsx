"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Link from "next/link";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefoon",
    value: "085 212 7508",
    href: "tel:0852127508",
  },
  {
    icon: Mail,
    label: "E-mail",
    value: "info@secuurletselschade.nl",
    href: "mailto:info@secuurletselschade.nl",
  },
  {
    icon: MapPin,
    label: "Locatie",
    value: "In heel Nederland actief",
    href: null,
  },
  {
    icon: Clock,
    label: "Bereikbaar",
    value: "Ma - Vr: 08:00 - 18:00",
    href: null,
  },
];

const highlights = [
  {
    title: "Gratis eerste gesprek",
    description: "Vrijblijvend uw situatie bespreken zonder verplichtingen.",
  },
  {
    title: "Kosten gedekt door verzekeraar",
    description:
      "Onze kosten worden verhaald op de aansprakelijke partij.",
  },
  {
    title: "Binnen 24 uur reactie",
    description: "Wij nemen snel contact met u op na uw aanvraag.",
  },
];

export default function ContactPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });
  const formInView = useInView(formRef, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* ── Page Header ── */}
      <section ref={headerRef} className="relative overflow-hidden bg-gradient-to-br from-secondary via-[#05103a] to-primary py-16 sm:py-20">
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 right-0 h-[400px] w-[400px] rounded-full bg-primary-light/10 blur-[100px]" />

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
            Contact
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-4xl font-extrabold text-white sm:text-5xl md:text-6xl"
          >
            Neem contact met ons op
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-xl text-lg text-white/70"
          >
            Heeft u letselschade opgelopen? Wij staan voor u klaar. Vul het
            formulier in of neem direct contact op.
          </motion.p>
        </div>
      </section>

      {/* ── Highlight Cards ── */}
      <section className="relative -mt-12 z-10">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid gap-5 sm:grid-cols-3">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 shadow-xl shadow-primary/8 text-center"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {i === 0 && <Phone className="h-5 w-5" />}
                  {i === 1 && <Mail className="h-5 w-5" />}
                  {i === 2 && <Clock className="h-5 w-5" />}
                </div>
                <h3 className="font-heading text-lg font-bold text-secondary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-secondary/60">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form + Sidebar ── */}
      <section ref={formRef} className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* ── Contact Form ── */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
              className="lg:col-span-2"
            >
              <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/70 p-8 shadow-2xl shadow-primary/5 backdrop-blur-xl sm:p-10">
                {/* Decorative gradient corner */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-primary/10 to-primary-light/10 blur-3xl" />

                <h2 className="relative font-heading text-2xl font-extrabold text-secondary sm:text-3xl">
                  Stuur ons een bericht
                </h2>
                <p className="relative mt-2 text-secondary/60">
                  Vul onderstaand formulier in en wij nemen zo snel mogelijk
                  contact met u op.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-10 rounded-2xl bg-primary/10 p-8 text-center"
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/20 text-primary">
                      <Send className="h-6 w-6" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-secondary">
                      Bericht verzonden!
                    </h3>
                    <p className="mt-2 text-secondary/60">
                      Bedankt voor uw bericht. Wij nemen binnen 24 uur contact
                      met u op.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                    className="relative mt-8 grid gap-6 sm:grid-cols-2"
                  >
                    {/* Voornaam */}
                    <div className="group">
                      <label
                        htmlFor="voornaam"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        Voornaam
                      </label>
                      <input
                        id="voornaam"
                        type="text"
                        required
                        placeholder="Uw voornaam"
                        className="w-full rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 placeholder:text-secondary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      />
                    </div>

                    {/* Achternaam */}
                    <div className="group">
                      <label
                        htmlFor="achternaam"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        Achternaam
                      </label>
                      <input
                        id="achternaam"
                        type="text"
                        required
                        placeholder="Uw achternaam"
                        className="w-full rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 placeholder:text-secondary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      />
                    </div>

                    {/* Email */}
                    <div className="group">
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        E-mailadres
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="uw@email.nl"
                        className="w-full rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 placeholder:text-secondary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      />
                    </div>

                    {/* Telefoonnummer */}
                    <div className="group">
                      <label
                        htmlFor="telefoon"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        Telefoonnummer
                      </label>
                      <input
                        id="telefoon"
                        type="tel"
                        required
                        placeholder="06 - 12345678"
                        className="w-full rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 placeholder:text-secondary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      />
                    </div>

                    {/* Schuld select */}
                    <div className="group">
                      <label
                        htmlFor="schuld"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        Is de ander schuldig aan het ongeval?
                      </label>
                      <select
                        id="schuld"
                        required
                        defaultValue=""
                        className="w-full appearance-none rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      >
                        <option value="" disabled>
                          Maak een keuze
                        </option>
                        <option value="ja">Ja</option>
                        <option value="nee">Nee</option>
                        <option value="weet-niet">Weet ik niet</option>
                      </select>
                    </div>

                    {/* Verzekering select */}
                    <div className="group">
                      <label
                        htmlFor="verzekering"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        Heeft u een schadeverzekering?
                      </label>
                      <select
                        id="verzekering"
                        required
                        defaultValue=""
                        className="w-full appearance-none rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      >
                        <option value="" disabled>
                          Maak een keuze
                        </option>
                        <option value="ja">Ja</option>
                        <option value="nee">Nee</option>
                      </select>
                    </div>

                    {/* Bericht */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="bericht"
                        className="mb-1.5 block text-sm font-medium text-secondary/80"
                      >
                        Bericht
                      </label>
                      <textarea
                        id="bericht"
                        rows={5}
                        required
                        placeholder="Beschrijf kort uw situatie..."
                        className="w-full resize-none rounded-xl border border-secondary/10 bg-white px-4 py-3 text-secondary outline-none transition-all duration-300 placeholder:text-secondary/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:shadow-lg focus:shadow-primary/5"
                      />
                    </div>

                    {/* Submit */}
                    <div className="sm:col-span-2">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="magnetic-btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 font-heading text-base font-bold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-dark sm:w-auto"
                      >
                        <Send className="h-4 w-4" />
                        Bericht versturen
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>

            {/* ── Sidebar ── */}
            <motion.aside
              initial={{ opacity: 0, x: 40 }}
              animate={formInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="flex flex-col gap-6"
            >
              {/* Contact details card */}
              <div className="rounded-3xl bg-gradient-to-br from-secondary via-[#05103a] to-primary p-8 text-white">
                <h3 className="font-heading text-xl font-bold">
                  Contactgegevens
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Neem gerust direct contact met ons op.
                </p>

                <div className="mt-8 flex flex-col gap-6">
                  {contactInfo.map((item) => {
                    const Icon = item.icon;
                    const inner = (
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                          <Icon className="h-5 w-5 text-primary-light" />
                        </div>
                        <div>
                          <span className="block text-xs uppercase tracking-wider text-white/50">
                            {item.label}
                          </span>
                          <span className="text-sm font-medium">
                            {item.value}
                          </span>
                        </div>
                      </div>
                    );
                    return item.href ? (
                      <a
                        key={item.label}
                        href={item.href}
                        className="transition-opacity hover:opacity-80"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div key={item.label}>{inner}</div>
                    );
                  })}
                </div>
              </div>

              {/* Map placeholder / extra info */}
              <div className="rounded-3xl bg-light-bg p-8">
                <h3 className="font-heading text-lg font-bold text-secondary">
                  Landelijke dekking
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary/60">
                  Secuur Letselschade is in heel Nederland actief. Wij komen
                  bij u thuis of op een locatie naar keuze voor een
                  persoonlijk gesprek.
                </p>
                <Link
                  href="/diensten"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
                >
                  Bekijk onze diensten
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>
    </>
  );
}
