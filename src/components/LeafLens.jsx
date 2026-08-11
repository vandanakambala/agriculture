import React, { useState } from 'react';
import { Target, Eye, ShieldAlert, Sparkles } from 'lucide-react';

export default function LeafLens({ crop, customImage }) {
  const [activeMarker, setActiveMarker] = useState(null);

  const displayImage = customImage || crop?.image;
  const markers = crop?.markers || [
    { id: 1, label: 'SPOT PATTERN', top: '35%', left: '48%', confidence: '94%' },
    { id: 2, label: 'TISSUE DAMAGE', top: '55%', left: '60%', confidence: '91%' },
    { id: 3, label: 'DISCOLORATION', top: '22%', left: '25%', confidence: '89%' }
  ];

  return (
    <div className="glass-panel p-4 md:p-5 rounded-xl border border-[#242C28] flex flex-col gap-4 font-mono select-none">
      {/* Header Telemetry */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-2.5">
        <span className="text-xs font-bold text-[#F4F4F0] tracking-wider flex items-center gap-2">
          <Eye className="w-4 h-4 text-[#00F0FF]" />
          LEAF LENS // SCIENTIFIC VISION SCAN
        </span>
        <span className="px-2 py-0.5 rounded bg-[#00F0FF]/10 border border-[#00F0FF]/40 text-[#00F0FF] text-[10px] font-bold tracking-widest glow-cyan">
          AI VISION: {crop?.confidence || 92}% CONFIDENCE
        </span>
      </div>

      {/* Main Image Frame Container */}
      <div className="relative w-full h-[280px] sm:h-[320px] rounded-xl overflow-hidden border border-[#00F0FF]/30 bg-[#0B0D0C] group">
        {/* Leaf Image */}
        <img
          src={displayImage}
          alt="Scanned Leaf"
          className="w-full h-full object-cover filter brightness-90 contrast-110"
        />

        {/* HUD Grid Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

        {/* Reticle Corner Brackets */}
        <div className="absolute inset-2 border border-[#00F0FF]/30 pointer-events-none corner-brackets" />

        {/* Laser Scan Line Sweep */}
        <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#00F0FF] to-transparent animate-scan-line shadow-[0_0_15px_#00F0FF] pointer-events-none" />

        {/* AI Overlay Markers / Target Reticles */}
        {markers.map((m) => {
          const isActive = activeMarker === m.id;
          return (
            <div
              key={m.id}
              style={{ top: m.top, left: m.left }}
              onClick={() => setActiveMarker(isActive ? null : m.id)}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group/marker"
            >
              {/* Target Pulse Pin */}
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-7 w-7 rounded-full bg-[#00F0FF] opacity-75"></span>
                <div className="w-6 h-6 rounded-full bg-[#171B19]/90 border-2 border-[#00F0FF] text-[#00F0FF] flex items-center justify-center glow-cyan shadow-lg">
                  <Target className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Marker Label Badge */}
              <div className={`absolute left-7 top-1/2 -translate-y-1/2 px-2 py-1 rounded bg-[#171B19]/95 border border-[#00F0FF]/50 text-[10px] text-[#F4F4F0] whitespace-nowrap shadow-xl flex items-center gap-1.5 transition-all ${
                isActive ? 'scale-105 border-[#00F0FF] glow-cyan' : 'opacity-80 group-hover/marker:opacity-100'
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" />
                <span className="font-bold">{m.label}</span>
                <span className="text-[#00F0FF] font-semibold">[{m.confidence}]</span>
              </div>
            </div>
          );
        })}

        {/* Explainable AI Tag Footer */}
        <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#0B0D0C]/85 border border-[#242C28] backdrop-blur-md text-[10px]">
          <span className="text-[#8A9A90] flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#FFB703]" />
            EXPLAINABLE AI PATTERN MATCH:
          </span>
          <span className="text-[#00F0FF] font-bold">LESION MORPHOLOGY SYNCED</span>
        </div>
      </div>

      {/* Detected Condition Telemetry Card */}
      <div className="bg-[#121614] p-3 rounded-lg border border-[#242C28] flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#FFB703]" />
            <span className="text-xs text-[#8A9A90]">DETECTED CONDITION:</span>
            <span className="text-sm font-bold text-[#FFB703]">{crop?.disease || 'Early Blight'}</span>
          </div>
          <span className="px-2 py-0.5 rounded bg-[#FF4D4D]/10 border border-[#FF4D4D]/40 text-[#FF4D4D] text-[10px] font-bold">
            RISK: {crop?.risk || 'HIGH'}
          </span>
        </div>

        {/* Symptoms Bullet List */}
        <div className="text-[11px] text-[#F4F4F0]/80 flex flex-col gap-1 pl-1">
          {crop?.symptoms?.map((sym, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-[#00F0FF] font-bold">▸</span>
              <span>{sym}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
