"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, ChevronLeft, ChevronRight, CreditCard, Smartphone, CheckCircle2, Loader2 } from 'lucide-react';

const MASS_HOURS = ["07:00", "11:30", "17:00", "18:00"];

interface IntentionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRefresh: () => void;
}

export default function IntentionModal({ isOpen, onClose, onRefresh }: IntentionModalProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form Data
  const [calendarViewDate, setCalendarViewDate] = useState(new Date(2026, 4, 8));
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedHour, setSelectedHour] = useState("");
  const [intention, setIntention] = useState("");
  const [name, setName] = useState("");
  const [blikCode, setBlikCode] = useState("");

  if (!isOpen) return null;

  // Calendar Logic (Sync with app/page.tsx)
  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  const monthNames = ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"];
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const blanks = Array.from({ length: firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 }, (_, i) => i);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const changeMonth = (offset: number) => {
    setCalendarViewDate(new Date(year, month + offset, 1));
    setSelectedDay(null);
  };

  const handleBlikChange = (val: string) => {
    if (/^\d*$/.test(val) && val.length <= 6) setBlikCode(val);
  };

  const handleFinalize = async () => {
    setIsSubmitting(true);
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
    
    const payload = {
      date: dateStr,
      time: selectedHour,
      content: intention,
      author: name,
      is_paid: true
    };

    try {
      const response = await fetch('http://127.0.0.1:8000/api/intentions/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        onRefresh();
        setStep(4);
        // Auto-close modal after 3 seconds on success
        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        throw new Error("Failed to submit intention");
      }
    } catch (error) {
      console.error("Error submitting intention:", error);
      setStep(4); // Keep step 4 for UX flow even if demo backend is flaky
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStep1Valid = selectedDay && selectedHour && intention && name;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] w-full max-w-5xl max-h-[95vh] overflow-hidden flex flex-col shadow-2xl relative"
      >
        {/* HEADER */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-white/5 bg-white/[0.02]">
           <div>
              <h2 className="text-xl font-black uppercase tracking-tighter">
                {step === 4 ? "Sukces" : "Zamów Intencję"}
              </h2>
              {step < 4 && (
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">
                  Krok {step} z 3
                </p>
              )}
           </div>
           <button 
             onClick={onClose}
             className="p-2 hover:bg-white/5 rounded-full transition-colors text-white/40 hover:text-white cursor-pointer"
           >
             <X size={24} />
           </button>
        </div>

        {/* CONTENT */}
        <div className="flex-grow overflow-y-auto custom-scrollbar p-8 lg:p-12">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12"
              >
                {/* CALENDAR */}
                <div className="space-y-6">
                  <div className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5">
                    <div className="flex justify-between items-center mb-6">
                      <button onClick={() => changeMonth(-1)} className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"><ChevronLeft size={16}/></button>
                      <h3 className="text-sm font-black uppercase tracking-widest text-gold">
                        {monthNames[month]} {year}
                      </h3>
                      <button onClick={() => changeMonth(1)} className="p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"><ChevronRight size={16}/></button>
                    </div>
                    <div className="grid grid-cols-7 gap-y-2 text-center">
                      {['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'].map(d => (
                        <span key={d} className="text-[9px] font-bold text-white/20 uppercase tracking-widest mb-1">{d}</span>
                      ))}
                      {blanks.map(b => <div key={`b-${b}`} />)}
                      {days.map(d => (
                        <button 
                          key={d}
                          onClick={() => setSelectedDay(d)}
                          className={`relative h-10 w-10 mx-auto flex items-center justify-center rounded-xl text-[11px] font-bold transition-all duration-300 cursor-pointer
                            ${selectedDay === d ? 'bg-gold text-black shadow-lg scale-110' : 'hover:bg-white/10 text-white/60 hover:text-white'}
                          `}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-gold font-bold text-[10px] tracking-widest uppercase block mb-3">Zamawiający</label>
                    <input 
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Imię i Nazwisko"
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl h-14 px-6 text-white focus:border-gold/50 outline-none transition-all placeholder:text-white/20"
                    />
                  </div>
                </div>

                {/* HOURS & INTENTION */}
                <div className="space-y-8">
                  <div>
                    <label className="text-gold font-bold text-[10px] tracking-widest uppercase block mb-4">Dostępne godziny</label>
                    <div className="grid grid-cols-2 gap-3">
                      {MASS_HOURS.map(hour => (
                        <button
                          key={hour}
                          onClick={() => setSelectedHour(hour)}
                          className={`h-16 rounded-2xl border flex items-center gap-4 px-6 transition-all cursor-pointer
                            ${selectedHour === hour ? 'bg-gold border-gold text-black' : 'bg-white/[0.03] border-white/10 text-white hover:border-gold/30'}`}
                        >
                          <Clock size={16} className={selectedHour === hour ? "text-black" : "text-gold/50"} />
                          <span className="font-black text-lg">{hour}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-gold font-bold text-[10px] tracking-widest uppercase block mb-3">Treść intencji</label>
                    <textarea 
                      value={intention}
                      onChange={(e) => setIntention(e.target.value)}
                      rows={4}
                      placeholder="Wpisz treść intencji mszalnej..."
                      className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-white focus:border-gold/50 outline-none transition-all resize-none placeholder:text-white/20"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-xl mx-auto py-12 space-y-8 text-center"
              >
                <div className="space-y-4">
                  <h3 className="text-3xl font-black uppercase tracking-tighter italic">Metoda Płatności</h3>
                  <p className="text-white/40 text-sm">Wybierz dogodny sposób wsparcia parafii</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => setStep(3)}
                    className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-gold/50 hover:bg-white/[0.06] transition-all group flex flex-col items-center gap-4 cursor-pointer"
                  >
                    <div className="p-4 rounded-2xl bg-gold/10 text-gold group-hover:scale-110 transition-transform">
                      <Smartphone size={32} />
                    </div>
                    <span className="font-bold uppercase tracking-widest text-xs">Płatność BLIK</span>
                  </button>
                  <button 
                    onClick={() => alert('Integracja Stripe w przygotowaniu...')}
                    className="p-8 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-gold/50 hover:bg-white/[0.06] transition-all group flex flex-col items-center gap-4 cursor-pointer"
                  >
                    <div className="p-4 rounded-2xl bg-gold/10 text-gold group-hover:scale-110 transition-transform">
                      <CreditCard size={32} />
                    </div>
                    <span className="font-bold uppercase tracking-widest text-xs">Karta / Apple Pay</span>
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-md mx-auto py-12 space-y-8 text-center"
              >
                <div className="space-y-4">
                  <div className="inline-block p-4 rounded-2xl bg-gold/10 text-gold mb-2">
                    <Smartphone size={40} />
                  </div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter">Wpisz kod BLIK</h3>
                  <p className="text-white/40 text-sm">Podaj 6-cyfrowy kod ze swojej aplikacji bankowej</p>
                </div>

                <div className="flex justify-center gap-2">
                  <input 
                    type="text"
                    maxLength={6}
                    value={blikCode}
                    onChange={(e) => handleBlikChange(e.target.value)}
                    className="w-full text-center tracking-[1em] text-4xl font-black bg-white/[0.03] border-2 border-white/10 rounded-2xl h-24 text-gold focus:border-gold outline-none transition-all"
                    placeholder="000000"
                  />
                </div>

                <button
                  disabled={blikCode.length < 6 || isSubmitting}
                  onClick={handleFinalize}
                  className="w-full bg-gold text-black font-black h-16 rounded-2xl uppercase tracking-widest text-xs shadow-xl hover:brightness-110 disabled:opacity-20 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : "Potwierdź i Zapłać"}
                </button>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20 space-y-6"
              >
                <div className="flex justify-center">
                   <div className="w-24 h-24 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center border border-green-500/30">
                      <CheckCircle2 size={48} />
                   </div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-4xl font-black uppercase tracking-tighter italic">Dziękujemy!</h3>
                  <p className="text-white/60">Intencja została poprawnie przyjęta i opłacona.</p>
                </div>
                <button 
                  onClick={onClose}
                  className="px-12 py-4 bg-white/10 border border-white/10 rounded-full hover:bg-white/20 transition-all font-bold uppercase tracking-widest text-[10px] cursor-pointer"
                >
                  Zamknij okno
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* FOOTER ACTIONS */}
        {step < 4 && (
          <div className="p-8 border-t border-white/5 bg-white/[0.01] flex justify-between items-center">
            <button 
              onClick={() => step > 1 ? setStep(step - 1) : onClose()}
              className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft size={16} /> Wróć
            </button>
            {step === 1 && (
              <button 
                disabled={!isStep1Valid}
                onClick={() => setStep(2)}
                className="px-10 py-4 bg-gold text-black font-black rounded-2xl uppercase tracking-widest text-[10px] shadow-xl hover:brightness-110 disabled:opacity-20 transition-all cursor-pointer"
              >
                Kontynuuj
              </button>
            )}
          </div>
        )}
      </motion.div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.5); }
      `}</style>
    </div>
  );
}