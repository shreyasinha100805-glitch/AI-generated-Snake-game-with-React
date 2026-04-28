/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Disc } from 'lucide-react';

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <div className="relative min-h-screen bg-[#000000] flex items-center justify-center font-sans overflow-hidden">
      {/* SCANLINE EFFECT */}
      <div className="scanline" />
      
      {/* GLITCH OVERLAYS */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] animate-flicker" />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 w-full max-w-6xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: System Diagnostics */}
        <div className="lg:col-span-3 space-y-12 hidden lg:block">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-neon-pink uppercase tracking-[0.4em] font-mono text-[10px] font-bold animate-flicker">
              <Gamepad2 size={16} className="icon-glow-pink" />
              <span>[SYSTEM_STABLE]</span>
            </div>
            <h1 className="text-6xl font-black tracking-tighter leading-none text-neon-cyan glow-cyan animate-pulse">
              EXT<br />
              <span className="">0X</span>
            </h1>
          </div>

          <div className="glitch-panel p-4 border-l-4 border-l-neon-pink bg-zinc-950">
            <p className="text-neon-cyan text-[10px] font-mono leading-relaxed uppercase tracking-widest italic">
              KERNEL_OVERRIDE: PROTOCOL_SN4KE_v2.0<br />
              // INITIALIZING_RHYTHM_SYNK<br />
              // NO_TRACE_LEFT
            </p>
          </div>

          <div className="pt-8 space-y-4">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">NEURAL_LOAD</span>
              <span className="text-neon-pink font-mono text-xs">{(currentScore / 10).toFixed(2)}%</span>
            </div>
            <div className="h-2 w-full bg-zinc-900 border border-zinc-800">
              <motion.div 
                className="h-full bg-neon-pink"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(currentScore / 5, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Center: The Void (Game) */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="p-1 bg-neon-cyan"
          >
            <div className="bg-black p-2">
              <SnakeGame onScoreChange={setCurrentScore} />
            </div>
          </motion.div>
        </div>

        {/* Right Side: Audio Scrambler */}
        <div className="lg:col-span-3 flex flex-col gap-8 items-center lg:items-start">
          <div className="flex items-center gap-2 text-neon-cyan uppercase tracking-[0.4em] font-mono text-[10px] font-bold lg:hidden mb-4">
            <Disc size={16} className="animate-spin-slow icon-glow-cyan" />
            <span>[AUDIO_X]</span>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full"
          >
            <MusicPlayer />
          </motion.div>

          <div className="hidden lg:block w-full">
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-4 border-b border-zinc-800 pb-2">CMD_OUTPUT</div>
            <div className="space-y-2 opacity-60">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-2 text-[9px] font-mono truncate">
                  <span className="text-neon-pink font-bold">{`> `}</span>
                  <span className="text-zinc-400 uppercase tracking-tighter">DATA_{i * 256}B_SYNK_SUCCESS</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile ID */}
      <div className="absolute bottom-6 left-6 lg:hidden font-mono text-xs tracking-tighter">
        <span className="text-neon-cyan">SN4KE</span>_<span className="text-neon-pink">OS</span>
      </div>
    </div>
  );
}
