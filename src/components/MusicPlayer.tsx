import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

const TRACKS = [
  { id: 1, title: "ERR_01: NEON_DREAMS", artist: "AI_SYNTH", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "ERR_02: CYBER_PULSE", artist: "NEURAL_BEATS", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "ERR_03: DIGI_HORIZON", artist: "SILICON_SOUL", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export const MusicPlayer = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  return (
    <div className="w-full max-w-md bg-dark-surface p-6 neon-border-magenta flex flex-col gap-6 font-digital">
      <audio ref={audioRef} src={currentTrack.url} onTimeUpdate={handleTimeUpdate} onEnded={nextTrack} />
      
      <div className="flex flex-col gap-2 border-b-2 border-[#00ffff] pb-4 screen-tear">
        <h3 className="font-bold text-2xl truncate text-[#ff00ff] glitch" data-text={currentTrack.title}>{currentTrack.title}</h3>
        <p className="text-[#00ffff] text-xl truncate">{">"} SRC: {currentTrack.artist}</p>
      </div>

      <div className="space-y-2">
        <div className="h-4 w-full bg-[#020004] border border-[#ff00ff] relative overflow-hidden">
          <motion.div 
            className="h-full bg-[#00ffff]"
            animate={{ width: `${progress}%` }}
            transition={{ type: "tween", duration: 0.1 }}
          />
          {/* Glitchy overlay on progress bar */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-50 mix-blend-overlay pointer-events-none"></div>
        </div>
        <div className="flex justify-between text-lg text-[#ff00ff]">
          <span>{Math.floor(progress)}%</span>
          <span className="animate-pulse">STREAMING...</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button onClick={prevTrack} className="flex-1 py-2 bg-[#020004] border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black text-xl font-bold transition-none">
          {"<<"}
        </button>
        
        <button 
          onClick={togglePlay}
          className="flex-1 py-2 bg-[#ff00ff] border-2 border-[#00ffff] text-black hover:bg-[#00ffff] hover:border-[#ff00ff] text-2xl font-bold transition-none glitch"
          data-text={isPlaying ? "HALT" : "EXEC"}
        >
          {isPlaying ? "HALT" : "EXEC"}
        </button>

        <button onClick={nextTrack} className="flex-1 py-2 bg-[#020004] border-2 border-[#00ffff] text-[#00ffff] hover:bg-[#00ffff] hover:text-black text-xl font-bold transition-none">
          {">>"}
        </button>
      </div>
    </div>
  );
};
