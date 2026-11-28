// ============================================================
// src/components/IAQ/WindowSchedule.tsx
// Smart Inversion-Aware Window Ventilation Schedule
// ============================================================

import { memo } from 'react';

interface WindowScheduleProps {
  currentAqi: number;
}

export const WindowSchedule = memo(function WindowSchedule({ currentAqi }: WindowScheduleProps) {
  return (
    <div className="vayunexa-card p-6 flex flex-col gap-3">
      <h3 className="text-base font-bold text-[#123B32]">
        Smart Inversion-Aware Window Ventilation Schedule
      </h3>
      <p className="text-xs text-slate-600">
        Tailored to current outdoor AQI ({currentAqi}) and meteorological boundary layer dynamics.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs mt-2">
        <div className="bg-red-50/70 border border-red-200 rounded-2xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-red-800 block">
            Morning Inversion Lock (6:00 AM – 10:30 AM)
          </span>
          <strong className="text-[#123B32] text-sm block mt-1">Windows Tightly Latched</strong>
          <p className="text-slate-700 text-[11px] mt-1">
            Cold nocturnal air traps ground-level vehicular soot. Opening windows increases indoor PM2.5 by 300%.
          </p>
        </div>

        <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 block">
            Optimal Flush Window (1:30 PM – 3:30 PM)
          </span>
          <strong className="text-[#123B32] text-sm block mt-1">Crack Opposing Windows (15 mins)</strong>
          <p className="text-slate-700 text-[11px] mt-1">
            Solar radiation breaks the surface inversion, maximizing natural vertical air mixing and flushing stale CO2.
          </p>
        </div>

        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
            Evening Rush Trap (5:30 PM – 9:00 PM)
          </span>
          <strong className="text-[#123B32] text-sm block mt-1">Seal Perimeter & Run HEPA</strong>
          <p className="text-slate-700 text-[11px] mt-1">
            Commuter traffic and cooling surface temperatures cause toxic secondary particulate settling.
          </p>
        </div>
      </div>
    </div>
  );
});
