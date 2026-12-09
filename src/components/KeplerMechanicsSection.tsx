import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BodyId, CelestialBody, PLANETS } from '../data/solarSystem';
import { TimingMode } from './OrreryStage';

interface KeplerMechanicsSectionProps {
  selectedBody: CelestialBody;
  onSelectBody: (id: BodyId) => void;
  speedScale: number;
  timingMode: TimingMode;
}

export const KeplerMechanicsSection: React.FC<KeplerMechanicsSectionProps> = ({
  selectedBody,
  onSelectBody,
  speedScale,
  timingMode,
}) => {
  const [hoveredPlanet, setHoveredPlanet] = useState<CelestialBody | null>(null);
  const [copied, setCopied] = useState(false);

  const inspectedPlanet =
    selectedBody.id === 'sun' ? PLANETS[2] : selectedBody;
  const baseDuration =
    timingMode === 'harmonic'
      ? inspectedPlanet.harmonicDurationSec
      : inspectedPlanet.keplerianDurationSec;
  const durationSec = Number((baseDuration / speedScale).toFixed(2));
  const phaseDelay = Number(
    ((inspectedPlanet.initialAngleDeg / 360) * durationSec).toFixed(2)
  );

  // SVG Log-Log Chart coordinates: x = log10(AU), y = velocity (0 to 55 km/s)
  const chartWidth = 560;
  const chartHeight = 270;
  const padLeft = 52;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 42;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;

  const minLogAU = Math.log10(0.3);
  const maxLogAU = Math.log10(38);
  const mapX = (au: number) => {
    const ratio = (Math.log10(au) - minLogAU) / (maxLogAU - minLogAU);
    return padLeft + ratio * plotW;
  };
  const mapY = (vel: number) => {
    const ratio = vel / 55;
    return padTop + plotH - ratio * plotH;
  };

  // Theoretical curve v = 29.78 / sqrt(a)
  const theoreticalPoints = Array.from({ length: 48 }, (_, i) => {
    const logVal = minLogAU + (i / 47) * (maxLogAU - minLogAU);
    const au = Math.pow(10, logVal);
    const vel = 29.78 / Math.sqrt(au);
    return `${mapX(au).toFixed(1)},${mapY(vel).toFixed(1)}`;
  }).join(' ');

  const cssSnippet = `@keyframes solar-orbit {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

.orbit-${inspectedPlanet.id} {
  width: ${inspectedPlanet.orbitDiameterPct}%;
  height: ${inspectedPlanet.orbitDiameterPct}%;
  animation: solar-orbit ${durationSec}s linear infinite;
  animation-delay: -${phaseDelay}s;
}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cssSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const activePoint = hoveredPlanet ?? inspectedPlanet;

  return (
    <div className="space-y-16 border-t border-slate-800/80 py-14">
      {/* Section 02: Kepler's Laws & Velocity Decay Curve */}
      <section id="keplers-laws" className="scroll-mt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <p className="text-xs font-medium text-amber-400">
              02. Orbital Velocity Law
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl text-balance">
              Why Inner Planets Race While Outer Worlds Drift
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              According to Kepler’s Third Law and Newtonian gravitation, a planet’s mean orbital speed falls inversely with the square root of its solar distance:
            </p>
            <div className="mt-4 rounded-md border border-slate-800 bg-[#0B0F18] px-4 py-3 font-mono text-sm text-amber-300">
              v ≈ 29.78 / √a  km/s &nbsp;·&nbsp; T² = a³
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Mercury orbits just <span className="font-mono text-slate-200">0.387 AU</span> from the Sun and must travel at{' '}
              <span className="font-mono text-slate-200">47.36 km/s</span> to remain in free-fall. Neptune sits nearly 78 times farther out at{' '}
              <span className="font-mono text-slate-200">30.11 AU</span>, drifting along its track at just{' '}
              <span className="font-mono text-slate-200">5.43 km/s</span>.
            </p>
          </div>

          {/* Interactive SVG Velocity vs Distance Curve */}
          <div className="rounded-lg border border-slate-800/90 bg-[#0B0F18] p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-slate-300">
                Orbital Speed (km/s) vs. Distance (log AU)
              </div>
              <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                <span className="text-white">{activePoint.name}</span>
                <span>{activePoint.semiMajorAxisAU.toFixed(3)} AU</span>
                <span className="text-amber-300">
                  {activePoint.orbitalVelocityKms.toFixed(2)} km/s
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="w-full h-auto overflow-visible"
              role="img"
              aria-label="Chart of planetary orbital velocity versus semi-major axis"
            >
              {/* Horizontal Grid Lines */}
              {[0, 15, 30, 45].map((vel) => {
                const y = mapY(vel);
                return (
                  <g key={vel}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={chartWidth - padRight}
                      y2={y}
                      stroke="rgba(148, 163, 184, 0.14)"
                      strokeDasharray={vel === 0 ? undefined : '3 4'}
                    />
                    <text
                      x={padLeft - 10}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {vel}
                    </text>
                  </g>
                );
              })}

              {/* Vertical Log AU Grid Markers */}
              {[0.5, 1, 2, 5, 10, 30].map((au) => {
                const x = mapX(au);
                return (
                  <g key={au}>
                    <line
                      x1={x}
                      y1={padTop}
                      x2={x}
                      y2={padTop + plotH}
                      stroke="rgba(148, 163, 184, 0.12)"
                    />
                    <text
                      x={x}
                      y={chartHeight - 14}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] font-mono"
                    >
                      {au} AU
                    </text>
                  </g>
                );
              })}

              {/* Theoretical Curve */}
              <polyline
                fill="none"
                stroke="rgba(245, 158, 11, 0.45)"
                strokeWidth="1.75"
                strokeDasharray="4 4"
                points={theoreticalPoints}
              />

              {/* Crosshair for Active Planet */}
              <line
                x1={mapX(activePoint.semiMajorAxisAU)}
                y1={padTop}
                x2={mapX(activePoint.semiMajorAxisAU)}
                y2={padTop + plotH}
                stroke="rgba(255, 255, 255, 0.18)"
                strokeDasharray="2 3"
              />
              <line
                x1={padLeft}
                y1={mapY(activePoint.orbitalVelocityKms)}
                x2={chartWidth - padRight}
                y2={mapY(activePoint.orbitalVelocityKms)}
                stroke="rgba(255, 255, 255, 0.18)"
                strokeDasharray="2 3"
              />

              {/* Planet Data Points */}
              {PLANETS.map((planet) => {
                const cx = mapX(planet.semiMajorAxisAU);
                const cy = mapY(planet.orbitalVelocityKms);
                const isActive = activePoint.id === planet.id;

                return (
                  <g
                    key={planet.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPlanet(planet)}
                    onMouseLeave={() => setHoveredPlanet(null)}
                    onClick={() => onSelectBody(planet.id)}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={14}
                      fill="transparent"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 6.5 : 4.5}
                      fill={planet.accentColor}
                      stroke="#07090E"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={cy - 11}
                      textAnchor="middle"
                      className={`text-[10px] font-medium ${
                        isActive ? 'fill-white' : 'fill-slate-400'
                      }`}
                    >
                      {planet.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </section>

      {/* Section 03: Pure CSS Keyframe Mechanics */}
      <section id="css-mechanics" className="scroll-mt-20 border-t border-slate-800/80 pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          {/* Live CSS Snippet */}
          <div className="rounded-lg border border-slate-800/90 bg-[#0B0F18] overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#07090E]/80 px-4 py-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="font-medium">Live Keyframe Rule</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-mono text-amber-300">{inspectedPlanet.name}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>Copy CSS</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-slate-200">
              <code>{cssSnippet}</code>
            </pre>
          </div>

          {/* Architectural Breakdown */}
          <div>
            <p className="text-xs font-medium text-amber-400">
              03. Pure CSS Architecture
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl text-balance">
              Compositor-Driven Endless Motion
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-400">
              <div>
                <h3 className="font-medium text-slate-200">
                  1. Centered Rotational Arm
                </h3>
                <p className="mt-1">
                  Each planet sits at the top edge of a square container centered on the Sun. Rotating that container from <span className="font-mono text-slate-300">0deg</span> to <span className="font-mono text-slate-300">360deg</span> sweeps the planet in a seamless circular orbit using only GPU-composited <span className="font-mono text-slate-300">transform</span>.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-slate-200">
                  2. Counter-Rotating Labels & 3D Billboards
                </h3>
                <p className="mt-1">
                  A child wrapper runs an inverted <span className="font-mono text-slate-300">0deg → -360deg</span> keyframe with the exact same duration and negative phase delay, keeping planet labels horizontal and 3D spheres upright at every orbital angle.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-slate-200">
                  3. Negative Delay Phase Staggering
                </h3>
                <p className="mt-1">
                  Setting a negative <span className="font-mono text-slate-300">animation-delay</span> places each world along its ecliptic longitude immediately at frame zero without pausing or snapping.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
