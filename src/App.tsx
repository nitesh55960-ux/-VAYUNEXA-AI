// ============================================================
// src/App.tsx
// Thin AppShell Router and Layout Orchestrator for Vayunexa AI
// Per ARCHITECTURE_PATTERNS.md §2.1 & ACCESSIBILITY.md §2
// ============================================================

import { memo } from 'react';
import { AppContextProvider, useAppContext } from '@/context/AppContext';
import { AccessibilityMode, TabId } from '@/types';
import { Header } from '@/components/Navigation/Header';
import { AlertBanner } from '@/components/shared/AlertBanner';
import { AirTelemetryDashboard } from '@/components/Dashboard/AirTelemetryDashboard';
import { DailyRoutineOptimizer } from '@/components/Routine/DailyRoutineOptimizer';
import { TransitPlanner } from '@/components/Transit/TransitPlanner';
import { IAQCenter } from '@/components/IAQ/IAQCenter';
import { CommunityHub } from '@/components/Community/CommunityHub';

const AppShell = memo(function AppShell() {
  const { activeTab, alerts, dismissAlert, accessibilityMode } = useAppContext();

  const accessibilityClasses = [
    accessibilityMode === AccessibilityMode.HighContrast ? 'contrast-125' : '',
    accessibilityMode === AccessibilityMode.ReducedMotion ? 'reduced-motion' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={`min-h-screen bg-[#F7FAF8] text-[#123B32] flex flex-col justify-between ${accessibilityClasses}`}
    >
      {/* 1. Header with Tab Navigation */}
      <Header />

      {/* 2. Global Alert Banner Overlay */}
      <AlertBanner alerts={alerts} onDismiss={dismissAlert} />

      {/* 3. Primary Semantic Landmark Viewport */}
      <main
        id="main-content"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        tabIndex={-1}
        className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1 focus:outline-none"
      >
        {activeTab === TabId.Dashboard && <AirTelemetryDashboard />}
        {activeTab === TabId.Routine && <DailyRoutineOptimizer />}
        {activeTab === TabId.Transit && <TransitPlanner />}
        {activeTab === TabId.IAQ && <IAQCenter />}
        {activeTab === TabId.Community && <CommunityHub />}
      </main>

      {/* 4. Footer Landmark */}
      <footer
        aria-label="Application footer"
        className="border-t border-[#123B32]/10 bg-white/90 py-6 text-xs text-slate-600"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <span className="font-bold text-[#123B32]">Vayunexa AI</span>
            <span aria-hidden="true" className="text-emerald-600">•</span>
            <span>Intelligent Air Quality. Healthier Living.</span>
            <span aria-hidden="true" className="text-emerald-600">•</span>
            <span>WCAG 2.2 Level AA</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-slate-600">
            <span>EPA Breakpoints Standardized</span>
            <span aria-hidden="true">•</span>
            <span>Server-side Gemini 3.1 Flash Lite</span>
            <span aria-hidden="true">•</span>
            <span>Zero-Trust Architecture</span>
          </div>
        </div>
      </footer>
    </div>
  );
});

export default function App() {
  return (
    <AppContextProvider>
      <AppShell />
    </AppContextProvider>
  );
}
