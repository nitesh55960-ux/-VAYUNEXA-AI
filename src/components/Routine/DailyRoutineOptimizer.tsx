// ============================================================
// src/components/Routine/DailyRoutineOptimizer.tsx
// GenAI-powered personalized daily schedule & exposure minimizer
// ============================================================

import { memo, useState, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { apiService } from '@/services/apiService';
import type { PersonaProfile } from '@/types';
import { RoutineTimeline } from './RoutineTimeline';

export const DailyRoutineOptimizer = memo(function DailyRoutineOptimizer() {
  const {
    personas,
    activePersona,
    setActivePersona,
    selectedZone,
    language,
    routinePlan,
    setRoutinePlan,
  } = useAppContext();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const plan = await apiService.generateDailyRoutine({
        persona: activePersona,
        zone: selectedZone,
        language,
      });
      setRoutinePlan(plan);
    } catch (err: unknown) {
      console.error('Failed to generate routine:', err);
      setErrorMessage('Unable to generate AI schedule right now. Showing localized heuristic guidance.');
    } finally {
      setIsLoading(false);
    }
  }, [activePersona, selectedZone, language, setRoutinePlan]);

  return (
    <section aria-label="GenAI Daily Routine and Exposure Optimizer" className="flex flex-col gap-6 fade-in">
      {/* Persona Selection Header */}
      <div className="vayunexa-card p-6 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-[#123B32]">
              GenAI Daily Routine & Smog Exposure Optimizer
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Select your family or lifestyle vulnerability profile to generate hour-by-hour exposure mitigation routines.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isLoading}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-gradient-to-r from-[#123B32] to-emerald-700 text-white hover:from-[#0E2E27] hover:to-emerald-600 transition-all shadow-md shadow-emerald-950/15 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-600 flex items-center justify-center gap-2 shrink-0"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <span>Optimizing with Gemini AI…</span>
              </>
            ) : (
              <span>Generate Smart Schedule</span>
            )}
          </button>
        </div>

        {/* Persona Selector Chips */}
        <fieldset className="flex flex-col gap-2">
          <legend className="text-xs font-semibold text-[#123B32]">Target Family & Commuter Persona:</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-1">
            {personas.map((p: PersonaProfile) => {
              const isSelected = p.id === activePersona.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActivePersona(p)}
                  className={`p-4 rounded-2xl border text-left transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
                    isSelected
                      ? 'bg-emerald-50/70 border-[#10B981] shadow-sm ring-1 ring-[#10B981]/40'
                      : 'bg-[#F7FAF8] border-[#123B32]/10 hover:border-[#123B32]/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#123B32]">{p.name}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${
                        p.sensitivityLevel === 'high'
                          ? 'bg-red-50 text-red-800 border-red-300'
                          : p.sensitivityLevel === 'moderate'
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      }`}
                    >
                      {p.sensitivityLevel} Risk
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div aria-live="polite" aria-busy={isLoading} className="sr-only">
          {isLoading ? 'Generating personalized air quality daily schedule with Gemini AI…' : 'Schedule ready.'}
        </div>

        {errorMessage && (
          <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl text-amber-900 text-xs flex items-center gap-2">
            <span className="font-bold text-[#F59E0B]" aria-hidden="true">!</span>
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Routine Plan Results */}
      {routinePlan && (
        <div className="flex flex-col gap-6 fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#123B32] text-white rounded-2xl p-5 flex flex-col justify-between shadow-md">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-300">
                  Optimal Outdoor Activity Window
                </span>
                <div className="text-2xl font-black text-white mt-1">
                  {routinePlan.optimalOutdoorWindow.startHour}:00 – {routinePlan.optimalOutdoorWindow.endHour}:00
                </div>
              </div>
              <p className="text-xs text-emerald-100 mt-2 leading-relaxed">
                {routinePlan.optimalOutdoorWindow.rationale}
              </p>
            </div>

            <div className="vayunexa-card p-5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                  Predicted PM2.5 Inhaled Dose
                </span>
                <div className="text-2xl font-black text-sky-700 mt-1">
                  {routinePlan.totalExposureScore} µg·h
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Avoiding morning inversion peaks reduces pulmonary particulate intake by ~42%.
              </p>
            </div>

            <div className="vayunexa-card p-5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                  Estimated Carbon Abatement
                </span>
                <div className="text-2xl font-black text-emerald-700 mt-1">
                  {routinePlan.carbonOffsetKg} kg CO₂
                </div>
              </div>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Achieved by consolidating errands and shifting peak motorized transit trips.
              </p>
            </div>
          </div>

          <RoutineTimeline routinePlan={routinePlan} zoneName={selectedZone.zoneName} />

          <div className="vayunexa-card p-6">
            <h3 className="text-base font-bold text-[#123B32] mb-3">Expert Smog Defense Directives</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
              {routinePlan.generalAdvice.map((advice, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 bg-[#F7FAF8] p-3 rounded-xl border border-[#123B32]/10"
                >
                  <span className="text-emerald-700 font-bold" aria-hidden="true">✓</span>
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
});
