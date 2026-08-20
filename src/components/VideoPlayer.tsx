import React, { useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Volume2, Sparkles, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface VideoPlayerProps {
  embedUrl: string;
  title: string;
  theaterMode: boolean;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  embedUrl,
  title,
  theaterMode,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [key, setKey] = useState(0);
  const [showTips, setShowTips] = useState(false);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error("Fullscreen error:", err);
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      }).catch(err => {
        console.error("Exit fullscreen error:", err);
      });
    }
  };

  const handleReload = () => {
    setKey(prev => prev + 1);
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      {/* Sleek Indigo Ambient Glow */}
      <div 
        aria-hidden="true"
        className={`absolute inset-0 bg-indigo-500/25 blur-[100px] rounded-full transition-opacity duration-700 pointer-events-none ${
          theaterMode ? 'opacity-80 animate-ambient' : 'opacity-45'
        }`}
      />

      {/* Main Video Frame (9:16 vertical ratio in Sleek Phone Mockup) */}
      <motion.div
        ref={containerRef}
        layout
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={`relative w-full max-w-[340px] sm:max-w-[370px] md:max-w-[390px] lg:max-w-[410px] bg-black rounded-[2.5rem] sm:rounded-[3rem] border-[6px] sm:border-[8px] border-zinc-800 shadow-[0_0_50px_rgba(0,0,0,0.6)] overflow-hidden z-10 transition-all duration-300 ${
          theaterMode ? 'ring-2 ring-indigo-500/40 shadow-indigo-950/50' : ''
        }`}
      >
        {/* Sleek Top Notch Bezel */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 sm:w-32 h-5 sm:h-5.5 bg-zinc-800 rounded-b-2xl z-30 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-zinc-950/80 mr-2 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60"></span>
          </div>
          <div className="w-10 h-1 rounded-full bg-zinc-700"></div>
        </div>

        {/* Top Status Bar Indicator */}
        <div className="absolute top-0 inset-x-0 h-10 z-20 pointer-events-none flex items-center justify-between px-6 pt-1 text-[10px] text-zinc-400 font-medium">
          <span className="flex items-center gap-1.5 text-zinc-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            9:16 HD
          </span>
          <span className="text-zinc-400">Vimeo Pro</span>
        </div>

        {/* 9:16 Aspect Ratio Box */}
        <div className="relative w-full aspect-[9/16] bg-black overflow-hidden flex items-center justify-center">
          <iframe
            key={key}
            src={embedUrl}
            className="w-full h-full absolute inset-0 border-0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            title={title || "Visionnage Vidéo"}
            allowFullScreen
          />
        </div>

        {/* Sleek Bottom Control Bar */}
        <div className="p-3 bg-[#0D0D0F]/95 backdrop-blur-md border-t border-white/5 flex items-center justify-between gap-2 z-20 relative">
          <div className="flex items-center gap-1.5">
            <button
              id="reload-player-btn"
              onClick={handleReload}
              title="Recharger le lecteur"
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              id="tips-toggle-btn"
              onClick={() => setShowTips(!showTips)}
              className="px-2.5 py-1.5 rounded-xl text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>Son & Astuce</span>
            </button>
          </div>

          <button
            id="fullscreen-player-btn"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Quitter plein écran' : 'Mode Plein Écran'}
            className="p-2 rounded-xl text-zinc-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs font-medium"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Réduire</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" />
                <span className="hidden sm:inline">Plein Écran</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Helpful playback audio note */}
      {showTips && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="mt-3 w-full max-w-[380px] p-3.5 rounded-2xl bg-[#0D0D0F]/90 border border-indigo-500/20 text-xs text-zinc-300 backdrop-blur-md shadow-xl flex items-start gap-3"
        >
          <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-white mb-0.5">Conseil de visionnage :</p>
            <p className="text-zinc-400 leading-relaxed">
              Si la vidéo démarre sans le son, appuyez simplement sur l&apos;icône de haut-parleur en bas à droite du lecteur pour activer le son HD.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};

