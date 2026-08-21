import React from 'react';
import { Play, Share2, Sparkles, SlidersHorizontal, Moon, Sun, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  recipientName?: string;
  onOpenShare: () => void;
  onOpenSettings: () => void;
  onQuickContact?: () => void;
  onScrollToComments?: () => void;
  commentsCount?: number;
  theaterMode: boolean;
  onToggleTheater: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  recipientName,
  onOpenShare,
  onOpenSettings,
  onQuickContact,
  onScrollToComments,
  commentsCount = 0,
  theaterMode,
  onToggleTheater,
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0D0D0F]/90 border-b border-white/5 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between">
        {/* Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white shrink-0">
            <span className="text-white font-bold text-xs font-heading">V</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-tight text-white font-heading">
                Visionary<span className="text-indigo-400">Connect</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                9:16 HD
              </span>
            </div>
            {recipientName ? (
              <p className="text-xs text-zinc-400">
                Spécialement préparé pour <span className="text-indigo-300 font-semibold">{recipientName}</span>
              </p>
            ) : (
              <p className="text-xs text-zinc-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                Immersion Mobile Optimisée
              </p>
            )}
          </div>
        </div>

        {/* Actions & Links */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            id="toggle-theater-btn"
            onClick={onToggleTheater}
            title={theaterMode ? 'Quitter le mode cinéma' : 'Activer le mode cinéma'}
            className={`p-2 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 ${
              theaterMode
                ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300'
                : 'bg-white/5 border-white/10 text-zinc-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {theaterMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="hidden md:inline">Cinéma</span>
          </button>

          {onScrollToComments && (
            <button
              id="comments-header-btn"
              onClick={onScrollToComments}
              title="Voir et ajouter un commentaire"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-sm active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden lg:inline">Avis</span>
              <span className="px-1.5 py-0.2 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                {commentsCount}
              </span>
            </button>
          )}

          <button
            id="share-header-btn"
            onClick={onOpenShare}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all shadow-sm active:scale-95"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Partager</span>
          </button>

          {onQuickContact && (
            <button
              id="quick-contact-header-btn"
              onClick={onQuickContact}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-zinc-200 transition-all shadow-md active:scale-95"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-black" />
              <span>Contacter</span>
            </button>
          )}

          <div className="h-6 w-[1px] bg-white/10 hidden sm:block"></div>

          <button
            id="settings-header-btn"
            onClick={onOpenSettings}
            title="Personnaliser les informations & liens"
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};

