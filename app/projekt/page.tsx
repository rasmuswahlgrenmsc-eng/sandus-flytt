"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeforeAfter from "@/components/BeforeAfter";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, ArrowUpRight } from "lucide-react";

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "Alla Projekt" },
    { id: "flytthjalp", name: "Flytthjälp" },
    { id: "flyttstadning", name: "Flyttstädning" },
  ];

  const projects = [
    {
      title: "Komplett bohagsflytt av 4-rumsvilla",
      location: "Professorsstaden, Lund",
      category: "flytthjalp",
      image: "/hero-cover.png",
      description: "Packning, nedmontering, transport samt uppmontering av 140 kvm bohag i nyproducerad villa."
    },
    {
      title: "Flyttstädning av lägenhet med balkong",
      location: "Västra Hamnen, Malmö",
      category: "flyttstadning",
      image: "/before.png",
      description: "Noggrann urstädning av 75 kvm inklusive komplett ugnsrengöring, kalkborttagning och fönsterputs. Godkänd vid första besiktningen."
    },
    {
      title: "Kontorsflytt och avlastning för IT-företag",
      location: "Ideon Science Park, Lund",
      category: "flytthjalp",
      image: "/hero-feature.png",
      description: "Bärhjälp och säker transport av skrivbord, skärmar och arkivskåp för 15 arbetsplatser under en helg."
    }
  ];

  const filteredProjects = activeCategory === "all"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-24 bg-cream-base">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-craft-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                Referensprojekt
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
              Våra resultat talar <span className="font-semibold text-craft-accent">för sig själva.</span>
            </h1>
            <p className="text-base md:text-lg text-charcoal-light/80 font-light leading-relaxed">
              Här presenterar vi ett urval av uppdrag vi utfört i Lund, Malmö och Skåne. Dra i reglaget nedan för att se före- och efterbilder från en av våra flyttstädningar.
            </p>
          </div>

          {/* Before/After Section */}
          <div className="mb-24">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[1px] bg-craft-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                Före / Efter
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-display font-semibold text-charcoal-dark mb-6">
              Se skillnaden med en <span className="text-craft-accent">ordentlig flyttstädning</span>
            </h2>
            <BeforeAfter beforeImage="/before.png" afterImage="/after.png" />
          </div>

          {/* Projects Gallery */}
          <div className="border-t border-sand-border/60 pt-20">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
              <h2 className="text-xl md:text-2xl font-display font-semibold text-charcoal-dark">
                Utvalda kunduppdrag
              </h2>
              
              {/* Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors border ${
                      activeCategory === cat.id
                        ? "bg-charcoal-dark text-white border-charcoal-dark"
                        : "bg-white text-charcoal-dark border-sand-border/70 hover:border-craft-accent hover:text-craft-accent"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.article
                    layout
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white border border-sand-border/60 flex flex-col justify-between group overflow-hidden shadow-sm hover:shadow-xl hover:shadow-craft-accent/5 hover:border-craft-accent transition-all duration-300"
                  >
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden bg-charcoal-light">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                      />
                      <span className="absolute bottom-4 left-4 glassmorphism-dark text-white text-[9px] font-semibold uppercase tracking-wider px-2.5 py-1">
                        {project.category === "flytthjalp" ? "Flytthjälp" : "Flyttstädning"}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-craft-accent text-[10px] font-semibold uppercase tracking-wider mb-2">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{project.location}</span>
                        </div>
                        <h3 className="text-base font-semibold text-charcoal-dark mb-2 group-hover:text-craft-accent transition-colors duration-300">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed mb-6">
                          {project.description}
                        </p>
                      </div>

                      <a
                        href="/offert"
                        className="inline-flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-charcoal-dark group-hover:text-craft-accent transition-colors pt-4 border-t border-sand-border/30 w-full"
                      >
                        <span>Begär offert för liknande</span>
                        <ArrowUpRight className="w-4.5 h-4.5" />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
