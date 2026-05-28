"use client";

import { motion, Variants } from "framer-motion";
import { Sparkles, Shield, Clock, Truck, Hammer, Trash2 } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const services = [
    {
      icon: Truck,
      title: "Trygg Flytthjälp",
      description: "Komplett flytt av bohag för privatpersoner och företag i Skåne. Vi packar, transporterar och bär.",
      tag: "Populärast",
    },
    {
      icon: Clock,
      title: "Akut Flytthjälp",
      description: "Behöver du flytta med kort varsel? Vi erbjuder akuthjälp även på helger och röda dagar.",
      tag: "Akut Service",
    },
    {
      icon: Trash2,
      title: "Dödsbo & Tömning",
      description: "Respektfull tömning, sortering och bortforsling av möbler till soptipp eller secondhand.",
      tag: "Bortforsling",
    },
    {
      icon: Shield,
      title: "Bärhjälp / Avlastning",
      description: "Behöver du bara muskler? Vi hjälper till att lasta på eller av din lastbil, släpvagn eller container.",
      tag: "Endast bärhjälp",
    },
    {
      icon: Hammer,
      title: "Montering & Nermontering",
      description: "Vi skruvar ner sängar, garderober och bord inför flytten och monterar upp dem på nya adressen.",
      tag: "Bekvämt",
    },
    {
      icon: Sparkles,
      title: "Flyttstädning med Garanti",
      description: "Grundlig flyttstädning som uppfyller Mäklarsamfundets krav. Vi lämnar 7 dagars garanti.",
      tag: "Nöjd Garanti",
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-cream-dark/40 py-24 md:py-32 border-t border-sand-border/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-craft-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Våra Tjänster
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-charcoal-dark leading-[1.2]">
            Flytt & relaterade tjänster <br />
            <span className="font-semibold text-craft-accent">utförda med högsta trygghet.</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => {
            const ServiceIcon = service.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white border border-sand-border/70 p-8 flex flex-col justify-between group transition-all duration-300 hover:border-craft-accent hover:shadow-xl hover:shadow-craft-accent/5 relative overflow-hidden"
              >
                {/* Ambient glow on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.04),transparent_70%)] group-hover:bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.1),transparent_70%)] transition-all duration-500" />
                
                <div>
                  {/* Icon + Tag row */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-3 bg-cream-base border border-sand-border/50 text-charcoal-dark group-hover:bg-craft-accent group-hover:text-white group-hover:border-craft-accent transition-all duration-300">
                      <ServiceIcon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent bg-cream-base px-2.5 py-1 border border-sand-border/40">
                      {service.tag}
                    </span>
                  </div>
                  
                  {/* Title + Description */}
                  <h3 className="text-lg font-semibold text-charcoal-dark mb-3 group-hover:text-craft-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-charcoal-light/80 font-light leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>
                
                {/* CTA link at bottom */}
                <Link
                  href="/offert"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal-dark group-hover:text-craft-accent transition-colors pt-4 border-t border-sand-border/40 w-full"
                >
                  <span>Begär Offert</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
