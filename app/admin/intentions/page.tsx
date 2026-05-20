"use client";

import { useEffect, useState } from "react";

export default function IntentionsAdmin() {
  const [intentions, setIntentions] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/intentions/?admin=true")
      .then((res) => res.json())
      .then((data) => setIntentions(data));
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-8">Lista <span className="text-[#D4AF37]">Intencji</span></h1>
      
      <div className="bg-[#1a1a1a] rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-black/50 text-[#D4AF37] uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Data i Godzina</th>
              <th className="px-6 py-4">Zamawiający</th>
              <th className="px-6 py-4">Treść</th>
              <th className="px-6 py-4">Płatność</th>
              <th className="px-6 py-4 text-right">Akcje</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {intentions.map((item: any) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-white font-medium">{item.date} {item.time}</td>
                <td className="px-6 py-4">{item.author}</td>
                <td className="px-6 py-4 italic text-sm">"{item.content}"</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-bold ${item.is_paid ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                    {item.is_paid ? 'OPŁACONA' : 'OCZEKUJE'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-gray-400 hover:text-white mr-4">Szczegóły</button>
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