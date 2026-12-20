export interface Project {
  title: string;
  slug: string;
  type: string;
  description: string;
  sourceUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: 'Chizu',
    slug: 'chizu',
    type: 'web app',
    description: 'Pixel map of Japan that lights up where I have been',
    sourceUrl: 'https://github.com/ComplexMonkeys/chizu',
    liveUrl: 'https://verkko.dev/chizu/',
  },
  {
    title: 'SlayerCalc',
    slug: 'slayercalc',
    type: 'web app',
    description: 'Calculator app for slayer tasks in Old School RuneScape',
    sourceUrl: 'https://github.com/ComplexMonkeys/slayercalc',
    liveUrl: 'https://verkko.dev/slayercalc/',
  },
  {
    title: 'vocReplay',
    slug: 'vocreplay',
    type: 'mod',
    description: 'Utility mod for the Voice of Cards games',
    sourceUrl: 'https://github.com/ComplexMonkeys/vocReplay',
  },
];
