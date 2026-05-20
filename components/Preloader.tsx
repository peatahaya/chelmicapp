"use client";
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = ({ finishLoading }: { finishLoading: () => void }) => {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(finishLoading, 500); // Daj mu chwilę po osiągnięciu 100%
          return 100;
        }
        return prev + 1;
      });
    }, 25); // Prędkość ładowania
    return () => clearInterval(interval);
  }, [finishLoading]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.87, 0, 0.13, 1] } }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050505] text-white"
    >
      <div className="relative flex flex-col items-center">
        {/* ANIMOWANY KRZYŻ (SVG) */}
        <motion.svg 
          width="60" height="100" viewBox="0 0 60 100" fill="none" xmlns="http://www.w3.org/2000/svg"
          className="mb-8"
        >
          <motion.path
            d="M30 0V100M10 30H50"
            stroke="#d4af37"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </motion.svg>

        {/* TYPOGRAFIA KINOWA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center"
        >
          <h1 className="font-serif text-2xl tracking-[0.4em] text-white uppercase mb-2">
            Chełmica Duża
          </h1>
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-4" />
        </motion.div>

        {/* LICZNIK % */}
        <div className="absolute -bottom-24 right-0 lg:-right-32 font-mono text-gold/40 text-sm tracking-widest">
          {percent}%
        </div>
      </div>

      {/* SUBTELNY BLASK W TLE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]" />
    </motion.div>
  );
};

export default Preloader;