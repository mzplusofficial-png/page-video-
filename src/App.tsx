import React, { useState, useEffect } from 'react';
import { CountdownBanner } from './components/CountdownBanner';
import { VideoPlayer } from './components/VideoPlayer';
import { EngagementBar } from './components/EngagementBar';
import { ActionCard } from './components/ActionCard';
import { VideoDetails } from './components/VideoDetails';
import { CommentsSection } from './components/CommentsSection';
import { ShareModal } from './components/ShareModal';
import { SettingsModal } from './components/SettingsModal';
import { VideoConfig, ReactionCount, ReactionType, ViewerFeedback } from './types';
import { safeStorage } from './utils/storage';
import { db } from './lib/firebase';
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  increment,
  setDoc,
  getDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { MessageCircle, Share2, Heart, Check, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_CONFIG: VideoConfig = {
  vimeoId: '1220943772',
  embedUrl:
    'https://player.vimeo.com/video/1220943772?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
  title: 'Formation 2',
  subtitle:
    'Découvrez cette présentation vidéo au format vertical 9:16 pensée spécialement pour vous.',
  creatorName: 'Votre Contact',
  creatorRole: 'Fondateur & Partenaire',
  whatsappNumber: '+237691906670',
  whatsappMessage: "Bonjour ! J'ai bien visionné votre vidéo de formation, j'aurais quelques questions à vous poser.",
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
        // Ensure user's new whatsapp number +237691906670 is set if previous was placeholder
        if (!parsed.whatsappNumber || parsed.whatsappNumber === '+33600000000' || parsed.whatsappNumber === '+336...') {
          parsed.whatsappNumber = '+237691906670';
        }
        if (!parsed.whatsappMessage) {
          parsed.whatsappMessage = "Bonjour ! J'ai bien visionné votre vidéo de formation, j'aurais quelques questions à vous poser.";
        }
        if (parsed.vimeoId === '1207429807' || parsed.vimeoId === '1219893804' || parsed.vimeoId === '1220481701' || !parsed.vimeoId) {
          return {
            ...parsed,
            vimeoId: '1220943772',
            embedUrl:
              'https://player.vimeo.com/video/1220943772?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
            title: parsed.title === 'Message Exclusif & Présentation' || parsed.title === 'Formation' ? 'Formation 2' : parsed.title,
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

  const [feedbacks, setFeedbacks] = useState<ViewerFeedback[]>([]);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(true);

  const [theaterMode, setTheaterMode] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [recipientName, setRecipientName] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Check URL search parameters for personalized contact greeting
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

  // 1. Subscribe to Live Firestore Comments for this video ID
  useEffect(() => {
    const videoId = config.vimeoId || '1220943772';
    const commentsRef = collection(db, 'comments');
    const q = query(
      commentsRef,
      where('videoId', '==', videoId)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setIsFirebaseConnected(true);
        if (snapshot.empty) {
          // If Firestore is empty for this video, seed initial welcoming comments
          setFeedbacks([
            {
              id: 'seed-1',
              name: 'Alexandre V.',
              message: 'Vidéo très claire et percutante ! Le format vertical 9:16 est particulièrement fluide 👍',
              timestamp: '10:14',
              rating: 5,
              likes: 8,
              isLiked: false,
              tag: 'Top Format',
              isVerified: true,
            },
            {
              id: 'seed-2',
              name: 'Sarah L.',
              message: 'Présentation concise et très pro. Félicitations !',
              timestamp: '10:28',
              rating: 5,
              likes: 5,
              isLiked: false,
              tag: 'Félicitations',
              isVerified: true,
            },
          ]);
          return;
        }

        const items: ViewerFeedback[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          let timeDisplay = 'Récemment';
          if (data.createdAt?.toDate) {
            const date = data.createdAt.toDate();
            timeDisplay = `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
          } else if (typeof data.createdAt === 'string') {
            timeDisplay = data.createdAt;
          }

          return {
            id: docSnap.id,
            name: data.name || 'Visiteur',
            message: data.message || '',
            rating: data.rating || 5,
            likes: data.likes || 0,
            timestamp: timeDisplay,
            tag: data.tag || 'Message',
            isVerified: true,
          };
        });

        // Sort by timestamp asc so latest messages appear at bottom
        setFeedbacks(items);
      },
      (error) => {
        console.error('Firestore comments subscription error:', error);
        setIsFirebaseConnected(false);
      }
    );

    return () => unsubscribe();
  }, [config.vimeoId]);

  // 2. Subscribe to Video Reactions in Firestore
  useEffect(() => {
    const videoId = config.vimeoId || '1220943772';
    const statsDocRef = doc(db, 'video_stats', videoId);

    const unsubscribe = onSnapshot(
      statsDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setReactions({
            heart: data.heart ?? 24,
            fire: data.fire ?? 18,
            clap: data.clap ?? 15,
            rocket: data.rocket ?? 12,
            bulb: data.bulb ?? 9,
          });
        } else {
          // Initialize stats doc if missing
          setDoc(
            statsDocRef,
            {
              videoId,
              heart: 24,
              fire: 18,
              clap: 15,
              rocket: 12,
              bulb: 9,
            },
            { merge: true }
          ).catch(console.error);
        }
      },
      (err) => {
        console.error('Firestore stats error:', err);
      }
    );

    return () => unsubscribe();
  }, [config.vimeoId]);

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

  const handleReact = async (type: ReactionType) => {
    const videoId = config.vimeoId || '1220943772';
    const currentlyActive = userReactions[type];
    const diff = currentlyActive ? -1 : 1;

    const newReactions = {
      ...reactions,
      [type]: Math.max(0, reactions[type] + diff),
    };
    const newUserReactions = {
      ...userReactions,
      [type]: !currentlyActive,
    };

    setReactions(newReactions);
    setUserReactions(newUserReactions);
    safeStorage.setItem('user_reacted_types', JSON.stringify(newUserReactions));

    try {
      const statsDocRef = doc(db, 'video_stats', videoId);
      await setDoc(
        statsDocRef,
        {
          videoId,
          [type]: increment(diff),
        },
        { merge: true }
      );
    } catch (e) {
      console.error('Failed to sync reaction to Firestore:', e);
    }
  };

  const handleAddComment = async (newComment: {
    name: string;
    message: string;
    rating: number;
    tag?: string;
  }) => {
    const videoId = config.vimeoId || '1220943772';
    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    try {
      await addDoc(collection(db, 'comments'), {
        videoId,
        name: newComment.name,
        message: newComment.message,
        rating: newComment.rating,
        tag: newComment.tag || 'Message direct',
        likes: 0,
        createdAt: serverTimestamp(),
      });
      showToast('Message enregistré dans Firebase !');
    } catch (err) {
      console.error('Error adding comment to Firestore:', err);
      // Fallback local UI update if offline
      const item: ViewerFeedback = {
        id: Date.now().toString(),
        name: newComment.name,
        message: newComment.message,
        rating: newComment.rating,
        tag: newComment.tag || 'Message direct',
        timestamp: timeStr,
        likes: 0,
        isLiked: true,
        isVerified: true,
      };
      setFeedbacks((prev) => [...prev, item]);
      showToast('Message posté localement !');
    }
  };

  const handleLikeComment = async (id: string) => {
    // If it's a Firestore document
    if (!id.startsWith('seed-')) {
      try {
        const commentRef = doc(db, 'comments', id);
        await updateDoc(commentRef, {
          likes: increment(1),
        });
      } catch (e) {
        console.error('Error updating comment like:', e);
      }
    } else {
      setFeedbacks((prev) =>
        prev.map((fb) => (fb.id === id ? { ...fb, likes: (fb.likes || 0) + 1 } : fb))
      );
    }
  };

  const scrollToComments = () => {
    const element = document.getElementById('comments-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const cleanWhatsAppNumber = (config.whatsappNumber || '237691906670').replace(/[^0-9]/g, '');
  
  const defaultWhatsAppMsg = recipientName
    ? `Bonjour ! C'est ${recipientName}. J'ai bien visionné votre vidéo, j'aurais quelques questions à vous poser.`
    : `Bonjour ! J'ai bien visionné votre vidéo, j'aurais quelques questions à vous poser.`;

  const finalWhatsAppMsg = config.whatsappMessage && config.whatsappMessage.trim()
    ? config.whatsappMessage.trim()
    : defaultWhatsAppMsg;

  const whatsappDirectUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(finalWhatsAppMsg)}`;

  return (
    <div
      className={`min-h-screen bg-[#0A0A0B] text-[#E4E4E7] flex flex-col transition-colors duration-500 pb-20 sm:pb-12 ${
        theaterMode ? 'bg-black' : ''
      }`}
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-emerald-600 text-white text-xs font-semibold backdrop-blur-md shadow-xl flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Countdown Urgency Header (Fixed 72h) */}
      <CountdownBanner />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-3 sm:px-8 py-3 sm:py-6 flex flex-col items-center">
        {/* Personalized Welcome Banner if recipient is specified */}
        {recipientName && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 w-full max-w-xl p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center"
          >
            <p className="text-xs text-zinc-300">
              👋 Bienvenue <span className="font-bold text-emerald-300">{recipientName}</span>, voici la vidéo préparée pour vous.
            </p>
          </motion.div>
        )}

        {theaterMode ? (
          /* Theater Mode: Centered Focus Player */
          <div className="w-full flex flex-col items-center justify-center py-2 max-w-2xl mx-auto space-y-4">
            <VideoPlayer
              embedUrl={config.embedUrl}
              title={config.title}
              theaterMode={true}
            />

            {/* Minimized Reactions Bar right after video */}
            <EngagementBar
              reactions={reactions}
              userReactions={userReactions}
              onReact={handleReact}
            />

            {/* Comments / WhatsApp-like chat placed directly after reactions */}
            <div className="w-full pt-1">
              <CommentsSection
                feedbacks={feedbacks}
                onAddComment={handleAddComment}
                onLikeComment={handleLikeComment}
                defaultRecipientName={recipientName}
                isConnected={isFirebaseConnected}
              />
            </div>

            <ActionCard
              config={config}
              onOpenShare={() => setIsShareOpen(true)}
              recipientName={recipientName}
            />
          </div>
        ) : (
          /* Responsive Layout: Video, Minimized Reactions & Live Chat stream */
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            {/* Primary Column: Video Player, Minimized Reactions, and Direct Chat Section */}
            <div className="order-1 lg:order-1 lg:col-span-7 flex flex-col items-center">
              {/* 1. Video Player */}
              <div className="w-full flex justify-center">
                <VideoPlayer
                  embedUrl={config.embedUrl}
                  title={config.title}
                  theaterMode={false}
                />
              </div>

              {/* 2. Minimized Reactions Bar */}
              <div className="w-full flex justify-center">
                <EngagementBar
                  reactions={reactions}
                  userReactions={userReactions}
                  onReact={handleReact}
                />
              </div>

              {/* 3. Direct Chat / Comments Section (Directly below reactions) */}
              <div className="w-full pt-4">
                <CommentsSection
                  feedbacks={feedbacks}
                  onAddComment={handleAddComment}
                  onLikeComment={handleLikeComment}
                  defaultRecipientName={recipientName}
                  isConnected={isFirebaseConnected}
                />
              </div>
            </div>

            {/* Secondary Column: Video Details & Contact / WhatsApp Actions */}
            <div className="order-2 lg:order-2 lg:col-span-5 space-y-4">
              <VideoDetails config={config} />

              <ActionCard
                config={config}
                onOpenShare={() => setIsShareOpen(true)}
                recipientName={recipientName}
              />
            </div>
          </div>
        )}

        {/* Discreet footer config access for creator */}
        <div className="mt-8 mb-4 text-center">
          <button
            id="footer-settings-btn"
            onClick={() => setIsSettingsOpen(true)}
            className="text-[11px] text-zinc-600 hover:text-zinc-400 transition-colors inline-flex items-center gap-1.5 px-3 py-1 rounded-full hover:bg-white/5"
          >
            <SlidersHorizontal className="w-3 h-3" />
            <span>Paramètres de la page</span>
          </button>
        </div>
      </main>

      {/* Sticky Mobile Floating Action Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden bg-[#0D0D0F]/95 backdrop-blur-xl border-t border-white/10 p-2.5">
        <div className="max-w-md mx-auto flex items-center gap-2">
          {config.whatsappNumber && (
            <a
              id="mobile-sticky-whatsapp-btn"
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 rounded-full bg-emerald-500 text-black text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>WhatsApp</span>
            </a>
          )}

          <button
            id="mobile-sticky-comments-btn"
            onClick={scrollToComments}
            className="flex items-center gap-1.5 py-2.5 px-4 rounded-full bg-white/10 border border-white/15 text-white text-xs font-semibold active:scale-95"
            title="Accéder au chat direct"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Chat ({feedbacks.length})</span>
          </button>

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
