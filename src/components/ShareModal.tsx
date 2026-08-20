import React, { useState } from 'react';
import { X, Copy, Check, QrCode, MessageCircle, Mail, Share2, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, title }) => {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || 'Vidéo Exclusive 9:16',
          text: `Regarde cette vidéo exclusive : ${title}`,
          url: currentUrl,
        });
      } catch (err) {
        console.log('Share canceled or error', err);
      }
    } else {
      handleCopy();
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Regarde cette vidéo exclusive : ${title}\n${currentUrl}`
  )}`;

  const emailShareUrl = `mailto:?subject=${encodeURIComponent(
    `Vidéo exclusive : ${title}`
  )}&body=${encodeURIComponent(
    `Bonjour,\n\nJe voulais partager avec toi cette vidéo :\n${currentUrl}\n\nBonne lecture !`
  )}`;

  // Quick QR code generation URL using reliable public QR API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    currentUrl
  )}&color=000000&bgcolor=ffffff&qzone=1`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-md bg-[#0D0D0F] border border-white/10 rounded-3xl p-5 shadow-2xl z-10 overflow-hidden text-zinc-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                <Share2 className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-white font-heading">
                Partager la vidéo
              </h3>
            </div>
            <button
              id="close-share-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Copy Link Input */}
          <div className="mt-4">
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Lien direct à transmettre à vos contacts :
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={currentUrl}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-zinc-200 select-all focus:outline-none focus:border-indigo-500/50"
              />
              <button
                id="copy-link-btn"
                onClick={handleCopy}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-all ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-black hover:bg-zinc-200 active:scale-95 shadow-md'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Direct channels */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              id="share-whatsapp-btn"
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-600/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-600/25 transition-all text-xs font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Via WhatsApp</span>
            </a>

            <a
              id="share-email-btn"
              href={emailShareUrl}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-200 hover:bg-white/10 transition-all text-xs font-medium"
            >
              <Mail className="w-4 h-4" />
              <span>Via Email</span>
            </a>
          </div>

          {/* QR Code toggle */}
          <div className="mt-4 pt-3 border-t border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-300 font-medium flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-indigo-400" />
                Flasher avec un smartphone
              </span>
              <button
                id="toggle-qr-view-btn"
                onClick={() => setShowQr(!showQr)}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium underline flex items-center gap-1"
              >
                <QrCode className="w-3.5 h-3.5" />
                {showQr ? 'Masquer le QR code' : 'Afficher le QR code'}
              </button>
            </div>

            {showQr && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl mt-2 shadow-inner"
              >
                <img
                  src={qrCodeUrl}
                  alt="QR Code de la vidéo"
                  className="w-40 h-40 object-contain rounded-lg"
                  loading="lazy"
                />
                <p className="text-[11px] text-zinc-800 font-semibold mt-2">
                  Scannez pour ouvrir directement sur mobile
                </p>
              </motion.div>
            )}
          </div>

          {/* Native mobile share button */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              id="native-share-trigger-btn"
              onClick={handleNativeShare}
              className="w-full mt-3 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-medium text-white transition-colors flex items-center justify-center gap-2"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Ouvrir les options de partage du téléphone</span>
            </button>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

