import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  devIndicators: {
    appIsrStatus: false,
  },
  // Usunięto problematyczne allowedDevOrigins z sekcji experimental
  experimental: {
    // Jeśli będziesz potrzebował Cross-Origin, ustawia się to inaczej, 
    // ale na razie zostawiamy puste, żeby system ruszył.
  },
};

export default nextConfig;