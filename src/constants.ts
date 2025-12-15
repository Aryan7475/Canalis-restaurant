import type { MenuItem, HistoryEvent, FlavorData, WineFeature, JobPosition } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Chowder',
    description: 'Manila clams, geoduck, and kasu.',
    category: 'First'
  },
  {
    id: '2',
    name: 'Winter Squash',
    description: 'Agrodolce, crème fraîche, fig.',
    category: 'First'
  },
  {
    id: '3',
    name: 'Duck',
    description: 'Quince, turnip, rosemary.',
    category: 'First'
  },
  {
    id: '4',
    name: 'Sablefish',
    description: 'Barley, matsutake, seaweed.',
    category: 'Second'
  },
  {
    id: '5',
    name: 'Mayocoba Beans',
    description: 'Chanterelle, chicory, habanada.',
    category: 'Second'
  },
  {
    id: '6',
    name: 'Pork Loin',
    description: 'Celeriac, brassica, cranberry.',
    category: 'Second'
  },
  {
    id: '7',
    name: 'Soufflé',
    description: 'Hazelnut and crème anglaise.',
    category: 'Dessert'
  },
  {
    id: '8',
    name: 'Pluot',
    description: 'Yogurt, white chocolate, honey.',
    category: 'Dessert'
  },
  {
    id: '9',
    name: 'Pumpkin Spice Late Night',
    description: 'Espresso, chocolate, brown butter.',
    category: 'Dessert'
  }
];

export const HISTORY_TIMELINE: HistoryEvent[] = [
  {
    year: '1950',
    title: 'The Beginning',
    description: 'Peter Canlis opens Canlis in Seattle on December 11, pioneering the open kitchen and fine dining in the Northwest.'
  },
  {
    year: '1977',
    title: 'The Second Generation',
    description: 'Chris and Alice Canlis take the helm, stewarding the legacy for over 30 years.'
  },
  {
    year: '2005',
    title: 'The Third Generation',
    description: 'Mark and Brian Canlis assume leadership, modernizing the experience while honoring tradition.'
  },
  {
    year: '2019',
    title: 'Design Icon',
    description: 'Received the James Beard Design Icon Award for Roland Terry’s timeless mid-century architecture.'
  }
];

export const FLAVOR_PROFILE: FlavorData[] = [
  { subject: 'Innovation', A: 90, fullMark: 100 },
  { subject: 'Tradition', A: 85, fullMark: 100 },
  { subject: 'Seasonality', A: 95, fullMark: 100 },
  { subject: 'Atmosphere', A: 100, fullMark: 100 },
  { subject: 'Hospitality', A: 98, fullMark: 100 },
  { subject: 'Wine Depth', A: 92, fullMark: 100 },
];

export const WINE_FEATURES: WineFeature[] = [
  {
    title: "Selections",
    value: "2,500+",
    description: "Labels representing the world's finest viticultural regions."
  },
  {
    title: "Inventory",
    value: "18,000",
    description: "Bottles carefully cellared at optimal conditions."
  },
  {
    title: "Recognition",
    value: "27 Years",
    description: "Consecutive Wine Spectator Grand Award winner since 1997."
  }
];

export const OPEN_POSITIONS: JobPosition[] = [
  {
    id: '1',
    title: 'Porter/Dishwasher',
    department: 'Culinary',
    type: '$21-$23/hour + tips'
  }
];