// ============================================================
// src/components/Community/CommunityHub.tsx
// Neighborhood collective pledges, live emission offsets, and multilingual advisories
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { calculateCommunityOffset } from '@/lib/aqiCompute';
import { apiService } from '@/services/apiService';
import { TRANSLATIONS } from '@/lib/constants';
import { PledgeCard } from './PledgeCard';

export const CommunityHub = memo(function CommunityHub() {
  const {
    pledges,
    togglePledge,
    alerts,
    dismissAlert,
    selectedZone,
    language,
  } = useAppContext();

  const [aiAdvisory, setAiAdvisory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const collectiveMetrics = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of pledges) {
      counts[p.category] = p.currentParticipants;
    }
    return calculateCommunityOffset(counts);
  }, [pledges]);

  const handleGenerateAdvisory = useCallback(async () => {
    setIsGenerating(true);
    try {
      const advisory = await apiService.generateEmergencyAdvisory(selectedZone, language);
      setAiAdvisory(advisory);
    } catch {
      setAiAdvisory(
        `URGENT NOTICE for ${selectedZone.zoneName}: AQI is ${selectedZone.aqi}. Please activate indoor filtration, seal doors, and assist vulnerable neighbors.`
      );
    } finally {
      setIsGenerating(false);
    }
  }, [selectedZone, language]);

  return (
    <section aria-label="Community Action and Collective Impact Hub" className="flex flex-col gap-6 fade-in">
      {/* Top Collective Impact KPI Banner */}
      <div className="bg-[#123B32] text-white rounded-3xl p-6 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-emerald-300">
            Collective Neighborhood Resilience Impact
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            Community Smog Abatement Dashboard
          </h2>
          <p className="text-xs text-emerald-100/85 mt-1 max-w-xl leading-relaxed">
            When neighbors coordinate emission curbs—eliminating backyard burning, coordinating carpools, and wet-sweeping streets—local PM2.5 levels decrease by up to 28%.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-[#0C2A23] border border-emerald-400/30 rounded-2xl p-4 text-center min-w-[140px]">
            <span className="text-[10px] text-emerald-200 uppercase font-bold">CO₂ Prevented</span>
            <div className="text-3xl font-black text-[#10B981] mt-1">
              {collectiveMetrics.totalCo2Kg} <span className="text-xs text-emerald-200">kg</span>
            </div>
          </div>

          <div className="bg-[#0C2A23] border border-sky-400/30 rounded-2xl p-4 text-center min-w-[140px]">
            <span className="text-[10px] text-sky-200 uppercase font-bold">PM2.5 Averted</span>
            <div className="text-3xl font-black text-[#38BDF8] mt-1">
              {collectiveMetrics.totalPm25Grams} <span className="text-xs text-sky-200">g</span>
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Smog Hazard Advisories & AI Generator */}
      <div className="vayunexa-card p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-[#123B32]">
              Multilingual Emergency Smog Advisories
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Live automated broadcast generation for neighborhood associations and school boards.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerateAdvisory}
            disabled={isGenerating}
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-[#123B32] text-white hover:bg-emerald-800 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
          >
            {isGenerating ? 'Synthesizing Broadcast…' : 'Generate Localized Advisory'}
          </button>
        </div>

        {aiAdvisory && (
          <div
            role="region"
            aria-label="Generated community advisory"
            className={`p-4 bg-[#F7FAF8] border border-emerald-300 rounded-2xl text-[#123B32] text-sm leading-relaxed ${
              language === 'ar' ? 'font-arabic text-right' : ''
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span>Official Air Resilience Broadcast ({language.toUpperCase()}):</span>
            </div>
            <p>{aiAdvisory}</p>
          </div>
        )}

        {/* Community AQI Alert Banners */}
        <div className="flex flex-col gap-3">
          {alerts.map((alert) => {
            const isEmergency = alert.severity === 'emergency';
            return (
              <div
                key={alert.id}
                role="alert"
                aria-live="assertive"
                className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isEmergency
                    ? 'bg-red-50/70 border-red-200 text-red-950'
                    : 'bg-amber-50/70 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 ${
                      isEmergency ? 'bg-[#EF4444] text-white' : 'bg-[#F59E0B] text-white'
                    }`}
                    aria-hidden="true"
                  >
                    !
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-[#123B32]/15 text-[#123B32]">
                        {alert.zone}
                      </span>
                      <h4 className="font-bold text-sm text-[#123B32]">{alert.headline}</h4>
                    </div>
                    <p className="text-xs text-slate-700 mt-1">{alert.instructions}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => dismissAlert(alert.id)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white border border-[#123B32]/15 hover:bg-slate-50 text-[#123B32] self-end sm:self-center focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  Acknowledge
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Community Action Pledges Grid */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#123B32]">Neighborhood Emission Reduction Pledges</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Join collective community pacts to eliminate localized winter pollution hotspots.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pledges.map((pledge) => (
            <PledgeCard
              key={pledge.id}
              pledge={pledge}
              onToggle={togglePledge}
              pledgedLabel={t.pledged || 'Pledged Active'}
              pledgeNowLabel={t.pledgeNow || 'Take the Pledge'}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
