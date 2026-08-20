import React, { useState } from 'react';
import { Heart, Flame, Sparkles, Rocket, ThumbsUp, MessageSquarePlus } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { ReactionCount, ReactionType } from '../types';

interface EngagementBarProps {
  reactions: ReactionCount;
  userReactions: Record<ReactionType, boolean>;
  onReact: (type: ReactionType) => void;
  onOpenFeedback: () => void;
}

export const EngagementBar: React.FC<EngagementBarProps> = ({
  reactions,
  userReactions,
  onReact,
  onOpenFeedback,
}) => {
  const [lastClicked, setLastClicked] = useState<ReactionType | null>(null);

  const handleReactionClick = (type: ReactionType, e: React.MouseEvent) => {
    onReact(type);
    setLastClicked(type);

    // Confetti burst from button position
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 25,
      spread: 60,
      origin: { x, y },
      colors: ['#6366f1', '#8b5cf6', '#a855f7', '#38bdf8', '#ffffff'],
      ticks: 120,
      gravity: 1.2,
      scalar: 0.8,
    });

    setTimeout(() => setLastClicked(null), 800);
  };

  const reactionButtons: { type: ReactionType; icon: React.ReactNode; label: string; activeColor: string }[] = [
    {
      type: 'heart',
      icon: <Heart className="w-4 h-4" />,
      label: 'J’adore',
      activeColor: 'text-indigo-400 bg-indigo-500/15 border-indigo-500/30',
    },
    {
      type: 'fire',
      icon: <Flame className="w-4 h-4" />,
      label: 'Top',
      activeColor: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
    },
    {
      type: 'clap',
      icon: <ThumbsUp className="w-4 h-4" />,
      label: 'Bravo',
      activeColor: 'text-purple-400 bg-purple-500/15 border-purple-500/30',
    },
    {
      type: 'rocket',
      icon: <Rocket className="w-4 h-4" />,
      label: 'Génial',
      activeColor: 'text-blue-400 bg-blue-500/15 border-blue-500/30',
    },
    {
      type: 'bulb',
      icon: <Sparkles className="w-4 h-4" />,
      label: 'Inspirant',
      activeColor: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
    },
  ];

  return (
    <div className="w-full max-w-[410px] mx-auto mt-4 p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
      <div className="flex items-center justify-between gap-1.5">
        {reactionButtons.map((btn) => {
          const isSelected = userReactions[btn.type];
          const count = reactions[btn.type];
          const isBouncing = lastClicked === btn.type;

          return (
            <motion.button
              key={btn.type}
              id={`reaction-${btn.type}-btn`}
              whileTap={{ scale: 0.88 }}
              onClick={(e) => handleReactionClick(btn.type, e)}
              className={`flex-1 py-2 px-1 rounded-xl border flex flex-col items-center justify-center transition-all ${
                isSelected
                  ? btn.activeColor
                  : 'bg-[#0A0A0B]/60 border-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <motion.div
                animate={isBouncing ? { scale: [1, 1.35, 1], rotate: [0, -10, 10, 0] } : { scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {btn.icon}
              </motion.div>
              <span className="text-[11px] font-semibold mt-1 tabular-nums">
                {count}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Quick feedback message CTA */}
      <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-zinc-400">
          Une réaction ou question ?
        </span>
        <button
          id="open-feedback-modal-btn"
          onClick={onOpenFeedback}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/25 hover:text-white transition-all active:scale-95"
        >
          <MessageSquarePlus className="w-3.5 h-3.5" />
          <span>Laisser un mot</span>
        </button>
      </div>
    </div>
  );
};

