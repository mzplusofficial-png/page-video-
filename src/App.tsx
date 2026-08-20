import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { VideoPlayer } from './components/VideoPlayer';
import { EngagementBar } from './components/EngagementBar';
import { ActionCard } from './components/ActionCard';
import { VideoDetails } from './components/VideoDetails';
import { ShareModal } from './components/ShareModal';
import { FeedbackModal } from './components/FeedbackModal';
import { SettingsModal } from './components/SettingsModal';
import { VideoConfig, ReactionCount, ReactionType, ViewerFeedback } from './types';
import { safeStorage } from './utils/storage';
import { MessageCircle, Share2, Heart, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_CONFIG: VideoConfig = {
  vimeoId: '1219893804',
  embedUrl:
    'https://player.vimeo.com/video/1219893804?badge=0&autopause=0&player_id=0&app_id=58479',
  title: 'Message Exclusif & Présentation',
  subtitle:
    'Découvrez cette présentation vidéo courte au format vertical 9:16 pensée spécialement pour vous.',
  creatorName: 'Votre Contact',
  creatorRole: 'Fondateur & Partenaire',
  whatsappNumber: '+33600000000',
  email: 'contact@example.com',
  calendarLink: '',
  phone: '',
  keyPoints: [
    'Visionnage rapide et fluide optimisé pour smartphone',
    'Haute définition 1080p et son clair',
    'Réponse et prise de contact instantanée en 1 clic',
  ],
};

const DEFAULT_REACTIONS: ReactionCount = {
  heart: 24,
  fire: 18,
  clap: 15,
  rocket: 12,
  bulb: 9,
};

export default function App() {
  const [config, setConfig] = useState<VideoConfig>(() => {
    const saved = safeStorage.getItem('video_app_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // If user is still on previous default video, update to the new requested video
        if (parsed.vimeoId === '1207429807' || !parsed.vimeoId) {
          return {
            ...parsed,
            vimeoId: '1219893804',
            embedUrl:
              'https://player.vimeo.com/video/1219893804?badge=0&autopause=0&player_id=0&app_id=58479',
          };
        }
        return parsed;
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_CONFIG;
  });

  const [reactions, setReactions] = useState<ReactionCount>(() => {
    const saved = safeStorage.getItem('video_reactions_count');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return DEFAULT_REACTIONS;
  });

  const [userReactions, setUserReactions] = useState<Record<ReactionType, boolean>>(() => {
    const saved = safeStorage.getItem('user_reacted_types');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      heart: false,
      fire: false,
      clap: false,
      rocket: false,
      bulb: false,
    };
  });

  const [theaterMode, setTheaterMode] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [recipientName, setRecipientName] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Check URL search parameters for personalized contact greeting e.g. ?to=Alexandre or ?nom=Marie
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const params = new URLSearchParams(window.location.search);
        const to = params.get('to') || params.get('nom') || params.get('name') || params.get('contact');
        if (to) {
          setRecipientName(to);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSaveConfig = (newConfig: VideoConfig) => {
    setConfig(newConfig);
    safeStorage.setItem('video_app_config', JSON.stringify(newConfig));
    showToast('Paramètres mis à jour avec succès !');
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_CONFIG);
    safeStorage.removeItem('video_app_config');
    showToast('Configuration réinitialisée par défaut.');
  };

  const handleReact = (type: ReactionType) => {
    const currentlyActive = userReactions[type];
    const newReactions = {
      ...reactions,
      [type]: currentlyActive ? Math.max(0, reactions[type] - 1) : reactions[type] + 1,
    };
    const newUserReactions = {
      ...userReactions,
      [type]: !currentlyActive,
    };

    setReactions(newReactions);
    setUserReactions(newUserReactions);
    safeStorage.setItem('video_reactions_count', JSON.stringify(newReactions));
    safeStorage.setItem('user_reacted_types', JSON.stringify(newUserReactions));
  };

  const handleFeedbackSubmit = (feedback: { name: string; message: string }) => {
    const newFeedbacks: ViewerFeedback[] = [
      {
        id: Date.now().toString(),
        name: feedback.name,
        message: feedback.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
    const existing = safeStorage.getItem('viewer_feedbacks');
    if (existing) {
      try {
        const parsed = JSON.parse(existing);
        newFeedbacks.push(...parsed);
      } catch (e) {
        console.error(e);
      }
    }
    safeStorage.setItem('viewer_feedbacks', JSON.stringify(newFeedbacks));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const whatsappDirectUrl = `https://wa.me/${config.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    `Bonjour ${config.creatorName}, je viens de visionner votre vidéo "${config.title}" !`
  )}`;

  return (
    <div className={`min-h-screen bg-[#0A0A0B] text-[#E4E4E7] flex flex-col transition-colors duration-500 pb-20 sm:pb-12 ${
      theaterMode ? 'bg-black' : ''
    }`}>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-semibold backdrop-blur-md shadow-xl flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Bar */}
      <Navbar
        recipientName={recipientName}
        onOpenShare={() => setIsShareOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onQuickContact={() => {
          if (config.whatsappNumber) {
            window.open(whatsappDirectUrl, '_blank');
          } else {
            setIsFeedbackOpen(true);
          }
        }}
        theaterMode={theaterMode}
        onToggleTheater={() => setTheaterMode(!theaterMode)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 flex flex-col items-center">
        {/* Personalized Welcome Banner if recipient is specified */}
        {recipientName && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 w-full max-w-xl p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-center"
          >
            <p className="text-xs text-zinc-300">
              👋 Bienvenue <span className="font-bold text-indigo-300">{recipientName}</span>, voici la vidéo préparée pour vous.
            </p>
          </motion.div>
        )}

        {theaterMode ? (
          /* Theater Mode: Centered Focus Player */
          <div className="w-full flex flex-col items-center justify-center py-4">
            <VideoPlayer
              embedUrl={config.embedUrl}
              title={config.title}
              theaterMode={true}
            />
            <EngagementBar
              reactions={reactions}
              userReactions={userReactions}
              onReact={handleReact}
              onOpenFeedback={() => setIsFeedbackOpen(true)}
            />
            <ActionCard
              config={config}
              onOpenShare={() => setIsShareOpen(true)}
            />
          </div>
        ) : (
          /* Sleek Interface Dual-Column Layout on Desktop / Clean Column on Mobile */
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Content / Story & Details (Desktop Column) */}
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-6">
              <VideoDetails config={config} />
              
              <div className="hidden lg:block pt-2">
                <ActionCard
                  config={config}
                  onOpenShare={() => setIsShareOpen(true)}
                />
              </div>
            </div>

            {/* Right Content: Sleek Smartphone Player & Engagement (Desktop Column) */}
            <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col items-center justify-center">
              <VideoPlayer
                embedUrl={config.embedUrl}
                title={config.title}
                theaterMode={false}
              />
              
              <EngagementBar
                reactions={reactions}
                userReactions={userReactions}
                onReact={handleReact}
                onOpenFeedback={() => setIsFeedbackOpen(true)}
              />

              <div className="w-full lg:hidden">
                <ActionCard
                  config={config}
                  onOpenShare={() => setIsShareOpen(true)}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Sticky Mobile Floating Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-[#0D0D0F]/95 backdrop-blur-xl border-t border-white/10 p-3">
        <div className="max-w-md mx-auto flex items-center gap-2">
          {config.whatsappNumber && (
            <a
              id="mobile-sticky-whatsapp-btn"
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 rounded-full bg-white text-black text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Répondre sur WhatsApp</span>
            </a>
          )}

          <button
            id="mobile-sticky-react-btn"
            onClick={() => handleReact('heart')}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-indigo-400 hover:bg-white/10 active:scale-95"
            title="Aimer la vidéo"
          >
            <Heart className={`w-4 h-4 ${userReactions.heart ? 'fill-indigo-500 text-indigo-500' : ''}`} />
          </button>

          <button
            id="mobile-sticky-share-btn"
            onClick={() => setIsShareOpen(true)}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white active:scale-95"
            title="Partager"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Modals */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={config.title}
      />

      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
        config={config}
        onSubmitFeedback={handleFeedbackSubmit}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        config={config}
        onSaveConfig={handleSaveConfig}
        onResetDefault={handleResetConfig}
      />
    </div>
  );
}

