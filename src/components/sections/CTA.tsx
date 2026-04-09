"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

const bgShapes = [
  { size: 300, x: "5%", y: "10%", opacity: 0.06 },
  { size: 200, x: "80%", y: "60%", opacity: 0.04 },
  { size: 250, x: "50%", y: "-10%", opacity: 0.05 },
];

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#0e6fa8] to-secondary">
          {/* Animated background shapes */}
          {bgShapes.map((shape, i) => (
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
              animate={{
                x: [0, 20, -15, 0],
                y: [0, -25, 15, 0],
              }}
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

          {/* Glass card content */}
          <div className="relative px-8 py-16 sm:px-16 sm:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl"
              >
                Heeft u letselschade opgelopen?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mx-auto mt-5 max-w-lg text-lg text-white/75"
              >
                Wij helpen u snel en deskundig met uw claim. Het eerste
                gesprek is vrijblijvend.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
              >
                <Link
                  href="/letselschade-melden"
                  className="magnetic-btn inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-heading text-base font-bold text-primary transition-all hover:bg-blue-50 hover:shadow-[0_0_40px_rgba(17,135,199,0.3)]"
                >
                  Letselschade Melden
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
  );
}
