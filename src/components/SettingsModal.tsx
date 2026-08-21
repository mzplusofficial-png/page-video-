import React, { useState } from 'react';
import { X, Save, RotateCcw, Sliders, Sparkles, MessageCircle, Mail, Phone, Calendar, Video } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VideoConfig } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: VideoConfig;
  onSaveConfig: (newConfig: VideoConfig) => void;
  onResetDefault: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  onResetDefault,
}) => {
  const [formData, setFormData] = useState<VideoConfig>(config);
  const [keyPointInput, setKeyPointInput] = useState(config.keyPoints.join('\n'));

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: VideoConfig = {
      ...formData,
      keyPoints: keyPointInput
        .split('\n')
        .map((p) => p.trim())
        .filter(Boolean),
    };
    onSaveConfig(updated);
    onClose();
  };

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
          className="relative w-full max-w-lg bg-[#0D0D0F] border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl z-10 max-h-[90vh] overflow-y-auto text-zinc-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3.5 border-b border-white/10 sticky top-0 bg-[#0D0D0F] z-10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white font-heading">
                  Personnaliser la page
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Modifiez vos coordonnées, titre et liens d&apos;action
                </p>
              </div>
            </div>
            <button
              id="close-settings-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            {/* Title & Subtitle */}
            <div className="space-y-2">
              <label className="font-semibold text-zinc-200 block">Informations de la Vidéo</label>
              <div>
                <span className="text-zinc-400 mb-1 block">Titre principal :</span>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <span className="text-zinc-400 mb-1 block">Description / Sous-titre :</span>
                <textarea
                  rows={2}
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
            </div>

            {/* Creator profile */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <label className="font-semibold text-zinc-200 block">Profil Présentateur</label>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-zinc-400 mb-1 block">Votre nom / Entreprise :</span>
                  <input
                    type="text"
                    value={formData.creatorName}
                    onChange={(e) => setFormData({ ...formData, creatorName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <span className="text-zinc-400 mb-1 block">Rôle ou Titre :</span>
                  <input
                    type="text"
                    value={formData.creatorRole}
                    onChange={(e) => setFormData({ ...formData, creatorRole: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Contacts & CTAs */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <label className="font-semibold text-zinc-200 block">Boutons de Contact & Actions</label>
              <div>
                <span className="text-zinc-400 mb-1 flex items-center gap-1">
                  <MessageCircle className="w-3 h-3 text-emerald-400" />
                  Numéro WhatsApp (avec indicatif pays, ex: +237691906670) :
                </span>
                <input
                  type="text"
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="+237691906670"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <span className="text-zinc-400 mb-1 block">
                  Message pré-enregistré WhatsApp (laisser vide pour message automatique) :
                </span>
                <input
                  type="text"
                  value={formData.whatsappMessage || ''}
                  onChange={(e) => setFormData({ ...formData, whatsappMessage: e.target.value })}
                  placeholder="Bonjour ! J'ai bien visionné votre vidéo, j'aurais quelques questions à vous poser."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-zinc-400 mb-1 flex items-center gap-1">
                    <Mail className="w-3 h-3 text-indigo-400" />
                    Email :
                  </span>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <span className="text-zinc-400 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-purple-400" />
                    Lien Calendly / RDV (optionnel) :
                  </span>
                  <input
                    type="url"
                    value={formData.calendarLink}
                    onChange={(e) => setFormData({ ...formData, calendarLink: e.target.value })}
                    placeholder="https://calendly.com/..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>

            {/* Key highlights */}
            <div className="space-y-1.5 pt-2 border-t border-white/5">
              <label className="font-semibold text-zinc-200 block">Points clés (un par ligne) :</label>
              <textarea
                rows={3}
                value={keyPointInput}
                onChange={(e) => setKeyPointInput(e.target.value)}
                placeholder="Point 1&#10;Point 2&#10;Point 3"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none font-mono text-[11px]"
              />
            </div>

            {/* Video embed URL */}
            <div className="space-y-1.5 pt-2 border-t border-white/5">
              <label className="font-semibold text-zinc-200 flex items-center gap-1">
                <Video className="w-3.5 h-3.5 text-indigo-400" />
                URL d&apos;intégration Vimeo (Embed) :
              </label>
              <input
                type="text"
                value={formData.embedUrl}
                onChange={(e) => setFormData({ ...formData, embedUrl: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-zinc-300 focus:outline-none focus:border-indigo-500 font-mono text-[10px]"
              />
            </div>

            {/* Actions */}
            <div className="pt-3 flex items-center justify-between gap-2 border-t border-white/10">
              <button
                type="button"
                id="reset-default-settings-btn"
                onClick={() => {
                  onResetDefault();
                  onClose();
                }}
                className="px-3.5 py-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 flex items-center gap-1 transition-colors text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>

              <button
                type="submit"
                id="save-settings-btn"
                className="px-5 py-2 rounded-xl bg-white text-black hover:bg-zinc-200 font-semibold flex items-center gap-1.5 shadow-lg shadow-white/5 active:scale-95 transition-all text-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Enregistrer</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

