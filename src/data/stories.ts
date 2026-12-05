import { StoryContentPage, StoryMeta, StoryPage } from '../types/story';
import baldHead from './content/ananse-bald-head.json';
import ananse091 from './content/ananse-091.json';
import ananse092 from './content/ananse-092.json';
import ananse093 from './content/ananse-093.json';
import ananse094 from './content/ananse-094.json';
import ananse095 from './content/ananse-095.json';
import ananse096 from './content/ananse-096.json';
import ananse097 from './content/ananse-097.json';
import ananse098 from './content/ananse-098.json';
import ananse099 from './content/ananse-099.json';
import ananse100 from './content/ananse-100.json';
import potOfWisdom from './content/ananse-pot-of-wisdom.json';
import tortoiseAndDrum from './content/tortoise-and-drum.json';
import lionAndHare from './content/lion-and-hare.json';
import leopardSpots from './content/leopard-spots.json';
import riverSong from './content/river-song.json';
import { generatedStories, generatedStoryContent } from './shortStories';
import { getNarrationAudio } from './narration';

const cover = require('../../assets/splash-icon.png');

export const stories: StoryMeta[] = [
  { id: 'ananse-bald-head', title: 'Why Ananse Has a Bald Head', cover, pageCount: 10, language: 'en', ageRange: '4–7', blurb: 'A little mishap, a lot of friendship.', category: 'Ananse tales', accent: '#D87950', illustration: '🕷️' },
  { id: 'ananse-pot-of-wisdom', title: 'Ananse and the Pot of Wisdom', cover, pageCount: 12, language: 'en', ageRange: '5–9', blurb: 'The cleverest ideas are better shared.', category: 'Ananse tales', accent: '#63805A', illustration: '🏺' },
  { id: 'tortoise-and-drum', title: 'The Tortoise and the Drum', cover, pageCount: 8, language: 'en', ageRange: '4–8', blurb: 'A joyful rhythm brings new friends together.', category: 'Animal friends', accent: '#D9A143', illustration: '🥁' },
  { id: 'lion-and-hare', title: 'The Lion and the Hare', cover, pageCount: 8, language: 'en', ageRange: '4–8', blurb: 'A small friend shares a very big idea.', category: 'Animal friends', accent: '#C77942', illustration: '🦁' },
  { id: 'leopard-spots', title: 'How Leopard Found His Spots', cover, pageCount: 8, language: 'en', ageRange: '5–9', blurb: 'A rainy-day surprise becomes a new kind of beauty.', category: 'Animal friends', accent: '#52705A', illustration: '🐆' },
  { id: 'river-song', title: 'Ama and the River Song', cover, pageCount: 8, language: 'en', ageRange: '4–9', blurb: 'A village works together to care for its river.', category: 'Nature tales', accent: '#55828A', illustration: '🏞️' },
  { id: 'ananse-091', title: 'Ananse and the Shy Singer', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'A shy bird wanted to sing at the festival but feared everyone would laugh.', moral: 'Encourage others to be confident.', category: 'Encouragement', accent: '#B85C7B', illustration: '🎶' },
  { id: 'ananse-092', title: 'Ananse and the Fair Share', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse divided a basket of nuts but gave himself the largest handful.', moral: 'Be fair when sharing.', category: 'Fairness', accent: '#D58A34', illustration: '🥜' },
  { id: 'ananse-093', title: 'Ananse and the Lost Map', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse found a map and hurried into the forest without studying it.', moral: 'Prepare before starting an adventure.', category: 'Planning', accent: '#4C7F82', illustration: '🗺️' },
  { id: 'ananse-094', title: 'Ananse and the Gentle Giant', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse was frightened of a very tall elephant and told everyone the elephant was unkind.', moral: 'Do not judge someone by how they look.', category: 'Respect', accent: '#6D7F4A', illustration: '🐘' },
  { id: 'ananse-095', title: 'Ananse and the Busy Market', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse shouted over every seller to get attention.', moral: 'Politeness makes communication easier.', category: 'Respect', accent: '#C16B4D', illustration: '🛒' },
  { id: 'ananse-096', title: 'Ananse and the Smallest Gift', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse thought a tiny flower was a poor gift for his grandmother.', moral: 'Thoughtful gifts do not need to be expensive.', category: 'Love', accent: '#B96A9A', illustration: '🌼' },
  { id: 'ananse-097', title: 'Ananse and the Morning Chores', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse delayed his chores until evening.', moral: 'Finish your responsibilities before relaxing.', category: 'Responsibility', accent: '#7F9B5B', illustration: '🧺' },
  { id: 'ananse-098', title: 'Ananse and the Helpful Moon', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse walked home under the moon and saw a small animal trapped in a thorny bush.', moral: 'Work with others to solve difficult problems.', category: 'Teamwork', accent: '#5B6AA6', illustration: '🌙' },
  { id: 'ananse-099', title: 'Ananse and the Seed of Courage', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'Ananse was afraid to speak during the village meeting.', moral: 'Courage grows when you take a first step.', category: 'Courage', accent: '#409A7F', illustration: '🌱' },
  { id: 'ananse-100', title: 'Ananse and the Final Piece', cover, pageCount: 3, language: 'en', ageRange: '5–10', blurb: 'At a shared meal, Ananse reached for the last piece of cake.', moral: 'Think of others before taking the last share.', category: 'Sharing', accent: '#D77E7E', illustration: '🍰' },
  { id: 'video-ananse-sky-god', title: 'Ananse and the Sky God', cover, pageCount: 0, language: 'en', ageRange: '5–9', blurb: 'Watch Ananse set out on a daring quest.', category: 'Video stories', accent: '#815C86', illustration: '🕷️', format: 'video', duration: 'Coming soon', youtubeVideoId: 'YOUTUBE_ID_HERE' },
  { id: 'video-clever-tortoise', title: 'The Clever Tortoise', cover, pageCount: 0, language: 'en', ageRange: '4–8', blurb: 'A patient tortoise finds a clever way forward.', category: 'Video stories', accent: '#52806C', illustration: '🐢', format: 'video', duration: 'Coming soon', youtubeVideoId: 'YOUTUBE_ID_HERE' },
  { id: 'video-river-song', title: 'Ama and the River Song', cover, pageCount: 0, language: 'en', ageRange: '4–9', blurb: 'A little village listens to the sounds of home.', category: 'Video stories', accent: '#55828A', illustration: '🏞️', format: 'video', duration: 'Coming soon', youtubeVideoId: 'YOUTUBE_ID_HERE' },
  ...generatedStories,
];

const content: Record<string, { pages: StoryContentPage[] }> = {
  ...generatedStoryContent,
  'ananse-bald-head': baldHead,
  'ananse-091': ananse091,
  'ananse-092': ananse092,
  'ananse-093': ananse093,
  'ananse-094': ananse094,
  'ananse-095': ananse095,
  'ananse-096': ananse096,
  'ananse-097': ananse097,
  'ananse-098': ananse098,
  'ananse-099': ananse099,
  'ananse-100': ananse100,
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