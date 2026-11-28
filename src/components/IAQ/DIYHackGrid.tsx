// ============================================================
// src/components/IAQ/DIYHackGrid.tsx
// Low-Cost & DIY Indoor Air Purification Hack Cards
// ============================================================

import { memo } from 'react';
import { DIY_HACKS } from '@/lib/constants';

export const DIYHackGrid = memo(function DIYHackGrid() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-[#123B32]">Low-Cost & DIY Indoor Air Purification Hacks</h3>
        <p className="text-xs text-slate-600 mt-0.5">
          Peer-reviewed open-source solutions proven to deliver high CADR at minimal household expense.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DIY_HACKS.map((hack) => (
          <div
            key={hack.id}
            className="vayunexa-card p-5 flex flex-col justify-between gap-3 hover:border-emerald-500/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-[#123B32] text-sm">{hack.title}</h4>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 shrink-0">
                  {hack.costRating}
                </span>
              </div>
              <div className="text-xs text-emerald-700 font-semibold mt-1">
                Clean Air Output: {hack.cadrDelivery}
              </div>
              <div className="text-xs text-slate-700 mt-2">
                <strong className="text-[#123B32]">Materials:</strong> {hack.materials}
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{hack.instructions}</p>
            </div>

            <div className="pt-3 border-t border-[#123B32]/10 text-[11px] text-sky-800 font-semibold">
              Impact: {hack.efficiencyBonus}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});
