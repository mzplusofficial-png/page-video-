import React, { useState, useEffect } from 'react';
import { Clock, Flame, AlertCircle } from 'lucide-react';
import { safeStorage } from '../utils/storage';

interface CountdownBannerProps {
  targetDeadlineTimestamp?: number;
}

const STORAGE_KEY = 'fixed_campaign_deadline_24h';

export const CountdownBanner: React.FC<CountdownBannerProps> = ({
  targetDeadlineTimestamp,
}) => {
  // Fixed deadline calculation (24 hours fixed from launch)
  const [fixedDeadline] = useState<number>(() => {
    if (targetDeadlineTimestamp) return targetDeadlineTimestamp;

    const saved = safeStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = parseInt(saved, 10);
      if (!isNaN(parsed) && parsed > Date.now()) {
        return parsed;
      }
    }

    const initialDeadline = Date.now() + 24 * 60 * 60 * 1000;
    safeStorage.setItem(STORAGE_KEY, initialDeadline.toString());
    return initialDeadline;
  });

  const [timeLeft, setTimeLeft] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
    isExpired: boolean;
  }>({
    hours: 23,
    minutes: 59,
    seconds: 59,
    isExpired: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = Date.now();
      const difference = fixedDeadline - now;

      if (difference <= 0) {
        return {
          hours: 0,
          minutes: 0,
          seconds: 0,
          isExpired: true,
        };
      }

      const totalHours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      return {
        hours: totalHours,
        minutes,
        seconds,
        isExpired: false,
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [fixedDeadline]);

  const padZero = (n: number) => n.toString().padStart(2, '0');

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0A0A0E]/95 backdrop-blur-xl border-b border-amber-500/30 shadow-xl shadow-black/50">
      <div className="max-w-4xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
        
        {/* Urgent Clear Headline & Status */}
        <div className="flex items-center gap-2.5 text-center sm:text-left justify-center sm:justify-start">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 shrink-0">
            <Flame className="w-4 h-4 sm:w-5 sm:h-5 fill-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-400">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping inline-block" />
                Délai Exclusif : 24 Heures
              </span>
            </div>
            <p className="text-xs sm:text-sm font-extrabold text-white tracking-tight mt-0.5">
              La vidéo ne sera plus disponible dans :
            </p>
          </div>
        </div>

        {/* Prominent High-Contrast Countdown Digits */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2">
          {/* Hours Tile */}
          <div className="flex flex-col items-center">
            <div className="min-w-[48px] sm:min-w-[58px] bg-[#14141D] border border-amber-500/40 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-md text-center">
              <span className="font-mono font-black text-amber-400 text-lg sm:text-2xl tracking-tight tabular-nums block">
                {padZero(timeLeft.hours)}
              </span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold text-zinc-400 uppercase tracking-wide mt-0.5">
              Heures
            </span>
          </div>

          <span className="text-amber-400/80 font-black text-lg sm:text-2xl -mt-4">:</span>

          {/* Minutes Tile */}
          <div className="flex flex-col items-center">
            <div className="min-w-[48px] sm:min-w-[58px] bg-[#14141D] border border-amber-500/40 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-md text-center">
              <span className="font-mono font-black text-amber-400 text-lg sm:text-2xl tracking-tight tabular-nums block">
                {padZero(timeLeft.minutes)}
              </span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold text-zinc-400 uppercase tracking-wide mt-0.5">
              Minutes
            </span>
          </div>

          <span className="text-amber-400/80 font-black text-lg sm:text-2xl -mt-4">:</span>

          {/* Seconds Tile */}
          <div className="flex flex-col items-center">
            <div className="min-w-[48px] sm:min-w-[58px] bg-[#14141D] border border-red-500/50 px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-md text-center animate-pulse">
              <span className="font-mono font-black text-red-400 text-lg sm:text-2xl tracking-tight tabular-nums block">
                {padZero(timeLeft.seconds)}
              </span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold text-zinc-400 uppercase tracking-wide mt-0.5">
              Sec
            </span>
          </div>
        </div>

      </div>
    </header>
  );
};
