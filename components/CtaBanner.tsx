"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-charcoal-dark text-white py-24 border-t border-b border-dark-border relative overflow-hidden">
      {/* Accent glow at 6% opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,158,11,0.06),transparent_50%)] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl font-display font-light mb-6">
          Ska du flytta? <span className="font-semibold text-craft-accent">Låt oss ta hand om det tunga.</span>
        </h2>
        <p className="text-sm md:text-base text-white/70 font-light mb-10 max-w-xl mx-auto leading-relaxed">
          Vi erbjuder trygg, prisvärd och effektiv flytthjälp i hela Skåne. Oavsett om du behöver bärhjälp, packning, dödsbotömning eller flyttstädning har vi lösningen för dig.
        </p>
        <Link
          href="/offert"
          className="inline-flex items-center gap-2 bg-craft-accent hover:bg-white hover:text-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-8 py-4.5 transition-all duration-300 shadow-xl shadow-craft-accent/15"
        >
          <span>Få Fri Offert Nu</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
