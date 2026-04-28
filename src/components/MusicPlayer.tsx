import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Pulse',
    artist: 'AI Synth',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: 372,
    color: '#bc13fe',
  },
  {
    id: '2',
    title: 'Neon Dreams',
    artist: 'Vapor Core',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: 425,
    color: '#00ffff',
  },
  {
    id: '3',
    title: 'Glitch Hop',
    artist: 'Neural Beats',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: 312,
    color: '#ff00ff',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, volume, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleNext);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleNext);
    };
  }, [currentTrackIndex]);

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
      setProgress(newProgress);
    }
  };

  return (
    <div className="glitch-panel p-6 w-full max-w-md border-neon-cyan">
      <audio ref={audioRef} src={currentTrack.url} />
      
      <div className="flex gap-4 items-center mb-6">
        <div 
          className="w-20 h-20 border-2 border-neon-cyan flex items-center justify-center relative overflow-hidden bg-zinc-950"
        >
          <Music className="text-neon-cyan icon-glow-cyan" size={32} />
          {isPlaying && (
            <div className="absolute inset-0 bg-neon-cyan/10 animate-flicker pointer-events-none" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate tracking-tighter text-neon-pink glow-cyan uppercase">{currentTrack.title}</h3>
          <p className="text-zinc-600 text-[10px] font-mono uppercase tracking-tighter">BIT_RATE: 320KBPS // {currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-4 w-full bg-zinc-900 border border-zinc-800 relative cursor-pointer group">
            <motion.div 
              className="h-full bg-neon-cyan relative"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0 }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-neon-pink animate-flicker" />
            </motion.div>
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress || 0}
              onChange={handleProgressChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full"
            />
          </div>
          <div className="flex justify-between text-[8px] font-mono text-zinc-600 uppercase tracking-widest leading-none">
            <span>T-MINUS: {Math.floor((audioRef.current?.currentTime || 0) / 60)}:{(Math.floor((audioRef.current?.currentTime || 0) % 60)).toString().padStart(2, '0')}</span>
            <span>TOTAL: {Math.floor(currentTrack.duration / 60)}:{(currentTrack.duration % 60).toString().padStart(2, '0')}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="text-zinc-600 hover:text-neon-cyan transition-colors"
            >
              <SkipBack size={24} className="hover:icon-glow-cyan" />
            </button>
            
            <button 
              onClick={handleTogglePlay}
              className="w-14 h-14 border-2 border-neon-cyan text-neon-cyan flex items-center justify-center hover:bg-neon-cyan hover:text-black transition-all group"
            >
              {isPlaying ? 
                <Pause size={32} className="group-hover:icon-glow-cyan" /> : 
                <Play size={32} fill="currentColor" className="ml-1 group-hover:icon-glow-cyan" />
              }
            </button>

            <button 
              onClick={handleNext}
              className="text-zinc-600 hover:text-neon-cyan transition-colors"
            >
              <SkipForward size={24} className="hover:icon-glow-cyan" />
            </button>
          </div>

          <div className="flex items-center gap-4 group">
            <Volume2 size={16} className="text-zinc-600 group-hover:text-neon-pink transition-colors" />
            <div className="w-16 h-1 bg-zinc-900 overflow-hidden relative border border-zinc-800">
               <div 
                 className="h-full bg-neon-pink" 
                 style={{ width: `${volume * 100}%` }}
               />
               <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
