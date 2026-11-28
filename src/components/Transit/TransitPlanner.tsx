// ============================================================
// src/components/Transit/TransitPlanner.tsx
// Multi-modal route exposure calculator & Dijkstra clean-corridor pathfinder
// ============================================================

import { memo } from 'react';
import { useExposureRouting } from '@/hooks/useExposureRouting';
import { useAppContext } from '@/context/AppContext';
import { TransitComparisonTable } from './TransitComparisonTable';

export const TransitPlanner = memo(function TransitPlanner() {
  const { selectedZone } = useAppContext();
  const {
    nodes,
    originId,
    destinationId,
    setOrigin,
    setDestination,
    lowestExposureResult,
    pathNodes,
    routeDistanceKm,
    modalComparisons,
  } = useExposureRouting();

  return (
    <section aria-label="Low-Emission Commute & Transit Planner" className="flex flex-col gap-6 fade-in">
      {/* Route Pathfinder Selector */}
      <div className="vayunexa-card p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-black text-[#123B32]">
            Low-Exposure Commute & Transit Path Optimizer
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Dijkstra-powered algorithm identifying subterranean and clean-air corridors to bypass surface smog hotspots.
          </p>
        </div>

        {/* Origin / Destination Waypoints */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="origin-select" className="text-xs font-semibold text-[#123B32]">
              Commute Origin Waypoint:
            </label>
            <select
              id="origin-select"
              value={originId}
              onChange={(e) => setOrigin(e.target.value)}
              className="bg-[#F7FAF8] border border-[#123B32]/20 rounded-xl px-3 py-2.5 text-sm text-[#123B32] font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {nodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.name} {node.isCleanCorridor ? '(Clean Corridor)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="destination-select" className="text-xs font-semibold text-[#123B32]">
              Destination Waypoint:
            </label>
            <select
              id="destination-select"
              value={destinationId}
              onChange={(e) => setDestination(e.target.value)}
              className="bg-[#F7FAF8] border border-[#123B32]/20 rounded-xl px-3 py-2.5 text-sm text-[#123B32] font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              {nodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lowest Exposure Path Breadcrumbs */}
        {lowestExposureResult && (
          <div className="bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                Optimal Clean-Air Trajectory (Dijkstra Min-Exposure Cost: {lowestExposureResult.totalExposure})
              </span>
              <span className="text-xs text-slate-600 font-medium">
                Distance: <strong className="text-[#123B32]">{routeDistanceKm} km</strong>
              </span>
            </div>

            <nav aria-label="Lowest pollution route steps">
              <ol className="flex flex-wrap items-center gap-2 text-xs">
                {pathNodes.map((n, idx) => (
                  <li key={n.id} className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1.5 rounded-xl font-semibold border flex items-center gap-1.5 ${
                        n.isMetro
                          ? 'bg-sky-50 text-sky-900 border-sky-300'
                          : n.isCleanCorridor
                          ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                          : 'bg-white text-[#123B32] border-[#123B32]/20'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          n.isMetro ? 'bg-[#38BDF8]' : n.isCleanCorridor ? 'bg-[#10B981]' : 'bg-[#123B32]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{n.name}</span>
                    </span>
                    {idx < pathNodes.length - 1 && (
                      <span className="text-emerald-700 font-bold" aria-hidden="true">→</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        )}
      </div>

      {/* Multi-Modal Comparison Table */}
      <div className="vayunexa-card p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-[#123B32]">Multi-Modal Exposure & Carbon Comparison</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Evaluated against current ambient air quality in {selectedZone.zoneName} (AQI {selectedZone.aqi})
            </p>
          </div>
          <span className="text-xs text-slate-600">
            Trip Length: <strong className="text-[#123B32]">{routeDistanceKm} km</strong>
          </span>
        </div>

        <TransitComparisonTable modalComparisons={modalComparisons} />
      </div>
    </section>
  );
});
