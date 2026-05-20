"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      {/* CONTACT INFO & FORM */}
      <div className="space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-6 group">
            <div className="p-4 rounded-2xl bg-[#161412]/60 backdrop-blur-xl border border-white/5 text-gold group-hover:border-gold/30 transition-all duration-500">
              <MapPin size={22} />
            </div>
            <div>
              <p className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] mb-1">Adres Parafii</p>
              <p className="text-sm text-white/70 font-medium tracking-wide">ul. Kościelna 1, 87-815 Chełmica Duża</p>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="p-4 rounded-2xl bg-[#161412]/60 backdrop-blur-xl border border-white/5 text-gold group-hover:border-gold/30 transition-all duration-500">
              <Phone size={22} />
            </div>
            <div>
              <p className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] mb-1">Kancelaria</p>
              <p className="text-sm text-white/70 font-medium tracking-wide">+48 54 233 91 14</p>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="p-4 rounded-2xl bg-[#161412]/60 backdrop-blur-xl border border-white/5 text-gold group-hover:border-gold/30 transition-all duration-500">
              <Mail size={22} />
            </div>
            <div>
              <p className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] mb-1">Napisz do nas</p>
              <p className="text-sm text-white/70 font-medium tracking-wide">parafia@chelmica.pl</p>
            </div>
          </div>
        </div>

        <div className="p-10 rounded-[2.5rem] bg-[#161412]/60 backdrop-blur-xl border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-[80px] -mr-16 -mt-16" />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 space-y-6"
            >
              <div className="inline-flex p-5 rounded-3xl bg-gold/10 text-gold mb-2">
                <Send size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black uppercase tracking-tighter italic">Wiadomość wysłana</h3>
                <p className="text-white/40 text-sm font-medium">Dziękujemy za kontakt. Odpowiemy najszybciej jak to możliwe.</p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="px-8 py-3 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                Wyślij kolejną wiadomość
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] text-gold font-bold uppercase tracking-widest ml-4">Imię i Nazwisko</label>
                  <input required type="text" placeholder="Jan Kowalski" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl h-14 px-6 text-white text-sm focus:border-gold/30 outline-none transition-all placeholder:text-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gold font-bold uppercase tracking-widest ml-4">Adres Email</label>
                  <input required type="email" placeholder="email@domena.pl" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl h-14 px-6 text-white text-sm focus:border-gold/30 outline-none transition-all placeholder:text-white/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-gold font-bold uppercase tracking-widest ml-4">Wiadomość</label>
                <textarea required rows={4} placeholder="W czym możemy pomóc?" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-white text-sm focus:border-gold/30 outline-none transition-all resize-none placeholder:text-white/10" />
              </div>
              <button disabled={isSubmitting} className="w-full bg-gold text-black font-black h-16 rounded-2xl uppercase tracking-[0.2em] text-[10px] shadow-xl hover:brightness-110 transition-all disabled:opacity-50 flex items-center justify-center gap-3 cursor-pointer">
                {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <><span className="mt-0.5">Wyślij wiadomość</span><Send size={14} /></>}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* MAP — precyzyjne współrzędne Chełmicy Dużej, zoom 15 */}
      <div className="h-full min-h-[500px] lg:min-h-full rounded-[3rem] overflow-hidden border border-white/5 relative group">
        <div className="absolute inset-0 z-10 pointer-events-none border-[12px] border-[#0a0a0a]" />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2448.234!2d19.229!3d52.5939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471c69680327f17b%3A0xc49b776269600a74!2sChe%C5%82mica%20Du%C5%BCa!5e0!3m2!1spl!2spl!4v1716200000000!5m2!1spl!2spl"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale contrast-[1.2] invert brightness-[0.7] opacity-40 group-hover:opacity-100 group-hover:grayscale-0 group-hover:invert-0 group-hover:brightness-100 transition-all duration-1000 ease-in-out scale-[1.02] group-hover:scale-100"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none group-hover:opacity-0 transition-opacity duration-500">
          <div className="w-4 h-4 bg-gold rounded-full animate-ping opacity-50" />
          <div className="w-2 h-2 bg-gold rounded-full absolute top-1 left-1" />
        </div>
      </div>
    </div>
  );
}