import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Sparkles,
  CheckCheck,
  Star,
  ThumbsUp,
  ShieldCheck,
  User,
  MessageCircle,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { ViewerFeedback } from '../types';

interface CommentsSectionProps {
  feedbacks: ViewerFeedback[];
  onAddComment: (comment: {
    name: string;
    message: string;
    rating: number;
    tag?: string;
  }) => Promise<void> | void;
  onLikeComment: (id: string) => Promise<void> | void;
  defaultRecipientName?: string;
  isConnected?: boolean;
}

const QUICK_CHIPS = [
  { text: '🔥 Superbe vidéo, très clair !', emoji: '🔥' },
  { text: '💡 J’aimerais en savoir plus', emoji: '💡' },
  { text: '👏 Format 9:16 très dynamique', emoji: '👏' },
  { text: '🚀 Bravo, je valide le projet !', emoji: '🚀' },
  { text: '📞 Je souhaite qu’on s’appelle', emoji: '📞' },
];

export const CommentsSection: React.FC<CommentsSectionProps> = ({
  feedbacks,
  onAddComment,
  onLikeComment,
  defaultRecipientName = '',
  isConnected = true,
}) => {
  const [name, setName] = useState(defaultRecipientName);
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSentSuccess, setIsSentSuccess] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Sync recipient name if URL param changes
  useEffect(() => {
    if (defaultRecipientName && !name) {
      setName(defaultRecipientName);
    }
  }, [defaultRecipientName]);

  // Focus message input when clicking chip
  const handleQuickChip = (chipText: string) => {
    setMessage(chipText);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isSubmitting) return;

    const authorName = name.trim() || defaultRecipientName || 'Visiteur';

    setIsSubmitting(true);
    try {
      await onAddComment({
        name: authorName,
        message: message.trim(),
        rating,
        tag: 'Message direct',
      });

      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#22c55e', '#6366f1', '#a855f7', '#ffffff'],
      });

      setMessage('');
      setIsSentSuccess(true);
      setTimeout(() => setIsSentSuccess(false), 3000);

      // Scroll smoothly to bottom of chat
      setTimeout(() => {
        if (chatScrollRef.current) {
          chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
        }
      }, 150);
    } catch (err) {
      console.error('Error sending comment:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="comments-section"
      className="w-full rounded-3xl bg-[#0D0D0F] border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl relative"
    >
      {/* Live Chat Header with Firebase Live status */}
      <div className="bg-[#121216] px-4 py-3.5 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold shadow-md shadow-emerald-950/40">
              <MessageCircle className="w-5 h-5" />
            </div>
            {/* Live Green Online Indicator */}
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full ring-2 ring-[#121216] ${
                isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
              }`}
            />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm sm:text-base font-bold text-white font-heading">
                Discussion en direct
              </h2>
              <span className="px-1.5 py-0.2 text-[10px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-semibold rounded-md flex items-center gap-1">
                <Wifi className="w-2.5 h-2.5" />
                Firebase Live
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Messages synchronisés en temps réel • {feedbacks.length} message{feedbacks.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* 5-Star Quick Video Rating */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1.5 rounded-xl">
          <span className="text-[10px] font-medium text-zinc-400 hidden sm:inline mr-1">
            Votre note :
          </span>
          {[1, 2, 3, 4, 5].map((star) => {
            const isFilled = (hoverRating ?? rating) >= star;
            return (
              <button
                type="button"
                key={star}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(null)}
                onClick={() => setRating(star)}
                className="p-0.5 hover:scale-125 transition-transform"
                title={`${star} étoile${star > 1 ? 's' : ''}`}
              >
                <Star
                  className={`w-3.5 h-3.5 ${
                    isFilled ? 'fill-amber-400 text-amber-400' : 'text-zinc-600'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Message Stream */}
      <div
        ref={chatScrollRef}
        className="p-4 sm:p-5 space-y-3.5 max-h-[380px] overflow-y-auto bg-[radial-gradient(#1e1e24_1px,transparent_1px)] [background-size:16px_16px] bg-opacity-30 scroll-smooth"
      >
        {/* Pinned system welcoming message */}
        <div className="flex justify-center">
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-400 flex items-center gap-1.5 shadow-sm">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Discussion ouverte • Écrivez votre retour directement ci-dessous</span>
          </div>
        </div>

        {feedbacks.length === 0 ? (
          <div className="text-center py-6 text-xs text-zinc-500">
            Aucun message pour le moment. Soyez le premier à commenter !
          </div>
        ) : (
          feedbacks.map((item, idx) => {
            const isCurrentUser =
              item.name.toLowerCase() === (name || defaultRecipientName || 'vous').toLowerCase() ||
              item.name === 'Vous';

            return (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} space-y-1`}
              >
                {/* Sender Name + Rating */}
                <div className="flex items-center gap-1.5 px-1 text-[11px]">
                  <span
                    className={`font-semibold ${
                      isCurrentUser ? 'text-emerald-400' : 'text-zinc-300'
                    }`}
                  >
                    {isCurrentUser ? 'Vous' : item.name}
                  </span>
                  {item.rating && (
                    <div className="flex items-center gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-2.5 h-2.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* WhatsApp Chat Message Bubble */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-3 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-lg relative group ${
                    isCurrentUser
                      ? 'bg-emerald-600 text-white rounded-br-none'
                      : 'bg-[#18181C] text-zinc-100 border border-white/10 rounded-bl-none'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{item.message}</p>

                  {/* Message Meta: Timestamp + Like Button */}
                  <div
                    className={`flex items-center justify-end gap-2 mt-1.5 pt-1 text-[10px] ${
                      isCurrentUser ? 'text-emerald-200' : 'text-zinc-400'
                    }`}
                  >
                    <button
                      onClick={() => onLikeComment(item.id)}
                      className="flex items-center gap-1 hover:text-white transition-colors"
                      title="Aimer ce message"
                    >
                      <ThumbsUp className="w-3 h-3" />
                      <span>{item.likes || 0}</span>
                    </button>
                    <span>{item.timestamp}</span>
                    {isCurrentUser && (
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-200 inline" />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Quick 1-Click Suggestions Bar */}
      <div className="px-3 py-2 bg-[#121216]/90 border-t border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1 text-[11px] text-zinc-400 shrink-0 mr-1">
          <Sparkles className="w-3 h-3 text-indigo-400" />
          <span className="hidden sm:inline">Suggestions :</span>
        </div>
        {QUICK_CHIPS.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleQuickChip(chip.text)}
            className="px-2.5 py-1 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white text-[11px] font-medium whitespace-nowrap transition-all active:scale-95 shrink-0"
          >
            {chip.text}
          </button>
        ))}
      </div>

      {/* Persistent Direct Chat Input Bar */}
      <div className="p-3 sm:p-4 bg-[#121216] border-t border-white/10">
        <form onSubmit={handleSendMessage} className="space-y-2">
          {/* Optional Name Quick Input */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-xl w-full sm:w-auto">
              <User className="w-3.5 h-3.5 text-zinc-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={defaultRecipientName || 'Votre prénom ou nom'}
                className="bg-transparent text-xs text-white placeholder-zinc-500 focus:outline-none w-full sm:w-48"
              />
            </div>
            <span className="text-[10px] text-zinc-500 hidden sm:inline">
              (Identifiant affiché pour votre message)
            </span>
          </div>

          {/* Main Chat Input with Send Button */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <input
                ref={inputRef}
                id="direct-chat-message-input"
                type="text"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Écrivez votre message ici..."
                disabled={isSubmitting}
                className="w-full bg-white/5 border border-white/10 focus:border-emerald-500 rounded-2xl px-4 py-3 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors shadow-inner disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              id="send-chat-message-btn"
              disabled={!message.trim() || isSubmitting}
              className="p-3 rounded-2xl bg-emerald-500 text-black hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed font-bold flex items-center justify-center shadow-lg shadow-emerald-500/20 active:scale-95 transition-all shrink-0"
              title="Envoyer le message"
            >
              <Send className="w-4 h-4 text-black" />
            </button>
          </div>
        </form>

        {/* Success Confirmation Animation */}
        <AnimatePresence>
          {isSentSuccess && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-[11px] text-emerald-400 mt-1.5 flex items-center gap-1 font-medium"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Message enregistré sur Firebase et visible par tous en direct !
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
