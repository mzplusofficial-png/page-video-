import React from 'react';
import { MessageCircle, Mail, Phone, Calendar, ArrowUpRight, Share2, Sparkles } from 'lucide-react';
import { VideoConfig } from '../types';

interface ActionCardProps {
  config: VideoConfig;
  onOpenShare: () => void;
  recipientName?: string;
}

export const ActionCard: React.FC<ActionCardProps> = ({ config, onOpenShare, recipientName }) => {
  const cleanPhone = (config.whatsappNumber || '237691906670').replace(/[^0-9]/g, '');
  
  const defaultMsg = recipientName
    ? `Bonjour ! C'est ${recipientName}. J'ai bien visionné votre vidéo, j'aurais quelques questions à vous poser.`
    : `Bonjour ! J'ai bien visionné votre vidéo, j'aurais quelques questions à vous poser.`;

  const messageToSend = config.whatsappMessage && config.whatsappMessage.trim()
    ? config.whatsappMessage.trim()
    : defaultMsg;

  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageToSend)}`;

  const emailUrl = `mailto:${config.email}?subject=${encodeURIComponent(
    `Retour sur votre vidéo : ${config.title}`
  )}&body=${encodeURIComponent(
    `Bonjour ${config.creatorName},\n\nJ'ai bien visionné votre vidéo exclusive.\n\nCordialement,`
  )}`;

  return (
    <div className="w-full max-w-[340px] sm:max-w-[360px] mx-auto mt-3 space-y-2.5">
      {/* Primary Action: Direct WhatsApp Chat */}
      {config.whatsappNumber && (
        <a
          id="whatsapp-cta-btn"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between p-4 rounded-2xl bg-white text-black font-semibold shadow-xl shadow-white/5 hover:bg-zinc-200 active:scale-[0.99] transition-all border border-white/20"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0 shadow-md">
              <MessageCircle className="w-5 h-5 fill-white" />
            </div>
            <div className="text-left">
              <div className="font-bold text-sm flex items-center gap-1.5 text-black">
                <span>Répondre sur WhatsApp</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              </div>
              <p className="text-xs text-zinc-600 font-normal">
                Discuter directement avec {config.creatorName}
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      )}

      {/* Secondary Actions Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {config.email && (
          <a
            id="email-cta-btn"
            href={emailUrl}
            className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-zinc-200 hover:text-white transition-all text-xs font-medium"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </div>
            <div className="truncate text-left">
              <p className="font-semibold text-white truncate">Email Direct</p>
              <p className="text-[10px] text-zinc-400 truncate">{config.email}</p>
            </div>
          </a>
        )}

        {config.calendarLink ? (
          <a
            id="calendar-cta-btn"
            href={config.calendarLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-zinc-200 hover:text-white transition-all text-xs font-medium"
          >
            <div className="w-7 h-7 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center shrink-0">
              <Calendar className="w-3.5 h-3.5" />
            </div>
            <div className="truncate text-left">
              <p className="font-semibold text-white truncate">Prendre RDV</p>
              <p className="text-[10px] text-zinc-400 truncate">Créneau visio</p>
            </div>
          </a>
        ) : config.phone ? (
          <a
            id="phone-cta-btn"
            href={`tel:${config.phone.replace(/[^0-9+]/g, '')}`}
            className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-zinc-200 hover:text-white transition-all text-xs font-medium"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5" />
            </div>
            <div className="truncate text-left">
              <p className="font-semibold text-white truncate">Téléphone</p>
              <p className="text-[10px] text-zinc-400 truncate">{config.phone}</p>
            </div>
          </a>
        ) : (
          <button
            id="share-action-grid-btn"
            onClick={onOpenShare}
            className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-zinc-200 hover:text-white transition-all text-xs font-medium text-left"
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center shrink-0">
              <Share2 className="w-3.5 h-3.5" />
            </div>
            <div className="truncate text-left">
              <p className="font-semibold text-white truncate">Partager</p>
              <p className="text-[10px] text-zinc-400 truncate">Lien direct</p>
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

