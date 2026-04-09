"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { Phone, Mail, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/ui/Logo";

const dienstenItems = [
  { href: "/diensten/verkeersongevallen", label: "Verkeersongevallen" },
  { href: "/diensten/bedrijfsongevallen", label: "Bedrijfsongevallen" },
  { href: "/diensten/avp", label: "AVP" },
  { href: "/diensten/overige-ongevallen", label: "Overige ongevallen" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dienstenOpen, setDienstenOpen] = useState(false);
  const [mobileDienstenOpen, setMobileDienstenOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDienstenOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const openDropdown = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDienstenOpen(true);
  };

  const closeDropdown = () => {
    timeoutRef.current = setTimeout(() => setDienstenOpen(false), 150);
  };

  return (
    <>
      {/* ── Main navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
            : "bg-white"
        }`}
      >
        {/* Top accent line */}
        <div className="h-[3px] w-full bg-gradient-to-r from-[#0a5f8f] via-[#1187C7] to-[#3da5de]" />

        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">
          {/* ── Logo ── */}
          <Link href="/" className="group relative z-10 flex-shrink-0">
            <Logo className="transition-transform duration-300 group-hover:scale-[1.02]" />
          </Link>

          {/* ── Desktop nav ── */}
          <div className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-1">
              <li>
                <Link
                  href="/"
                  className="px-3 py-2 text-[14px] font-medium text-[#001a33]/70 transition-colors hover:text-[#1187C7]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/over-ons"
                  className="px-3 py-2 text-[14px] font-medium text-[#001a33]/70 transition-colors hover:text-[#1187C7]"
                >
                  Over ons
                </Link>
              </li>

              {/* Diensten dropdown */}
              <li className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                  onClick={() => setDienstenOpen(!dienstenOpen)}
                  className="flex items-center gap-1 px-3 py-2 text-[14px] font-medium text-[#001a33]/70 transition-colors hover:text-[#1187C7]"
                >
                  Letselschade
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      dienstenOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dienstenOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15, ease: "easeOut" }}
                      onMouseEnter={openDropdown}
                      onMouseLeave={closeDropdown}
                      className="absolute left-0 top-full mt-1 w-56 overflow-hidden rounded-xl bg-white p-1.5 shadow-xl shadow-black/[0.08] ring-1 ring-black/[0.04]"
                    >
                      {dienstenItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDienstenOpen(false)}
                          className="block rounded-lg px-3.5 py-2.5 text-[13px] font-medium text-[#001a33]/70 transition-colors hover:bg-[#f0f7fc] hover:text-[#1187C7]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              <li>
                <Link
                  href="/faq"
                  className="px-3 py-2 text-[14px] font-medium text-[#001a33]/70 transition-colors hover:text-[#1187C7]"
                >
                  Veelgestelde vragen
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="px-3 py-2 text-[14px] font-medium text-[#001a33]/70 transition-colors hover:text-[#1187C7]"
                >
                  Contact
                </Link>
              </li>
            </ul>

            {/* CTA */}
            <Link
              href="/contact"
              className="rounded-full bg-[#1187C7] px-6 py-2.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#0a5f8f] hover:shadow-lg hover:shadow-[#1187C7]/20"
            >
              Gratis advies
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-[60] flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
            aria-label={mobileOpen ? "Menu sluiten" : "Menu openen"}
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X className="h-6 w-6 text-white" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu className="h-6 w-6 text-[#001a33]" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#001a33] lg:hidden"
          >
            <div className="flex h-full flex-col px-6 pt-24 pb-8">
              {/* Logo in mobile menu */}
              <div className="mb-10">
                <Logo color="#3da5de" />
              </div>

              <nav className="flex-1 space-y-1">
                {[
                  { href: "/", label: "Home" },
                  { href: "/over-ons", label: "Over ons" },
                ].map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 * i }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-lg font-semibold text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                {/* Mobile Diensten accordion */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <button
                    type="button"
                    onClick={() => setMobileDienstenOpen(!mobileDienstenOpen)}
                    className="flex w-full items-center justify-between py-3 text-lg font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    Letselschade
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileDienstenOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileDienstenOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-4"
                      >
                        {dienstenItems.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-[15px] text-white/50 transition-colors hover:text-white"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {[
                  { href: "/faq", label: "Veelgestelde vragen" },
                  { href: "/contact", label: "Contact" },
                ].map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.15 + 0.05 * i }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-lg font-semibold text-white/80 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Mobile footer info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-4 border-t border-white/10 pt-6"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded-full bg-[#1187C7] py-3 text-center text-base font-semibold text-white"
                >
                  Gratis advies
                </Link>
                <div className="flex flex-col gap-2 text-sm text-white/40">
                  <a
                    href="tel:0852127508"
                    className="flex items-center gap-2 hover:text-white/70"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    085 212 7508
                  </a>
                  <a
                    href="mailto:info@secuurletselschade.nl"
                    className="flex items-center gap-2 hover:text-white/70"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    info@secuurletselschade.nl
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer */}
      <div className="h-[68px]" />
    </>
  );
}
