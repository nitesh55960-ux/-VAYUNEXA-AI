// ============================================================
// src/components/Community/PledgeCard.tsx
// Community pledge card with participation progress bar
// ============================================================

import { memo } from 'react';
import type { CommunityPledge } from '@/types';

interface PledgeCardProps {
  pledge: CommunityPledge;
  onToggle: (id: string) => void;
  pledgedLabel: string;
  pledgeNowLabel: string;
}

export const PledgeCard = memo(function PledgeCard({
  pledge,
  onToggle,
  pledgedLabel,
  pledgeNowLabel,
}: PledgeCardProps) {
  const progress = Math.min(
    100,
    Math.round((pledge.currentParticipants / pledge.targetParticipants) * 100)
  );

  return (
    <div
      className={`vayunexa-card p-5 flex flex-col justify-between gap-4 transition-all ${
        pledge.userPledged
          ? 'border-[#10B981] ring-1 ring-[#10B981]/40'
          : 'border-[#123B32]/10'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h4 className="font-bold text-[#123B32] text-base leading-snug">{pledge.title}</h4>
          {pledge.userPledged && (
            <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-300 shrink-0">
              {pledgedLabel}
            </span>
          )}
        </div>

        <p className="text-xs text-slate-600 mt-2 leading-relaxed">{pledge.impactDescription}</p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-slate-600">
          <span>
            Participation: <strong className="text-[#123B32]">{pledge.currentParticipants}</strong> /{' '}
            {pledge.targetParticipants} households
          </span>
          <span className="font-bold text-emerald-700">{progress}%</span>
        </div>

        <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#123B32] to-[#10B981] transition-all duration-300"
            style={{ width: `${progress}%` }}
            role="progressbar"
            aria-valuenow={pledge.currentParticipants}
            aria-valuemin={0}
            aria-valuemax={pledge.targetParticipants}
            aria-label={`${pledge.title} progress`}
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#123B32]/10 mt-1">
          <span className="text-xs text-slate-600">
            Est. Relief:{' '}
            <strong className="text-[#123B32]">~{pledge.estimatedEmissionReductionKg} kg CO₂ / wk</strong>
          </span>

          <button
            type="button"
            onClick={() => onToggle(pledge.id)}
            aria-pressed={pledge.userPledged}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
              pledge.userPledged
                ? 'bg-[#F7FAF8] text-[#123B32] border border-[#123B32]/20 hover:bg-slate-100'
                : 'bg-[#123B32] text-white hover:bg-emerald-800 shadow-sm'
            }`}
          >
            {pledge.userPledged ? 'Cancel Pledge' : pledgeNowLabel}
          </button>
        </div>
      </div>
    </div>
  );
});
