import React from 'react';
import { Clock } from 'lucide-react';

const announcements = [
  { title: 'Niedziela Palmowa', subtitle: 'Rozkład Mszy' },
  { title: 'Triduum Paschalne', subtitle: 'Harmonogram' },
  { empty: true },
  { empty: true },
  { title: 'Zbiórka na remont', subtitle: 'dachu kościoła' },
  { title: 'Informacja o spowiedzi', subtitle: 'przed Wielkanocą' },
];

export default function AnnouncementsGrid() {
  return (
    <div className="p-10 bg-transparent flex justify-center items-center font-sans">
      {/* Główny kontener - szeroki, półprzezroczysty panel */}
      <div className="w-full max-w-6xl p-12 bg-black/70 backdrop-blur-2xl rounded-3xl shadow-2xl">
        {/* Tytuł */}
        <h2 className="text-center text-3xl font-serif text-gold uppercase tracking-widest mb-12 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">
          Aktualne Ogłoszenia
        </h2>
        
        {/* Siatka ogłoszeń */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((item, i) => (
            <div 
              key={i}
              className={`group h-40 p-6 rounded-2xl transition-all duration-500 ease-out border
                ${item.empty 
                  ? 'bg-black/20 border-white/5' 
                  : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.08] hover:border-gold/40 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]'
                }`}
            >
              {!item.empty && (
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock size={16} className="text-gold/60 group-hover:text-gold transition-colors" />
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Ogłoszenie</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white/90 group-hover:text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/50 group-hover:text-white/80">
                    {item.subtitle}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}