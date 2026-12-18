import slayercalcImage from '../assets/projects/slayercalc.png';
import vocreplayImage from '../assets/projects/vocreplay.png';

export interface Project {
  title: string;
  image: string;
  description: string;
  sourceUrl: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    title: 'SlayerCalc',
    image: slayercalcImage,
    description: 'Calculator app for slayer tasks in Old School RuneScape',
    sourceUrl: 'https://github.com/ComplexMonkeys/slayercalc',
    liveUrl: 'https://slayer.verkko.dev/',
  },
  {
    title: 'vocReplay',
    image: vocreplayImage,
    description: 'Utility mod for the Voice of Cards games',
    sourceUrl: 'https://github.com/ComplexMonkeys/vocReplay',
  },
];
