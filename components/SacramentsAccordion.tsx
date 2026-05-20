"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2, Info, FileText } from 'lucide-react';

const SACRAMENTS_DATA = [
  {
    title: "Chrzest Święty",
    subtitle: "Wprowadzenie dziecka do wspólnoty Kościoła",
    documents: [
      "Akt urodzenia dziecka z USC",
      "Wyciąg z aktu ślubu kościelnego rodziców",
      "Zaświadczenia Chrzestnych",
      "Dane osobowe"
    ],
    note: "Rodzice chrzestni muszą dostarczyć zaświadczenie z własnej parafii zamieszkania o możliwości bycia chrzestnym (osoby wierzące i praktykujące)."
  },
  {
    title: "Małżeństwo (Ślub Święty)",
    subtitle: "Sakramentalne przymierze miłości",
    documents: [
      "Aktualne metryki chrztu",
      "Dowody osobiste",
      "Kurs przedmałżeński",
      "Zaświadczenie z USC / akt ślubu",
      "Zaświadczenie o zapowiedziach"
    ],
    note: "Narzeczeni zgłaszają się do kancelarii parafialnej na 3 miesiące przed planowanym terminem ślubu w celu spisania protokołu przedślubnego."
  },
  {
    title: "Pogrzeb Katolicki",
    subtitle: "Chrześcijańskie pożegnanie i modlitwa za zmarłych",
    documents: [
      "Akt zgonu z USC",
      "Karta zgonu",
      "Zaświadczenie o przyjęciu Sakramentu Chorych",
      "Pozwolenie od proboszcza jeśli spoza parafii"
    ],
    note: "W przypadku pogrzebu formalności w kancelarii można dopełnić o dowolnej porze dnia, najlepiej po wcześniejszym kontakcie telefonicznym."
  }
];

export default function SacramentsAccordion() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div className="space-y-6 max-w-4xl mx-auto px-4 md:px-0">
      {SACRAMENTS_DATA.map((item, idx) => {
        const isExpanded = expandedIndex === idx;
        return (
          <div
            key={idx}
            className={`
              transition-all duration-700 overflow-hidden
              bg-[#161412]/60 backdrop-blur-xl
              border rounded-[2.5rem]
              ${isExpanded
                ? 'border-[#D4AF37]/30 shadow-[0_25px_50px_rgba(212,175,55,0.06)]'
                : 'border-white/5'}
            `}
          >
            {/* Cały wewnętrzny content owinięty w padding-box odsuwający od ramki */}
            <div className="p-6 md:p-10">

              {/* NAGŁÓWEK (przycisk) */}
              <button
                onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                className="w-full flex items-center justify-between group cursor-pointer outline-none"
              >
                <div className="flex items-center gap-6">
                  <div className={`
                    p-4 rounded-2xl border transition-all duration-500 shrink-0
                    ${isExpanded
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37]/20 text-[#D4AF37] scale-110'
                      : 'bg-white/5 border-white/5 text-white/20'}
                  `}>
                    <FileText size={22} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg md:text-xl font-black uppercase tracking-[0.1em] text-white/90 group-hover:text-white transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[10px] md:text-xs text-white/40 uppercase tracking-[0.2em] mt-1 font-bold italic">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <div className={`
                  p-3 rounded-full border border-white/10 transition-all duration-500 shrink-0
                  ${isExpanded
                    ? 'bg-[#D4AF37] text-black border-[#D4AF37] rotate-180'
                    : 'text-white/40 group-hover:text-white group-hover:border-white/20'}
                `}>
                  <ChevronDown size={20} />
                </div>
              </button>

              {/* ROZWIJANA TREŚĆ */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col space-y-6 pt-8">

                      {/* Lista dokumentów */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {item.documents.map((doc, dIdx) => (
                          <div
                            key={dIdx}
                            className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center gap-4 hover:bg-white/[0.04] transition-all duration-300"
                          >
                            <div className="p-1.5 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex-shrink-0">
                              <CheckCircle2 size={14} />
                            </div>
                            <span className="text-[13px] text-white/70 font-medium leading-snug">
                              {doc}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Wskazówki duszpasterskie */}
                      <div className="p-6 md:p-7 rounded-[1.75rem] bg-[#D4AF37]/[0.03] border border-[#D4AF37]/10 flex gap-4 md:gap-5 items-start">
                        <div className="p-3 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37] flex-shrink-0">
                          <Info size={18} />
                        </div>
                        <div className="max-w-2xl">
                          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                            Wskazówki duszpasterskie
                          </p>
                          <p className="text-[13px] text-white/50 leading-relaxed font-medium">
                            {item.note}
                          </p>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>
        );
      })}
    </div>
  );
}