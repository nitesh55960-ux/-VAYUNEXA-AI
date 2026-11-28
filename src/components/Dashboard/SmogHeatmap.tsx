// ============================================================
// src/components/Dashboard/SmogHeatmap.tsx
// Pure SVG Spatial Smog Heatmap with WCAG SC 1.1.1 Twin Representation
// ============================================================

import { memo } from 'react';
import type { UrbanZone } from '@/types';
import { getAQIColor } from '@/lib/aqiCompute';

interface SmogHeatmapProps {
  zones: UrbanZone[];
  selectedZoneId: string;
  onSelectZone: (zoneId: string) => void;
}

const NODE_COORDINATES = [
  { cx: 300, cy: 160 }, // Central
  { cx: 160, cy: 75 },  // North Industrial
  { cx: 450, cy: 90 },  // Residential
  { cx: 460, cy: 235 }, // Riverside
  { cx: 170, cy: 230 }, // Transit Hub
];

export const SmogHeatmap = memo(function SmogHeatmap({
  zones,
  selectedZoneId,
  onSelectZone,
}: SmogHeatmapProps) {
  return (
    <div className="lg:col-span-7 vayunexa-card p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-[#123B32]">Urban Smog Heatmap & Dispersion Grid</h2>
        <p className="text-xs text-slate-600 mt-0.5">
          Real-time spatial visualization across municipal telemetry monitoring nodes
        </p>
      </div>

      {/* WCAG SC 1.1.1 Twin Representation Rule: Textual equivalent */}
      <ul className="sr-only" aria-label="Urban air quality heatmap description">
        {zones.map((zone) => (
          <li key={zone.zoneId}>
            Sector {zone.zoneName}: AQI is {zone.aqi}, Category {zone.category},
            PM2.5 is {zone.pm25} micrograms per cubic meter,
            dominant pollutant is {zone.dominantPollutant},
            inversion risk is {zone.inversionRisk ? 'Active hazard' : 'Normal atmospheric mixing'}.
          </li>
        ))}
      </ul>

      {/* Native SVG Heatmap Canvas (Deep Forest Green spatial radar) */}
      <div className="w-full bg-[#123B32] rounded-2xl border border-emerald-900/40 p-4 overflow-hidden relative shadow-inner">
        <svg
          viewBox="0 0 600 320"
          aria-hidden="true"
          role="presentation"
          className="w-full h-auto max-h-[340px]"
        >
          <defs>
            <linearGradient id="smogGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0D2C25" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#123B32" stopOpacity="1" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="600" height="320" fill="url(#smogGrad)" rx="12" />
          {[60, 120, 180, 240].map((y) => (
            <line key={`grid-h-${y}`} x1="20" y1={y} x2="580" y2={y} stroke="#23574B" strokeWidth="0.7" strokeDasharray="3 3" />
          ))}
          {[120, 240, 360, 480].map((x) => (
            <line key={`grid-v-${x}`} x1={x} y1="20" x2={x} y2="300" stroke="#23574B" strokeWidth="0.7" strokeDasharray="3 3" />
          ))}

          {/* Wind Vectors */}
          <g stroke="#38BDF8" strokeWidth="1.2" opacity="0.45">
            <path d="M 50 40 Q 150 20 250 50 T 450 40" fill="none" strokeDasharray="4 4" />
            <path d="M 100 160 Q 250 140 380 170 T 550 150" fill="none" strokeDasharray="4 4" />
            <path d="M 80 270 Q 220 250 360 280 T 520 260" fill="none" strokeDasharray="4 4" />
          </g>

          {/* Zone Nodes */}
          {zones.map((zone, idx) => {
            const pos = NODE_COORDINATES[idx] || { cx: 200 + idx * 60, cy: 150 };
            const color = getAQIColor(zone.aqi);
            const isSelected = zone.zoneId === selectedZoneId;

            return (
              <g key={zone.zoneId} className="cursor-pointer" onClick={() => onSelectZone(zone.zoneId)}>
                {zone.aqi > 200 && (
                  <circle cx={pos.cx} cy={pos.cy} r="34" fill="none" stroke={color} strokeWidth="1.5" opacity="0.35" className="animate-ping" />
                )}
                {isSelected && (
                  <circle cx={pos.cx} cy={pos.cy} r="30" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="4 2" />
                )}
                <circle cx={pos.cx} cy={pos.cy} r="22" fill="#0B241E" stroke={color} strokeWidth="3.5" />
                <text x={pos.cx} y={pos.cy + 4} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">
                  {zone.aqi}
                </text>
                <text x={pos.cx} y={pos.cy + 36} textAnchor="middle" fill="#E2F1EC" fontSize="11" fontWeight="600">
                  {zone.zoneName.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 pt-2 border-t border-[#123B32]/10">
        <span className="font-semibold text-[#123B32]">EPA Breakpoints:</span>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 text-emerald-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" /> Good (0-50)
          </span>
          <span className="flex items-center gap-1 text-amber-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" /> Moderate (51-100)
          </span>
          <span className="flex items-center gap-1 text-orange-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Unhealthy (101-200)
          </span>
          <span className="flex items-center gap-1 text-purple-700 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> Severe (201+)
          </span>
        </div>
      </div>
    </div>
  );
});
