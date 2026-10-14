import { StoryContentPage, StoryMeta, StoryPage } from '../types/story';
import baldHead from './content/ananse-bald-head.json';
import potOfWisdom from './content/ananse-pot-of-wisdom.json';
import tortoiseAndDrum from './content/tortoise-and-drum.json';
import lionAndHare from './content/lion-and-hare.json';
import leopardSpots from './content/leopard-spots.json';
import riverSong from './content/river-song.json';
import { getNarrationAudio } from './narration';

const cover = require('../../assets/splash-icon.png');

export const stories: StoryMeta[] = [
  { id: 'ananse-bald-head', title: 'Why Ananse Has a Bald Head', cover, pageCount: 10, language: 'en', ageRange: '4–7', blurb: 'A little mishap, a lot of friendship.', category: 'Ananse tales', accent: '#D87950', illustration: '🕷️' },
  { id: 'ananse-pot-of-wisdom', title: 'Ananse and the Pot of Wisdom', cover, pageCount: 12, language: 'en', ageRange: '5–9', blurb: 'The cleverest ideas are better shared.', category: 'Ananse tales', accent: '#63805A', illustration: '🏺' },
  { id: 'tortoise-and-drum', title: 'The Tortoise and the Drum', cover, pageCount: 8, language: 'en', ageRange: '4–8', blurb: 'A joyful rhythm brings new friends together.', category: 'Animal friends', accent: '#D9A143', illustration: '🥁' },
  { id: 'lion-and-hare', title: 'The Lion and the Hare', cover, pageCount: 8, language: 'en', ageRange: '4–8', blurb: 'A small friend shares a very big idea.', category: 'Animal friends', accent: '#C77942', illustration: '🦁' },
  { id: 'leopard-spots', title: 'How Leopard Found His Spots', cover, pageCount: 8, language: 'en', ageRange: '5–9', blurb: 'A rainy-day surprise becomes a new kind of beauty.', category: 'Animal friends', accent: '#52705A', illustration: '🐆' },
  { id: 'river-song', title: 'Ama and the River Song', cover, pageCount: 8, language: 'en', ageRange: '4–9', blurb: 'A village works together to care for its river.', category: 'Nature tales', accent: '#55828A', illustration: '🏞️' },
  { id: 'video-ananse-sky-god', title: 'Ananse and the Sky God', cover, pageCount: 0, language: 'en', ageRange: '5–9', blurb: 'Watch Ananse set out on a daring quest.', category: 'Video stories', accent: '#815C86', illustration: '🕷️', format: 'video', duration: 'Coming soon', youtubeVideoId: undefined },
  { id: 'video-clever-tortoise', title: 'The Clever Tortoise', cover, pageCount: 0, language: 'en', ageRange: '4–8', blurb: 'A patient tortoise finds a clever way forward.', category: 'Video stories', accent: '#52806C', illustration: '🐢', format: 'video', duration: 'Coming soon', youtubeVideoId: undefined },
  { id: 'video-river-song', title: 'Ama and the River Song', cover, pageCount: 0, language: 'en', ageRange: '4–9', blurb: 'A little village listens to the sounds of home.', category: 'Video stories', accent: '#55828A', illustration: '🏞️', format: 'video', duration: 'Coming soon', youtubeVideoId: undefined },
];

const content: Record<string, { pages: StoryContentPage[] }> = {
  'ananse-bald-head': baldHead,
  'ananse-pot-of-wisdom': potOfWisdom,
  'tortoise-and-drum': tortoiseAndDrum,
  'lion-and-hare': lionAndHare,
  'leopard-spots': leopardSpots,
  'river-song': riverSong,
};

export function getStory(id: string): StoryMeta | undefined {
  return stories.find((story) => story.id === id);
}

export function getStoryPages(id: string): StoryPage[] {
  const storyContent = content[id];
  const metadata = getStory(id);
  if (!storyContent || !metadata) return [];
  return storyContent.pages.map((page, index) => ({
    pageNumber: index + 1,
    image: metadata.cover,
    illustration: page.illustration,
    text: page.text,
    audio: getNarrationAudio(id, index + 1),
  }));
}