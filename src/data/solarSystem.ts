export interface PlanetData {
  id: string;
  name: string;
  color: string;
  sizePx: number;
  orbitSizePx: number;
  durationSec: number;
  distance: string;
  orbitalPeriod: string;
  diameter: string;
  description: string;
}

export const PLANETS: PlanetData[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#9ca3af',
    sizePx: 10,
    orbitSizePx: 96,
    durationSec: 3.2,
    distance: '57.9 million km',
    orbitalPeriod: '88 days',
    diameter: '4,879 km',
    description: 'The smallest planet and closest to the Sun, completing an orbit in 88 Earth days.',
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#e5b869',
    sizePx: 15,
    orbitSizePx: 140,
    durationSec: 5.8,
    distance: '108.2 million km',
    orbitalPeriod: '225 days',
    diameter: '12,104 km',
    description: 'The hottest planet in the solar system due to its dense carbon dioxide atmosphere.',
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#3b82f6',
    sizePx: 17,
    orbitSizePx: 188,
    durationSec: 8.5,
    distance: '149.6 million km',
    orbitalPeriod: '365.25 days',
    diameter: '12,742 km',
    description: 'The third planet from the Sun and the only known world with liquid surface water.',
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#dc2626',
    sizePx: 13,
    orbitSizePx: 236,
    durationSec: 13,
    distance: '227.9 million km',
    orbitalPeriod: '687 days',
    diameter: '6,779 km',
    description: 'Known as the Red Planet because of iron oxide dust across its rocky surface.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#d97706',
    sizePx: 32,
    orbitSizePx: 312,
    durationSec: 22,
    distance: '778.5 million km',
    orbitalPeriod: '11.9 years',
    diameter: '139,820 km',
    description: 'The largest planet in the solar system, a gas giant famous for its Great Red Spot.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#eab308',
    sizePx: 26,
    orbitSizePx: 382,
    durationSec: 32,
    distance: '1.43 billion km',
    orbitalPeriod: '29.5 years',
    diameter: '116,460 km',
    description: 'The sixth planet from the Sun and the second-largest gas giant.',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    color: '#22d3ee',
    sizePx: 20,
    orbitSizePx: 446,
    durationSec: 44,
    distance: '2.87 billion km',
    orbitalPeriod: '84 year',
    diameter: '50,724 km',
    description: 'An ice giant with a pale cyan hue that rotates nearly sideways on its axis.',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    color: '#2563eb',
    sizePx: 19,
    orbitSizePx: 506,
    durationSec: 58,
    distance: '4.50 billion km',
    orbitalPeriod: '164.8 years',
    diameter: '49,244 km',
    description: 'The eighth major planet, swept by supersonic winds in deep cold.',
  },
  {
    id: 'pluto',
    name: 'Pluto',
    color: '#c4b5a5',
    sizePx: 8,
    orbitSizePx: 560,
    durationSec: 78,
    distance: '5.91 billion km',
    orbitalPeriod: '248 years',
    diameter: '2,377 km',
    description: 'A dwarf planet in the Kuiper Belt with a long, cold orbit beyond Neptune.',
  },
];
