import React, { useState } from 'react';
import {
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eye,
  EyeOff,
  Compass,
  Layers,
} from 'lucide-react';
import { BodyId, CelestialBody, PLANETS, SUN_BODY } from '../data/solarSystem';

export type TimingMode = 'harmonic' | 'keplerian';

interface OrreryStageProps {
  selectedId: BodyId;
  onSelectBody: (id: BodyId) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  speedScale: number;
  onChangeSpeed: (speed: number) => void;
  timingMode: TimingMode;
  onChangeTimingMode: (mode: TimingMode) => void;
}

const SPEED_OPTIONS = [0.5, 1, 2, 5];

export const OrreryStage: React.FC<OrreryStageProps> = ({
  selectedId,
  onSelectBody,
  isPlaying,
  onTogglePlay,
  speedScale,
  onChangeSpeed,
  timingMode,
  onChangeTimingMode,
}) => {
  const [is3D, setIs3D] = useState(false);
  const [showOrbits, setShowOrbits] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [hoveredId, setHoveredId] = useState<BodyId | null>(null);

  const getDurationSec = (planet: CelestialBody): number => {
    const base =
      timingMode === 'harmonic'
        ? planet.harmonicDurationSec
        : planet.keplerianDurationSec;
    return Number((base / speedScale).toFixed(3));
  };

  const handleZoomIn = () => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.65, Number((z - 0.15).toFixed(2))));
  const handleResetView = () => {
    setZoom(1);
    setIs3D(false);
    setShowOrbits(true);
    setShowLabels(true);
  };

  const moonDuration = Number((2.2 / speedScale).toFixed(3));
  const beltDuration = Number((130 / speedScale).toFixed(2));
  const tiltDeg = is3D ? 58 : 0;

  return (
    <section
      id="orrery"
      className={`relative flex flex-col justify-between overflow-hidden rounded-lg border border-slate-800/90 deep-space-field min-h-[540px] sm:min-h-[640px] lg:min-h-[700px] ${
        !isPlaying ? 'orrery-paused' : ''
      }`}
      aria-label="Solar System CSS Keyframe Orrery"
    >
      {/* Top Viewport Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/70 bg-[#07090E]/75 px-4 py-3 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="font-mono text-slate-200">
            {isPlaying ? '● Running' : '❚❚ Paused'}
          </span>
          <span aria-hidden="true">·</span>
          <span>Pure CSS @keyframes</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-amber-400">
            {speedScale}× {timingMode === 'harmonic' ? 'Harmonic' : 'Keplerian'}
          </span>
        </div>

        {/* Timing Mode Segmented Selector */}
        <div
          className="flex items-center gap-1 rounded-md border border-slate-800 bg-[#0B0F18] p-1"
          role="group"
          aria-label="Orbital speed law"
        >
          <button
            type="button"
            onClick={() => onChangeTimingMode('harmonic')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              timingMode === 'harmonic'
                ? 'bg-slate-800 text-amber-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Harmonic Scale
          </button>
          <button
            type="button"
            onClick={() => onChangeTimingMode('keplerian')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              timingMode === 'keplerian'
                ? 'bg-slate-800 text-amber-300'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            True Keplerian
          </button>
        </div>
      </div>

      {/* Main Orbital Stage */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden p-4 sm:p-6">
        {/* Subtle Reference Crosshair Axes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
        >
          <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-600 to-transparent" />
          <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-slate-600 to-transparent" />
        </div>

        {/* Zoom & Perspective Wrapper */}
        <div
          className="relative flex items-center justify-center w-[min(78vw,560px)] h-[min(78vw,560px)] sm:w-[560px] sm:h-[560px] lg:w-[600px] lg:h-[600px] transition-transform duration-300 ease-out"
          style={{
            transform: `scale(${zoom})`,
          }}
        >
          {/* Ecliptic Plane (supports 2D Top-Down and 3D Tilted CSS Perspective) */}
          <div
            className="relative w-full h-full transition-transform duration-500 ease-out"
            style={{
              transform: `perspective(1400px) rotateX(${tiltDeg}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Main Asteroid Belt (between Mars 43% and Jupiter 58%) */}
            {showOrbits && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full asteroid-ring-texture asteroid-belt-anim opacity-60"
                style={
                  {
                    width: '51%',
                    height: '51%',
                    '--belt-duration': `${beltDuration}s`,
                  } as React.CSSProperties
                }
              />
            )}

            {/* Central Sun */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              <button
                type="button"
                onClick={() => onSelectBody('sun')}
                onMouseEnter={() => setHoveredId('sun')}
                onMouseLeave={() => setHoveredId(null)}
                aria-label="Inspect The Sun"
                className="group relative flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                style={{
                  width: `${SUN_BODY.visualSizePx + 14}px`,
                  height: `${SUN_BODY.visualSizePx + 14}px`,
                  transform: `rotateX(${-tiltDeg}deg)`,
                  transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                {/* Solar Corona */}
                <span
                  aria-hidden="true"
                  className="solar-corona-anim absolute inset-[-18px] rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(251,191,36,0.42) 0%, rgba(245,158,11,0.16) 45%, rgba(245,158,11,0) 74%)',
                  }}
                />
                {/* Photosphere */}
                <span
                  className={`relative block rounded-full transition-transform duration-200 group-hover:scale-110 ${
                    selectedId === 'sun'
                      ? 'ring-2 ring-amber-300 ring-offset-2 ring-offset-[#07090E]'
                      : ''
                  }`}
                  style={{
                    width: `${SUN_BODY.visualSizePx}px`,
                    height: `${SUN_BODY.visualSizePx}px`,
                    background: SUN_BODY.surfaceGradient,
                    boxShadow: '0 0 28px rgba(245, 158, 11, 0.72), 0 0 64px rgba(234, 88, 12, 0.35)',
                  }}
                />
                {showLabels && (
                  <span
                    className={`pointer-events-none absolute top-full mt-1.5 text-[11px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                      selectedId === 'sun' || hoveredId === 'sun'
                        ? 'text-amber-300'
                        : 'text-slate-300/90'
                    }`}
                    style={{ textShadow: '0 1px 4px rgba(7,9,14,0.95)' }}
                  >
                    Sun
                  </span>
                )}
              </button>
            </div>

            {/* 8 Planetary Orbits driven by Pure CSS @keyframes */}
            {PLANETS.map((planet) => {
              const duration = getDurationSec(planet);
              const delay = Number(((planet.initialAngleDeg / 360) * duration).toFixed(3));
              const isSelected = selectedId === planet.id;
              const isHovered = hoveredId === planet.id;
              const isActive = isSelected || isHovered;

              return (
                <React.Fragment key={planet.id}>
                  {/* Static Circular Orbit Path */}
                  {showOrbits && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-200"
                      style={{
                        width: `${planet.orbitDiameterPct}%`,
                        height: `${planet.orbitDiameterPct}%`,
                        borderWidth: isActive ? '1.5px' : '1px',
                        borderStyle: 'solid',
                        borderColor: isActive
                          ? planet.accentColor
                          : 'rgba(148, 163, 184, 0.16)',
                        boxShadow: isActive
                          ? `0 0 14px ${planet.glowColor}`
                          : 'none',
                      }}
                    />
                  )}

                  {/* Pure CSS Keyframe Rotating Orbit Arm */}
                  <div
                    className="pointer-events-none orbit-rotator absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={
                      {
                        width: `${planet.orbitDiameterPct}%`,
                        height: `${planet.orbitDiameterPct}%`,
                        '--orbit-duration': `${duration}s`,
                        '--orbit-delay': `-${delay}s`,
                        transformStyle: 'preserve-3d',
                      } as React.CSSProperties
                    }
                  >
                    {/* Planet Anchor at North Edge (top: 0, left: 50%) */}
                    <div
                      className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        transformStyle: 'preserve-3d',
                      }}
                    >
                      {/* Nested Moon Orbit for Earth (Pure CSS Keyframes) */}
                      {planet.hasMoon && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none moon-rotator absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-500/30"
                          style={
                            {
                              width: `${planet.visualSizePx + 18}px`,
                              height: `${planet.visualSizePx + 18}px`,
                              '--moon-duration': `${moonDuration}s`,
                              transformStyle: 'preserve-3d',
                            } as React.CSSProperties
                          }
                        >
                          <span
                            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-300"
                            style={{
                              width: '4px',
                              height: '4px',
                              boxShadow: '0 0 4px rgba(226, 232, 240, 0.7)',
                            }}
                          />
                        </div>
                      )}

                      {/* Counter-Rotating Wrapper keeps labels & 3D billboards upright */}
                      <div
                        className="pointer-events-none orbit-counter-rotator"
                        style={
                          {
                            '--orbit-duration': `${duration}s`,
                            '--orbit-delay': `-${delay}s`,
                            transformStyle: 'preserve-3d',
                          } as React.CSSProperties
                        }
                      >
                        <button
                          type="button"
                          onClick={() => onSelectBody(planet.id)}
                          onMouseEnter={() => setHoveredId(planet.id)}
                          onMouseLeave={() => setHoveredId(null)}
                          aria-label={`Inspect ${planet.name}`}
                          className="pointer-events-auto group relative flex flex-col items-center justify-center rounded-full p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 cursor-pointer"
                          style={{
                            transform: `rotateX(${-tiltDeg}deg)`,
                            transition: 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
                          }}
                        >
                          {/* Planet Sphere + Rings */}
                          <span className="relative flex items-center justify-center">
                            {/* Saturn or Uranus Ring System */}
                            {planet.hasRings && planet.ringStyle === 'saturn' && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute rounded-full border-[3px] border-amber-200/75"
                                style={{
                                  width: `${planet.visualSizePx * 2.15}px`,
                                  height: `${planet.visualSizePx * 2.15}px`,
                                  transform: 'rotateX(70deg) rotateZ(-18deg)',
                                  boxShadow:
                                    'inset 0 0 0 2px rgba(217, 119, 6, 0.35), 0 0 6px rgba(253, 224, 71, 0.2)',
                                }}
                              />
                            )}
                            {planet.hasRings && planet.ringStyle === 'uranus' && (
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute rounded-full border border-cyan-300/45"
                                style={{
                                  width: `${planet.visualSizePx * 1.75}px`,
                                  height: `${planet.visualSizePx * 1.75}px`,
                                  transform: 'rotateY(72deg) rotateZ(12deg)',
                                }}
                              />
                            )}

                            {/* Planet Body */}
                            <span
                              className={`relative block rounded-full transition-transform duration-150 group-hover:scale-125 ${
                                isSelected
                                  ? 'ring-2 ring-white ring-offset-2 ring-offset-[#07090E]'
                                  : ''
                              }`}
                              style={{
                                width: `${planet.visualSizePx}px`,
                                height: `${planet.visualSizePx}px`,
                                background: planet.surfaceGradient,
                                boxShadow: isActive
                                  ? `0 0 16px ${planet.accentColor}`
                                  : `0 0 8px ${planet.glowColor}`,
                              }}
                            />
                          </span>

                          {/* Upright Counter-Rotated Planet Label */}
                          {showLabels && (
                            <span
                              className={`pointer-events-none absolute top-[calc(100%-4px)] text-[11px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                                isActive ? 'text-white font-semibold' : 'text-slate-300/85'
                              }`}
                              style={{
                                textShadow: '0 1px 5px rgba(7, 9, 14, 0.98)',
                              }}
                            >
                              {planet.name}
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Viewport Control Toolbar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/70 bg-[#07090E]/85 px-4 py-3 backdrop-blur-sm">
        {/* Playback & Speed Multiplier */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-700/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-amber-400" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-amber-400" />
                <span>Resume</span>
              </>
            )}
          </button>

          <div
            className="flex items-center gap-1 rounded-md border border-slate-800 bg-[#0B0F18] p-1"
            role="group"
            aria-label="Animation speed multiplier"
          >
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => onChangeSpeed(spd)}
                className={`px-2.5 py-1 text-xs font-mono rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  speedScale === spd
                    ? 'bg-amber-500/20 text-amber-300 font-medium'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {spd}×
              </button>
            ))}
          </div>
        </div>

        {/* Camera & Overlay Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIs3D((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              is3D
                ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                : 'border-slate-800 bg-[#0B0F18] text-slate-300 hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{is3D ? 'Tilted 3D' : 'Top-Down 2D'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowOrbits((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showOrbits
                ? 'border-slate-700 bg-slate-800/70 text-slate-200'
                : 'border-slate-800 bg-[#0B0F18] text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Orbits</span>
          </button>

          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showLabels
                ? 'border-slate-700 bg-slate-800/70 text-slate-200'
                : 'border-slate-800 bg-[#0B0F18] text-slate-400 hover:text-slate-200'
            }`}
          >
            {showLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>Labels</span>
          </button>

          <div className="flex items-center rounded-md border border-slate-800 bg-[#0B0F18]">
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out"
              className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="px-2 text-xs font-mono text-slate-300 whitespace-nowrap">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in"
              className="p-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset stage view"
            className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-[#0B0F18] px-2.5 py-1.5 text-xs text-slate-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </section>
  );
};
