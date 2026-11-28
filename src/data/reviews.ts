/**
 * Real customer wording only. Do not invent names, quotes, star ratings, or dates.
 */
export type Review = {
  id: string;
  quote: string;
  name: string;
  source?: string;
  sourceUrl?: string;
  date?: string;
};

export const reviews: Review[] = [
  {
    id: "cindy-terry",
    quote:
      "Nick and Matt, You are very welcome. We enjoyed visiting with you and the great job you did in our bathroom. I know I bugged you both a lot, but you both were very kind and nice about it. We appreciate you doing a very nice job. We hope you have a nice, wonderful, Happy Thanksgiving!! Cindy and Terry",
    name: "Cindy and Terry",
    source: "via Facebook",
    sourceUrl: "https://www.facebook.com/NMConstructionIlc",
  },
];
