import React, { useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Volume2, Sparkles, Smartphone, Check } from 'lucide-react';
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
  const [compactMode, setCompactMode] = useState(false);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current
        .requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch((err) => {
          console.error('Fullscreen error:', err);
        });
    } else {
      document
        .exitFullscreen()
        .then(() => {
          setIsFullscreen(false);
        })
        .catch((err) => {
          console.error('Exit fullscreen error:', err);
        });
    }
  };

  const handleReload = () => {
    setKey((prev) => prev + 1);
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      {/* Sleek Indigo Ambient Glow */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-indigo-500/20 blur-[90px] rounded-full transition-opacity duration-700 pointer-events-none ${
          theaterMode ? 'opacity-80' : 'opacity-40'
        }`}
      />

      {/* Main Video Frame (Optimized 9:16 vertical ratio without cutting on mobile) */}
      <motion.div
        ref={containerRef}
        layout
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className={`relative w-full ${
          compactMode
            ? 'max-w-[240px] sm:max-w-[270px]'
            : 'max-w-[270px] xs:max-w-[290px] sm:max-w-[320px] md:max-w-[340px] lg:max-w-[360px]'
        } bg-[#0D0D0F] rounded-[2rem] sm:rounded-[2.5rem] border-[4px] sm:border-[5px] border-zinc-800 shadow-[0_15px_45px_rgba(0,0,0,0.7)] overflow-hidden z-10 transition-all duration-300 ${
          theaterMode ? 'ring-2 ring-indigo-500/50 shadow-indigo-950/60' : ''
        }`}
      >
        {/* Sleek Top Slim Speaker Bar (Non-obstructing) */}
        <div className="h-6 sm:h-7 bg-zinc-900/90 border-b border-white/5 flex items-center justify-between px-4 z-20">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[10px] font-bold text-zinc-300">9:16 HD</span>
          </div>
          <div className="w-12 h-1 rounded-full bg-zinc-700"></div>
          <span className="text-[10px] text-zinc-500 font-medium">Vimeo Pro</span>
        </div>

        {/* 9:16 Aspect Ratio Container - Clean, exact framing that never clips content */}
        <div className="relative w-full aspect-[9/16] max-h-[58vh] sm:max-h-[66vh] bg-black overflow-hidden flex items-center justify-center">
          <iframe
            key={key}
            src={embedUrl}
            className="w-full h-full absolute inset-0 border-0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            title={title || 'Visionnage Vidéo'}
            allowFullScreen
          />
        </div>

        {/* Sleek Bottom Control Bar */}
        <div className="p-2 sm:p-2.5 bg-[#0D0D0F]/95 backdrop-blur-md border-t border-white/10 flex items-center justify-between gap-1.5 z-20 relative">
          <div className="flex items-center gap-1">
            <button
              id="reload-player-btn"
              onClick={handleReload}
              title="Recharger le lecteur"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <button
              id="tips-toggle-btn"
              onClick={() => setShowTips(!showTips)}
              className="px-2 py-1 rounded-lg text-[11px] font-medium text-zinc-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1"
            >
              <Volume2 className="w-3 h-3 text-indigo-400" />
              <span>Son</span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            {/* Quick Size Toggle */}
            <button
              id="toggle-compact-size-btn"
              onClick={() => setCompactMode(!compactMode)}
              title={compactMode ? 'Agrandir le lecteur' : 'Ajuster taille compacte'}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors text-[11px] flex items-center gap-1"
            >
              <Smartphone className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden xs:inline text-[10px]">
                {compactMode ? 'Standard' : 'Compact'}
              </span>
            </button>

            <button
              id="fullscreen-player-btn"
              onClick={toggleFullscreen}
              title={isFullscreen ? 'Quitter plein écran' : 'Mode Plein Écran'}
              className="p-1.5 rounded-lg text-zinc-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1 text-[11px] font-medium"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Réduire</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Plein Écran</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Helpful playback audio note */}
      {showTips && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="mt-2.5 w-full max-w-[340px] p-3 rounded-2xl bg-[#0D0D0F]/95 border border-indigo-500/25 text-[11px] text-zinc-300 backdrop-blur-md shadow-xl flex items-start gap-2.5"
        >
          <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-white mb-0.5">Activer le son :</p>
            <p className="text-zinc-400 leading-relaxed">
              Si la vidéo se lance en sourdine sur votre téléphone, appuyez sur l&apos;icône de haut-parleur en bas à droite de la vidéo pour activer le son.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};
