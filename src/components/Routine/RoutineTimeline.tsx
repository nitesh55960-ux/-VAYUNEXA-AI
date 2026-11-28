// ============================================================
// src/components/Routine/RoutineTimeline.tsx
// Hour-by-hour exposure schedule timeline list
// ============================================================

import { memo } from 'react';
import type { DailyRoutinePlan } from '@/types';

interface RoutineTimelineProps {
  routinePlan: DailyRoutinePlan;
  zoneName: string;
}

export const RoutineTimeline = memo(function RoutineTimeline({
  routinePlan,
  zoneName,
}: RoutineTimelineProps) {
  return (
    <div className="vayunexa-card p-6 flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-[#123B32]">Hour-by-Hour Exposure & Routine Timeline</h3>
        <p className="text-xs text-slate-600 mt-0.5">
          Tailored for {routinePlan.persona} in {zoneName}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {routinePlan.hourlySchedule.map((slot) => {
          const isOutdoor = slot.recommendation === 'safe-outdoor';
          const isIndoorOnly = slot.recommendation === 'indoor-only';

          return (
            <div
              key={slot.hour}
              className={`p-4 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                isIndoorOnly
                  ? 'bg-red-50/70 border-red-200'
                  : isOutdoor
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-[#F7FAF8] border-[#123B32]/10'
              }`}
            >
              <div className="flex items-center gap-4 min-w-[150px]">
                <span className="text-base font-black text-[#123B32] font-mono">
                  {slot.timeLabel}
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border ${
                    isIndoorOnly
                      ? 'bg-red-100 text-red-800 border-red-300'
                      : isOutdoor
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-amber-100 text-amber-900 border-amber-300'
                  }`}
                >
                  {slot.recommendation.replace('-', ' ')}
                </span>
              </div>

              <div className="flex-1">
                <h4 className="font-bold text-[#123B32] text-sm">{slot.activity}</h4>
                <p className="text-xs text-slate-600 mt-0.5">{slot.healthImpactNotes}</p>
              </div>

              <div className="flex items-center gap-4 text-xs min-w-[170px] justify-end">
                <div className="text-right">
                  <div className="text-slate-500 text-[10px]">Predicted AQI</div>
                  <div className="font-bold text-[#123B32]">{slot.predictedAQI}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-500 text-[10px]">Inversion Risk</div>
                  <div
                    className={`font-bold capitalize ${
                      slot.inversionLikelihood === 'high' ? 'text-red-700' : 'text-emerald-700'
                    }`}
                  >
                    {slot.inversionLikelihood}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
