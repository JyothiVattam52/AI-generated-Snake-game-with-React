import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "NEON_DREAMS_V1",
    artist: "CYBER_GEN_AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00f3ff"
  },
  {
    id: 2,
    title: "GLITCH_PULSE_X",
    artist: "VOID_SYNTH",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff"
  },
  {
    id: 3,
    title: "STATIC_VOID_03",
    artist: "MACHINE_MIND",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#fff200"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full brutal-border bg-glitch-black p-6 relative overflow-hidden">
      {/* Visualizer simulation */}
      <div className="absolute top-0 left-0 w-full h-1 flex items-end gap-1 opacity-30">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ height: isPlaying ? [2, Math.random() * 20 + 5, 2] : 2 }}
            transition={{ repeat: Infinity, duration: 0.2 + Math.random() * 0.3 }}
            className="flex-1 bg-glitch-magenta"
          />
        ))}
      </div>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 brutal-border flex items-center justify-center bg-glitch-black">
          <Music className={`w-8 h-8 ${isPlaying ? 'animate-pulse' : ''}`} style={{ color: currentTrack.color }} />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-lg font-bold text-glitch-magenta truncate display-text uppercase tracking-tighter">
            {currentTrack.title}
          </h3>
          <p className="text-[10px] text-glitch-cyan/60 uppercase tracking-widest pixel-text">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-2 bg-glitch-white/10 mb-6 relative cursor-pointer group border border-glitch-white/20">
        <div 
          className="h-full bg-glitch-magenta transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={handlePrev} 
            className="text-glitch-cyan hover:text-glitch-white transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-16 h-16 bg-glitch-white flex items-center justify-center text-glitch-black shadow-[4px_4px_0px_#00f3ff] hover:shadow-[2px_2px_0px_#00f3ff] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-300 active:scale-90"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-current" />
            ) : (
              <Play className="w-8 h-8 ml-1 fill-current" />
            )}
          </button>
          <button 
            onClick={handleNext} 
            className="text-glitch-cyan hover:text-glitch-white transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex items-center justify-between text-[8px] pixel-text text-glitch-cyan/40">
          <div className="flex items-center gap-2">
            <Volume2 className="w-3 h-3" />
            <span>VOL_80%</span>
          </div>
          <span>SIGNAL_STABLE</span>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
}
