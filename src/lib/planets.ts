export interface CelestialBody {
  id: string;
  name: string;
  color: string;
  type: 'star' | 'planet';
  diameterKm: number;
  distanceAU: number;
  orbitDays: number;
  moons: number;
  facts: string[];
  ring?: boolean;
  renderRadius: number;
  renderOrbitFactor: number;
  initialAngle: number;
}

export const SYSTEM_DATA: CelestialBody[] = [
  {
    id: 'sun',
    name: 'Sun',
    color: '#FDB813',
    type: 'star',
    diameterKm: 1392700,
    distanceAU: 0,
    orbitDays: 0,
    moons: 8,
    facts: [
      '4.6 Billion years old',
      'Contains 99.86% of the mass in the Solar System',
      'Surface temperature is around 5,500°C'
    ],
    renderRadius: 35,
    renderOrbitFactor: 0,
    initialAngle: 0,
  },
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#8c7c6c',
    type: 'planet',
    diameterKm: 4879,
    distanceAU: 0.387,
    orbitDays: 88,
    moons: 0,
    facts: [
      'Smallest planet in our solar system',
      'Has no atmosphere to retain heat, causing extreme temperature swings'
    ],
    renderRadius: 4,
    renderOrbitFactor: 0.12,
    initialAngle: 1.2,
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#e3bb76',
    type: 'planet',
    diameterKm: 12104,
    distanceAU: 0.723,
    orbitDays: 225,
    moons: 0,
    facts: [
      'Hottest planet due to a runaway greenhouse effect',
      'Spins backwards relative to most other planets'
    ],
    renderRadius: 9,
    renderOrbitFactor: 0.18,
    initialAngle: 3.4,
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#2b82c9',
    type: 'planet',
    diameterKm: 12756,
    distanceAU: 1.0,
    orbitDays: 365.25,
    moons: 1,
    facts: [
      'Only known planet to harbor life',
      'Surface is 71% water'
    ],
    renderRadius: 10,
    renderOrbitFactor: 0.26,
    initialAngle: 0.5,
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#c1440e',
    type: 'planet',
    diameterKm: 6792,
    distanceAU: 1.524,
    orbitDays: 687,
    moons: 2,
    facts: [
      'Known as the Red Planet due to iron oxide on its surface',
      'Home to Olympus Mons, the tallest volcano in the solar system'
    ],
    renderRadius: 6,
    renderOrbitFactor: 0.34,
    initialAngle: 5.1,
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#d39c7e',
    type: 'planet',
    diameterKm: 142984,
    distanceAU: 5.203,
    orbitDays: 4333,
    moons: 95,
    facts: [
      'Largest planet in the solar system',
      'The Great Red Spot is a giant storm larger than Earth'
    ],
    renderRadius: 28,
    renderOrbitFactor: 0.55,
    initialAngle: 2.2,
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#ead6b8',
    type: 'planet',
    diameterKm: 120536,
    distanceAU: 9.537,
    orbitDays: 10759,
    moons: 146,
    ring: true,
    facts: [
      'Famous for its extensive and beautiful ring system',
      'Lowest density of any planet (it would float in water)'
    ],
    renderRadius: 24,
    renderOrbitFactor: 0.72,
    initialAngle: 4.8,
  },
  {
    id: 'uranus',
    name: 'Uranus',
    color: '#a6d8e8',
    type: 'planet',
    diameterKm: 51118,
    distanceAU: 19.19,
    orbitDays: 30687,
    moons: 28,
    facts: [
      'Rotates on its side (98-degree axial tilt)',
      'Coldest planetary atmosphere in the solar system'
    ],
    renderRadius: 14,
    renderOrbitFactor: 0.88,
    initialAngle: 1.9,
  },
  {
    id: 'neptune',
    name: 'Neptune',
    color: '#274687',
    type: 'planet',
    diameterKm: 49528,
    distanceAU: 30.07,
    orbitDays: 60190,
    moons: 16,
    facts: [
      'Farthest known planet from the Sun',
      'Has the strongest winds in the solar system (up to 2,100 km/h)'
    ],
    renderRadius: 13,
    renderOrbitFactor: 1.05,
    initialAngle: 6.0,
  }
];
