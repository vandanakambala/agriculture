import React from 'react';
import { Sliders, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

export default function WhatIfSimulator({ decision }) {
  const scenarioA = decision?.scenarioA || {
    title: 'ACT NOW (08:00 TODAY)',
    timing: 'Immediate Spray',
    weatherCondition: 'Rain in 3-4 hrs (65% chance)',
    washOffRisk: 'HIGH (85% Wash-off)',
    absorption: 'Poor (< 20%)',
    decision: 'NOT RECOMMENDED',
    decisionColor: 'text-[#FF4D4D] border-[#FF4D4D]/40 bg-[#FF4D4D]/10 glow-red'
  };

  const scenarioB = decision?.scenarioB || {
    title: 'WAIT 8 HOURS (06:00 TOMORROW)',
    timing: 'Tomorrow Morning',
    weatherCondition: 'Dry 18-hour clear window',
    washOffRisk: 'MINIMAL (< 5%)',
    absorption: 'Optimal (> 95%)',
    decision: 'OPTIMAL WINDOW',
    decisionColor: 'text-[#10B981] border-[#10B981]/40 bg-[#10B981]/10 glow-green'
  };

  return (
    <div className="glass-panel p-5 md:p-6 rounded-2xl border border-[#242C28] flex flex-col gap-5 font-mono select-none relative overflow-hidden">
      {/* Header Title */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[#00F0FF]" />
          <span className="text-xs font-bold text-[#F4F4F0] tracking-wider uppercase">
            WHAT-IF SIMULATOR // SCENARIO MODELING
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#00F0FF]/10 text-[#00F0FF] text-[10px] font-bold">
          TEMPORAL SIMULATOR
        </span>
      </div>

      {/* Hero Impact Headline */}
      <div className="text-center my-1">
        <h3 className="text-lg md:text-xl font-black text-[#F4F4F0] tracking-wide font-sans">
          “Timing changes the outcome.”
        </h3>
        <p className="text-xs text-[#8A9A90] mt-1 font-mono">
          Compare chemical treatment efficacy across 2 temporal action windows.
        </p>
      </div>

      {/* Two Comparative Scenarios Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
        {/* Central Vs Connector */}
        <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#171B19] border border-[#00F0FF] text-[#00F0FF] items-center justify-center font-bold text-xs shadow-lg">
          VS
        </div>

        {/* SCENARIO A: ACT NOW */}
        <div className="bg-[#121614] p-4 rounded-xl border border-[#FF4D4D]/30 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between border-b border-[#242C28] pb-2">
            <span className="text-xs font-bold text-[#FF4D4D] tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-[#FF4D4D]" />
              SCENARIO A
            </span>
            <span className="text-[10px] text-[#8A9A90]">{scenarioA.title}</span>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            <div className="flex justify-between py-1 border-b border-[#242C28]/50">
              <span className="text-[#8A9A90]">TREATMENT TIMING:</span>
              <span className="font-bold text-[#F4F4F0]">{scenarioA.timing}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#242C28]/50">
              <span className="text-[#8A9A90]">WEATHER HAZARD:</span>
              <span className="font-bold text-[#FF4D4D]">{scenarioA.weatherCondition}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#242C28]/50">
              <span className="text-[#8A9A90]">WASH-OFF LOSS:</span>
              <span className="font-bold text-[#FF4D4D]">{scenarioA.washOffRisk}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#8A9A90]">CROP ABSORPTION:</span>
              <span className="font-bold text-[#FF4D4D]">{scenarioA.absorption}</span>
            </div>
          </div>

          <div className={`py-2.5 px-3 rounded-lg border text-center font-bold text-xs uppercase tracking-wider ${scenarioA.decisionColor}`}>
            {scenarioA.decision}
          </div>
        </div>

        {/* SCENARIO B: WAIT 8 HOURS */}
        <div className="bg-[#121614] p-4 rounded-xl border border-[#10B981]/40 flex flex-col justify-between gap-4 glow-green">
          <div className="flex items-center justify-between border-b border-[#242C28] pb-2">
            <span className="text-xs font-bold text-[#10B981] tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              SCENARIO B (RECOMMENDED)
            </span>
            <span className="text-[10px] text-[#8A9A90]">{scenarioB.title}</span>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            <div className="flex justify-between py-1 border-b border-[#242C28]/50">
              <span className="text-[#8A9A90]">TREATMENT TIMING:</span>
              <span className="font-bold text-[#10B981]">{scenarioB.timing}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#242C28]/50">
              <span className="text-[#8A9A90]">WEATHER HAZARD:</span>
              <span className="font-bold text-[#10B981]">{scenarioB.weatherCondition}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#242C28]/50">
              <span className="text-[#8A9A90]">WASH-OFF LOSS:</span>
              <span className="font-bold text-[#10B981]">{scenarioB.washOffRisk}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#8A9A90]">CROP ABSORPTION:</span>
              <span className="font-bold text-[#10B981]">{scenarioB.absorption}</span>
            </div>
          </div>

          <div className={`py-2.5 px-3 rounded-lg border text-center font-bold text-xs uppercase tracking-wider ${scenarioB.decisionColor}`}>
            {scenarioB.decision}
          </div>
        </div>
      </div>
    </div>
  );
}
