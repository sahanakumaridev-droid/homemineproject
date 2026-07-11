import { Author } from './types';

export const authors: Record<string, Author> = {
  'homemine-editorial': {
    slug: 'homemine-editorial',
    name: 'HomeMine Editorial Team',
    bio: 'The HomeMine Editorial Team covers California real estate trends, commission structures, and home-selling strategy to help sellers keep more of their equity.',
    avatar: '/images/Homeminelogo.png',
  },
};

export const defaultAuthor = authors['homemine-editorial'];
