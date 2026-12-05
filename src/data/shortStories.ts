import type { StoryContentPage, StoryMeta } from '../types/story';

type StorySeed = {
  title: string;
  blurb: string;
  category: string;
  moral: string;
  illustration: string;
  pages: [string, string, string];
};

const readers = [
  { name: 'Ama', friend: 'a curious hornbill', quality: 'noticing tiny details', icon: '👧🏿' },
  { name: 'Kofi', friend: 'a patient tortoise', quality: 'asking thoughtful questions', icon: '👦🏿' },
  { name: 'Abena', friend: 'a cheerful monkey', quality: 'finding a way to make others laugh', icon: '👧🏿' },
  { name: 'Yaw', friend: 'a thoughtful elephant', quality: 'making careful plans', icon: '👦🏿' },
  { name: 'Esi', friend: 'a little weaver bird', quality: 'noticing when someone felt left out', icon: '👧🏿' },
  { name: 'Kojo', friend: 'a gentle lion', quality: 'staying calm when plans changed', icon: '👦🏿' },
  { name: 'Adwoa', friend: 'a clever hare', quality: 'imagining surprising new ideas', icon: '👧🏿' },
  { name: 'Kwame', friend: 'a tiny firefly', quality: 'making up a song for every chore', icon: '👦🏿' },
  { name: 'Akosua', friend: 'a singing frog', quality: 'remembering to thank helpers', icon: '👧🏿' },
  { name: 'Kwaku', friend: 'a shy chameleon', quality: 'trying again after a mistake', icon: '👦🏿' },
];

const seeds: StorySeed[] = [
  {
    title: 'The Garden That Shared', blurb: 'A dry garden brings neighbours together beside the river.', category: 'Teamwork', moral: 'Working together can help everyone flourish.', illustration: '🌱',
    pages: ['One warm morning, {name} noticed the village garden was thirsty. The little stream had slowed to a trickle.', '{name} asked {friend} to help clear fallen leaves from the water path. Soon, neighbours joined with baskets and bright ideas.', 'The water reached every garden bed again. {name} learned that a problem shared can become a solution shared.'],
  },
  {
    title: 'A Drumbeat for Everyone', blurb: 'A festival drummer learns to make room for every rhythm.', category: 'Inclusion', moral: 'A celebration is brighter when everyone can join in.', illustration: '🥁',
    pages: ['The village festival was near, and {name} practised a very fast drumbeat all by themself.', '{friend} tapped a quiet rhythm from the edge of the square. {name} listened, then made space for the new beat.', 'Soon, children and elders were drumming together. The square danced with many rhythms, and nobody was left out.'],
  },
  {
    title: 'The Seed That Took Its Time', blurb: 'A small seed teaches a young gardener the joy of patience.', category: 'Patience', moral: 'Good things sometimes need time and gentle care.', illustration: '🌳',
    pages: ['{name} planted a tiny seed and checked the soil every morning. Nothing appeared, and {name} began to worry.', '{friend} showed {name} how to water the ground gently and wait for the sun to do its work.', 'One day, a green shoot appeared. {name} smiled: patient care had helped something wonderful begin.'],
  },
  {
    title: 'The Honest Market Day', blurb: 'A dropped coin gives a child a chance to choose honesty.', category: 'Honesty', moral: 'Doing the right thing builds trust.', illustration: '🪙',
    pages: ['At the busy market, {name} spotted a bright coin beside a basket of oranges.', '{name} could have kept it, but instead asked the nearby sellers if anyone had lost something.', 'A grateful baker found the coin and thanked {name}. The market felt friendlier because people trusted one another.'],
  },
  {
    title: 'The Kite in the Baobab', blurb: 'A tangled kite becomes a chance to ask for help.', category: 'Courage', moral: 'Asking for help is a brave first step.', illustration: '🪁',
    pages: ['A bright kite sailed high above the path until its string caught in a baobab branch.', '{name} felt nervous about asking anyone for help, but {friend} offered to find a grown-up and a long safe pole.', 'Together they freed the kite without climbing the tree. It sailed again, and {name} felt proud for speaking up.'],
  },
  {
    title: 'The Map Before the Journey', blurb: 'A careful look at a map helps friends find their way home.', category: 'Planning', moral: 'A little preparation can make an adventure safer.', illustration: '🗺️',
    pages: ['{name} and {friend} set out to find the shady picnic grove, excited to explore a new path.', 'At a fork in the trail, they stopped, studied their simple map, and checked the sun instead of guessing.', 'They reached the grove before sunset and shared their fruit. A little planning had made the journey joyful.'],
  },
  {
    title: 'The Lantern on the Path', blurb: 'A small light helps a neighbour find the way through the evening.', category: 'Kindness', moral: 'A small act of kindness can mean a great deal.', illustration: '🏮',
    pages: ['As evening settled, {name} saw a neighbour trying to carry a basket along the dim path.', '{name} brought a lantern and walked beside them, while {friend} helped carry the light things.', 'The neighbour arrived home safely. The little lantern reminded {name} that kindness can brighten a whole journey.'],
  },
  {
    title: 'The Bridge of Many Hands', blurb: 'Friends find a safe way across a stream by combining their ideas.', category: 'Teamwork', moral: 'Different ideas can work beautifully together.', illustration: '🌉',
    pages: ['After the rain, a narrow footbridge over the stream needed careful repair before the village walk.', '{name} suggested gathering strong branches, while {friend} found smooth stones to steady the path.', 'With a grown-up guiding them, the neighbours made the crossing safe again. Every idea had helped.'],
  },
  {
    title: 'The Song for a Shy Friend', blurb: 'A gentle invitation helps a quiet bird share its beautiful song.', category: 'Encouragement', moral: 'Kind encouragement helps confidence grow.', illustration: '🎶',
    pages: ['The village was preparing a song for the evening gathering, but one little bird stayed quiet.', '{name} invited {friend} to practise together in a peaceful place, with no audience and no hurry.', 'When the gathering began, the bird sang one clear note. Everyone listened warmly, and the song grew.'],
  },
  {
    title: 'The Last Sweet Mango', blurb: 'A final mango gives friends a chance to practise fair sharing.', category: 'Sharing', moral: 'A fair choice can leave everyone feeling cared for.', illustration: '🥭',
    pages: ['After the village picnic, {name} found one ripe mango left in the basket. Several friends were still nearby.', '{name} asked what would feel fair. {friend} suggested slicing the mango so everyone could taste it.', 'They shared the sweet fruit together. The last mango became the best part of the picnic.'],
  },
];

const cover = require('../../assets/splash-icon.png');

function fill(text: string, name: string, friend: string): string {
  return text.replaceAll('{name}', name).replaceAll('{friend}', friend);
}

export const generatedStories: StoryMeta[] = [];
export const generatedStoryContent: Record<string, { pages: StoryContentPage[] }> = {};

readers.forEach((reader, readerIndex) => {
  seeds.forEach((seed, seedIndex) => {
    const id = `village-tale-${readerIndex + 1}-${seedIndex + 1}`;
    generatedStories.push({
      id,
      title: `${seed.title} · ${reader.name}`,
      cover,
      pageCount: 3,
      language: 'en',
      ageRange: '4–9',
      blurb: seed.blurb,
      moral: seed.moral,
      category: seed.category,
      accent: ['#C9794F', '#547A61', '#D7A147', '#5D8290', '#A6657B'][seedIndex % 5],
      illustration: seedIndex === 5 ? reader.icon : seed.illustration,
    });
    generatedStoryContent[id] = {
      pages: seed.pages.map((text, pageIndex) => ({
        text: `${pageIndex === 0 ? `${reader.name} was known for ${reader.quality}. ` : ''}${fill(text, reader.name, reader.friend)}`,
        illustration: pageIndex === 0 ? seed.illustration : pageIndex === 1 ? '✨' : '🌟',
      })),
    };
  });
});
