import React, { useMemo, useState } from 'react';
import { ALL_BODIES, BodyId, SUN_BODY } from './data/solarSystem';
import { OrreryStage, TimingMode } from './components/OrreryStage';
import { PlanetaryInspector } from './components/PlanetaryInspector';
import { OrbitalMatrixTable } from './components/OrbitalMatrixTable';
import { KeplerMechanicsSection } from './components/KeplerMechanicsSection';

export default function App() {
  const [selectedId, setSelectedId] = useState<BodyId>('earth');
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedScale, setSpeedScale] = useState(1);
  const [timingMode, setTimingMode] = useState<TimingMode>('harmonic');

  const selectedBody = useMemo(
    () => ALL_BODIES.find((b) => b.id === selectedId) ?? SUN_BODY,
    [selectedId]
  );

  const handleSelectFromTable = (id: BodyId) => {
    setSelectedId(id);
    const el = document.getElementById('orrery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100">
      {/* Three-Zone Single-Row Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#07090E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#orrery"
            className="font-display text-lg font-semibold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Helios Orrery
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400"
          >
            <a
              href="#orrery"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Orrery
            </a>
            <a
              href="#planetary-table"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Planetary Table
            </a>
            <a
              href="#keplers-laws"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Kepler’s Laws
            </a>
            <a
              href="#css-mechanics"
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              CSS Mechanics
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="rounded-md bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? 'Pause Orbits' : 'Resume Orbits'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Concise Editorial Intro */}
        <div className="mb-6 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl text-balance">
              Pure CSS Solar System Orbit
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
              Eight planets and Earth’s Moon endlessly orbiting the Sun at distinct Keplerian speeds using compositor-driven CSS{' '}
              <span className="font-mono text-slate-300">@keyframes</span>.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 whitespace-nowrap">
            <span>Click any planet to inspect</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-300">0.39 – 30.11 AU</span>
          </div>
        </div>

        {/* Asymmetric Split Simulation Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px] lg:items-stretch">
          <OrreryStage
            selectedId={selectedId}
            onSelectBody={setSelectedId}
            isPlaying={isPlaying}
            onTogglePlay={() => setIsPlaying((p) => !p)}
            speedScale={speedScale}
            onChangeSpeed={setSpeedScale}
            timingMode={timingMode}
            onChangeTimingMode={setTimingMode}
          />

          <PlanetaryInspector
            selectedBody={selectedBody}
            onSelectBody={setSelectedId}
            speedScale={speedScale}
            timingMode={timingMode}
            isPlaying={isPlaying}
          />
        </div>

        {/* Below-the-Fold Scientific Reference Sections */}
        <OrbitalMatrixTable
          selectedId={selectedId}
          onSelectBody={handleSelectFromTable}
          speedScale={speedScale}
          timingMode={timingMode}
        />

        <KeplerMechanicsSection
          selectedBody={selectedBody}
          onSelectBody={setSelectedId}
          speedScale={speedScale}
          timingMode={timingMode}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-800/80 bg-[#07090E] py-8">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>Helios Orrery — Endless planetary orbits rendered with pure CSS keyframes.</p>
          <div className="flex items-center gap-6">
            <a href="#orrery" className="hover:text-slate-300 transition-colors">
              Back to Orrery
            </a>
            <a href="#planetary-table" className="hover:text-slate-300 transition-colors">
              Planetary Table
            </a>
            <a href="#css-mechanics" className="hover:text-slate-300 transition-colors">
              CSS Mechanics
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
