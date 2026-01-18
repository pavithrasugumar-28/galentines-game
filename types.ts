export enum Scene {
  INTRO = 'INTRO',
  SUMMONED = 'SUMMONED',
  CHAOS_TASK = 'CHAOS_TASK',
  BUILD_UP = 'BUILD_UP',
  THE_QUESTION = 'THE_QUESTION',
  DRAWER = 'DRAWER'
}

export interface FloatingItem {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  type: 'heart' | 'star' | 'cat';
}

export interface Letter {
  id: string;
  title: string;
  previewText: string;
  content: string;
  date: string; // The "Written on" date
  unlockDate?: Date; // If present, locked until this real-world date
  image?: string; // Optional image URL
  isStickerPack?: boolean; // Special flag to render stickers instead of text
}