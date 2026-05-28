"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Check } from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: { label: string; value: string }[];
  inputRequired?: "text" | "tel" | "email" | "address";
}

const getBotMessage = (step: number, msgCount: number): Message | null => {
  const id = `bot-${step}-${msgCount}`;
  switch (step) {
    case 0:
      return {
        id,
        sender: "bot",
        text: "Hej! Välkommen till Sandus Flytt. Vad trevligt att du vill ha hjälp med din flytt eller städning. Vilken tjänst söker du?",
        options: [
          { label: "Flytthjälp", value: "flytthjalp" },
          { label: "Akut Flytt", value: "akut_flytt" },
          { label: "Dödsbotömning", value: "dodsbo" },
          { label: "Bärhjälp", value: "barhjalp" },
          { label: "Flyttstädning", value: "flyttstadning" },
        ],
      };
    case 1:
      return {
        id,
        sender: "bot",
        text: "Hur stor yta har bostaden som ska tömmas eller städas (kvadratmeter)?",
        options: [
          { label: "Mindre än 50 kvm", value: "<50" },
          { label: "50 - 100 kvm", value: "50-100" },
          { label: "101 - 150 kvm", value: "101-150" },
          { label: "Över 150 kvm", value: ">150" },
        ],
      };
    case 2:
      return {
        id,
        sender: "bot",
        text: "När vill du att flytten sker?",
        options: [
          { label: "Så snart som möjligt", value: "asap" },
          { label: "Inom 2 veckor", value: "2weeks" },
          { label: "Inom en månad", value: "1month" },
          { label: "Vill bara få prisförslag", value: "price" },
        ],
      };
    case 3:
      return {
        id,
        sender: "bot",
        text: "Vill du använda RUT-avdraget (ger 50% rabatt på arbetskostnaden för flytt/städ)?",
        options: [
          { label: "Ja, dra av RUT", value: "yes" },
          { label: "Nej", value: "no" },
        ],
      };
    case 4:
      return {
        id,
        sender: "bot",
        text: "Mottaget! För att vi ska kunna återkomma med en offert, vad heter du?",
        inputRequired: "text",
      };
    case 5:
      return {
        id,
        sender: "bot",
        text: "Tack! Vilket telefonnummer når vi dig på?",
        inputRequired: "tel",
      };
    case 6:
      return {
        id,
        sender: "bot",
        text: "Och din e-postadress för offerten?",
        inputRequired: "email",
      };
    case 7:
      return {
        id,
        sender: "bot",
        text: "Slutligen, vilken är din nuvarande adress?",
        inputRequired: "address",
      };
    case 8:
      return {
        id,
        sender: "bot",
        text: "Stort tack! En flyttspecialist beräknar nu ditt pris och återkommer inom kort. Ha en fortsatt fin dag!",
      };
    default:
      return null;
  }
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    const welcome = getBotMessage(0, 0);
    return welcome ? [welcome] : [];
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const triggerBotResponse = useCallback((stepIndex: number) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => {
        const nextBotMsg = getBotMessage(stepIndex, prev.length);
        return nextBotMsg ? [...prev, nextBotMsg] : prev;
      });
    }, 900);
  }, []);

  const handleOptionSelect = (label: string) => {
    setMessages((prev) => {
      const userMsg: Message = {
        id: `user-${prev.length}`,
        sender: "user",
        text: label,
      };
      return [...prev, userMsg];
    });

    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    triggerBotResponse(nextStep);
  };

  const handleSendInput = () => {
    if (!inputValue.trim()) return;

    setMessages((prev) => {
      const userMsg: Message = {
        id: `user-${prev.length}`,
        sender: "user",
        text: inputValue,
      };
      return [...prev, userMsg];
    });

    setInputValue("");
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
    triggerBotResponse(nextStep);
  };

  const currentMsg = messages[messages.length - 1];
  const showInputField = currentMsg?.inputRequired;

  return (
    <div className="fixed bottom-6 right-6 z-[99] flex flex-col items-end">
      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="w-[340px] sm:w-[380px] h-[500px] bg-white border border-sand-border shadow-2xl flex flex-col mb-4 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-charcoal-dark text-white p-4 flex items-center justify-between border-b border-dark-border">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full bg-craft-accent flex items-center justify-center font-display font-semibold text-white">
                  SF
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-charcoal-dark" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                    Sandus Flytt Bot
                  </h4>
                  <p className="text-[10px] text-white/50 font-light">Online • Svarar direkt</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/60 hover:text-white transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-cream-base/30">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-4 text-xs leading-relaxed font-light ${
                      msg.sender === "user"
                        ? "bg-charcoal-dark text-white"
                        : "bg-white text-charcoal-dark border border-sand-border/80"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Bot Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-charcoal-dark border border-sand-border/80 p-4 max-w-[80%] flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 bg-charcoal-dark/50 rounded-full animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-charcoal-dark/50 rounded-full animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-charcoal-dark/50 rounded-full animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Quick Option Select / TextInput */}
            <div className="p-4 border-t border-sand-border/50 bg-white">
              {currentMsg?.options && !isTyping && (
                <div className="flex flex-col gap-2">
                  {currentMsg.options.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => handleOptionSelect(opt.label)}
                      className="w-full text-left p-3 border border-sand-border/70 text-xs font-semibold uppercase tracking-wider text-charcoal-dark bg-cream-dark hover:bg-craft-accent hover:text-white hover:border-craft-accent transition-all duration-200"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {showInputField && !isTyping && (
                <div className="flex gap-2">
                  <input
                    type={
                      showInputField === "tel"
                        ? "tel"
                        : showInputField === "email"
                        ? "email"
                        : "text"
                    }
                    placeholder={
                      currentStep === 4
                        ? "Ditt namn"
                        : showInputField === "tel"
                        ? "Mobilnummer"
                        : showInputField === "email"
                        ? "E-post"
                        : "Gatuadress"
                    }
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSendInput();
                    }}
                    className="flex-1 p-3 border border-sand-border focus:outline-none focus:border-craft-accent text-xs"
                  />
                  <button
                    onClick={handleSendInput}
                    className="bg-charcoal-dark hover:bg-craft-accent text-white p-3 transition-colors flex items-center justify-center shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}

              {!showInputField && !currentMsg?.options && !isTyping && (
                <div className="text-center py-2 text-[10px] text-charcoal-light/50 font-semibold tracking-wider uppercase flex items-center justify-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-green-500" />
                  <span>Konversation Slutförd</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-charcoal-dark hover:bg-craft-accent text-white shadow-2xl flex items-center justify-center transition-all duration-300 active:scale-95"
        whileHover={{ scale: 1.05 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageSquare className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
