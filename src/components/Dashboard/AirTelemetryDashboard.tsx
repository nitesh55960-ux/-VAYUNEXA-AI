// ============================================================
// src/components/Dashboard/AirTelemetryDashboard.tsx
// Hyperlocal AQI telemetry, custom SVG heatmap, and pollutant sparklines
// ============================================================

import { memo } from 'react';
import { useAirAnalytics } from '@/hooks/useAirAnalytics';
import { Sparkline } from '@/components/shared/Sparkline';
import { ZoneCard } from '@/components/shared/ZoneCard';
import { SmogHeatmap } from './SmogHeatmap';

export const AirTelemetryDashboard = memo(function AirTelemetryDashboard() {
  const {
    zones,
    currentZone,
    selectedZoneId,
    setSelectedZoneId,
    aqiCategory,
    aqiColor,
    inversionStatus,
    pollutantBreakdown,
    simulateSmogSpike,
    simulateCleanDispersion,
  } = useAirAnalytics();

  return (
    <section aria-label="Hyperlocal AQI Telemetry Dashboard" className="flex flex-col gap-6 fade-in">
      {/* Top Hero KPI Banner */}
      <div className="vayunexa-card p-6 relative overflow-hidden">
        <div
          className="absolute -right-20 -top-20 w-72 h-72 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ backgroundColor: aqiColor }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-700">
                Selected Hyperlocal Sector
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span className="text-xs text-[#123B32] font-semibold">{currentZone.zoneName}</span>
            </div>

            <div className="flex items-baseline gap-4 mt-2">
              <h1 className="text-5xl font-black tracking-tight" style={{ color: aqiColor }}>
                {currentZone.aqi}
              </h1>
              <div>
                <span className="text-lg font-bold text-[#123B32] block leading-snug">
                  {aqiCategory}
                </span>
                <span className="text-xs text-slate-600">
                  Dominant Pollutant:{' '}
                  <strong className="text-[#123B32]">{currentZone.dominantPollutant}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Meteorological & Inversion Risk Indicator */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-4 min-w-[200px]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-600 font-semibold">Boundary Layer</span>
                <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                  MET
                </span>
              </div>
              <div className="text-base font-bold text-[#123B32] mt-1">
                {currentZone.temperatureC}°C{' '}
                <span className="text-xs text-slate-500 font-normal">
                  / {currentZone.humidityPercent}% RH
                </span>
              </div>
              <div className="text-xs text-slate-600 mt-1">
                Wind: <strong className="text-[#123B32]">{currentZone.windSpeedKmh} km/h</strong>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 min-w-[230px] border transition-all ${
                inversionStatus.isInversion
                  ? 'bg-amber-50 border-amber-300 text-amber-950'
                  : 'bg-emerald-50 border-emerald-300 text-emerald-950'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">Inversion Risk</span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    inversionStatus.isInversion
                      ? 'bg-[#F59E0B] text-white'
                      : 'bg-[#10B981] text-white'
                  }`}
                >
                  {inversionStatus.isInversion ? 'ALERT' : 'CLEAR'}
                </span>
              </div>
              <div className="text-sm font-black mt-1 capitalize">{inversionStatus.severity} Risk</div>
              <p className="text-[11px] text-slate-700 mt-1 leading-snug line-clamp-2">
                {inversionStatus.rationale}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Simulation Controls */}
        <div className="mt-6 pt-4 border-t border-[#123B32]/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-600 font-semibold">Telemetry Simulation Engine:</span>
            <button
              type="button"
              onClick={simulateSmogSpike}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-red-50 border border-red-300 text-red-800 hover:bg-red-100 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Simulate Winter Smog Spike (+45 AQI)
            </button>
            <button
              type="button"
              onClick={simulateCleanDispersion}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              Simulate Solar Wind Cleansing (-50 AQI)
            </button>
          </div>
          <span className="text-[11px] text-slate-500">
            Updated: {new Date(currentZone.lastUpdated).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Grid: SVG Heatmap (Left) & Pollutant Sparklines (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <SmogHeatmap zones={zones} selectedZoneId={selectedZoneId} onSelectZone={setSelectedZoneId} />

        {/* Pollutant Sparklines Panel */}
        <div className="lg:col-span-5 vayunexa-card p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#123B32]">Pollutant Trend Sparklines</h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Multi-parameter gas and particle telemetry ({currentZone.zoneName})
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {pollutantBreakdown.map((pollutant) => {
              const isHigh = pollutant.status === 'Hazardous' || pollutant.status === 'Critical';
              const isWarn = pollutant.status === 'Unhealthy' || pollutant.status === 'Moderate';
              return (
                <div
                  key={pollutant.type}
                  className="bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-[90px]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-[#123B32]">{pollutant.type}</span>
                      <span className="text-[10px] text-slate-500">({pollutant.unit})</span>
                    </div>
                    <div className="text-xs font-semibold text-slate-700 mt-0.5">
                      {pollutant.current}{' '}
                      <span className="text-[10px] text-slate-500">/ max {pollutant.threshold}</span>
                    </div>
                  </div>

                  <div className="flex-1 flex justify-center">
                    <Sparkline
                      values={pollutant.history}
                      color={pollutant.current > pollutant.threshold ? '#EF4444' : '#10B981'}
                      width={130}
                      height={32}
                      label={`${pollutant.type} 7-hour trend`}
                    />
                  </div>

                  <div className="text-right min-w-[76px]">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        isHigh
                          ? 'bg-red-50 text-red-800 border-red-300'
                          : isWarn
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      {pollutant.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-[11px] text-slate-700 bg-sky-50/70 rounded-xl p-3 border border-sky-200">
            <strong className="text-[#123B32]">Atmospheric Insight:</strong> Secondary PM2.5 formation
            surges when ambient humidity exceeds 75% in the presence of vehicle-emitted NO2 and sulfur precursors.
          </div>
        </div>
      </div>

      {/* Municipal Zone Selector Cards */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-bold text-[#123B32]">Monitored Urban Sectors ({zones.length})</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {zones.map((zone) => (
            <ZoneCard
              key={zone.zoneId}
              zone={zone}
              isSelected={zone.zoneId === selectedZoneId}
              onSelect={setSelectedZoneId}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
