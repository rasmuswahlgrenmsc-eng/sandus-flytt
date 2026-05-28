"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Phone } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const threshold = isHome ? 250 : 50;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  const navLinks = [
    { name: "Hem", href: "/" },
    { name: "Tjänster", href: "/tjanster" },
    { name: "Projekt", href: "/projekt" },
    { name: "Om oss", href: "/om-oss" },
  ];

  let headerClasses = "fixed top-0 left-0 w-full z-50 transition-all duration-500 ";
  if (isHome) {
    if (isScrolled) {
      headerClasses += "translate-y-0 opacity-100 glassmorphism py-3 shadow-md border-b border-sand-border/50";
    } else {
      headerClasses += "-translate-y-full opacity-0 pointer-events-none py-5";
    }
  } else {
    if (isScrolled) {
      headerClasses += "translate-y-0 glassmorphism py-3 shadow-md border-b border-sand-border/50";
    } else {
      headerClasses += "translate-y-0 bg-cream-base/90 py-5 border-b border-sand-border/30";
    }
  }

  return (
    <header className={headerClasses} style={{ viewTransitionName: "site-header" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="relative w-36 h-10 flex items-center">
          <Image
            src="/logo.png"
            alt="Sandus Flytt"
            fill
            className="object-contain object-left font-semibold"
            priority
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-2 text-xs font-semibold uppercase tracking-wider transition-colors duration-300 hover:text-craft-accent ${
                  isActive ? "text-craft-accent" : "text-charcoal-dark"
                }`}
              >
                <span>{link.name}</span>
                {isActive ? (
                  <motion.div
                    layoutId="activeNavBorder"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-craft-accent"
                  />
                ) : (
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-craft-accent transition-all duration-300 group-hover:w-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:0769899686"
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-dark hover:text-craft-accent transition-colors"
          >
            <Phone className="w-4 h-4 text-craft-accent" />
            <span>076-989 96 86</span>
          </a>
          <Link
            href="/offert"
            className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-all duration-300 shadow-xl shadow-craft-accent/5 flex items-center gap-2"
          >
            <span>Boka Flytthjälp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-charcoal-dark hover:text-craft-accent transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40 md:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-cream-base border-l border-sand-border z-50 p-8 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between mb-12">
                <Link href="/" className="relative w-32 h-10" onClick={() => setIsMobileMenuOpen(false)}>
                  <Image
                    src="/logo.png"
                    alt="Sandus Flytt Logo"
                    fill
                    className="object-contain object-left"
                  />
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-charcoal-dark hover:text-craft-accent transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Mobile Links */}
              <nav className="flex flex-col gap-6 mb-12">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-sm font-semibold uppercase tracking-wider py-2 border-b border-sand-border/30 hover:text-craft-accent transition-colors ${
                        isActive ? "text-craft-accent" : "text-charcoal-dark"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              {/* Mobile CTAs */}
              <div className="flex flex-col gap-6 mt-auto">
                <a
                  href="tel:0769899686"
                  className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-charcoal-dark hover:text-craft-accent transition-colors py-2"
                >
                  <Phone className="w-5 h-5 text-craft-accent" />
                  <span>076-989 96 86</span>
                </a>
                <Link
                  href="/offert"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider py-4 text-center transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Boka Flytthjälp</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
