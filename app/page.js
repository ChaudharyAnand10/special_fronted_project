"use client"

import Card from "./components/Card";

export default function Home() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-200 via-rose-300 to-red-400">
      
      {/* Floating Hearts */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="heart heart1"></div>
        <div className="heart heart2"></div>
        <div className="heart heart3"></div>
        <div className="heart heart4"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-6 animate-fadeIn">
          Happy Valentine's Day ❤️
        </h1>

        <Card/>

        
      </div>

      
    </main>
  );
}
