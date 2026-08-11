import React from 'react';
import { CloudRain, Thermometer, Droplets, Wind } from 'lucide-react';
import { INITIAL_WEATHER_TIMELINE } from '../data/demoData';

export default function WeatherRadar({ weatherData = INITIAL_WEATHER_TIMELINE }) {
  return (
    <div className="glass-panel p-4 md:p-5 rounded-xl border border-[#242C28] flex flex-col gap-4 font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-2.5">
        <span className="text-xs font-bold text-[#F4F4F0] tracking-wider flex items-center gap-2">
          <CloudRain className="w-4 h-4 text-[#00F0FF]" />
          48-HOUR WEATHER RADAR SIGNAL
        </span>
        <div className="flex items-center gap-3 text-[10px] text-[#8A9A90]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-[#00F0FF]"></span> RAIN SPIKE</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-[#FFB703]"></span> TEMP</span>
        </div>
      </div>

      {/* Horizontal Weather Signal Graph Bars */}
      <div className="flex items-end gap-2 overflow-x-auto pb-2 pt-6 px-1">
        {weatherData.map((item, idx) => {
          const isHighRain = item.rainProb > 50;
          const isOptimal = item.risk === 'BEST WINDOW';
          return (
            <div
              key={idx}
              className={`flex flex-col items-center min-w-[65px] p-2 rounded-lg border transition-all ${
                isOptimal
                  ? 'bg-[#10B981]/15 border-[#10B981]/60 glow-green'
                  : isHighRain
                  ? 'bg-[#FFB703]/10 border-[#FFB703]/40'
                  : 'bg-[#121614] border-[#242C28] hover:border-[#8A9A90]'
              }`}
            >
              {/* Rain Spike Visual Bar */}
              <div className="w-full h-24 flex items-end justify-center mb-2 bg-[#0B0D0C] rounded p-1 border border-[#242C28] relative">
                <div
                  className={`w-full rounded-t transition-all duration-500 ${
                    isOptimal
                      ? 'bg-[#10B981]'
                      : isHighRain
                      ? 'bg-gradient-to-t from-[#FF8C00] to-[#FFB703] glow-amber'
                      : 'bg-[#00F0FF]'
                  }`}
                  style={{ height: `${Math.max(item.rainProb, 8)}%` }}
                />
                <span className="absolute bottom-1 text-[9px] font-bold text-[#F4F4F0] z-10 drop-shadow">
                  {item.rainProb}%
                </span>
              </div>

              {/* Time Label */}
              <span className="text-[10px] font-bold text-[#F4F4F0] whitespace-nowrap">{item.hour}</span>
              <span className="text-[8px] text-[#8A9A90] truncate max-w-full">{item.label}</span>

              {/* Mini Metrics Readout */}
              <div className="mt-2 pt-1 border-t border-[#242C28] w-full flex flex-col gap-0.5 text-[8px] text-[#8A9A90]">
                <div className="flex items-center justify-between">
                  <span className="text-[#FFB703]">{item.temp}°C</span>
                  <span className="text-[#00F0FF]">{item.humidity}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
