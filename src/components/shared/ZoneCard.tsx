// ============================================================
// src/components/shared/ZoneCard.tsx
// Memoized urban zone status card with AQI badge & inversion indicators
// ============================================================

import { memo } from 'react';
import type { UrbanZone } from '@/types';
import { getAQIColor } from '@/lib/aqiCompute';

interface ZoneCardProps {
  zone: UrbanZone;
  isSelected: boolean;
  onSelect: (zoneId: string) => void;
}

export const ZoneCard = memo(function ZoneCard({
  zone,
  isSelected,
  onSelect,
}: ZoneCardProps) {
  const aqiColor = getAQIColor(zone.aqi);

  return (
    <div
      role="article"
      aria-label={`${zone.zoneName} air quality status`}
      className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all bg-white ${
        isSelected
          ? 'border-[#10B981] ring-2 ring-[#10B981]/25 shadow-lg shadow-emerald-950/10'
          : 'border-[#123B32]/10 hover:border-[#123B32]/30 shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-[#123B32] text-sm leading-snug">{zone.zoneName}</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Primary: <span className="text-[#123B32] font-semibold">{zone.dominantPollutant}</span>
          </p>
        </div>
        <div
          className="px-2.5 py-1 rounded-xl text-xs font-extrabold text-[#123B32] flex items-center gap-1.5 shrink-0"
          style={{ backgroundColor: `${aqiColor}18`, borderColor: aqiColor, borderWidth: '1px' }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: aqiColor }} aria-hidden="true" />
          <span>AQI {zone.aqi}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs py-2 px-3 bg-[#F7FAF8] rounded-xl border border-[#123B32]/10">
        <div>
          <div className="text-slate-500 text-[10px] uppercase font-medium">PM2.5</div>
          <div className="font-bold text-[#123B32]">{zone.pm25} µg</div>
        </div>
        <div>
          <div className="text-slate-500 text-[10px] uppercase font-medium">Wind</div>
          <div className="font-bold text-[#123B32]">{zone.windSpeedKmh} km/h</div>
        </div>
        <div>
          <div className="text-slate-500 text-[10px] uppercase font-medium">Temp</div>
          <div className="font-bold text-[#123B32]">{zone.temperatureC}°C</div>
        </div>
      </div>

      {zone.inversionRisk && (
        <div className="flex items-center gap-1.5 text-xs text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-300">
          <span aria-hidden="true" className="font-bold text-[#F59E0B]">▲</span>
          <span className="font-medium">Atmospheric Inversion Trap</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => onSelect(zone.zoneId)}
        aria-pressed={isSelected}
        className={`w-full py-2 rounded-xl text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
          isSelected
            ? 'bg-[#123B32] text-white shadow-sm'
            : 'bg-[#F7FAF8] text-[#123B32] border border-[#123B32]/15 hover:bg-emerald-50'
        }`}
      >
        {isSelected ? 'Active Telemetry' : 'Switch Telemetry'}
      </button>
    </div>
  );
});
