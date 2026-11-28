// ============================================================
// src/components/Navigation/Header.tsx
// Vayunexa AI header shell, live status, language selector, and accessible tablist
// ============================================================

import { memo } from 'react';
import { useAppContext } from '@/context/AppContext';
import { TabId, Language, AccessibilityMode } from '@/types';
import { TRANSLATIONS } from '@/lib/constants';
import { getAQIColor } from '@/lib/aqiCompute';

export const Header = memo(function Header() {
  const {
    activeTab,
    setActiveTab,
    selectedZone,
    language,
    setLanguage,
    accessibilityMode,
    setAccessibilityMode,
  } = useAppContext();

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const aqiColor = getAQIColor(selectedZone.aqi);

  const tabs = [
    { id: TabId.Dashboard, label: t.tabDashboard || 'Air Telemetry', icon: 'M3 12h3l3-7 4 14 3-7h5' },
    { id: TabId.Routine, label: t.tabRoutine || 'Routine Optimizer', icon: 'M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z' },
    { id: TabId.Transit, label: t.tabTransit || 'Low-Emission Transit', icon: 'M5 17h14M6 17V7a2 2 0 012-2h8a2 2 0 012 2v10M9 17v2m6-2v2M8 11h8' },
    { id: TabId.IAQ, label: t.tabIAQ || 'Indoor Air & Hacks', icon: 'M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z' },
    { id: TabId.Community, label: t.tabCommunity || 'Community Action', icon: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2m16-10a4 4 0 11-8 0 4 4 0 018 0zm6 10v-2a4 4 0 00-3-3.87' },
  ];

  return (
    <header
      aria-label="Vayunexa AI application header"
      className="sticky top-0 z-40 bg-[#123B32] text-white border-b border-emerald-900/60 shadow-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shadow-inner">
            <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
              <path
                d="M7 19c4.5-6.5 11-9.5 17-9.5-1.2 6.5-5.5 11.5-12 12.5-2.2.3-4-.8-5-3z"
                fill="#10B981"
              />
              <path
                d="M6 23c4-2.2 8.5-3 14.5-1.8"
                stroke="#38BDF8"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-white tracking-tight">
                {t.appTitle || 'Vayunexa AI'}
              </span>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" aria-hidden="true" />
                LIVE
              </span>
            </div>
            <p className="text-xs text-emerald-100/80 hidden sm:block">
              {t.appSubtitle || 'Intelligent Air Quality. Healthier Living.'}
            </p>
          </div>
        </div>

        {/* Selected Zone Quick Telemetry & Control Badges */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border bg-[#0C2A23]/90 text-xs"
            style={{ borderColor: `${aqiColor}80` }}
          >
            <span className="text-emerald-100/80">{selectedZone.zoneName}:</span>
            <span className="font-extrabold" style={{ color: aqiColor }}>
              AQI {selectedZone.aqi}
            </span>
          </div>

          {/* Language Selector */}
          <div className="flex items-center bg-[#0C2A23]/90 rounded-xl p-1 border border-emerald-400/20">
            <label htmlFor="language-select" className="sr-only">
              Select Language
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="bg-transparent text-xs text-white font-semibold px-2 py-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
            >
              <option value={Language.English} className="bg-[#123B32] text-white">English (EN)</option>
              <option value={Language.Hindi} className="bg-[#123B32] text-white">हिन्दी (HI)</option>
              <option value={Language.Arabic} className="bg-[#123B32] text-white">العربية (AR)</option>
              <option value={Language.Spanish} className="bg-[#123B32] text-white">Español (ES)</option>
            </select>
          </div>

          {/* Accessibility Mode Selector */}
          <div className="flex items-center bg-[#0C2A23]/90 rounded-xl p-1 border border-emerald-400/20">
            <label htmlFor="a11y-select" className="sr-only">
              Accessibility Mode
            </label>
            <select
              id="a11y-select"
              value={accessibilityMode}
              onChange={(e) => setAccessibilityMode(e.target.value as AccessibilityMode)}
              className="bg-transparent text-xs text-emerald-100 font-medium px-2 py-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
            >
              <option value={AccessibilityMode.Standard} className="bg-[#123B32] text-white">Default Mode</option>
              <option value={AccessibilityMode.HighContrast} className="bg-[#123B32] text-white">High Contrast</option>
              <option value={AccessibilityMode.ReducedMotion} className="bg-[#123B32] text-white">Reduced Motion</option>
              <option value={AccessibilityMode.ScreenReader} className="bg-[#123B32] text-white">Screen Reader</option>
            </select>
          </div>
        </div>
      </div>

      {/* Accessible Tab Strip */}
      <nav aria-label="Main application tabs" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div role="tablist" aria-label="Main navigation panels" className="flex gap-1 overflow-x-auto pb-0.5">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-inset ${
                  isActive
                    ? 'text-[#123B32] bg-[#F7FAF8] shadow-sm'
                    : 'text-emerald-100/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={tab.icon} />
                </svg>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
});
