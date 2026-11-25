/**
 * TODO(owner): Add real reviews only. Leave this array empty until you have them.
 * Each review needs the customer's words, their name, and the town if you want it public.
 * Do not invent names, quotes, star ratings, or dates.
 */
export type Review = {
  id: string;
  quote: string;
  name: string;
  town?: string;
  date?: string;
  source?: string;
};

export const reviews: Review[] = [];
