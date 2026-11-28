// ============================================================
// src/components/shared/AlertBanner.tsx
// Assertive emergency smog notification banner (WCAG role="alert")
// ============================================================

import { memo } from 'react';
import type { CommunityAlert } from '@/types';

interface AlertBannerProps {
  alerts: CommunityAlert[];
  onDismiss: (id: string) => void;
}

export const AlertBanner = memo(function AlertBanner({
  alerts,
  onDismiss,
}: AlertBannerProps) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="false"
      className="fixed top-20 right-4 left-4 md:left-auto md:w-96 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {alerts.slice(0, 2).map((alert) => {
        const isEmergency = alert.severity === 'emergency';
        return (
          <div
            key={alert.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-xl backdrop-blur-md transition-all ${
              isEmergency
                ? 'bg-red-50/95 border-red-300 text-red-950'
                : 'bg-amber-50/95 border-amber-300 text-amber-950'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 ${
                    isEmergency ? 'bg-[#EF4444] text-white' : 'bg-[#F59E0B] text-white'
                  }`}
                  aria-hidden="true"
                >
                  !
                </span>
                <div>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      isEmergency
                        ? 'bg-red-100 text-red-800 border-red-300'
                        : 'bg-amber-100 text-amber-900 border-amber-300'
                    }`}
                  >
                    {alert.zone}
                  </span>
                  <h4 className="font-bold text-sm text-[#123B32] mt-1 leading-snug">
                    {alert.headline}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(alert.id)}
                aria-label={`Dismiss alert for ${alert.zone}`}
                className="text-slate-500 hover:text-[#123B32] p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-slate-700 mt-2 leading-relaxed">
              {alert.instructions}
            </p>
          </div>
        );
      })}
    </div>
  );
});
