import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Users, Shield, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Om oss – Sandus Flytt i Skåne",
  description: "Läs mer om Sandus Flytt. Din lokala partner för flytthjälp, bärhjälp, dödsbo och städning i Lund och Malmö. Trygga anställningsvillkor och F-skatt.",
};

export default function AboutPage() {
  const values = [
    {
      icon: Users,
      title: "Kundnära service",
      description: "Vi är en lokal flyttfirma i Skåne som värdesätter personlig kontakt och trygga avtal. Vi anpassar oss helt efter dina önskemål.",
    },
    {
      icon: Shield,
      title: "Ansvarsförsäkrad flytt",
      description: "Ditt bohag är skyddat. Vi är fullt försäkrade för transport och bärhjälp så att du kan luta dig tillbaka.",
    },
    {
      icon: Heart,
      title: "Schyssta villkor",
      description: "Vi tror på att schyssta arbetsvillkor bygger ett starkt team. Vår personal arbetar under säkra förhållanden med rättvisa villkor.",
    },
  ];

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
                Om oss
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
              Vi bär och flyttar med <span className="font-semibold text-craft-accent">omsorg om dina ägodelar.</span>
            </h1>
            <p className="text-base md:text-lg text-charcoal-light/80 font-light leading-relaxed">
              Sandus Flytt grundades med en tydlig vision: att erbjuda prisvärd, trygg och effektiv flytthjälp och slutstädning i Skåne för både privatpersoner och företag.
            </p>
          </div>

          {/* Grid: Story & Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
            <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-charcoal-light/80 font-light leading-relaxed">
              <p>
                Vi på Sandus Flytt hjälper dagligen kunder i Lund, Malmö och närliggande områden med allt som rör flytten. Oavsett om du behöver bärhjälp av enstaka inköpta möbler eller en hel flytt av ett stort dödsbo, hanterar vi uppdraget med samma höga engagemang.
              </p>
              <p>
                Det som särskiljer oss är vår flexibilitet. Vi erbjuder akut flytthjälp med kort varsel, även på helger och röda dagar utan krångel. Vi kombinerar även flytthjälpen med flyttstädning vilket sparar dig både tid och logistiska utmaningar.
              </p>
              
              <div className="border-t border-sand-border/60 pt-6 mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-4">
                  VÅRA DRIFTSTANDARDER
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <li className="flex items-center gap-2.5 text-xs text-charcoal-dark font-medium">
                    <CheckCircle className="w-4 h-4 text-craft-accent" />
                    <span>Godkänd för F-skatt</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-charcoal-dark font-medium">
                    <CheckCircle className="w-4 h-4 text-craft-accent" />
                    <span>Trafiktillstånd för gods</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-charcoal-dark font-medium">
                    <CheckCircle className="w-4 h-4 text-craft-accent" />
                    <span>Helg- och akutflytt</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs text-charcoal-dark font-medium">
                    <CheckCircle className="w-4 h-4 text-craft-accent" />
                    <span>100% nöjd städgaranti</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 relative h-[300px] sm:h-[400px] border border-sand-border shadow-xl bg-charcoal-light">
              <Image
                src="/hero-cover.png"
                alt="Sandus Flytt flyttbil och kartonger"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Section: Core Values */}
          <div className="border-t border-sand-border/60 pt-20">
            <div className="text-center mb-16">
              <h2 className="text-2xl sm:text-3xl font-display font-light text-charcoal-dark">
                Våra tre <span className="font-semibold text-craft-accent">kärnvärden.</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div key={idx} className="bg-white border border-sand-border/60 p-8 shadow-sm">
                    <div className="p-3 bg-cream-dark text-craft-accent inline-block mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-semibold text-charcoal-dark mb-3 uppercase tracking-wider">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-light/75 font-light leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
