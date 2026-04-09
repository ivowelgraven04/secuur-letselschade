"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Globe,
  Users,
  MessageCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import Logo from "@/components/ui/Logo";

const serviceLinks = [
  { href: "/diensten/verkeersongevallen", label: "Verkeersongevallen" },
  { href: "/diensten/bedrijfsongevallen", label: "Bedrijfsongevallen" },
  { href: "/diensten/avp", label: "AVP" },
  { href: "/diensten/overige-ongevallen", label: "Overige ongevallen" },
];

const companyLinks = [
  { href: "/over-ons", label: "Over ons" },
  { href: "/faq", label: "Veelgestelde vragen" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacybeleid" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: Users },
  { href: "https://linkedin.com", label: "LinkedIn", icon: Globe },
  { href: "https://instagram.com", label: "Instagram", icon: MessageCircle },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.1 * i, ease: "easeOut" as const },
  }),
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#000422] text-white">
      {/* Top accent line */}
      <div className="h-px w-full bg-[#3da5de]/30" />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 -- About */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={0}
          >
            <div className="mb-6">
              <Logo color="#3da5de" />
            </div>
            <p className="mb-6 text-sm leading-relaxed text-white/50">
              Secuur Letselschade staat u bij na een ongeval. Wij zorgen ervoor
              dat u de schadevergoeding krijgt waar u recht op heeft, zodat u
              zich volledig kunt richten op uw herstel.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white/40 transition-all duration-300 hover:bg-[#3da5de]/15 hover:text-[#3da5de]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2 -- Services */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={1}
          >
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white/30">
              Diensten
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span className="inline-block h-px w-3 bg-[#3da5de]/40 transition-all duration-300 group-hover:w-5 group-hover:bg-[#3da5de]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 -- Company */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={2}
          >
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white/30">
              Bedrijf
            </h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    <span className="inline-block h-px w-3 bg-[#3da5de]/40 transition-all duration-300 group-hover:w-5 group-hover:bg-[#3da5de]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 -- Contact */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            custom={3}
          >
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white/30">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:info@secuurletselschade.nl"
                  className="group flex items-start gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#3da5de]" />
                  info@secuurletselschade.nl
                </a>
              </li>
              <li>
                <a
                  href="tel:0852127508"
                  className="group flex items-start gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#3da5de]" />
                  085 212 7508
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3da5de]" />
                <span>Nederland</span>
              </li>
            </ul>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3da5de] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#2b8fc4]"
            >
              Neem contact op
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-white/30 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Secuur Letselschade. Alle rechten voorbehouden.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white/60">
              Privacybeleid
            </Link>
            <Link href="/voorwaarden" className="transition-colors hover:text-white/60">
              Algemene voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
