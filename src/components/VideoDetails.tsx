import React from 'react';
import { User, CheckCircle2, Sparkles, Clock, Eye, ShieldCheck, Play, Users } from 'lucide-react';
import { VideoConfig } from '../types';

interface VideoDetailsProps {
  config: VideoConfig;
}

export const VideoDetails: React.FC<VideoDetailsProps> = ({ config }) => {
  return (
    <div className="w-full space-y-5">
      {/* Presentation Exclusive Badge & Heading */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          Présentation Exclusive
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-[1.15] tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent font-heading">
          {config.title}
        </h1>

        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
          {config.subtitle}
        </p>
      </div>

      {/* Sleek 2-Column Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="text-xs text-zinc-500 mb-1">Format Optimisé</div>
          <div className="text-sm sm:text-base font-semibold text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
            9:16 Mobile HD
          </div>
        </div>

        <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10">
          <div className="text-xs text-zinc-500 mb-1">Accès Sécurisé</div>
          <div className="text-sm sm:text-base font-semibold text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Lien Privé Direct
          </div>
        </div>
      </div>

      {/* Creator Profile Header */}
      <div className="p-3.5 sm:p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-md shadow-indigo-500/20">
            <div className="w-full h-full rounded-[10px] bg-[#0A0A0B] flex items-center justify-center text-white font-bold text-xs overflow-hidden">
              {config.creatorAvatar ? (
                <img src={config.creatorAvatar} alt={config.creatorName} className="w-full h-full object-cover" />
              ) : (
                config.creatorName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase() || 'VC'
              )}
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-semibold text-white">
                {config.creatorName}
              </h3>
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/20" />
            </div>
            <p className="text-xs text-zinc-400">{config.creatorRole}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[11px] font-medium">
            <Sparkles className="w-3 h-3" />
            <span>VIP Direct</span>
          </span>
        </div>
      </div>

      {/* Shared Network Contact Avatars */}
      <div className="flex flex-col gap-2.5 pt-1">
        <div className="text-xs font-bold uppercase text-zinc-500 tracking-wider flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-indigo-400" />
          <span>Partagé avec votre réseau</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2.5">
            <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] bg-zinc-700 flex items-center justify-center text-[10px] font-bold text-white">JD</div>
            <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] bg-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">MT</div>
            <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] bg-purple-700 flex items-center justify-center text-[10px] font-bold text-white">SR</div>
            <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0B] bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400">+12</div>
          </div>
          <span className="text-xs text-zinc-400">Diffusion privée et personnalisée</span>
        </div>
      </div>

      {/* Key Highlights / Summary Points */}
      {config.keyPoints && config.keyPoints.length > 0 && (
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Points clés de la vidéo
          </h4>
          <ul className="space-y-2">
            {config.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-2.5 text-xs text-zinc-300">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0 mt-1.5 shadow-sm shadow-indigo-400/50" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

