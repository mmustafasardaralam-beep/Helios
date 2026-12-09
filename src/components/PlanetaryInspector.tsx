import React from 'react';
import { ALL_BODIES, BodyId, CelestialBody } from '../data/solarSystem';
import { TimingMode } from './OrreryStage';

interface PlanetaryInspectorProps {
  selectedBody: CelestialBody;
  onSelectBody: (id: BodyId) => void;
  speedScale: number;
  timingMode: TimingMode;
  isPlaying: boolean;
}

export const PlanetaryInspector: React.FC<PlanetaryInspectorProps> = ({
  selectedBody,
  onSelectBody,
  speedScale,
  timingMode,
  isPlaying,
}) => {
  const isSun = selectedBody.id === 'sun';
  const baseDuration =
    timingMode === 'harmonic'
      ? selectedBody.harmonicDurationSec
      : selectedBody.keplerianDurationSec;
  const effectiveDuration = isSun ? 0 : Number((baseDuration / speedScale).toFixed(2));

  return (
    <aside
      aria-label="Planetary Telemetry Inspector"
      className="flex flex-col rounded-lg border border-slate-800/90 bg-[#0B0F18] overflow-hidden"
    >
      {/* Quick Body Selector */}
      <div className="border-b border-slate-800/80 p-4">
        <div className="mb-2.5 flex items-center justify-between text-xs text-slate-400">
          <span className="font-medium text-slate-300">Celestial Body</span>
          <span className="font-mono">
            {isSun ? '0 / 8' : `0${selectedBody.order} / 08`}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {ALL_BODIES.map((body) => {
            const active = body.id === selectedBody.id;
            return (
              <button
                key={body.id}
                type="button"
                onClick={() => onSelectBody(body.id)}
                className={`flex items-center gap-2 rounded border px-2.5 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-amber-500/50 bg-amber-500/10 text-white'
                    : 'border-slate-800/80 bg-[#07090E]/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: body.accentColor,
                    boxShadow: active ? `0 0 8px ${body.accentColor}` : 'none',
                  }}
                />
                <span className="truncate">{body.id === 'sun' ? 'Sun' : body.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Specimen Preview Stage */}
      <div
        className={`relative flex items-center gap-5 border-b border-slate-800/80 bg-[#07090E]/70 px-5 py-6 ${
          !isPlaying ? 'orrery-paused' : ''
        }`}
      >
        <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
          {/* Sun Corona in preview */}
          {isSun && (
            <span
              aria-hidden="true"
              className="solar-corona-anim absolute inset-[-8px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(251,191,36,0.38) 0%, rgba(245,158,11,0.12) 55%, transparent 75%)',
              }}
            />
          )}

          {/* Saturn Rings in preview */}
          {selectedBody.hasRings && selectedBody.ringStyle === 'saturn' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-[6px] border-amber-200/75"
              style={{
                width: `${selectedBody.previewSizePx * 1.82}px`,
                height: `${selectedBody.previewSizePx * 1.82}px`,
                transform: 'rotateX(72deg) rotateZ(-18deg)',
                boxShadow: 'inset 0 0 0 4px rgba(217, 119, 6, 0.35)',
              }}
            />
          )}

          {/* Uranus Rings in preview */}
          {selectedBody.hasRings && selectedBody.ringStyle === 'uranus' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border-2 border-cyan-300/45"
              style={{
                width: `${selectedBody.previewSizePx * 1.5}px`,
                height: `${selectedBody.previewSizePx * 1.5}px`,
                transform: 'rotateY(72deg) rotateZ(12deg)',
              }}
            />
          )}

          {/* Earth Moon in preview */}
          {selectedBody.hasMoon && (
            <div
              aria-hidden="true"
              className="moon-rotator pointer-events-none absolute rounded-full border border-slate-700/60"
              style={
                {
                  width: `${selectedBody.previewSizePx + 28}px`,
                  height: `${selectedBody.previewSizePx + 28}px`,
                  '--moon-duration': `${Number((2.4 / speedScale).toFixed(2))}s`,
                } as React.CSSProperties
              }
            >
              <span className="absolute top-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-300 shadow-[0_0_8px_rgba(226,232,240,0.7)]" />
            </div>
          )}

          {/* Sphere */}
          <div
            className="relative rounded-full"
            style={{
              width: `${selectedBody.previewSizePx}px`,
              height: `${selectedBody.previewSizePx}px`,
              background: selectedBody.surfaceGradient,
              boxShadow: `0 0 28px ${selectedBody.glowColor}`,
            }}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>{selectedBody.classification}</span>
            {!isSun && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono">#{selectedBody.order}</span>
              </>
            )}
          </div>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
            {selectedBody.name}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-400">
            {selectedBody.summary}
          </p>
        </div>
      </div>

      {/* Calibrated Telemetry Matrix */}
      <div className="grid grid-cols-2 divide-x divide-y divide-slate-800/80 border-b border-slate-800/80">
        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-400">CSS Orbit Cycle</div>
          <div className="mt-1 flex items-baseline">
            <span className="font-mono text-xl font-semibold text-amber-300">
              {isSun ? 'Anchor' : effectiveDuration.toFixed(2)}
            </span>
            {!isSun && <span className="ml-1.5 font-mono text-xs text-slate-400">sec</span>}
          </div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-400">Orbital Velocity</div>
          <div className="mt-1 flex items-baseline">
            <span className="font-mono text-xl font-semibold text-slate-100">
              {isSun ? '0.00' : selectedBody.orbitalVelocityKms.toFixed(2)}
            </span>
            <span className="ml-1.5 font-mono text-xs text-slate-400">km/s</span>
          </div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-400">Semi-Major Axis</div>
          <div className="mt-1 flex items-baseline">
            <span className="font-mono text-lg font-semibold text-slate-100">
              {selectedBody.semiMajorAxisAU.toFixed(3)}
            </span>
            <span className="ml-1.5 font-mono text-xs text-slate-400">AU</span>
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-500">
            {selectedBody.distanceMillionKm.toLocaleString()}M km
          </div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-400">Sidereal Period</div>
          <div className="mt-1 flex items-baseline">
            <span className="font-mono text-lg font-semibold text-slate-100">
              {isSun
                ? '—'
                : selectedBody.siderealPeriodYears < 1.5
                  ? selectedBody.siderealPeriodDays.toFixed(1)
                  : selectedBody.siderealPeriodYears.toFixed(2)}
            </span>
            {!isSun && (
              <span className="ml-1.5 font-mono text-xs text-slate-400">
                {selectedBody.siderealPeriodYears < 1.5 ? 'days' : 'yr'}
              </span>
            )}
          </div>
          {!isSun && (
            <div className="mt-0.5 font-mono text-[11px] text-slate-500">
              e = {selectedBody.eccentricity.toFixed(4)}
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-400">Equatorial Diameter</div>
          <div className="mt-1 flex items-baseline">
            <span className="font-mono text-base font-semibold text-slate-100">
              {selectedBody.diameterKm.toLocaleString()}
            </span>
            <span className="ml-1.5 font-mono text-xs text-slate-400">km</span>
          </div>
        </div>

        <div className="p-4">
          <div className="text-[11px] font-medium text-slate-400">Tilt · Moons</div>
          <div className="mt-1 flex items-baseline gap-2 font-mono text-base font-semibold text-slate-100">
            <span>{selectedBody.axialTiltDeg.toFixed(2)}°</span>
            <span className="text-slate-600">/</span>
            <span>{selectedBody.moonsCount}</span>
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-slate-500">
            Mean {selectedBody.meanTempC}°C
          </div>
        </div>
      </div>

      {/* Orbital Mechanics Note */}
      <div className="flex-1 p-4">
        <div className="text-xs font-medium text-slate-300">Orbital Mechanics Note</div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          {selectedBody.orbitalNote}
        </p>
      </div>
    </aside>
  );
};
