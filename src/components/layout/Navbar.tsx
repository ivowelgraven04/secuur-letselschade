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
    setScrolled(window.scrollY > 60);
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
      {/* ── Navbar wrapper - handles the pill transition ── */}
      <div className="fixed top-0 left-0 right-0 z-50">
        {/* Top accent line - fades out on scroll */}
        <div
          className="h-[3px] w-full bg-gradient-to-r from-[#0a5f8f] via-[#1187C7] to-[#3da5de] transition-opacity duration-500"
          style={{ opacity: scrolled ? 0 : 1 }}
        />

        {/* Pill container - animates width, margin, border-radius */}
        <div
          className="transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
          style={{
            maxWidth: scrolled ? "920px" : "100%",
            margin: scrolled ? "12px auto 0" : "0 auto",
            padding: scrolled ? "0 16px" : "0",
          }}
        >
          <header
            className="transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
            style={{
              backgroundColor: "rgba(255,255,255," + (scrolled ? "0.92)" : "1)"),
              borderRadius: scrolled ? "9999px" : "0px",
              boxShadow: scrolled
                ? "0 4px 30px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.04)"
                : "0 1px 0 rgba(0,0,0,0.04)",
              backdropFilter: scrolled ? "blur(20px)" : "none",
              WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
              border: scrolled ? "1px solid rgba(255,255,255,0.7)" : "none",
            }}
          >
            <nav
              className="mx-auto flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
              style={{
                maxWidth: scrolled ? "900px" : "1280px",
                padding: scrolled ? "6px 8px 6px 16px" : "12px 20px 12px 32px",
              }}
            >
              {/* ── Logo ── */}
              <Link href="/" className="group relative z-10 flex-shrink-0">
                <Logo
                  className="transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>

              {/* ── Desktop nav ── */}
              <div className="hidden items-center gap-6 lg:flex">
                <ul className="flex items-center gap-0.5">
                  <li>
                    <Link
                      href="/"
                      className="px-3 py-2 text-[13px] font-medium text-[#001a33]/65 transition-colors hover:text-[#1187C7]"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/over-ons"
                      className="px-3 py-2 text-[13px] font-medium text-[#001a33]/65 transition-colors hover:text-[#1187C7]"
                    >
                      Over ons
                    </Link>
                  </li>

                  {/* Diensten dropdown */}
                  <li className="relative" ref={dropdownRef}>
                    <Link
                      href="/diensten"
                      onMouseEnter={openDropdown}
                      onMouseLeave={closeDropdown}
                      className="flex items-center gap-1 px-3 py-2 text-[13px] font-medium text-[#001a33]/65 transition-colors hover:text-[#1187C7]"
                    >
                      Letselschade
                      <ChevronDown
                        className={`h-3 w-3 transition-transform duration-200 ${
                          dienstenOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {dienstenOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          onMouseEnter={openDropdown}
                          onMouseLeave={closeDropdown}
                          className="absolute left-0 top-full mt-2 w-56 overflow-hidden rounded-xl bg-white p-1.5 shadow-xl shadow-black/[0.08] ring-1 ring-black/[0.04]"
                        >
                          <Link
                            href="/diensten"
                            onClick={() => setDienstenOpen(false)}
                            className="block rounded-lg px-3.5 py-2.5 text-[13px] font-semibold text-[#1187C7] transition-colors hover:bg-[#f0f7fc]"
                          >
                            Alle letselschade &rarr;
                          </Link>
                          <div className="my-1 h-px bg-[#f0f7fc]" />
                          {dienstenItems.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setDienstenOpen(false)}
                              className="block rounded-lg px-3.5 py-2.5 text-[13px] font-medium text-[#001a33]/65 transition-colors hover:bg-[#f0f7fc] hover:text-[#1187C7]"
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
                      className="px-3 py-2 text-[13px] font-medium text-[#001a33]/65 transition-colors hover:text-[#1187C7]"
                    >
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="px-3 py-2 text-[13px] font-medium text-[#001a33]/65 transition-colors hover:text-[#1187C7]"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>

                {/* CTA */}
                <Link
                  href="/contact"
                  className="rounded-full bg-[#1187C7] px-5 py-2 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#0a5f8f] hover:shadow-lg hover:shadow-[#1187C7]/20"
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
        </div>
      </div>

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
                        <Link
                          href="/diensten"
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-[15px] font-medium text-[#3da5de] transition-colors hover:text-white"
                        >
                          Alle letselschade &rarr;
                        </Link>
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
                  { href: "/faq", label: "FAQ" },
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
                  <a href="tel:0852127508" className="flex items-center gap-2 hover:text-white/70">
                    <Phone className="h-3.5 w-3.5" />
                    085 212 7508
                  </a>
                  <a href="mailto:info@secuurletselschade.nl" className="flex items-center gap-2 hover:text-white/70">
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
