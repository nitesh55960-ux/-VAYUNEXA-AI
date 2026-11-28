// ============================================================
// src/components/Transit/TransitComparisonTable.tsx
// Multi-modal transit comparison table with health risk indicators
// ============================================================

import { memo } from 'react';
import type { TransitRouteComparison } from '@/types';

interface TransitComparisonTableProps {
  modalComparisons: TransitRouteComparison[];
}

export const TransitComparisonTable = memo(function TransitComparisonTable({
  modalComparisons,
}: TransitComparisonTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs text-slate-700 border-collapse">
        <caption className="sr-only">
          Comparison of transit modes by duration, PM2.5 exposure dose, carbon emissions, and health risk
        </caption>
        <thead>
          <tr className="border-b border-[#123B32]/15 text-slate-600 uppercase text-[10px] tracking-wider bg-[#F7FAF8]">
            <th scope="col" className="py-3 px-3">Transit Mode</th>
            <th scope="col" className="py-3 px-3">Duration</th>
            <th scope="col" className="py-3 px-3">PM2.5 Inhaled Dose</th>
            <th scope="col" className="py-3 px-3">CO₂ Footprint</th>
            <th scope="col" className="py-3 px-3">Health Risk</th>
            <th scope="col" className="py-3 px-3">Clinical Advisory</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#123B32]/10">
          {modalComparisons.map((item) => (
            <tr
              key={item.mode}
              className={`hover:bg-[#F7FAF8] transition-colors ${
                item.isRecommended ? 'bg-emerald-50/70 font-semibold' : ''
              }`}
            >
              <td className="py-3.5 px-3 flex items-center gap-2">
                {item.isRecommended && (
                  <span
                    className="w-2 h-2 rounded-full bg-[#10B981] shrink-0"
                    title="Recommended Option"
                    aria-hidden="true"
                  />
                )}
                <span className="text-[#123B32] font-semibold">{item.modeLabel}</span>
              </td>
              <td className="py-3.5 px-3 whitespace-nowrap">{item.durationMinutes} mins</td>
              <td className="py-3.5 px-3 font-mono font-bold">
                <span
                  className={
                    item.pm25ExposureDoseUg > 40
                      ? 'text-red-700'
                      : item.pm25ExposureDoseUg > 20
                      ? 'text-amber-700'
                      : 'text-emerald-700'
                  }
                >
                  {item.pm25ExposureDoseUg} µg
                </span>
              </td>
              <td className="py-3.5 px-3 whitespace-nowrap">{item.co2EmissionsKg} kg</td>
              <td className="py-3.5 px-3">
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                    item.healthRiskRating === 'severe'
                      ? 'bg-red-50 text-red-800 border-red-300'
                      : item.healthRiskRating === 'moderate'
                      ? 'bg-amber-50 text-amber-800 border-amber-300'
                      : item.healthRiskRating === 'low'
                      ? 'bg-sky-50 text-sky-800 border-sky-300'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  }`}
                >
                  {item.healthRiskRating}
                </span>
              </td>
              <td className="py-3.5 px-3 text-slate-600 max-w-xs">{item.advisory}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
