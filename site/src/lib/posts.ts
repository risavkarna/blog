import { getCollection } from 'astro:content';

export const getPosts = async () =>
  (await getCollection('posts')).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

/** Dates are shown in Nepal's time, where the posts are written. */
export const showDate = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en-GB', { ...options, timeZone: 'Asia/Kathmandu' });
