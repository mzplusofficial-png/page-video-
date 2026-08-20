export interface VideoConfig {
  vimeoId: string;
  embedUrl: string;
  title: string;
  subtitle: string;
  creatorName: string;
  creatorRole: string;
  creatorAvatar?: string;
  whatsappNumber: string;
  email: string;
  calendarLink: string;
  phone: string;
  keyPoints: string[];
}

export interface ReactionCount {
  heart: number;
  clap: number;
  fire: number;
  rocket: number;
  bulb: number;
}

export type ReactionType = 'heart' | 'clap' | 'fire' | 'rocket' | 'bulb';

export interface ViewerFeedback {
  id: string;
  name: string;
  message: string;
  timestamp: string;
  rating?: number;
}
