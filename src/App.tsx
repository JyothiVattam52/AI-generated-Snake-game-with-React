import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Zap, Cpu, Database, Radio } from 'lucide-react';

export default function App() {
  const [gameScore, setGameScore] = useState(0);

  return (
    <div className="min-h-screen w-full flex flex-col bg-glitch-black text-glitch-white relative overflow-hidden">
      <div className="static-noise" />
      
      {/* Top Marquee - Machine Tone */}
      <div className="w-full h-8 bg-glitch-white text-glitch-black flex items-center overflow-hidden border-b-2 border-glitch-black z-50">
        <div className="marquee-track pixel-text text-[10px] uppercase font-bold">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="mx-8">
              SYSTEM_STATUS: NOMINAL // NEURAL_LINK: ACTIVE // GRID_SYNC: 100% // VOID_PULSE: DETECTED // 
            </span>
          ))}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 z-10">
        {/* Left Rail - Diagnostics (Brutalist Column) */}
        <div className="hidden lg:flex lg:col-span-2 flex-col border-r-2 border-glitch-white p-6 gap-8 bg-glitch-black/40">
          <div className="flex flex-col gap-2">
            <div className="display-text text-4xl leading-none text-glitch-cyan">01</div>
            <div className="pixel-text text-[10px] text-glitch-cyan/60 uppercase">Diagnostics</div>
            <div className="space-y-2 mt-4">
              <div className="h-1 bg-glitch-cyan/20 w-full"><div className="h-full bg-glitch-cyan w-2/3" /></div>
              <div className="h-1 bg-glitch-cyan/20 w-full"><div className="h-full bg-glitch-cyan w-1/2" /></div>
              <div className="h-1 bg-glitch-cyan/20 w-full"><div className="h-full bg-glitch-cyan w-4/5" /></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-auto">
            <Database className="w-6 h-6 text-glitch-magenta" />
            <div className="pixel-text text-[8px] text-glitch-magenta uppercase leading-tight">
              DATA_STREAM_ENCRYPTED<br />
              SOURCE: UNKNOWN_VOID
            </div>
          </div>
        </div>

        {/* Center - The Grid (Main Game) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-8 relative">
          <div className="absolute top-8 left-8 flex items-center gap-4">
             <div className="display-text text-6xl text-glitch-white/10 select-none">SNAKE</div>
          </div>

          <motion.div 
            className="glitch-tear w-full max-w-[500px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <SnakeGame onScoreChange={setGameScore} />
          </motion.div>

          <div className="absolute bottom-8 right-8 flex items-center gap-2">
            <Radio className="w-4 h-4 text-glitch-cyan animate-pulse" />
            <span className="pixel-text text-[10px] text-glitch-cyan">BROADCASTING_LIVE</span>
          </div>
        </div>

        {/* Right Rail - Media & Control (Brutalist Column) */}
        <div className="lg:col-span-3 border-l-2 border-glitch-white flex flex-col bg-glitch-black/40">
          <div className="p-6 border-b-2 border-glitch-white bg-glitch-magenta text-glitch-black">
            <div className="display-text text-4xl leading-none">02</div>
            <div className="pixel-text text-[10px] uppercase font-bold">Audio_Interface</div>
          </div>
          
          <div className="p-6 flex-1 flex flex-col gap-6">
            <MusicPlayer />
            
            <div className="brutal-border p-4 bg-glitch-black mt-auto">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-glitch-cyan" />
                <span className="pixel-text text-[10px] text-glitch-cyan uppercase">Session_Log</span>
              </div>
              <div className="text-[9px] font-mono text-glitch-white/40 space-y-1">
                <p>&gt; BOOT_SEQUENCE_COMPLETE</p>
                <p>&gt; GRID_INITIALIZED</p>
                <p>&gt; SCORE_SYNC: {gameScore}</p>
                <p className="animate-pulse text-glitch-magenta">&gt; WAITING_FOR_INPUT...</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full h-12 border-t-2 border-glitch-white bg-glitch-black flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-4">
          <Cpu className="w-5 h-5 text-glitch-cyan" />
          <span className="pixel-text text-[12px] text-glitch-cyan uppercase font-bold tracking-widest">GLITCH_SNAKE.EXE</span>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[8px] text-glitch-white/40 uppercase">Total_Score</span>
            <span className="pixel-text text-glitch-magenta font-bold">{gameScore.toString().padStart(6, '0')}</span>
          </div>
          <div className="w-10 h-10 bg-glitch-white text-glitch-black flex items-center justify-center font-black italic">
            V1
          </div>
        </div>
      </div>
    </div>
  );
}
