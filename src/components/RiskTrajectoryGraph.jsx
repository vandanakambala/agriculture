import React from 'react';
import { Activity, ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function RiskTrajectoryGraph({ points = [] }) {
  if (!points || points.length === 0) return null;

  // SVG coordinates calculation
  const width = 600;
  const height = 180;
  const paddingX = 40;
  const paddingY = 30;

  const maxVal = 100;
  const minVal = 0;

  const getX = (index) => paddingX + (index / (points.length - 1)) * (width - paddingX * 2);
  const getY = (val) => height - paddingY - ((val - minVal) / (maxVal - minVal)) * (height - paddingY * 2);

  // Generate SVG Path d string
  const pathD = points.reduce((acc, pt, i) => {
    const x = getX(i);
    const y = getY(pt.overallRisk);
    return i === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  // Fill area under path
  const fillD = `${pathD} L ${getX(points.length - 1)} ${height - paddingY} L ${getX(0)} ${height - paddingY} Z`;

  return (
    <div className="glass-panel p-4 md:p-5 rounded-xl border border-[#242C28] flex flex-col gap-4 font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-2.5">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#FFB703]" />
          <span className="text-xs font-bold text-[#F4F4F0] tracking-wider uppercase">
            RISK OVER NEXT 48 HOURS // TRAJECTORY MODEL
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#FFB703]/10 border border-[#FFB703]/40 text-[#FFB703] text-[9px] font-bold tracking-widest">
          DEMO DECISION MODEL
        </span>
      </div>

      {/* Responsive SVG Graph Container */}
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[500px]">
          {/* Background Grid Lines */}
          <line x1={paddingX} y1={getY(25)} x2={width - paddingX} y2={getY(25)} stroke="#242C28" strokeDasharray="3 3" />
          <line x1={paddingX} y1={getY(50)} x2={width - paddingX} y2={getY(50)} stroke="#242C28" strokeDasharray="3 3" />
          <line x1={paddingX} y1={getY(75)} x2={width - paddingX} y2={getY(75)} stroke="#242C28" strokeDasharray="3 3" />

          {/* Area Gradient Fill */}
          <defs>
            <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFB703" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FFB703" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d={fillD} fill="url(#riskGrad)" />

          {/* Risk Curve Line */}
          <path d={pathD} fill="none" stroke="#FFB703" strokeWidth="3" strokeLinecap="round" />

          {/* Data Nodes & Highlights */}
          {points.map((pt, i) => {
            const x = getX(i);
            const y = getY(pt.overallRisk);

            if (pt.isCurrent) {
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="6" fill="#00F0FF" className="animate-ping opacity-75" />
                  <circle cx={x} cy={y} r="5" fill="#00F0FF" stroke="#0B0D0C" strokeWidth="2" />
                  <text x={x} y={y - 12} fill="#00F0FF" fontSize="9" fontWeight="bold" textAnchor="middle">
                    CURRENT ({pt.overallRisk}%)
                  </text>
                </g>
              );
            }

            if (pt.isPeak) {
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="6" fill="#FF4D4D" className="animate-ping opacity-75" />
                  <circle cx={x} cy={y} r="5" fill="#FF4D4D" stroke="#0B0D0C" strokeWidth="2" />
                  <text x={x} y={y - 12} fill="#FF4D4D" fontSize="9" fontWeight="bold" textAnchor="middle">
                    PEAK RISK ({pt.overallRisk}%)
                  </text>
                </g>
              );
            }

            if (pt.isBestWindow) {
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="7" fill="#10B981" className="animate-ping opacity-75" />
                  <circle cx={x} cy={y} r="6" fill="#10B981" stroke="#0B0D0C" strokeWidth="2" />
                  <text x={x} y={y - 12} fill="#10B981" fontSize="9" fontWeight="bold" textAnchor="middle">
                    BEST WINDOW ({pt.overallRisk}%)
                  </text>
                </g>
              );
            }

            return <circle key={i} cx={x} cy={y} r="3" fill="#8A9A90" />;
          })}

          {/* X Axis Time Labels */}
          {points.map((pt, i) => (
            <text key={i} x={getX(i)} y={height - 8} fill="#8A9A90" fontSize="8" textAnchor="middle">
              {pt.hour}
            </text>
          ))}
        </svg>
      </div>

      {/* Legend Footer */}
      <div className="flex items-center justify-between text-[10px] text-[#8A9A90] pt-2 border-t border-[#242C28]">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#00F0FF]"></span> CURRENT STATE</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FF4D4D]"></span> PEAK HAZARD</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#10B981]"></span> BEST ACTION WINDOW</span>
      </div>
    </div>
  );
}
