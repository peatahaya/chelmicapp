"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  X, 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
} from 'lucide-react';

export default function AdminEvents() {
  const [events, setEvents] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  const [formData, setFormData] = useState({ 
    title: '', 
    description: '', 
    event_date: '', 
    location: '' 
  });

  const fetchAll = async () => {
    try {
      const res = await fetch('http://127.0.0.1:8000/api/events/?admin=true');
      const data = await res.json();
      setEvents(data);
    } catch (err) {
      console.error("Błąd pobierania wydarzeń:", err);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editingId 
      ? `http://127.0.0.1:8000/api/events/${editingId}/` 
      : 'http://127.0.0.1:8000/api/events/';
    
    const method = editingId ? 'PATCH' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', description: '', event_date: '', location: '' });
    fetchAll();
  };

  const handleDelete = async (id: number) => {
    if (confirm("Czy na pewno chcesz usunąć to wydarzenie z kalendarza?")) {
      await fetch(`http://127.0.0.1:8000/api/events/${id}/`, { method: 'DELETE' });
      fetchAll();
    }
  };

  const openEdit = (event: any) => {
    setEditingId(event.id);
    const date = new Date(event.event_date).toISOString().slice(0, 16);
    setFormData({ 
      title: event.title, 
      description: event.description, 
      event_date: date, 
      location: event.location 
    });
    setIsModalOpen(true);
  };

  const getEventDateParts = (dateString: string) => {
    const d = new Date(dateString);
    const day = d.getDate();
    const month = d.toLocaleString('pl-PL', { month: 'short' }).toUpperCase().replace('.', '');
    return { day, month };
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="flex justify-between items-end">
        <div className="space-y-2">
          <span className="text-[10px] font-black tracking-[0.3em] text-[#D4AF37] uppercase">Kalendarz parafialny</span>
          <h2 className="text-5xl font-serif italic text-[#1A1A1A] tracking-tight relative">
            Wydarzenia
            <div className="absolute -bottom-2 left-0 w-24 h-[1px] bg-[#D4AF37]" />
          </h2>
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => { 
            setEditingId(null); 
            setFormData({ title: '', description: '', event_date: '', location: '' });
            setIsModalOpen(true); 
          }}
          className="flex items-center gap-3 bg-[#1A1A1A] text-[#D4AF37] px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl border border-[#D4AF37]/20"
        >
          <Plus size={18} strokeWidth={3} /> Dodaj Wydarzenie
        </motion.button>
      </header>

      {/* Events List */}
      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence>
          {events.length === 0 ? (
            <div className="py-20 text-center border-2 border-dashed border-[#1A1A1A]/5 rounded-[3rem]">
               <CalendarIcon className="mx-auto text-[#1A1A1A]/10 mb-4" size={48} />
               <p className="text-[#1A1A1A]/30 font-serif italic">Brak zaplanowanych wydarzeń</p>
            </div>
          ) : (
            events.map((event) => {
              const { day, month } = getEventDateParts(event.event_date);
              return (
                <motion.div 
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  key={event.id} 
                  className="bg-white border border-[#1A1A1A]/5 rounded-[2.5rem] p-8 flex items-center justify-between group hover:shadow-xl hover:shadow-[#D4AF37]/5 transition-all duration-500"
                >
                  <div className="flex items-center gap-10">
                     <div className="w-20 h-20 rounded-3xl bg-[#F7F4F0] flex flex-col items-center justify-center text-[#1A1A1A] border border-[#1A1A1A]/5">
                        <span className="text-[9px] font-black uppercase tracking-tighter opacity-40">{month}</span>
                        <span className="text-2xl font-serif font-bold">{day}</span>
                     </div>
                     <div>
                        <h3 className="text-2xl font-serif text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors leading-tight">{event.title}</h3>
                        <div className="flex gap-6 mt-2">
                          <div className="flex items-center gap-2 text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">
                            <Clock size={14} className="text-[#D4AF37]" /> 
                            {event.event_date_formatted ? event.event_date_formatted.split(' ')[1] : ''}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">
                            <MapPin size={14} className="text-[#D4AF37]" /> {event.location || "Kościół"}
                          </div>
                        </div>
                     </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => openEdit(event)} className="p-5 rounded-2xl bg-[#F7F4F0] text-[#1A1A1A]/40 hover:bg-[#1A1A1A] hover:text-[#D4AF37] transition-all"><Edit3 size={20}/></button>
                    <button onClick={() => handleDelete(event.id)} className="p-5 rounded-2xl bg-[#F7F4F0] text-[#1A1A1A]/40 hover:bg-red-500 hover:text-white transition-all"><Trash2 size={20}/></button>
                  </div>
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Modal Form */}
      <AnimatePresence>
        {isModalOpen && (
          /* ZMIANA TUTAJ: left-[320px] ucina cały kontener po lewej stronie, dokładnie tam, gdzie kończy się sidebar */
          <div className="fixed top-0 right-0 bottom-0 left-[320px] z-[999] flex items-center justify-center p-6 bg-black/60">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-white rounded-[3.5rem] w-full max-w-2xl overflow-hidden shadow-2xl relative"
            >
              <div className="px-12 py-10 border-b border-[#1A1A1A]/5 flex justify-between items-center bg-[#F7F4F0]/30">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">Edytor Kalendarza</span>
                  <h3 className="font-serif italic text-3xl text-[#1A1A1A]">
                    {editingId ? "Edytuj Wydarzenie" : "Nowe Wydarzenie"}
                  </h3>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#1A1A1A]/20 hover:text-red-500 transition-colors shadow-sm">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-12 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/30 ml-2">Nazwa wydarzenia</label>
                  <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-[#F7F4F0] border-none rounded-2xl h-14 px-6 text-[#1A1A1A] outline-none focus:ring-2 ring-[#D4AF37]/20 transition-all placeholder:opacity-20" placeholder="Np. Odpust Parafialny" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/30 ml-2">Data i godzina</label>
                    <input required type="datetime-local" value={formData.event_date} onChange={e => setFormData({...formData, event_date: e.target.value})} className="w-full bg-[#F7F4F0] border-none rounded-2xl h-14 px-6 text-[#1A1A1A] outline-none focus:ring-2 ring-[#D4AF37]/20 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/30 ml-2">Miejsce</label>
                    <input type="text" placeholder="Np. Sala parafialna" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-[#F7F4F0] border-none rounded-2xl h-14 px-6 text-[#1A1A1A] outline-none focus:ring-2 ring-[#D4AF37]/20 transition-all" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]/30 ml-2">Opis (opcjonalnie)</label>
                  <textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-[#F7F4F0] border-none rounded-[2rem] p-6 text-[#1A1A1A] outline-none focus:ring-2 ring-[#D4AF37]/20 transition-all resize-none" placeholder="Szczegóły wydarzenia..." />
                </div>

                <button type="submit" className="w-full h-20 bg-[#1A1A1A] text-[#D4AF37] rounded-3xl font-black uppercase tracking-[0.3em] text-[11px] shadow-2xl hover:scale-[1.01] active:scale-95 transition-all mt-4 border border-[#D4AF37]/20">
                  {editingId ? "Zapisz Zmiany" : "Dodaj do Kalendarza"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}