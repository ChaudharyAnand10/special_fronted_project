"use client";
import { useState } from "react";

export default function LovePage() {
  const [active, setActive] = useState(0);

  const shayaris = [
    "Thank you mujhe phir se chunne ke liye 💖tum mere sath hoti ho  mera har din  khoobsurat hota hai ",
    "Mujhhe aaj bhi yad hai wo hamara library me milna wow 💖 Kiss karna , hug karna 🌹 kitna achha  tha | ",
    "Mere life ka sabse best din tha jab mai tumhe purpose kiya tha , ha mana phle tumne kiye the , to kya karu mujhhe dar lgta tha tumse aur pyar bhi tha bhut hai bhi aur hamesa rhega |  ✨",
    "Jab mai tumhe pahli bar dekha tha wow kya din tha tum kisi se bat nhi kar rhi thi , kitni khubsurat lag rhi thi sach me yrr ajj bhi tum bhut  bhut khusurat ho,   ''''''I love u baby'''''' 💕"
  ];

  const videos = [
    "40875-426939589_small.mp4",
    "182592-868916643_small.mp4",
    "243647_small.mp4",
    "270470_small.mp4"
  ];

  const handleNext = () => {
    setActive((prev) => (prev + 1) % shayaris.length);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black">

      {/* 🎬 Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          key={active}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 transition-all duration-700"
        >
          <source
            src={`/animations/${videos[active]}`}
            type="video/mp4"
          />
        </video>
      </div>

 {/* ❤️ Bigger Perfect SVG Heart */}
<div className="relative z-10 flex flex-col items-center justify-center">

  <div className="relative w-[700px] h-[650px] flex items-center justify-center">

    <svg
      viewBox="0 0 512 512"
      className="w-full h-full drop-shadow-[0_40px_120px_rgba(255,105,180,0.9)]"
    >
      <path
        d="M471.7 73.3c-54.5-46.4-136-38.3-186.4 13.7L256 118.6l-29.3-31.6
        C176.3 35 94.8 26.9 40.3 73.3c-62.8 53.5-66.1 149.8-9.9 207.1
        l193.5 199.8c12 12.4 31.5 12.4 43.5 0l193.5-199.8
        c56.2-57.3 52.9-153.6-9.2-207.1z"
        fill="rgba(255,255,255,0.2)"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="6"
      />
    </svg>

    {/* 💖 Center Text */}
    <p className="absolute text-white text-3xl font-semibold text-center w-[55%] leading-relaxed">
      {shayaris[active]}
    </p>

  </div>

  {/* Title + Next Button */}
  <div className="flex items-center gap-6 mb-10">
    <h2 className="text-5xl font-bold text-white">
      💖 For My Love 💖
    </h2>

    <button
      onClick={handleNext}
      className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 rounded-full 
      shadow-xl transition-all duration-300 hover:scale-110 text-lg "
    >
      Next →
    </button>
  </div>

</div>

    </div>
  );
}
