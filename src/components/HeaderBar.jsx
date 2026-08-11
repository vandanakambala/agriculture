import React from 'react';
import { Activity, MapPin, Globe, Eye, Code, Wifi } from 'lucide-react';

export default function HeaderBar({
  fieldId,
  locationName,
  fieldStatus,
  viewMode,
  setViewMode,
  language,
  setLanguage,
  lastUpdated
}) {
  return (
    <header className="h-16 bg-[#121614] border-b border-[#242C28] px-4 md:px-6 flex items-center justify-between z-30 flex-shrink-0 select-none">
      {/* Field Meta Telemetry */}
      <div className="flex items-center gap-3 md:gap-6">
        <div className="flex items-center gap-2">
          <div className="px-2.5 py-1 rounded bg-[#171B19] border border-[#00F0FF]/30 text-[#00F0FF] font-mono text-xs font-bold tracking-wider flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
            FIELD ID: <span className="text-[#F4F4F0]">{fieldId || 'FX-001'}</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#8A9A90] font-mono">
          <MapPin className="w-3.5 h-3.5 text-[#00F0FF]" />
          <span className="text-[#F4F4F0] font-medium">{locationName || 'Vijayawada, AP'}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-[#8A9A90] hidden md:inline">STATUS:</span>
          <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold tracking-wide uppercase flex items-center gap-1.5 border ${
            fieldStatus === 'ATTENTION REQUIRED'
              ? 'bg-[#FFB703]/10 text-[#FFB703] border-[#FFB703]/40 glow-amber'
              : 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/40 glow-green'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${fieldStatus === 'ATTENTION REQUIRED' ? 'bg-[#FFB703] animate-ping' : 'bg-[#10B981]'}`}></span>
            {fieldStatus}
          </span>
        </div>
      </div>

      {/* Live Signals & Controls */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Live Signals Pill */}
        <div className="hidden lg:flex items-center gap-3 px-3 py-1 rounded-full bg-[#171B19] border border-[#242C28] text-[10px] font-mono text-[#8A9A90]">
          <span className="flex items-center gap-1 text-[#10B981]">
            <Wifi className="w-3 h-3" /> SIGNALS ONLINE
          </span>
          <span className="text-[#242C28]">|</span>
          <span className="text-[#00F0FF]">WEATHER SYNCED</span>
          <span className="text-[#242C28]">|</span>
          <span className="text-[#FFB703]">AI READY</span>
          <span className="text-[#242C28]">|</span>
          <span className="text-[#F4F4F0]/60">{lastUpdated || 'UPDATED JUST NOW'}</span>
        </div>

        {/* View Mode Toggle: FARMER VIEW vs TECH VIEW */}
        <div className="bg-[#171B19] p-0.5 rounded-lg border border-[#242C28] flex items-center">
          <button
            onClick={() => setViewMode('FARMER')}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              viewMode === 'FARMER'
                ? 'bg-[#00F0FF] text-[#0B0D0C] shadow-sm font-bold'
                : 'text-[#8A9A90] hover:text-[#F4F4F0]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            FARMER VIEW
          </button>
          <button
            onClick={() => setViewMode('TECH')}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all duration-150 flex items-center gap-1.5 ${
              viewMode === 'TECH'
                ? 'bg-[#00F0FF] text-[#0B0D0C] shadow-sm font-bold'
                : 'text-[#8A9A90] hover:text-[#F4F4F0]'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            TECH VIEW
          </button>
        </div>

        {/* Language Selector */}
        <div className="bg-[#171B19] p-0.5 rounded-lg border border-[#242C28] flex items-center">
          <button
            onClick={() => setLanguage('EN')}
            className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold transition-all ${
              language === 'EN'
                ? 'bg-[#FFB703] text-[#0B0D0C]'
                : 'text-[#8A9A90] hover:text-[#F4F4F0]'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('TE')}
            className={`px-2.5 py-1 rounded-md text-xs font-sans font-bold transition-all ${
              language === 'TE'
                ? 'bg-[#FFB703] text-[#0B0D0C]'
                : 'text-[#8A9A90] hover:text-[#F4F4F0]'
            }`}
          >
            తెలుగు
          </button>
        </div>
      </div>
    </header>
  );
}
