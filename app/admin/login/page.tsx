"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Prosta logika logowania - potem połączymy z Django Auth
    if (username === "admin" && password === "password123") {
      localStorage.setItem("isAdmin", "true");
      router.push("/admin");
    } else {
      setError("Błędny login lub hasło");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 p-10 bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl"
      >
        <div>
          <h2 className="text-center text-3xl font-extrabold text-white">
            Panel <span className="text-[#D4AF37]">Proboszcza</span>
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Zaloguj się, aby zarządzać parafią
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4">
            <div>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 border border-white/10 bg-black/30 text-white rounded-lg focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"
                placeholder="Login"
              />
            </div>
            <div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none relative block w-full px-3 py-3 border border-white/10 bg-black/30 text-white rounded-lg focus:outline-none focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"
                placeholder="Hasło"
              />
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center font-medium">{error}</p>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-black bg-[#D4AF37] hover:bg-[#b8962d] focus:outline-none transition-colors"
            >
              Zaloguj
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}