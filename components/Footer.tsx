"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Globe } from "lucide-react";

export default function Footer() {
  const serviceAreas = [
    "Lund City", "Malmö", "Helsingborg", "Staffanstorp",
    "Lomma", "Burlöv", "Kävlinge", "Landskrona",
    "Eslöv", "Höör", "Sjöbo", "Ystad"
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-charcoal-dark text-white pt-24 pb-12 relative overflow-hidden"
      style={{ viewTransitionName: "site-footer" }}
    >
      {/* Background Subtle glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.04),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section A: Map + Service Area Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-dark-border mb-16">
          {/* Map */}
          <div className="lg:col-span-6 overflow-hidden border border-dark-border">
            <iframe
              src="https://maps.google.com/maps?q=Vikingav%C3%A4gen%206,%20Lund,%20Sweden&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="grayscale opacity-70 contrast-125 w-full h-[280px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sandus Flytt Karta"
            />
          </div>

          {/* Service Area Grid */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-[1px] bg-craft-accent" />
                <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent">
                  Vårt Område
                </span>
              </div>
              <h3 className="text-xl font-display font-light text-white mb-6">
                Vi flyttar bohag och gods <span className="font-semibold text-craft-accent">i hela Skåne dagligen.</span>
              </h3>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {serviceAreas.map((area, idx) => (
                <span
                  key={idx}
                  className="text-[11px] bg-charcoal-light border border-dark-border/50 py-3 px-4 text-center text-white/80 font-light hover:border-craft-accent hover:text-white transition-all duration-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section B: 4-Column Corporate Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          {/* Column 1: Profile */}
          <div className="lg:col-span-4 space-y-6">
            <div className="relative w-40 h-10 brightness-0 invert">
              <Image
                src="/logo.png"
                alt="Sandus Flytt Logo"
                fill
                className="object-contain object-left font-semibold"
              />
            </div>
            <p className="text-xs text-white/60 font-light leading-relaxed max-w-sm">
              Sandus Flytt är din pålitliga partner för trygg flytthjälp, packning, bortforsling samt flyttstädning i Skåne.
            </p>
            <div className="text-[10px] text-white/40">
              <p>F-skatt registrerad</p>
              <p className="mt-0.5">Fullt försäkrade transporter</p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Navigering
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-xs text-white/70 hover:text-craft-accent transition-colors font-light">
                  Hem
                </Link>
              </li>
              <li>
                <Link href="/tjanster" className="text-xs text-white/70 hover:text-craft-accent transition-colors font-light">
                  Tjänster
                </Link>
              </li>
              <li>
                <Link href="/projekt" className="text-xs text-white/70 hover:text-craft-accent transition-colors font-light">
                  Projekt
                </Link>
              </li>
              <li>
                <Link href="/om-oss" className="text-xs text-white/70 hover:text-craft-accent transition-colors font-light">
                  Om oss
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Kontakt
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-craft-accent shrink-0" />
                <a href="tel:0769899686" className="text-xs text-white/70 hover:text-craft-accent transition-colors font-light">
                  076-989 96 86
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-craft-accent shrink-0" />
                <a href="mailto:info@sandusflytt.se" className="text-xs text-white/70 hover:text-craft-accent transition-colors font-light">
                  info@sandusflytt.se
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4 text-craft-accent shrink-0" />
                <span className="text-xs text-white/70 font-light">
                  www.sandusflytt.se
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Address */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Kontor
            </h4>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-craft-accent shrink-0 mt-0.5" />
              <div className="text-xs text-white/70 font-light leading-relaxed">
                <p>Vikingavägen 6</p>
                <p>224 77 Lund</p>
                <p className="text-[10px] text-white/40 mt-1">Öppettider: Mån-Sön 08:00-20:00 (Även akuthjälp helger)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section C: Bottom Bar */}
        <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/40 font-light">
            © {currentYear} Sandus Flytt. Alla rättigheter reserverade.
          </p>
          <div className="flex gap-4 text-[10px] text-white/40">
            <Link href="#" className="hover:text-craft-accent transition-colors">
              Sitemap
            </Link>
            <span>•</span>
            <Link href="#" className="hover:text-craft-accent transition-colors">
              Integritetspolicy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
