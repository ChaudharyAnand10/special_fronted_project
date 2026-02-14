"use client";
import { useRef, useState, useEffect } from "react";

export default function NoButtonWithMusic() {
  const audioRef = useRef(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

  // Unlock audio on first click anywhere
  useEffect(() => {
    const unlockAudio = () => {
      setIsUnlocked(true);
      document.removeEventListener("click", unlockAudio);
    };

    document.addEventListener("click", unlockAudio);
    return () => document.removeEventListener("click", unlockAudio);
  }, []);

  const handleMouseEnter = () => {
    if (audioRef.current && isUnlocked) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="flex justify-center">
      <audio ref={audioRef} src="/music.mp3" preload="auto" />

      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="px-8 py-3 bg-pink-500 text-white font-semibold rounded-full shadow-lg hover:scale-110 hover:bg-pink-600 transition duration-300"
      >
        No 
      </button>
    </div>
  );
}
