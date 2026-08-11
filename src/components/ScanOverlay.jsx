import React, { useEffect, useState } from 'react';
import { Cpu, Wifi, CloudRain, Clock, Zap, CheckCircle2 } from 'lucide-react';

export default function ScanOverlay({ isScanning, onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { num: 'STEP 01', text: 'CAPTURING FIELD SIGNAL', icon: Wifi, detail: 'Sampling satellite contour & thermal reflectance...' },
    { num: 'STEP 02', text: 'ANALYZING LEAF PATTERN', icon: Cpu, detail: 'Running neural net lesion spot segmentation...' },
    { num: 'STEP 03', text: 'SYNCING WEATHER', icon: CloudRain, detail: 'Integrating 48-hr Doppler rain radar signal...' },
    { num: 'STEP 04', text: 'CALCULATING ACTION WINDOW', icon: Clock, detail: 'Simulating foliar spray wash-off dynamics...' },
    { num: 'STEP 05', text: 'GENERATING DECISION', icon: Zap, detail: 'Finalizing temporal intervention window...' },
  ];

  useEffect(() => {
    if (!isScanning) {
      setCurrentStep(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            onComplete();
          }, 400);
          return prev;
        }
      });
    }, 450);

    return () => clearInterval(interval);
  }, [isScanning]);

  if (!isScanning) return null;

  const currentObj = steps[currentStep];
  const Icon = currentObj.icon;
  const progressPercent = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0D0C]/90 backdrop-blur-md flex items-center justify-center p-4 font-mono select-none">
      <div className="w-full max-w-lg glass-panel p-6 rounded-2xl border border-[#00F0FF]/40 shadow-[0_0_50px_rgba(0,240,255,0.2)] flex flex-col gap-6 relative overflow-hidden">
        {/* Animated Scanning Beam Top Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#00F0FF] animate-pulse glow-cyan" />

        {/* Header Telemetry */}
        <div className="flex items-center justify-between border-b border-[#242C28] pb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00F0FF] animate-ping"></span>
            <span className="text-xs font-bold text-[#00F0FF] tracking-wider">AI FIELD DECISION SCAN</span>
          </div>
          <span className="text-xs font-bold text-[#FFB703]">{progressPercent}% COMPLETE</span>
        </div>

        {/* Center Animated Icon & Step Text */}
        <div className="flex flex-col items-center text-center my-2 gap-3">
          <div className="w-16 h-16 rounded-full bg-[#171B19] border-2 border-[#00F0FF] flex items-center justify-center glow-cyan">
            <Icon className="w-8 h-8 text-[#00F0FF] animate-pulse" />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[11px] text-[#8A9A90] tracking-widest">{currentObj.num}</span>
            <h3 className="text-lg font-bold text-[#F4F4F0] tracking-wider">{currentObj.text}</h3>
            <p className="text-xs text-[#00F0FF]/80 max-w-xs">{currentObj.detail}</p>
          </div>
        </div>

        {/* Step List Indicators */}
        <div className="flex flex-col gap-2 bg-[#121614] p-3 rounded-xl border border-[#242C28]">
          {steps.map((s, idx) => {
            const isDone = idx < currentStep;
            const isCurrent = idx === currentStep;
            return (
              <div
                key={s.num}
                className={`flex items-center justify-between text-xs px-2.5 py-1.5 rounded transition-all ${
                  isCurrent
                    ? 'bg-[#171B19] text-[#00F0FF] border border-[#00F0FF]/30 font-bold'
                    : isDone
                    ? 'text-[#10B981]'
                    : 'text-[#8A9A90]/40'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] opacity-70">{s.num}</span>
                  <span>{s.text}</span>
                </div>
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                ) : isCurrent ? (
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#242C28]" />
                )}
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#121614] h-2 rounded-full overflow-hidden border border-[#242C28]">
          <div
            className="bg-gradient-to-r from-[#00F0FF] to-[#FFB703] h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
