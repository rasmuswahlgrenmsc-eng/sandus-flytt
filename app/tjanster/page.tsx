import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, Check, Truck, Clock, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Våra Flytt- och Städtjänster – Sandus Flytt i Skåne",
  description: "Utforska vårt utbud av flytt- och städtjänster. Vi erbjuder professionell flytthjälp, bärhjälp, möbelmontering och flyttstädning i Lund, Malmö och hela Skåne.",
};

export default function ServicesPage() {
  const details = [
    {
      title: "Trygg Flytthjälp för hem & kontor",
      price: "Fasta priser & timdebitering (efter RUT)",
      description: "Vi tar hand om hela eller delar av din flytt i Skåne. Vår erfarna personal packar dina saker i flyttkartonger, transporterar tryggt i våra flyttbilar och bär upp allt på plats i din nya bostad.",
      features: [
        "Packning och emballering av bohag",
        "Säker transport med ansvarsförsäkring",
        "Muskler för tunga lyft och bärande",
        "Utlåning av slitstarka flyttkartonger",
        "RUT-avdrag på 50% av arbetskostnaden"
      ],
      link: "/offert?service=flytthjalp",
      icon: Truck
    },
    {
      title: "Akut Flytthjälp med kort varsel",
      price: "Helger & röda dagar utan extra krångel",
      description: "Ibland uppstår behov av omedelbar hjälp. Vi erbjuder akut flytthjälp och möbeltransport med kort varsel i Lund och Malmö, sju dagar i veckan. Vi rycker ut när andra har stängt.",
      features: [
        "Snabba transporter inom hela Skåne",
        "Tömning och flytt på helger och röda dagar",
        "Bärhjälp av enstaka tunga möbler (t.ex. piano)",
        "Hämtning av köpta möbler (t.ex. Blocket, IKEA)",
        "Montering och nermontering av möbler"
      ],
      link: "/offert?service=akut_flytt",
      icon: Clock
    },
    {
      title: "Flyttstädning med Besiktningsgaranti",
      price: "Fast kvm-pris (Kontakta oss)",
      description: "Att flytta är tidskrävande och städningen är ofta det tyngsta momentet. Vi städar din gamla bostad grundligt enligt Mäklarsamfundets krav så att du kan fokusera på ditt nya hem.",
      features: [
        "Komplett rengöring av ugn, spis, kyl & frys",
        "Avkalkning och djuprengöring av badrum & toalett",
        "Fönsterputsning av alla sidor ingår alltid",
        "Rengöring av alla skåp, lådor och lister",
        "Städgaranti som gäller i 7 dagar"
      ],
      link: "/offert?service=flyttstadning",
      icon: Sparkles
    }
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
                Våra Tjänster
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
              Flytthjälp & städtjänster <br />
              <span className="font-semibold text-craft-accent">för en smidigare flytt.</span>
            </h1>
            <p className="text-base md:text-lg text-charcoal-light/80 font-light leading-relaxed">
              Vi erbjuder kompletta och säkra helhetslösningar för din flytt i Skåne. Vår ansvarsförsäkring täcker ditt bohag, och vi drar av 50% RUT-avdrag direkt på din faktura.
            </p>
          </div>

          {/* Detailed Services Stack */}
          <div className="space-y-16">
            {details.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-sand-border/70 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden shadow-sm"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.04),transparent_70%)] pointer-events-none" />
                  
                  {/* Left: Info */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-cream-dark text-craft-accent">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="text-xl md:text-2xl font-display font-semibold text-charcoal-dark">
                          {srv.title}
                        </h2>
                        <p className="text-xs font-bold text-craft-accent mt-0.5 tracking-wider uppercase">
                          {srv.price}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-charcoal-light/85 font-light leading-relaxed">
                      {srv.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={srv.link}
                        className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 inline-flex items-center gap-2 transition-colors shadow-md"
                      >
                        <span>Få Prisförslag</span>
                        <ArrowRight className="w-4.5 h-4.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Checkmarks */}
                  <div className="lg:col-span-5 bg-cream-base/50 border border-sand-border/40 p-6 md:p-8">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-4">
                      VAD SOM ALLTID INGÅR:
                    </h3>
                    <ul className="space-y-3">
                      {srv.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex gap-2.5 items-start">
                          <Check className="w-4 h-4 text-craft-accent shrink-0 mt-0.5" />
                          <span className="text-xs text-charcoal-light font-light leading-relaxed">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>
      <Footer />
    </>
  );
}
