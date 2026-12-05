import type { ImageSourcePropType } from 'react-native';
import type { AudioSource } from 'expo-audio';

export type Language = 'en' | 'tw' | 'ga' | 'ee';

export type StoryMeta = {
  id: string;
  title: string;
  cover: ImageSourcePropType;
  pageCount: number;
  language: Language;
  ageRange: string;
  blurb: string;
  moral?: string;
  category: string;
  accent: string;
  illustration: string;
  format?: 'book' | 'video';
  youtubeVideoId?: string;
  duration?: string;
};

export type StoryPage = {
  pageNumber: number;
  image: ImageSourcePropType;
  text: string;
  audio?: AudioSource;
  illustration: string;
};

export type StoryContentPage = {
  text: string;
  illustration: string;
};

export type ReadingProgress = Record<string, number>;