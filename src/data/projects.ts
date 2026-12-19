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
