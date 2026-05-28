"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, ArrowRight, Shield, Award, Clock, Star } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Scroll transforms for the fullscreen cover (Layer 1)
  const bgScale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const introOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const introY = useTransform(scrollY, [0, 450], [0, -80]);
  const overlayOpacity = useTransform(scrollY, [0, 800], [0.65, 0.4]);

  const trustBadges = [
    { Icon: Shield, title: "Trygg Flytt", subtext: "Fullt ansvarsförsäkrade under transport" },
    { Icon: Award, title: "Erfarna Bärare", subtext: "Vår personal hanterar ditt bohag varsamt" },
    { Icon: Clock, title: "Snabba & Akuta", subtext: "Akuthjälp helger och röda dagar" },
    { Icon: Star, title: "RUT-avdrag 50%", subtext: "Vi drar av skatteavdraget direkt" },
  ];

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Layer 1: Fullscreen Sticky Cover */}
      <div className="relative h-screen w-full overflow-hidden sticky top-0 z-0">
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 bg-charcoal-dark">
          <Image
            src="/hero-cover.png"
            alt="Professionell flyttfirma i Lund och Malmö"
            fill
            priority
            className="object-cover"
          />
        </motion.div>
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black z-10" />

        {/* Hero Content Overlay */}
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
        >
          {/* Logo container: inverted to make it white on dark background */}
          <div className="relative w-72 sm:w-96 h-24 mb-8 brightness-0 invert">
            <Image
              src="/logo.png"
              alt="Sandus Flytt Logo"
              fill
              priority
              className="object-contain"
            />
          </div>
          <h2 className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-craft-accent mb-4">
            Trygg & Prisvärd Flytthjälp i Skåne
          </h2>
          <p className="text-white/80 text-xs sm:text-sm font-light max-w-md tracking-wider leading-relaxed">
            Professionell flytthjälp, bärhjälp, dödsbotömning, möbelmontering och flyttstädning med full garanti.
          </p>

          {/* Scroll hint indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold">
              Upptäck Våra Tjänster
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <ChevronDown className="w-5 h-5 text-craft-accent" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Layer 2: Main Content (slides up over Cover) */}
      <section className="relative z-10 bg-cream-base border-t border-sand-border/80 py-24 md:py-32 shadow-[0_-15px_30px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
            {/* Left Column: Copy + Trust Badges */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[1px] bg-craft-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                  Välkommen till Sandus Flytt
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
                Vi flyttar ditt hem, <br />
                <span className="font-semibold text-craft-accent">säkert och smidigt.</span>
              </h1>

              <p className="text-sm md:text-base text-charcoal-light/90 font-light leading-relaxed mb-8 max-w-xl">
                Sandus Flytt utgår från Lund och Malmö och servar hela Skåne dagligen. Vi vet att varje flytt är unik och kräver omsorg. Därför erbjuder vi ett brett utbud av tjänster: från komplett flytthjälp och packning till bärhjälp av enstaka tunga möbler och slutgiltig flyttstädning med godkänd-garanti. Vi kör även dödsbon och bortforsling till soptipp.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="/offert"
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-8 py-4.5 flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-xl hover:shadow-craft-accent/10"
                >
                  <span>Boka Flytthjälp Nu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projekt"
                  className="border border-charcoal-dark/30 hover:border-craft-accent text-charcoal-dark hover:text-craft-accent text-xs font-semibold uppercase tracking-wider px-8 py-4.5 flex items-center justify-center transition-all duration-300"
                >
                  Se Våra Projekt
                </Link>
              </div>

              {/* Trust Badges Grid */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-8 border-t border-sand-border/70 pt-8">
                {trustBadges.map((badge, idx) => {
                  const Icon = badge.Icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-craft-accent shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-semibold text-charcoal-dark uppercase tracking-wider">
                          {badge.title}
                        </h4>
                        <p className="text-[11px] text-charcoal-light/75 font-light leading-normal mt-0.5">
                          {badge.subtext}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Feature Panel */}
            <div className="lg:col-span-6 relative w-full h-[350px] sm:h-[450px] lg:h-[500px]">
              <div className="w-full h-full relative border border-sand-border shadow-2xl overflow-hidden group bg-charcoal-light">
                <Image
                  src="/hero-feature.png"
                  alt="Säker och pålitlig möbeltransport i Skåne"
                  fill
                  className="object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6 glassmorphism-dark text-white p-6 max-w-sm">
                  <p className="text-[10px] uppercase tracking-wider text-craft-accent font-semibold mb-1">
                    Vår Styrka
                  </p>
                  <h3 className="font-display font-medium text-base mb-1">
                    Komplett Helhetslösning
                  </h3>
                  <p className="text-xs text-white/70 font-light leading-relaxed">
                    Slipp koordinera flera företag. Vi tar hand om både packning, flytt, möbelmontering och flyttstädning med besiktningsgaranti.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
