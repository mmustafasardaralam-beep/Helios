import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

interface PlanetData {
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

const PLANETS: PlanetData[] = [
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

const STARS = [
  { top: '6%', left: '9%', size: 2 },
  { top: '13%', left: '24%', size: 1 },
  { top: '9%', left: '47%', size: 2 },
  { top: '17%', left: '73%', size: 2 },
  { top: '7%', left: '89%', size: 1 },
  { top: '25%', left: '14%', size: 2 },
  { top: '32%', left: '84%', size: 2 },
  { top: '43%', left: '7%', size: 1 },
  { top: '50%', left: '92%', size: 2 },
  { top: '59%', left: '16%', size: 2 },
  { top: '65%', left: '87%', size: 1 },
  { top: '75%', left: '9%', size: 2 },
  { top: '81%', left: '34%', size: 1 },
  { top: '86%', left: '67%', size: 2 },
  { top: '90%', left: '88%', size: 2 },
  { top: '93%', left: '20%', size: 2 },
  { top: '37%', left: '30%', size: 1 },
  { top: '22%', left: '61%', size: 1 },
  { top: '70%', left: '75%', size: 2 },
  { top: '83%', left: '51%', size: 1 },
];

function App() {
  const [selected, setSelected] = useState<PlanetData>(PLANETS[2]);
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showOrbits, setShowOrbits] = useState(true);
  const [resetCount, setResetCount] = useState(0);

  return (
    <div className="min-h-screen bg-[#090b12] text-gray-100 px-4 py-6">
      <div className="mx-auto max-w-[980px]">
        <header className="mb-5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-gray-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-white">CSS Solar System</h1>
            <p className="mt-1 text-sm text-gray-400">
              Planetary orbits driven by CSS keyframe animations.
            </p>
          </div>
          <nav className="flex gap-5 text-sm text-gray-300">
            <a href="#solar-stage" className="hover:text-white underline">
              Orbits
            </a>
            <a href="#planet-list" className="hover:text-white underline">
              Planet Data
            </a>
          </nav>
        </header>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded border border-gray-800 bg-[#111420] px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="rounded bg-amber-500 px-3 py-1 text-xs font-semibold text-black hover:bg-amber-400 cursor-pointer"
            >
              {isPaused ? 'Play' : 'Pause'}
            </button>

            <button
              type="button"
              onClick={() => setResetCount((c) => c + 1)}
              className="rounded border border-gray-700 bg-gray-800 px-3 py-1 text-xs text-gray-200 hover:bg-gray-700 cursor-pointer"
            >
              Reset
            </button>

            <span className="ml-2 text-xs text-gray-400">Speed:</span>
            {[1, 2].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setSpeed(val)}
                className={`rounded px-2.5 py-1 text-xs cursor-pointer ${
                  speed === val
                    ? 'bg-gray-200 text-black font-semibold'
                    : 'border border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {val}x
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-300">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={showOrbits}
                onChange={(e) => setShowOrbits(e.target.checked)}
              />
              <span>Orbit rings</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 items-start">
          <div
            id="solar-stage"
            key={resetCount}
            className={`relative w-full lg:w-[620px] h-[580px] sm:h-[620px] rounded border border-gray-800 bg-[#04050a] overflow-hidden shrink-0 ${
              isPaused ? 'is-paused' : ''
            }`}
          >
            {STARS.map((star, i) => (
              <div
                key={i}
                aria-hidden="true"
                className="absolute rounded-full bg-white opacity-60 pointer-events-none"
                style={{
                  top: star.top,
                  left: star.left,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                }}
              />
            ))}

            <div
              title="Sun"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full z-10"
              style={{
                width: '50px',
                height: '50px',
                backgroundColor: '#facc15',
                boxShadow: '0 0 32px 8px rgba(249, 115, 22, 0.7)',
              }}
            >
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-[10px] text-amber-200 font-medium">
                Sun
              </span>
            </div>

            {showOrbits && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dotted border-gray-700"
                style={{ width: '274px', height: '274px' }}
              />
            )}

            {PLANETS.map((planet) => {
              const duration = Number((planet.durationSec / speed).toFixed(2));
              const isSelected = selected.id === planet.id;

              return (
                <div
                  key={planet.id}
                  className="orbit-ring"
                  style={{
                    width: `${planet.orbitSizePx}px`,
                    height: `${planet.orbitSizePx}px`,
                    animationDuration: `${duration}s`,
                    border: showOrbits
                      ? isSelected
                        ? '1px dashed #fbbf24'
                        : '1px solid rgba(148, 163, 184, 0.22)'
                      : 'none',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setSelected(planet)}
                    aria-label={`Select ${planet.name}`}
                    className="planet-btn pointer-events-auto absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer focus:outline-none"
                    style={{
                      width: `${planet.sizePx}px`,
                      height: `${planet.sizePx}px`,
                      backgroundColor: planet.color,
                      outline: isSelected ? '2px solid #ffffff' : 'none',
                      outlineOffset: '2px',
                    }}
                  >
                    <span
                      className={`pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-0.5 text-[10px] whitespace-nowrap ${
                        isSelected ? 'text-amber-300 font-semibold' : 'text-gray-300'
                      }`}
                    >
                      {planet.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <aside className="w-full flex-1 rounded border border-gray-800 bg-[#111420] p-4">
            <h2 className="text-lg font-semibold text-white border-b border-gray-800 pb-2">
              {selected.name}
            </h2>

            <div className="my-4 flex items-center gap-4 rounded border border-gray-800 bg-[#080a12] p-3">
              <div
                className="rounded-full shrink-0"
                style={{
                  width: `${Math.max(selected.sizePx * 1.5, 24)}px`,
                  height: `${Math.max(selected.sizePx * 1.5, 24)}px`,
                  backgroundColor: selected.color,
                }}
              />
              <div className="text-xs text-gray-300 space-y-1">
                <div>
                  <span className="text-gray-400">CSS Orbit Time: </span>
                  <span className="font-mono text-white">
                    {Number((selected.durationSec / speed).toFixed(2))}s
                  </span>
                </div>
                <div>
                  <span className="text-gray-400">Diameter: </span>
                  <span className="font-mono text-white">{selected.diameter}</span>
                </div>
              </div>
            </div>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between border-b border-gray-800/70 pb-1.5">
                <dt className="text-gray-400">Distance from Sun</dt>
                <dd className="font-mono text-gray-100">{selected.distance}</dd>
              </div>
              <div className="flex justify-between border-b border-gray-800/70 pb-1.5">
                <dt className="text-gray-400">Orbital Period</dt>
                <dd className="font-mono text-gray-100">{selected.orbitalPeriod}</dd>
              </div>
            </dl>

            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              {selected.description}
            </p>

            <div className="mt-5 pt-3 border-t border-gray-800">
              <div className="text-xs text-gray-400 mb-2">Select Planet</div>
              <div className="flex flex-wrap gap-1.5">
                {PLANETS.map((planet) => (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => setSelected(planet)}
                    className={`rounded px-2.5 py-1 text-xs cursor-pointer ${
                      selected.id === planet.id
                        ? 'bg-amber-500 text-black font-semibold'
                        : 'border border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {planet.name}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section id="planet-list" className="mt-8">
          <h2 className="text-lg font-semibold text-white mb-3">
            Planetary Orbits
          </h2>

          <div className="overflow-x-auto rounded border border-gray-800">
            <table className="w-full border-collapse bg-[#111420] text-sm text-left">
              <thead>
                <tr className="border-b border-gray-800 bg-[#0b0d16] text-xs text-gray-400">
                  <th className="px-3 py-2.5">Planet</th>
                  <th className="px-3 py-2.5">CSS Cycle</th>
                  <th className="px-3 py-2.5">Distance</th>
                  <th className="px-3 py-2.5">Orbital Period</th>
                  <th className="px-3 py-2.5">Diameter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/70">
                {PLANETS.map((planet) => (
                  <tr
                    key={planet.id}
                    onClick={() => setSelected(planet)}
                    className={`cursor-pointer ${
                      selected.id === planet.id
                        ? 'bg-gray-800/80 text-white'
                        : 'hover:bg-gray-800/40 text-gray-300'
                    }`}
                  >
                    <td className="px-3 py-2.5 font-medium whitespace-nowrap">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full mr-2 align-middle"
                        style={{ backgroundColor: planet.color }}
                      />
                      {planet.name}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap">
                      {Number((planet.durationSec / speed).toFixed(2))}s
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap">
                      {planet.distance}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap">
                      {planet.orbitalPeriod}
                    </td>
                    <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap">
                      {planet.diameter}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="mt-8 border-t border-gray-800 pt-4 text-xs text-gray-500">
          CSS Solar System
        </footer>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
