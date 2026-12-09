import React, { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { BodyId, PLANETS } from '../data/solarSystem';
import { TimingMode } from './OrreryStage';

interface OrbitalMatrixTableProps {
  selectedId: BodyId;
  onSelectBody: (id: BodyId) => void;
  speedScale: number;
  timingMode: TimingMode;
}

type SortKey =
  | 'order'
  | 'name'
  | 'semiMajorAxisAU'
  | 'orbitalVelocityKms'
  | 'siderealPeriodYears'
  | 'cssDuration'
  | 'eccentricity';

export const OrbitalMatrixTable: React.FC<OrbitalMatrixTableProps> = ({
  selectedId,
  onSelectBody,
  speedScale,
  timingMode,
}) => {
  const [sortKey, setSortKey] = useState<SortKey>('order');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const rows = useMemo(() => {
    const mapped = PLANETS.map((planet) => {
      const base =
        timingMode === 'harmonic'
          ? planet.harmonicDurationSec
          : planet.keplerianDurationSec;
      const cssDuration = Number((base / speedScale).toFixed(2));
      return { ...planet, cssDuration };
    });

    return mapped.sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortDir === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }
      const numA = Number(valA);
      const numB = Number(valB);
      return sortDir === 'asc' ? numA - numB : numB - numA;
    });
  }, [sortKey, sortDir, speedScale, timingMode]);

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown className="h-3.5 w-3.5 text-slate-600" />;
    }
    return sortDir === 'asc' ? (
      <ArrowUp className="h-3.5 w-3.5 text-amber-400" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-amber-400" />
    );
  };

  return (
    <section
      id="planetary-table"
      className="scroll-mt-20 border-t border-slate-800/80 py-14"
    >
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-amber-400">
            01. Comparative Orbital Matrix
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Eight Planets, Measured Side by Side
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Select any planet row to highlight its orbital path above, or sort by distance, velocity, or CSS keyframe cycle duration.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-800/90 bg-[#0B0F18]">
        <table className="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-[#07090E]/80 text-xs font-medium text-slate-400">
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => handleSort('order')}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Body</span>
                  {renderSortIcon('order')}
                </button>
              </th>
              <th className="px-4 py-3.5 whitespace-nowrap">Classification</th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('semiMajorAxisAU')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Distance (AU)</span>
                  {renderSortIcon('semiMajorAxisAU')}
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('orbitalVelocityKms')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Velocity (km/s)</span>
                  {renderSortIcon('orbitalVelocityKms')}
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('siderealPeriodYears')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Period (yr)</span>
                  {renderSortIcon('siderealPeriodYears')}
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('cssDuration')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>CSS Cycle (s)</span>
                  {renderSortIcon('cssDuration')}
                </button>
              </th>
              <th className="px-4 py-3.5 text-right">
                <button
                  type="button"
                  onClick={() => handleSort('eccentricity')}
                  className="inline-flex items-center justify-end gap-1.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Eccentricity</span>
                  {renderSortIcon('eccentricity')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {rows.map((planet) => {
              const isSelected = selectedId === planet.id;
              return (
                <tr
                  key={planet.id}
                  onClick={() => onSelectBody(planet.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-amber-500/10 text-white'
                      : 'text-slate-300 hover:bg-slate-800/40'
                  }`}
                >
                  <td className="px-4 py-3.5 font-medium whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{
                          background: planet.surfaceGradient,
                          boxShadow: `0 0 8px ${planet.glowColor}`,
                        }}
                      />
                      <span className={isSelected ? 'text-amber-300 font-semibold' : 'text-slate-100'}>
                        {planet.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-400 whitespace-nowrap">
                    {planet.classification}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-200 whitespace-nowrap">
                    {planet.semiMajorAxisAU.toFixed(3)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-200 whitespace-nowrap">
                    {planet.orbitalVelocityKms.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-200 whitespace-nowrap">
                    {planet.siderealPeriodYears.toFixed(3)}
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs font-medium text-amber-300 whitespace-nowrap">
                    {planet.cssDuration.toFixed(2)} s
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono text-xs text-slate-400 whitespace-nowrap">
                    {planet.eccentricity.toFixed(4)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
