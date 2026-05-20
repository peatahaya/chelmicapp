"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AnnouncementsAdmin() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/announcements/?admin=true")
      .then((res) => res.json())
      .then((data) => setAnnouncements(data));
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Zarządzaj <span className="text-[#D4AF37]">Ogłoszeniami</span></h1>
        <button className="bg-[#D4AF37] text-black px-6 py-2 rounded-full font-bold hover:bg-[#b8962d] transition-colors">
          + Dodaj Ogłoszenie
        </button>
      </div>

      <div className="bg-[#1a1a1a] rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-black/50 text-[#D4AF37] uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Tytuł</th>
              <th className="px-6 py-4">Kategoria</th>
              <th className="px-6 py-4">Data</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Akcje</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {announcements.map((item: any) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-white">{item.title}</td>
                <td className="px-6 py-4">{item.category_display}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{item.created_at_formatted}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${item.is_active ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                    {item.is_active ? 'WIDOCZNE' : 'UKRYTE'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right space-x-4">
                  <button className="text-blue-400 hover:underline">Edytuj</button>
                  <button className="text-red-500 hover:underline">Usuń</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}