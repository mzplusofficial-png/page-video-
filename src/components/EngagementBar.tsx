import React, { useState } from 'react';
import { Heart, Flame, Sparkles, Rocket, ThumbsUp } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { ReactionCount, ReactionType } from '../types';

interface EngagementBarProps {
  reactions: ReactionCount;
  userReactions: Record<ReactionType, boolean>;
  onReact: (type: ReactionType) => void;
}

export const EngagementBar: React.FC<EngagementBarProps> = ({
  reactions,
  userReactions,
  onReact,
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
      particleCount: 20,
      spread: 50,
      origin: { x, y },
      colors: ['#6366f1', '#8b5cf6', '#22c55e', '#ffffff'],
      ticks: 100,
      gravity: 1.2,
      scalar: 0.75,
    });

    setTimeout(() => setLastClicked(null), 600);
  };

  const reactionButtons: { type: ReactionType; icon: React.ReactNode; label: string; activeColor: string }[] = [
    {
      type: 'heart',
      icon: <Heart className="w-3.5 h-3.5" />,
      label: 'J’adore',
      activeColor: 'text-indigo-400 bg-indigo-500/20 border-indigo-500/40',
    },
    {
      type: 'fire',
      icon: <Flame className="w-3.5 h-3.5" />,
      label: 'Top',
      activeColor: 'text-amber-400 bg-amber-500/20 border-amber-500/40',
    },
    {
      type: 'clap',
      icon: <ThumbsUp className="w-3.5 h-3.5" />,
      label: 'Bravo',
      activeColor: 'text-purple-400 bg-purple-500/20 border-purple-500/40',
    },
    {
      type: 'rocket',
      icon: <Rocket className="w-3.5 h-3.5" />,
      label: 'Génial',
      activeColor: 'text-blue-400 bg-blue-500/20 border-blue-500/40',
    },
    {
      type: 'bulb',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      label: 'Inspirant',
      activeColor: 'text-emerald-400 bg-emerald-500/20 border-emerald-500/40',
    },
  ];

  return (
    <div className="w-full max-w-[340px] sm:max-w-[360px] mx-auto mt-2 p-1.5 sm:p-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-md">
      <div className="flex items-center justify-between gap-1">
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
              className={`flex-1 py-1 px-1 rounded-xl border flex items-center justify-center gap-1 transition-all ${
                isSelected
                  ? btn.activeColor
                  : 'bg-black/40 border-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
              }`}
              title={btn.label}
            >
              <motion.div
                animate={isBouncing ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                transition={{ duration: 0.25 }}
              >
                {btn.icon}
              </motion.div>
              <span className="text-[10px] font-bold tabular-nums">
                {count}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
