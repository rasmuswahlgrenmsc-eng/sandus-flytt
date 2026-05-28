import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Få en fri offertförfrågan på flytt & städ – Sandus Flytt",
  description: "Boka flytthjälp, bärhjälp eller flyttstädning i Skåne. Fyll i vår enkla 4-stegs offert för prisförslag med RUT-avdrag.",
};

export default function OffertPage() {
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
                Offertförfrågan
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
              Få en skräddarsydd <span className="font-semibold text-craft-accent">offert på flytt & städ.</span>
            </h1>
            <p className="text-base md:text-lg text-charcoal-light/80 font-light leading-relaxed">
              Fyll i formuläret nedan för att få ett prisförslag anpassat efter dina flyttförutsättningar. Det tar under två minuter och är helt utan förpliktelser.
            </p>
          </div>

          {/* Form Component */}
          <QuoteForm />

        </div>
      </main>
      <Footer />
    </>
  );
}
