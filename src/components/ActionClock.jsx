import React from 'react';
import { Clock, CloudRain, CheckCircle, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function ActionClock({ timeline }) {
  const nodes = [
    { time: '08:00 NOW', status: 'NOW', label: 'RAIN RISK 25%', icon: Clock, color: 'border-[#00F0FF] text-[#00F0FF] bg-[#00F0FF]/10' },
    { time: '10:00 RAIN', status: 'WAIT', label: '75% DOWNPOUR', icon: CloudRain, color: 'border-[#FFB703] text-[#FFB703] bg-[#FFB703]/10 glow-amber' },
    { time: '14:00 HUMIDITY', status: 'WAIT', label: 'HIGH MOISTURE', icon: AlertTriangle, color: 'border-[#FF8C00] text-[#FF8C00] bg-[#FF8C00]/10' },
    { time: '06:00 TOMORROW', status: 'BEST WINDOW', label: 'OPTIMAL SPRAY', icon: CheckCircle, color: 'border-[#10B981] text-[#10B981] bg-[#10B981]/20 glow-green' },
    { time: '12:00 TOMORROW', status: 'RISK RETURNS', label: 'NEXT RAIN SYSTEM', icon: ShieldCheck, color: 'border-[#FF4D4D] text-[#FF4D4D] bg-[#FF4D4D]/10' },
  ];

  return (
    <div className="glass-panel p-4 md:p-5 rounded-xl border border-[#242C28] flex flex-col gap-4 font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-2.5">
        <span className="text-xs font-bold text-[#F4F4F0] tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#FFB703]" />
          ACTION CLOCK // TEMPORAL DECISION TIMELINE
        </span>
        <span className="text-[10px] text-[#8A9A90]">DYNAMIC WINDOW TIMELINE</span>
      </div>

      {/* Horizontal Interactive Action Timeline Nodes */}
      <div className="relative py-4 overflow-x-auto">
        {/* Connecting Timeline Line */}
        <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-1 bg-[#242C28] z-0 rounded-full" />

        <div className="flex items-center justify-between min-w-[560px] relative z-10 px-2">
          {nodes.map((node, index) => {
            const Icon = node.icon;
            const isBest = node.status === 'BEST WINDOW';
            return (
              <div key={index} className="flex flex-col items-center group cursor-pointer">
                {/* Node Top Badge */}
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded border mb-2 uppercase ${node.color}`}>
                  {node.status}
                </span>

                {/* Node Center Circle Icon */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-transform duration-200 group-hover:scale-110 shadow-lg ${node.color} ${
                    isBest ? 'ring-4 ring-[#10B981]/30 animate-pulse' : ''
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Node Time Label */}
                <span className="text-[11px] font-bold text-[#F4F4F0] mt-2">{node.time}</span>
                <span className="text-[9px] text-[#8A9A90]">{node.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
