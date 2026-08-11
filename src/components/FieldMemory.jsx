import React from 'react';
import { History, Trash2, ArrowUpRight, HardDrive } from 'lucide-react';

export default function FieldMemory({ historyLogs, onSelectLog, onClearHistory }) {
  return (
    <div className="glass-panel p-4 md:p-5 rounded-xl border border-[#242C28] flex flex-col gap-4 font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-2.5">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#00F0FF]" />
          <span className="text-xs font-bold text-[#F4F4F0] tracking-wider uppercase">
            FIELD MEMORY // RECENT FIELD SCANS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] text-[#8A9A90] flex items-center gap-1">
            <HardDrive className="w-3 h-3 text-[#10B981]" /> BROWSER LOCALSTORAGE
          </span>
          {historyLogs.length > 0 && (
            <button
              onClick={onClearHistory}
              title="Clear Local Scan Memory"
              className="p-1 text-[#8A9A90] hover:text-[#FF4D4D] transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* History Log Items */}
      {historyLogs.length === 0 ? (
        <div className="py-6 text-center text-xs text-[#8A9A90] italic">
          No previous field scans stored in local memory.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {historyLogs.map((log, idx) => (
            <div
              key={idx}
              onClick={() => onSelectLog(log)}
              className="p-3 rounded-lg bg-[#121614] border border-[#242C28] hover:border-[#00F0FF] transition-all cursor-pointer flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-[#171B19] border border-[#00F0FF]/30 flex items-center justify-center font-bold text-xs text-[#00F0FF]">
                  {log.cropName?.[0] || 'C'}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#F4F4F0] flex items-center gap-2">
                    {log.cropName} — {log.disease}
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#FFB703]/10 text-[#FFB703] border border-[#FFB703]/30">
                      {log.recommendation}
                    </span>
                  </span>
                  <span className="text-[10px] text-[#8A9A90]">
                    {log.location} • {log.timestamp}
                  </span>
                </div>
              </div>

              <ArrowUpRight className="w-4 h-4 text-[#8A9A90] group-hover:text-[#00F0FF] transition-colors" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
