export type BodyId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export interface CelestialBody {
  id: BodyId;
  order: number;
  name: string;
  classification: string;
  /** Diameter of the CSS orbit ring as a percentage of the stage size (0 for Sun) */
  orbitDiameterPct: number;
  /** Visual diameter in px inside the orbital viewport */
  visualSizePx: number;
  /** Visual diameter in px inside the inspector preview */
  previewSizePx: number;
  /** Mean distance from the Sun in Astronomical Units */
  semiMajorAxisAU: number;
  /** Mean distance in million km */
  distanceMillionKm: number;
  /** Mean orbital velocity in km/s */
  orbitalVelocityKms: number;
  /** Sidereal orbital period in Earth days */
  siderealPeriodDays: number;
  /** Sidereal orbital period in Earth years */
  siderealPeriodYears: number;
  /** Calibrated harmonic CSS keyframe duration (seconds at 1x speed) */
  harmonicDurationSec: number;
  /** True Keplerian CSS keyframe duration normalized to Earth = 12s */
  keplerianDurationSec: number;
  /** Initial orbital phase in degrees (mapped to negative animation-delay) */
  initialAngleDeg: number;
  /** Orbital eccentricity */
  eccentricity: number;
  /** Axial tilt in degrees */
  axialTiltDeg: number;
  /** Mean surface or cloud-top temperature in Celsius */
  meanTempC: number;
  /** Known natural satellites */
  moonsCount: number;
  /** Mean equatorial diameter in km */
  diameterKm: number;
  /** Primary accent hex color */
  accentColor: string;
  /** CSS gradient background for the spherical body */
  surfaceGradient: string;
  /** Subtle outer atmospheric glow */
  glowColor: string;
  /** Special visual accessories */
  hasRings?: boolean;
  ringStyle?: 'saturn' | 'uranus';
  hasMoon?: boolean;
  summary: string;
  orbitalNote: string;
}

export const SUN_BODY: CelestialBody = {
  id: 'sun',
  order: 0,
  name: 'The Sun',
  classification: 'G2V Main-Sequence Star',
  orbitDiameterPct: 0,
  visualSizePx: 54,
  previewSizePx: 112,
  semiMajorAxisAU: 0,
  distanceMillionKm: 0,
  orbitalVelocityKms: 0,
  siderealPeriodDays: 0,
  siderealPeriodYears: 0,
  harmonicDurationSec: 0,
  keplerianDurationSec: 0,
  initialAngleDeg: 0,
  eccentricity: 0,
  axialTiltDeg: 7.25,
  meanTempC: 5505,
  moonsCount: 0,
  diameterKm: 1392700,
  accentColor: '#F59E0B',
  surfaceGradient:
    'radial-gradient(circle at 38% 36%, #FEF08A 0%, #FBBF24 38%, #EA580C 82%, #9A3412 100%)',
  glowColor: 'rgba(245, 158, 11, 0.45)',
  summary:
    'Containing 99.86% of all mass in the Solar System, the Sun anchors every planetary orbit through its gravitational potential well.',
  orbitalNote:
    'While planets trace closed ellipses around the solar system barycenter, the Sun itself completes one galactic orbit around the Milky Way roughly every 225 million years.',
};

export const PLANETS: CelestialBody[] = [
  {
    id: 'mercury',
    order: 1,
    name: 'Mercury',
    classification: 'Terrestrial Planet',
    orbitDiameterPct: 16,
    visualSizePx: 10,
    previewSizePx: 68,
    semiMajorAxisAU: 0.387,
    distanceMillionKm: 57.9,
    orbitalVelocityKms: 47.36,
    siderealPeriodDays: 87.97,
    siderealPeriodYears: 0.241,
    harmonicDurationSec: 3.6,
    keplerianDurationSec: 2.89,
    initialAngleDeg: 38,
    eccentricity: 0.2056,
    axialTiltDeg: 0.03,
    meanTempC: 167,
    moonsCount: 0,
    diameterKm: 4879,
    accentColor: '#94A3B8',
    surfaceGradient:
      'radial-gradient(circle at 32% 68%, #CBD5E1 0%, #94A3B8 42%, #475569 78%, #1E293B 100%)',
    glowColor: 'rgba(148, 163, 184, 0.25)',
    summary:
      'The innermost and fastest planet in the Solar System, racing through deep solar gravity with the highest orbital eccentricity of all eight worlds.',
    orbitalNote:
      'Mercury completes one full CSS keyframe revolution fastest because its 0.387 AU radius requires a 47.36 km/s orbital speed to balance solar pull.',
  },
  {
    id: 'venus',
    order: 2,
    name: 'Venus',
    classification: 'Terrestrial Planet',
    orbitDiameterPct: 24,
    visualSizePx: 14,
    previewSizePx: 84,
    semiMajorAxisAU: 0.723,
    distanceMillionKm: 108.2,
    orbitalVelocityKms: 35.02,
    siderealPeriodDays: 224.7,
    siderealPeriodYears: 0.615,
    harmonicDurationSec: 6.1,
    keplerianDurationSec: 7.38,
    initialAngleDeg: 148,
    eccentricity: 0.0068,
    axialTiltDeg: 177.36,
    meanTempC: 464,
    moonsCount: 0,
    diameterKm: 12104,
    accentColor: '#FDBA74',
    surfaceGradient:
      'radial-gradient(circle at 34% 72%, #FEF3C7 0%, #F59E0B 45%, #B45309 80%, #451A03 100%)',
    glowColor: 'rgba(251, 191, 36, 0.3)',
    summary:
      'Shrouded in sulfuric acid cloud decks, Venus traces the most nearly circular orbit of any major planet in the Solar System.',
    orbitalNote:
      'With an eccentricity of just 0.0068, its circular CSS orbit track closely mirrors physical reality; its retrograde 177.4° tilt spins it backwards.',
  },
  {
    id: 'earth',
    order: 3,
    name: 'Earth',
    classification: 'Terrestrial Planet',
    orbitDiameterPct: 33,
    visualSizePx: 15,
    previewSizePx: 88,
    semiMajorAxisAU: 1.0,
    distanceMillionKm: 149.6,
    orbitalVelocityKms: 29.78,
    siderealPeriodDays: 365.25,
    siderealPeriodYears: 1.0,
    harmonicDurationSec: 9.4,
    keplerianDurationSec: 12.0,
    initialAngleDeg: 256,
    eccentricity: 0.0167,
    axialTiltDeg: 23.44,
    meanTempC: 15,
    moonsCount: 1,
    diameterKm: 12742,
    accentColor: '#38BDF8',
    surfaceGradient:
      'radial-gradient(circle at 38% 72%, #7DD3FC 0%, #0284C7 42%, #0F766E 66%, #0C4A6E 88%, #082F49 100%)',
    glowColor: 'rgba(56, 189, 248, 0.35)',
    hasMoon: true,
    summary:
      'Our 1.000 AU reference baseline for astronomical distance, carrying a large stabilizing Moon that orbits inside Earth’s own nested CSS keyframe loop.',
    orbitalNote:
      'In this simulation, Earth hosts a nested child orbit rotator for the Moon, demonstrating how hierarchical CSS keyframe transforms compose naturally.',
  },
  {
    id: 'mars',
    order: 4,
    name: 'Mars',
    classification: 'Terrestrial Planet',
    orbitDiameterPct: 43,
    visualSizePx: 12,
    previewSizePx: 74,
    semiMajorAxisAU: 1.524,
    distanceMillionKm: 227.9,
    orbitalVelocityKms: 24.07,
    siderealPeriodDays: 686.98,
    siderealPeriodYears: 1.881,
    harmonicDurationSec: 14.6,
    keplerianDurationSec: 22.57,
    initialAngleDeg: 18,
    eccentricity: 0.0934,
    axialTiltDeg: 25.19,
    meanTempC: -65,
    moonsCount: 2,
    diameterKm: 6779,
    accentColor: '#F87171',
    surfaceGradient:
      'radial-gradient(circle at 36% 70%, #FCA5A5 0%, #DC2626 42%, #991B1B 76%, #450A0A 100%)',
    glowColor: 'rgba(248, 113, 113, 0.3)',
    summary:
      'An iron-oxide desert world just inside the main Asteroid Belt, taking 687 Earth days to complete a single solar revolution.',
    orbitalNote:
      'Because Mars orbits at 1.52 AU, Earth overtakes it roughly every 780 days—a geometric alignment easily observed when watching both CSS loops run.',
  },
  {
    id: 'jupiter',
    order: 5,
    name: 'Jupiter',
    classification: 'Gas Giant',
    orbitDiameterPct: 58,
    visualSizePx: 30,
    previewSizePx: 108,
    semiMajorAxisAU: 5.204,
    distanceMillionKm: 778.5,
    orbitalVelocityKms: 13.07,
    siderealPeriodDays: 4332.59,
    siderealPeriodYears: 11.862,
    harmonicDurationSec: 27.5,
    keplerianDurationSec: 142.34,
    initialAngleDeg: 112,
    eccentricity: 0.0489,
    axialTiltDeg: 3.13,
    meanTempC: -110,
    moonsCount: 95,
    diameterKm: 139820,
    accentColor: '#EAB308',
    surfaceGradient:
      'linear-gradient(168deg, #FDE68A 0%, #D97706 24%, #F59E0B 38%, #92400E 54%, #FBBF24 68%, #78350F 86%, #451A03 100%)',
    glowColor: 'rgba(234, 179, 8, 0.28)',
    summary:
      'More massive than all other planets combined, Jupiter orbits beyond the Asteroid Belt with banded ammonia clouds and 95 cataloged moons.',
    orbitalNote:
      'At 5.20 AU, Jupiter’s orbital velocity drops to 13.07 km/s—less than one-third of Mercury’s speed—requiring nearly 12 Earth years per circuit.',
  },
  {
    id: 'saturn',
    order: 6,
    name: 'Saturn',
    classification: 'Gas Giant',
    orbitDiameterPct: 72,
    visualSizePx: 25,
    previewSizePx: 98,
    semiMajorAxisAU: 9.583,
    distanceMillionKm: 1434.0,
    orbitalVelocityKms: 9.68,
    siderealPeriodDays: 10759.22,
    siderealPeriodYears: 29.457,
    harmonicDurationSec: 42.0,
    keplerianDurationSec: 353.48,
    initialAngleDeg: 295,
    eccentricity: 0.0565,
    axialTiltDeg: 26.73,
    meanTempC: -140,
    moonsCount: 146,
    diameterKm: 116460,
    accentColor: '#FDE047',
    surfaceGradient:
      'linear-gradient(172deg, #FEF9C3 0%, #EAB308 32%, #CA8A04 58%, #A16207 78%, #422006 100%)',
    glowColor: 'rgba(253, 224, 71, 0.25)',
    hasRings: true,
    ringStyle: 'saturn',
    summary:
      'Distinguished by an expansive system of crystalline water-ice rings spanning 282,000 km across yet averaging only tens of meters thick.',
    orbitalNote:
      'Saturn’s 29.5-year period sweeps slowly across the outer ecliptic while its 26.7° axial tilt presents its CSS-rendered ring plane at an angle.',
  },
  {
    id: 'uranus',
    order: 7,
    name: 'Uranus',
    classification: 'Ice Giant',
    orbitDiameterPct: 84,
    visualSizePx: 19,
    previewSizePx: 90,
    semiMajorAxisAU: 19.218,
    distanceMillionKm: 2871.0,
    orbitalVelocityKms: 6.8,
    siderealPeriodDays: 30688.5,
    siderealPeriodYears: 84.02,
    harmonicDurationSec: 64.0,
    keplerianDurationSec: 1008.24,
    initialAngleDeg: 195,
    eccentricity: 0.0472,
    axialTiltDeg: 97.77,
    meanTempC: -195,
    moonsCount: 28,
    diameterKm: 50724,
    accentColor: '#22D3EE',
    surfaceGradient:
      'radial-gradient(circle at 38% 70%, #A5F3FC 0%, #22D3EE 46%, #0891B2 78%, #164E63 100%)',
    glowColor: 'rgba(34, 211, 238, 0.28)',
    hasRings: true,
    ringStyle: 'uranus',
    summary:
      'A methane-tinted ice giant knocked onto its side at 97.77°, rolling along its 19.2 AU orbit with faint vertical rings.',
    orbitalNote:
      'Taking 84 Earth years per orbit, Uranus moves at just 6.80 km/s—meaning Mercury completes nearly 349 orbits for every single Uranian year.',
  },
  {
    id: 'neptune',
    order: 8,
    name: 'Neptune',
    classification: 'Ice Giant',
    orbitDiameterPct: 95,
    visualSizePx: 18,
    previewSizePx: 88,
    semiMajorAxisAU: 30.11,
    distanceMillionKm: 4495.0,
    orbitalVelocityKms: 5.43,
    siderealPeriodDays: 60195.0,
    siderealPeriodYears: 164.79,
    harmonicDurationSec: 92.0,
    keplerianDurationSec: 1977.48,
    initialAngleDeg: 72,
    eccentricity: 0.0086,
    axialTiltDeg: 28.32,
    meanTempC: -200,
    moonsCount: 16,
    diameterKm: 49244,
    accentColor: '#60A5FA',
    surfaceGradient:
      'radial-gradient(circle at 36% 70%, #93C5FD 0%, #2563EB 44%, #1D4ED8 78%, #1E3A8A 100%)',
    glowColor: 'rgba(96, 165, 250, 0.32)',
    summary:
      'The outermost major planet, whipped by supersonic methane winds at 30.11 AU where sunlight arrives 900 times dimmer than on Earth.',
    orbitalNote:
      'Neptune completed its very first full orbit since its 1846 discovery only in 2011—164.8 Earth years per CSS loop in true Keplerian mode.',
  },
];

export const ALL_BODIES: CelestialBody[] = [SUN_BODY, ...PLANETS];
