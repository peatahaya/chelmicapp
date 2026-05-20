"use client";
import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  CalendarDays, 
  Megaphone, 
  LogOut, 
  Church, 
  User, 
  History, 
  Image as ImageIcon, 
  BookOpen, 
  FileText, 
  Users, 
  Settings, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    // Jeśli nie jesteś zalogowany i nie jesteś na stronie logowania -> rzuć do logowania
    if (isAdmin !== 'true' && pathname !== '/admin/login') {
      router.push('/admin/login');
    } else {
      setIsReady(true);
    }
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    router.push('/admin/login');
  };

  // Zapobiega mignięciu zawartości przed sprawdzeniem auth
  if (!isReady && pathname !== '/admin/login') {
    return <div className="min-h-screen bg-[#F7F4F0]" />;
  }

  // Jeśli jesteśmy na stronie logowania, nie wyświetlamy paska bocznego
  if (pathname === '/admin/login') {
    return <div className="min-h-screen bg-[#050505]">{children}</div>;
  }

  const menuItems = [
    { name: 'Pulpit', path: '/admin', icon: LayoutDashboard },
    { name: 'Aktualności', path: '/admin/announcements', icon: Megaphone },
    { name: 'Wydarzenia', path: '/admin/events', icon: CalendarDays },
    { name: 'Intencje mszalne', path: '/admin/intentions', icon: History },
    { name: 'Galeria', path: '/admin/gallery', icon: ImageIcon },
    { name: 'Poradnik', path: '/admin/guide', icon: BookOpen },
    { name: 'Dokumenty', path: '/admin/docs', icon: FileText },
    { name: 'Użytkownicy', path: '/admin/users', icon: Users },
    { name: 'Ustawienia', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F7F4F0] text-[#1A1A1A] flex font-sans selection:bg-[#D4AF37]/20">
      
      {/* Sidebar - Luksusowy Ciemny Panel */}
      <aside className="w-72 bg-[#1A1A1A] flex flex-col fixed inset-y-0 z-50 shadow-[10px_0_30px_rgba(0,0,0,0.1)] border-r border-[#D4AF37]/10">
        
        {/* Logo Section */}
        <div className="p-10 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#D4AF37] flex items-center justify-center shadow-2xl shadow-[#D4AF37]/20 rotate-3 group-hover:rotate-0 transition-transform">
            <Church className="text-[#1A1A1A]" size={26} strokeWidth={2.5} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] font-black tracking-[0.4em] text-[#D4AF37] uppercase leading-none">Parafia</span>
            <span className="text-lg font-serif italic text-white/90 mt-1 leading-none tracking-tight">św. Józefa</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-grow px-6 space-y-2 mt-4 overflow-y-auto custom-scrollbar">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.path} href={item.path} className="block group">
                <motion.div
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center justify-between px-5 py-3.5 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-[#D4AF37] text-[#1A1A1A] shadow-lg shadow-[#D4AF37]/20' 
                      : 'text-white/30 hover:text-white/80 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <item.icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                    <span className={`text-[11px] font-bold uppercase tracking-[0.15em] ${isActive ? 'opacity-100' : 'opacity-80'}`}>
                      {item.name}
                    </span>
                  </div>
                  {isActive && <motion.div layoutId="dot" className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />}
                </motion.div>
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Bottom: User & Logout */}
        <div className="p-8 mt-auto space-y-6">
          <div className="flex items-center justify-between group cursor-pointer p-2 rounded-2xl hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#D4AF37]/20 to-white/5 border border-white/10 flex items-center justify-center text-[#D4AF37] shadow-inner">
                <User size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-white/90">Ks. Tomasz Nowak</span>
                <span className="text-[8px] text-[#D4AF37] uppercase tracking-widest font-black">Admin Panel</span>
              </div>
            </div>
            <ChevronRight size={14} className="text-white/20 group-hover:text-[#D4AF37] transition-all" />
          </div>
          
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-3 px-2 text-[10px] font-bold text-white/20 hover:text-[#D4AF37] transition-colors uppercase tracking-[0.2em]">
               <ExternalLink size={14} />
               Strona główna
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 px-2 text-[10px] font-bold text-red-500/50 hover:text-red-500 transition-colors uppercase tracking-[0.2em]"
            >
               <LogOut size={14} />
               Wyloguj się
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="ml-72 flex-grow min-h-screen relative">
        {/* Subtelny gradient w tle tła */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.03),transparent)] pointer-events-none" />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            className="p-12 relative z-10"
          >
            <div className="max-w-[1400px] mx-auto">
              {children}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Custom scrollbar style */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.3);
        }
      `}</style>
    </div>
  );
}