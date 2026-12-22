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
    title: 'Shiori',
    slug: 'shiori',
    type: 'web app',
    description:
      'list of every book I have finished, added from the command line',
    sourceUrl: 'https://github.com/ComplexMonkeys/shiori',
    liveUrl: 'https://verkko.dev/shiori/',
  },
  {
    title: 'Chizu',
    slug: 'chizu',
    type: 'web app',
    description: 'pixel map of Japan that lights up where I have been',
    sourceUrl: 'https://github.com/ComplexMonkeys/chizu',
    liveUrl: 'https://verkko.dev/chizu/',
  },
  {
    title: 'SlayerCalc',
    slug: 'slayercalc',
    type: 'web app',
    description: 'calculator for slayer reward points in Old School RuneScape',
    sourceUrl: 'https://github.com/ComplexMonkeys/slayercalc',
    liveUrl: 'https://verkko.dev/slayercalc/',
  },
  {
    title: 'vocReplay',
    slug: 'vocreplay',
    type: 'mod',
    description: 'utility mod for the Voice of Cards games',
    sourceUrl: 'https://github.com/ComplexMonkeys/vocReplay',
  },
];
