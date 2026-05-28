"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Truck, Clock, Shield, Hammer, Trash2, Sparkles } from "lucide-react";

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: "",
    homeSize: "",
    frequency: "once",
    rutEligible: true,
    description: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    contactAddress: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    { id: "flytthjalp", label: "Flytthjälp", icon: Truck },
    { id: "akut_flytt", label: "Akut Flytt", icon: Clock },
    { id: "dodsbo", label: "Dödsbotömning", icon: Trash2 },
    { id: "barhjalp", label: "Bärhjälp / Avlast", icon: Shield },
    { id: "montering", label: "Montering", icon: Hammer },
    { id: "flyttstadning", label: "Flyttstädning", icon: Sparkles },
  ];

  const handleServiceSelect = (id: string) => {
    setFormData({ ...formData, serviceType: id });
    setErrors({ ...errors, serviceType: "" });
    setStep(2);
  };

  const handleNext = () => {
    const currentErrors: Record<string, string> = {};

    if (step === 1 && !formData.serviceType) {
      currentErrors.serviceType = "Vänligen välj en tjänst";
    }
    if (step === 2 && !formData.homeSize) {
      currentErrors.homeSize = "Vänligen ange bostadsyta i kvm";
    }
    if (step === 4) {
      if (!formData.contactName) currentErrors.contactName = "Namn krävs";
      if (!formData.contactPhone) currentErrors.contactPhone = "Telefonnummer krävs";
      if (!formData.contactEmail) currentErrors.contactEmail = "E-postadress krävs";
      if (!formData.contactAddress) currentErrors.contactAddress = "Nuvarande adress krävs";
    }

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }

    setErrors({});
    if (step < 4) {
      setStep(step + 1);
    } else {
      setIsSubmitted(true);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const progressPercent = (step / 4) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto">
      {/* Form Area */}
      <div className="lg:col-span-8 bg-white border border-sand-border/80 p-8 md:p-12 relative overflow-hidden shadow-sm">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-cream-dark">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-craft-accent"
          />
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key={`step-${step}`}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col h-full justify-between"
            >
              {/* Form Content */}
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent">
                  Steg {step} av 4
                </span>

                {/* Step 1: Service Type */}
                {step === 1 && (
                  <div>
                    <h2 className="text-2xl font-display font-light text-charcoal-dark mt-2 mb-8">
                      Vilken <span className="font-semibold text-craft-accent">flytt- eller städtjänst</span> behöver du?
                    </h2>
                    {errors.serviceType && (
                      <p className="text-red-500 text-xs mb-4">{errors.serviceType}</p>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {services.map((srv) => {
                        const Icon = srv.icon;
                        const isSelected = formData.serviceType === srv.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => handleServiceSelect(srv.id)}
                            className={`p-6 border text-center flex flex-col items-center justify-center gap-3 transition-all duration-300 ${
                              isSelected
                                ? "border-craft-accent bg-cream-dark shadow-md"
                                : "border-sand-border/70 bg-white hover:border-craft-accent hover:bg-cream-base/50"
                            }`}
                          >
                            <Icon className={`w-6 h-6 ${isSelected ? "text-craft-accent" : "text-charcoal-dark"}`} />
                            <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark">
                              {srv.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Scope / RUT */}
                {step === 2 && (
                  <div>
                    <h2 className="text-2xl font-display font-light text-charcoal-dark mt-2 mb-8">
                      Beskriv <span className="font-semibold text-craft-accent">omfattningen</span>
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          Bostadsyta (kvm) *
                        </label>
                        <input
                          type="number"
                          placeholder="t.ex. 85"
                          value={formData.homeSize}
                          onChange={(e) => {
                            setFormData({ ...formData, homeSize: e.target.value });
                            setErrors({ ...errors, homeSize: "" });
                          }}
                          className={`w-full p-4 border text-sm focus:outline-none focus:border-craft-accent ${
                            errors.homeSize ? "border-red-500" : "border-sand-border"
                          }`}
                        />
                        {errors.homeSize && <p className="text-red-500 text-xs mt-1">{errors.homeSize}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          Önskad städfrekvens / Antal flyttlass
                        </label>
                        <select
                          value={formData.frequency}
                          onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                          className="w-full p-4 border border-sand-border text-sm focus:outline-none focus:border-craft-accent bg-white"
                        >
                          <option value="once">Engångsuppdrag</option>
                          <option value="weekly">Flerstegsflytt</option>
                          <option value="biweekly">Löpande samarbete</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-3 border border-sand-border/50 p-4 bg-cream-base/50">
                        <input
                          type="checkbox"
                          id="rutEligible"
                          checked={formData.rutEligible}
                          onChange={(e) => setFormData({ ...formData, rutEligible: e.target.checked })}
                          className="w-4 h-4 text-craft-accent border-sand-border focus:ring-0"
                        />
                        <label htmlFor="rutEligible" className="text-xs text-charcoal-light leading-relaxed">
                          Jag vill använda <strong>RUT-avdrag</strong> (ger 50% rabatt på arbetskostnaden för både flytt och städ).
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Description */}
                {step === 3 && (
                  <div>
                    <h2 className="text-2xl font-display font-light text-charcoal-dark mt-2 mb-8">
                      Övrig <span className="font-semibold text-craft-accent">information</span>
                    </h2>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          Beskriv flytten (t.ex. hissar, våningsplan, tunga lyft som piano, känsliga möbler)
                        </label>
                        <textarea
                          rows={6}
                          placeholder="Skriv dina önskemål eller specificera möbler här..."
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          className="w-full p-4 border border-sand-border text-sm focus:outline-none focus:border-craft-accent resize-none"
                        />
                      </div>

                      <div className="border border-dashed border-sand-border p-6 text-center bg-cream-base/30">
                        <p className="text-xs text-charcoal-light/70 font-light">
                          Ladda upp planritning, bilder på bohag eller inventarielista (frivilligt)
                        </p>
                        <span className="inline-block mt-2 text-[10px] font-semibold uppercase tracking-wider text-craft-accent border border-sand-border bg-white px-3 py-1.5 hover:bg-cream-dark transition-colors cursor-pointer">
                          Välj fil
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact Details */}
                {step === 4 && (
                  <div>
                    <h2 className="text-2xl font-display font-light text-charcoal-dark mt-2 mb-8">
                      Var ska vi <span className="font-semibold text-craft-accent">skicka offerten</span>?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          Ditt namn *
                        </label>
                        <input
                          type="text"
                          placeholder="Namn Namnsson"
                          value={formData.contactName}
                          onChange={(e) => {
                            setFormData({ ...formData, contactName: e.target.value });
                            setErrors({ ...errors, contactName: "" });
                          }}
                          className={`w-full p-4 border text-sm focus:outline-none focus:border-craft-accent ${
                            errors.contactName ? "border-red-500" : "border-sand-border"
                          }`}
                        />
                        {errors.contactName && <p className="text-red-500 text-xs mt-1">{errors.contactName}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          Telefonnummer *
                        </label>
                        <input
                          type="tel"
                          placeholder="t.ex. 070-1234567"
                          value={formData.contactPhone}
                          onChange={(e) => {
                            setFormData({ ...formData, contactPhone: e.target.value });
                            setErrors({ ...errors, contactPhone: "" });
                          }}
                          className={`w-full p-4 border text-sm focus:outline-none focus:border-craft-accent ${
                            errors.contactPhone ? "border-red-500" : "border-sand-border"
                          }`}
                        />
                        {errors.contactPhone && <p className="text-red-500 text-xs mt-1">{errors.contactPhone}</p>}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          E-postadress *
                        </label>
                        <input
                          type="email"
                          placeholder="namn@epost.se"
                          value={formData.contactEmail}
                          onChange={(e) => {
                            setFormData({ ...formData, contactEmail: e.target.value });
                            setErrors({ ...errors, contactEmail: "" });
                          }}
                          className={`w-full p-4 border text-sm focus:outline-none focus:border-craft-accent ${
                            errors.contactEmail ? "border-red-500" : "border-sand-border"
                          }`}
                        />
                        {errors.contactEmail && <p className="text-red-500 text-xs mt-1">{errors.contactEmail}</p>}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark mb-2">
                          Från Adress (Nuvarande) *
                        </label>
                        <input
                          type="text"
                          placeholder="Gata 12, Lund"
                          value={formData.contactAddress}
                          onChange={(e) => {
                            setFormData({ ...formData, contactAddress: e.target.value });
                            setErrors({ ...errors, contactAddress: "" });
                          }}
                          className={`w-full p-4 border text-sm focus:outline-none focus:border-craft-accent ${
                            errors.contactAddress ? "border-red-500" : "border-sand-border"
                          }`}
                        />
                        {errors.contactAddress && <p className="text-red-500 text-xs mt-1">{errors.contactAddress}</p>}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center border-t border-sand-border/50 pt-8 mt-12">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-dark hover:text-craft-accent transition-colors py-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Bakåt</span>
                  </button>
                ) : (
                  <div />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 flex items-center gap-2 transition-all duration-300 shadow-md shadow-craft-accent/5"
                >
                  <span>{step === 4 ? "Skicka Förfrågan" : "Nästa"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 rounded-full bg-craft-accent flex items-center justify-center mx-auto mb-6 text-white shadow-xl shadow-craft-accent/15">
                <Check className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-display font-light text-charcoal-dark mb-4">
                Tack för din <span className="font-semibold text-craft-accent">offertförfrågan</span>!
              </h2>
              <p className="text-sm text-charcoal-light/80 font-light max-w-md mx-auto leading-relaxed mb-8">
                Vi har tagit emot dina uppgifter och en flyttspecialist återkommer med prisförslag och tillgängliga datum inom kort (vanligtvis samma dag).
              </p>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setIsSubmitted(false);
                  setFormData({
                    serviceType: "",
                    homeSize: "",
                    frequency: "once",
                    rutEligible: true,
                    description: "",
                    contactName: "",
                    contactPhone: "",
                    contactEmail: "",
                    contactAddress: "",
                  });
                }}
                className="border border-charcoal-dark hover:border-craft-accent hover:text-craft-accent text-charcoal-dark text-xs font-semibold uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Gör en ny förfrågan
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Trust Sidebar */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-charcoal-dark text-white p-8 border border-dark-border relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.1),transparent_70%)]" />
          <div className="relative z-10">
            <h3 className="text-lg font-display font-medium text-white mb-6">
              Varför välja <span className="text-craft-accent">Sandus Flytt</span>?
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-3 items-start">
                <div className="mt-1 p-1 bg-craft-accent text-white rounded-full">
                  <Check className="w-3 h-3" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                    Fullt Försäkrade
                  </h4>
                  <p className="text-[11px] text-white/60 font-light mt-0.5 leading-relaxed">
                    Trygghet först. Vi täcker alla eventuella skador under transport och bärande.
                  </p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="mt-1 p-1 bg-craft-accent text-white rounded-full">
                  <Check className="w-3 h-3" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                    Erfarna Flyttkarlar
                  </h4>
                  <p className="text-[11px] text-white/60 font-light mt-0.5 leading-relaxed">
                    Vi bär säkert och ergonomiskt. Dina känsliga ägodelar är helt trygga hos oss.
                  </p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="mt-1 p-1 bg-craft-accent text-white rounded-full">
                  <Check className="w-3 h-3" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                    Flytthjälp & Städ i ett
                  </h4>
                  <p className="text-[11px] text-white/60 font-light mt-0.5 leading-relaxed">
                    Vi kan sköta både transporten och städningen på den gamla adressen med garanti.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* RUT-avdrag Box */}
        <div className="bg-cream-dark p-6 border border-sand-border/80 text-charcoal-dark">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-craft-accent mb-2">
            RUT-AVDRAG FÖR FLYTT
          </h4>
          <p className="text-[11px] text-charcoal-light/80 font-light leading-relaxed">
            Visste du att flytthjälp ingår i RUT-avdraget? Du får 50% rabatt på arbetskostnaden för packning, bärande, montering och transport. Vi sköter all kontakt med Skatteverket och drar av avdraget direkt på fakturan.
          </p>
        </div>
      </div>
    </div>
  );
}
