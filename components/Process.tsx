"use client";

import { motion, Variants } from "framer-motion";
import { MessageSquare, Calendar, Truck, CheckCircle, ShieldCheck } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: MessageSquare,
      number: "01",
      title: "Begär Prisförslag",
      description: "Fyll i vårt offertformulär med uppgifter om bostadens storlek och önskade tjänster.",
    },
    {
      icon: Calendar,
      number: "02",
      title: "Boka Datum & Tid",
      description: "Vi stämmer av detaljer, ger ett fast pris eller timpris och bokar in din flyttdag.",
    },
    {
      icon: Truck,
      number: "03",
      title: "Vi Flyttar & Transporterar",
      description: "Våra professionella flyttkarlar lastar, kör säkert och bär allt på plats i nya bostaden.",
    },
    {
      icon: CheckCircle,
      number: "04",
      title: "Städning & Montering",
      description: "Vi kan även montera upp möbler och utföra en fullständig flyttstädning med garanti.",
    },
  ];

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-cream-base py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-craft-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Hur Det Fungerar
            </span>
            <span className="w-8 h-[1px] bg-craft-accent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-charcoal-dark leading-[1.2]">
            En helt stressfri flytt <span className="font-semibold text-craft-accent">i fyra enkla steg.</span>
          </h2>
        </div>

        {/* Steps Timeline Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
        >
          {/* Desktop Timeline Line Connector */}
          <div className="hidden lg:block absolute top-8 left-4 right-4 h-[1px] bg-sand-border z-0" />

          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex flex-col items-center text-center relative z-10 group"
              >
                {/* Step Circle Icon Container */}
                <div className="w-16 h-16 rounded-full bg-white border border-sand-border flex items-center justify-center relative shadow-sm group-hover:border-craft-accent transition-colors duration-300">
                  <StepIcon className="w-6 h-6 text-charcoal-dark group-hover:text-craft-accent transition-colors duration-300" />
                  
                  {/* Step Number Badge */}
                  <span className="absolute -top-1 -right-1 bg-craft-accent text-white text-[9px] font-bold w-5 h-5 rounded-full flex items-center justify-center border border-white">
                    {step.number}
                  </span>
                </div>

                {/* Text content */}
                <h3 className="text-base font-semibold text-charcoal-dark mt-6 mb-2 group-hover:text-craft-accent transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed max-w-[240px]">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Guarantee Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 bg-white border border-sand-border/80 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-4xl mx-auto shadow-sm"
        >
          <div className="flex gap-4 items-start max-w-xl">
            <div className="p-3 bg-cream-dark text-craft-accent shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-charcoal-dark uppercase tracking-wider mb-2">
                100% Trygghetsgaranti
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed">
                Dina tillhörigheter är i trygga händer. Vi är fullt ansvarsförsäkrade under hela flyttprocessen och transporten. Om något mot förmodan skulle skadas under arbetet, ersätter vi det till fullo utan krångel.
              </p>
            </div>
          </div>
          <a
            href="/offert"
            className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-8 py-4.5 transition-all duration-300 shrink-0 shadow-md shadow-craft-accent/5 hover:shadow-craft-accent/10"
          >
            Boka Flytt Nu
          </a>
        </motion.div>

      </div>
    </section>
  );
}
