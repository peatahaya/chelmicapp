"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bell, Cross, ChevronRight, Clock, ChevronLeft, Loader2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import IntentionModal from '../components/IntentionModal';
import Preloader from '@/components/Preloader';
import SacramentsAccordion from '@/components/SacramentsAccordion';
import ContactSection from '@/components/ContactSection';

const ANNOUNCEMENTS = [
  { title: "Niedziela Palmowa", subtitle: "Rozkład Mszy" },
  { title: "Triduum Paschalne", subtitle: "Harmonogram" },
  { title: "Zbiórka na remont", subtitle: "dachu kościoła" },
  { title: "Informacja o spowiedzi", subtitle: "przed Wielkanocą" },
  { title: "Spotkanie wspólnoty", subtitle: "godzina 19:00" },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [parishData, setParishData] = useState<any>(null);
  const [intentions, setIntentions] = useState<any[]>([]);
  const [isIntentionsLoading, setIsIntentionsLoading] = useState(true);
  const [isIntentionModalOpen, setIsIntentionModalOpen] = useState(false);
  
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 8));
  const [selectedDate, setSelectedDate] = useState<number>(8);

  const fetchIntentions = async () => {
    setIsIntentionsLoading(true);
    try {
      const res = await fetch('http://127.0.0.1:8000/api/intentions/');
      if (res.ok) {
        const data = await res.json();
        setIntentions(data);
      }
    } catch (err) {
      console.error("Error fetching intentions:", err);
    } finally {
      setIsIntentionsLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchIntentions();

    const fetchData = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/api/parish-info/');
        if (res.ok) {
          setParishData(await res.json());
        } else {
          setParishData({ name: "Chełmica Duża" });
        }
      } catch (err) {
        setParishData({ name: "Chełmica Duża" });
      }
    };
    fetchData();
  }, []);

  if (!mounted) return null;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthNames = ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const blanks = Array.from({ length: firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(year, month + offset, 1));
  };

  const selectedDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;
  const currentMasses = intentions.filter(intent => intent.date === selectedDateStr);

  return (
    <div className="relative min-h-screen bg-[#050505] selection:bg-gold/30 text-white font-sans antialiased overflow-x-hidden">
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('/images/background.png')", opacity: 1 }} 
      />
      <div className="fixed inset-0 z-[1] bg-black/40 backdrop-brightness-75" />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <Preloader key="preloader" finishLoading={() => setIsLoading(false)} />
        ) : (
          <div key="main-content-wrapper">
            {/* HEADER */}
            <header className="fixed top-0 left-0 right-0 z-[100] px-6 py-6">
              <motion.nav 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.215, 0.610, 0.355, 1] }}
                className="max-w-7xl mx-auto flex items-center justify-between px-8 py-3 rounded-full border border-white/10 bg-black/20 backdrop-blur-2xl"
              >
                <div className="flex items-center gap-4">
                  <Cross className="text-gold" size={18} />
                  <div className="leading-tight">
                    <h1 className="text-[10px] font-black tracking-widest">{parishData?.name?.toUpperCase() || "CHEŁMICA DUŻA"}</h1>
                    <p className="text-[7px] text-gold/60 uppercase tracking-[0.3em]">Parafia Rzymskokatolicka</p>
                  </div>
                </div>
                <div className="hidden lg:flex gap-8 text-[9px] font-bold uppercase tracking-widest text-white/70">
                  {['Intencje', 'Cmentarz', 'Ogłoszenia', 'Darowizny'].map(item => (
                    <a key={item} href="#" className="hover:text-gold transition-colors">{item}</a>
                  ))}
                </div>
                <Link 
                  href="/admin/login" 
                  className="bg-white/10 border border-white/20 px-5 py-2 text-[9px] font-black uppercase rounded-full hover:bg-gold hover:text-black transition-all"
                >
                  Logowanie
                </Link>
              </motion.nav>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-32">
              {/* SECTION 1: HERO & CALENDAR */}
              <section className="min-h-[90vh] flex items-center mb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                  <div className="space-y-8">
                    <motion.h1 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="font-serif text-5xl md:text-6xl lg:text-7xl font-light uppercase leading-[1.1] tracking-tight bg-gradient-to-br from-white via-white to-gold/50 bg-clip-text text-transparent drop-shadow-2xl"
                    >
                      Parafia pw. <br /> <span className="italic font-light">św. Jakuba</span>
                    </motion.h1>
                    <motion.p 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="font-montserrat text-white/60 text-base max-w-sm leading-relaxed tracking-wide"
                    >
                      Wspólnota wiary, nowoczesne rozwiązania. Służąc Chełmicy Dużej z troską i innowacją.
                    </motion.p>
                    <motion.button 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ 
                        opacity: { duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] },
                        y: { duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] },
                        scale: { duration: 0.2 } 
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsIntentionModalOpen(true)}
                      className="px-8 py-3.5 bg-gold text-black font-black rounded-full shadow-2xl uppercase tracking-widest text-[10px] cursor-pointer"
                    >
                      Złóż intencję
                    </motion.button>
                  </div>

                  <div className="flex justify-center lg:justify-end">
                    <motion.div 
                      initial={{ opacity: 0, y: 50, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="p-8 rounded-[2.5rem] w-full lg:max-w-[360px] bg-white/[0.02] backdrop-blur-[60px] border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] transition-all duration-700 hover:-translate-y-1"
                    >
                      <div className="flex justify-between items-center mb-6">
                        <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"><ChevronLeft size={16}/></button>
                        <h3 className="text-base font-black uppercase tracking-tighter">
                          {monthNames[month]} <span className="text-gold italic ml-0.5">{year}</span>
                        </h3>
                        <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"><ChevronRight size={16}/></button>
                      </div>

                      <div className="grid grid-cols-7 gap-y-2 text-center">
                        {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(d => (
                          <span key={d} className="text-[8px] font-bold text-white/20 uppercase tracking-widest mb-1">{d}</span>
                        ))}
                        {blanks.map(b => <div key={`b-${b}`} />)}
                        {days.map(d => {
                          const isToday = d === 8 && month === 4 && year === 2026;
                          const isSelected = d === selectedDate;
                          const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                          const hasMass = intentions.some(intent => intent.date === dayStr);
                          return (
                            <button 
                              key={d}
                              onClick={() => setSelectedDate(d)}
                              className={`relative h-9 w-9 mx-auto flex items-center justify-center rounded-xl text-[10px] font-bold transition-all duration-300 cursor-pointer
                                ${isSelected ? 'bg-gold text-black shadow-lg scale-105' : 'hover:bg-white/10 text-white/50 hover:text-white'}
                                ${isToday && !isSelected ? 'border border-gold/40 text-gold' : ''}
                              `}
                            >
                              {d}
                              {hasMass && !isSelected && <div className="absolute bottom-1.5 w-1 h-1 bg-gold rounded-full" />}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-8 pt-6 border-t border-white/5">
                        <div 
                          className="transition-[max-height] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden"
                          style={{ maxHeight: currentMasses.length > 0 ? "320px" : "80px" }}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30">Status dnia</h4>
                            {isIntentionsLoading ? (
                              <Loader2 size={12} className="text-gold animate-spin" />
                            ) : (
                              <Bell size={12} className={currentMasses.length > 0 ? "text-gold animate-pulse" : "text-white/10"} />
                            )}
                          </div>
                          <div key={selectedDateStr} className="animate-in fade-in duration-500 overflow-y-auto max-h-[260px] pr-2 scrollbar-none custom-scrollbar">
                            {currentMasses.length > 0 ? (
                              <div className="space-y-3 pb-2">
                                {currentMasses.map((m, i) => (
                                  <div key={i} className="p-4 rounded-[1.2rem] bg-white/[0.03] border border-white/5 hover:border-gold/30 hover:bg-white/[0.06] transition-all group">
                                    <div className="flex items-center gap-2 mb-1">
                                      <Clock size={10} className="text-gold/50 group-hover:text-gold" />
                                      <span className="text-[8px] font-bold text-white/40 uppercase">Godzina {m.time}</span>
                                    </div>
                                    <p className="text-[12px] font-medium text-white/90 group-hover:text-white leading-snug">{m.content}</p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="py-2 text-center">
                                <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] italic leading-relaxed">
                                  Brak zaplanowanych intencji.<br />Wybierz inny dzień.
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* SECTION 2: ANNOUNCEMENTS */}
              <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className="w-full bg-white/[0.03] backdrop-blur-[40px] border border-white/10 rounded-[3rem] p-8 lg:p-12 lg:py-20 shadow-2xl mb-20"
              >
                <h2 className="text-center font-serif text-2xl lg:text-3xl tracking-[0.3em] uppercase mb-10 text-white/90">
                  Aktualne Ogłoszenia
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {ANNOUNCEMENTS.map((ann, idx) => (
                    <div 
                      key={idx} 
                      className="bg-white/[0.03] border border-white/5 rounded-2xl p-5 flex items-center gap-4 hover:bg-white/[0.07] transition-all duration-300 group cursor-pointer"
                    >
                      <Clock size={16} className="text-gold/50 group-hover:text-gold transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
                      <div className="flex flex-col">
                        <span className="text-[13px] font-semibold text-white/90">{ann.title}</span>
                        <span className="text-[9px] uppercase tracking-wider text-white/40 font-bold">{ann.subtitle}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.section>

              {/* SECTION 3: CHANCERY & SACRAMENTS */}
              <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="w-full mb-20"
              >
                <div className="text-center mb-20 space-y-8">
                  <h2 className="font-serif text-3xl lg:text-4xl tracking-[0.4em] uppercase text-white/90">
                    Kancelaria i Sakramenty
                  </h2>
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-[1px] w-12 bg-gold/30" />
                    <p className="text-[10px] text-gold font-bold uppercase tracking-[0.3em]">
                      Wymagane dokumenty i formalności
                    </p>
                    <div className="h-[1px] w-12 bg-gold/30" />
                  </div>
                </div>
                <SacramentsAccordion />
              </motion.section>

              {/* SEPARATOR — gwarantowany odstęp między sekcjami */}
              <div className="h-32" />

              {/* SECTION 4: CONTACT */}
              <motion.section
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="w-full mb-32"
              >
                <div className="text-center mb-20 space-y-8">
                  <h2 className="font-serif text-3xl lg:text-4xl tracking-[0.4em] uppercase text-white/90">
                    Kontakt
                  </h2>
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-[1px] w-12 bg-gold/30" />
                    <p className="text-[10px] text-gold font-bold uppercase tracking-[0.3em]">
                      Pozostańmy w kontakcie
                    </p>
                    <div className="h-[1px] w-12 bg-gold/30" />
                  </div>
                </div>
                <ContactSection />
              </motion.section>
            </main>
          </div>
        )}
      </AnimatePresence>

      <IntentionModal 
        isOpen={isIntentionModalOpen} 
        onClose={() => setIsIntentionModalOpen(false)} 
        onRefresh={fetchIntentions}
      />
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.5); }
      `}</style>
    </div>
  );
}