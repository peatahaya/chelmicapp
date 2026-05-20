"use client";
import { motion } from "framer-motion";
import { 
  Plus, 
  Bell, 
  ArrowRight, 
  History, 
  ChevronDown, 
  TrendingUp, 
  PlusCircle
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Opublikowanych", value: "12", link: "Zobacz wszystkie" },
    { label: "Nadchodzących", value: "5", link: "Zobacz kalendarz" },
    { label: "Na najbliższe 7 dni", value: "18", link: "Zarządzaj intencjami" },
    { label: "Aktywnych kont", value: "24", link: "Zobacz wszystkich" },
  ];

  return (
    <div className="space-y-12">
      {/* Header Section */}
      <header className="flex justify-between items-center">
        <div className="space-y-2">
          <span className="text-[10px] font-black tracking-[0.3em] text-[#D4AF37] uppercase">Witaj ponownie</span>
          <h1 className="text-5xl font-serif text-[#1A1A1A] italic tracking-tight relative inline-block">
            Szczęść Boże, Księże Tomaszu.
            <div className="absolute -bottom-2 left-0 w-32 h-[1px] bg-[#D4AF37]" />
          </h1>
          <p className="text-[#1A1A1A]/40 text-sm font-medium mt-4">
            Oto co dzieje się w Twojej parafii dzisiaj.
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative cursor-pointer hover:scale-110 transition-transform">
            <Bell size={24} className="text-[#1A1A1A]/20" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-[#F7F4F0]">3</span>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#1A1A1A] text-[#D4AF37] px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl shadow-[#1A1A1A]/10 flex items-center gap-3 border border-[#D4AF37]/20"
          >
            Szybka akcja <Plus size={16} strokeWidth={3} />
          </motion.button>
        </div>
      </header>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2rem] border border-[#1A1A1A]/5 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex flex-col gap-1">
              <span className="text-4xl font-serif font-bold text-[#1A1A1A]">{stat.value}</span>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/30">{stat.label}</span>
            </div>
            <div className="mt-6 flex items-center gap-2 text-[#D4AF37] text-[10px] font-black uppercase tracking-widest cursor-pointer opacity-0 group-hover:opacity-100 transition-all">
              {stat.link} <ArrowRight size={12} />
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Activity & Liturgy */}
        <div className="col-span-8 space-y-8">
          {/* Ostatnia aktywność */}
          <section className="bg-white rounded-[2.5rem] p-10 border border-[#1A1A1A]/5 shadow-sm">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-serif text-[#1A1A1A]">Ostatnia aktywność</h2>
                <button className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest border-b border-[#D4AF37]/20">Zobacz pełną aktywność</button>
            </div>
            <div className="divide-y divide-[#1A1A1A]/5">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <div key={i} className="py-6 flex items-center justify-between group">
                  <div className="flex items-center gap-6">
                    <div className="w-10 h-10 rounded-xl bg-[#F7F4F0] flex items-center justify-center text-[#D4AF37]">
                      <History size={18} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-[#1A1A1A]">Opublikowano aktualność</span>
                      <span className="text-xs text-[#1A1A1A]/40 italic">Uroczystość Bożego Ciała w naszej parafii</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1A1A1A]/20">23 maj 2024, 08:45</span>
                    <span className="text-[9px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">{i % 2 === 0 ? 'PRZEZ CIEBIE' : 'PRZEZ SYSTEM'}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Liturgia dnia banner */}
          <div className="bg-[#1A1A1A] rounded-[2.5rem] overflow-hidden flex h-72 relative group">
            <div className="w-1/2 relative">
              <img 
                src="https://images.unsplash.com/photo-1548625361-195fe5772d9a?q=80&w=1000" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale group-hover:scale-105 transition-transform duration-1000"
                alt="Church interior"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1A1A1A]" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end gap-2">
                <span className="text-[10px] font-black tracking-[0.3em] text-[#D4AF37] uppercase">Liturgia dnia</span>
                <h3 className="text-3xl font-serif text-white italic">CZWARTEK, 23 MAJ 2024</h3>
                <div className="flex items-center gap-2 text-[#D4AF37] text-[10px] font-black uppercase tracking-widest mt-4 cursor-pointer">
                  Zobacz czytania <ArrowRight size={14} />
                </div>
              </div>
            </div>
            <div className="w-1/2 p-10 flex flex-col justify-center space-y-6">
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">Pierwsze czytanie</p>
                  <p className="text-xs text-white/60 font-medium">Dz 22, 30; 23, 6-11</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">Psalm responsoryjny</p>
                  <p className="text-xs text-white/60 font-medium">Ps 16, 1-2a i 5. 7-8. 9-10. 11</p>
                </div>
                <div className="space-y-1">
                  <p className="text-[9px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">Ewangelia</p>
                  <p className="text-xs text-white/60 font-medium">J 17, 20-26</p>
                </div>
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar Widgets */}
        <div className="col-span-4 space-y-8">
          {/* Date Card */}
          <div className="bg-white rounded-[2rem] p-8 border border-[#1A1A1A]/5 shadow-sm text-center">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">Czwartek</span>
            <h4 className="text-2xl font-serif mt-1">23 Maj 2024</h4>
          </div>

          {/* Psalm Card */}
          <div className="bg-[#1A1A1A] rounded-[2.5rem] p-10 shadow-xl shadow-[#1A1A1A]/10 text-center space-y-6">
            <span className="text-5xl font-serif text-[#D4AF37] leading-none opacity-40">“</span>
            <p className="text-lg font-serif italic text-white/90 leading-relaxed">
              Pan jest moim pasterzem, nie brak mi niczego.
            </p>
            <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-widest">Psalm 23, 1</p>
            <button className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] hover:text-white transition-colors">Edytuj cytat dnia</button>
          </div>

          {/* Szybkie akcje */}
          <div className="bg-white rounded-[2rem] p-10 border border-[#1A1A1A]/5 shadow-sm space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]/20">Szybkie akcje</h3>
            <div className="space-y-4">
              {['Dodaj aktualność', 'Dodaj wydarzenie', 'Dodaj intencję mszalną', 'Dodaj ogłoszenie'].map((action, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <span className="text-[11px] font-bold text-[#1A1A1A]/60 group-hover:text-[#D4AF37] transition-colors">{action}</span>
                  <PlusCircle size={16} className="text-[#1A1A1A]/10 group-hover:text-[#D4AF37] transition-colors" />
                </div>
              ))}
            </div>
          </div>

          {/* Statystyki strony */}
          <div className="bg-white rounded-[2rem] p-10 border border-[#1A1A1A]/5 shadow-sm space-y-8">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#1A1A1A]/20">Statystyki strony</h3>
              <div className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-[#D4AF37] cursor-pointer">
                Ostatnie 7 dni <ChevronDown size={10} />
              </div>
            </div>
            <div className="h-24 w-full">
              <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                <path d="M0,35 Q10,30 20,32 T40,15 T60,25 T80,5 T100,10" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
                <path d="M0,35 Q10,30 20,32 T40,15 T60,25 T80,5 T100,10 V40 H0 Z" fill="rgba(212, 175, 55, 0.05)" />
              </svg>
            </div>
            <div className="grid grid-cols-3 gap-4 border-t border-[#1A1A1A]/5 pt-8">
              <div className="text-center space-y-1">
                <p className="text-[13px] font-serif font-bold">3 246</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-[#1A1A1A]/20 flex items-center justify-center gap-1">Odsłony <TrendingUp size={8} className="text-green-500" /></p>
              </div>
              <div className="text-center space-y-1">
                <p className="text-[13px] font-serif font-bold">1 842</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-[#1A1A1A]/20 flex items-center justify-center gap-1">Użytk. <TrendingUp size={8} className="text-green-500" /></p>
              </div>
              <div className="text-center space-y-1">
                <p className="text-[13px] font-serif font-bold">256</p>
                <p className="text-[8px] font-black uppercase tracking-widest text-[#1A1A1A]/20 flex items-center justify-center gap-1">Nowi <TrendingUp size={8} className="text-green-500" /></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}