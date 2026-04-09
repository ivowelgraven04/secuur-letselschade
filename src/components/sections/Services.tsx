"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Car, Building2, Shield, AlertTriangle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ServiceCard {
  icon: React.ElementType;
  title: string;
  description: string;
  slug: string;
}

const services: ServiceCard[] = [
  {
    icon: Car,
    title: "Verkeersongevallen",
    description:
      "Betrokken bij een verkeersongeval? Wij helpen u bij het claimen van uw schadevergoeding, van whiplash tot blijvend letsel.",
    slug: "verkeersongevallen",
  },
  {
    icon: Building2,
    title: "Bedrijfsongevallen",
    description:
      "Letsel opgelopen op de werkvloer? Uw werkgever is verantwoordelijk voor een veilige werkplek. Wij staan voor uw rechten.",
    slug: "bedrijfsongevallen",
  },
  {
    icon: Shield,
    title: "AVP",
    description:
      "Schade door toedoen van een ander? Via de aansprakelijkheidsverzekering van de veroorzaker claimen wij uw schade.",
    slug: "avp",
  },
  {
    icon: AlertTriangle,
    title: "Overige Ongevallen",
    description:
      "Sport-, medische of andere ongevallen? Onze experts beoordelen uw zaak en zorgen voor de maximale vergoeding.",
    slug: "overige-ongevallen",
  },
];

function TiltCard({
  service,
  index,
}: {
  service: ServiceCard;
  index: number;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  const Icon = service.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setTilt({
      rotateY: ((x - centerX) / centerX) * 8,
      rotateX: ((centerY - y) / centerY) * 8,
    });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="perspective-container"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
        className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl"
      >
        {/* Gradient border glow on hover */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{
          background: "linear-gradient(135deg, rgba(17,135,199,0.15), rgba(61,165,222,0.1))",
        }} />

        {/* Icon container */}
        <div className="relative mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className="relative mb-3 font-heading text-xl font-bold text-white">
          {service.title}
        </h3>

        <p className="relative mb-6 text-sm leading-relaxed text-white/60">
          {service.description}
        </p>

        <Link
          href={`/diensten/${service.slug}`}
          className="relative inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-light"
        >
          Meer lezen
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-secondary py-24 sm:py-32"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mb-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary"
          >
            Diensten
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading text-3xl font-extrabold text-white sm:text-4xl md:text-5xl"
          >
            Onze Expertises
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mx-auto mt-4 h-1 w-16 origin-left rounded-full bg-gradient-to-r from-primary to-primary-light"
          />
        </div>

        {/* Cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <TiltCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
