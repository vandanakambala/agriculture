import React from 'react';
import { Zap, HelpCircle, CheckSquare, CalendarClock, AlertTriangle } from 'lucide-react';
import { TELUGU_DICTIONARY } from '../data/demoData';

export default function DecisionPanel({ decision, language, viewMode }) {
  if (!decision) return null;

  const isTelugu = language === 'TE';
  const isFarmerView = viewMode === 'FARMER';

  const badgeStyles =
    decision.recommendation === 'WAIT'
      ? 'bg-gradient-to-r from-[#FFB703]/20 via-[#FF8C00]/20 to-[#FFB703]/10 border-[#FFB703] text-[#FFB703] glow-amber'
      : decision.recommendation === 'ACT NOW'
      ? 'bg-gradient-to-r from-[#10B981]/20 via-[#10B981]/15 to-[#10B981]/10 border-[#10B981] text-[#10B981] glow-green'
      : 'bg-gradient-to-r from-[#00F0FF]/20 via-[#00F0FF]/15 to-[#00F0FF]/10 border-[#00F0FF] text-[#00F0FF] glow-cyan';

  return (
    <div className="glass-panel p-5 md:p-6 rounded-2xl border border-[#242C28] flex flex-col gap-5 font-mono select-none relative overflow-hidden">
      {/* Background Decorative Accent Glow */}
      <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#FFB703]/5 blur-3xl pointer-events-none" />

      {/* Header Title */}
      <div className="flex items-center justify-between border-b border-[#242C28] pb-3 z-10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-[#FFB703]/10 border border-[#FFB703]/40 flex items-center justify-center">
            <Zap className="w-4 h-4 text-[#FFB703]" />
          </div>
          <span className="text-sm font-bold text-[#F4F4F0] tracking-wider uppercase">
            {isTelugu ? TELUGU_DICTIONARY.appName : 'AI FIELD DECISION SYSTEM'}
          </span>
        </div>
        <span className="text-[10px] text-[#8A9A90]">MODEL ID: FX-OPT-V3</span>
      </div>

      {/* HUGE DOMINANT RECOMMENDATION DECISION BADGE */}
      <div className={`w-full py-5 px-6 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all ${badgeStyles}`}>
        <span className="text-[11px] tracking-widest uppercase font-bold text-[#F4F4F0]/70 mb-1">
          {isTelugu ? 'ముఖ్యమైన నిర్ణయం' : 'RECOMMENDED INTERVENTION ACTION'}
        </span>
        <h2 className="text-4xl sm:text-5xl font-black tracking-tight font-mono uppercase drop-shadow-md">
          {isTelugu
            ? TELUGU_DICTIONARY.recommendation[decision.recommendation.replace(' ', '_')] || decision.recommendation
            : decision.recommendation}
        </h2>
        <span className="text-xs font-semibold mt-1 tracking-wider opacity-90">
          {decision.recommendation === 'WAIT'
            ? isTelugu ? 'పిచికారీని వాయిదా వేయండి' : 'DO NOT SPRAY CHEMICALS NOW'
            : isTelugu ? 'వెంటనే చర్య తీసుకోండి' : 'OPTIMAL CONDITIONS FOR SPRAYING'}
        </span>
      </div>

      {/* WHY SECTION */}
      <div className="bg-[#121614] p-4 rounded-xl border border-[#242C28] flex flex-col gap-2 z-10">
        <div className="flex items-center gap-2 text-xs font-bold text-[#FFB703] uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>{isTelugu ? TELUGU_DICTIONARY.whyTitle : 'WHY THIS DECISION?'}</span>
        </div>
        <p className="text-xs text-[#F4F4F0]/90 leading-relaxed font-sans font-medium">
          {isTelugu ? TELUGU_DICTIONARY.whyMsgWait : decision.why}
        </p>
      </div>

      {/* WHAT TO DO SECTION */}
      <div className="bg-[#121614] p-4 rounded-xl border border-[#242C28] flex flex-col gap-3 z-10">
        <div className="flex items-center gap-2 text-xs font-bold text-[#00F0FF] uppercase tracking-wider">
          <CheckSquare className="w-4 h-4" />
          <span>{isTelugu ? TELUGU_DICTIONARY.whatToDoTitle : 'WHAT TO DO NOW?'}</span>
        </div>

        <div className="flex flex-col gap-2">
          {isTelugu
            ? TELUGU_DICTIONARY.whatToDoSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#F4F4F0]/90 font-sans">
                  <span className="w-5 h-5 rounded bg-[#00F0FF]/10 text-[#00F0FF] text-[10px] font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))
            : decision.whatToDo.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-[#F4F4F0]/90 font-sans">
                  <span className="w-5 h-5 rounded bg-[#00F0FF]/10 text-[#00F0FF] text-[10px] font-mono font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
        </div>
      </div>

      {/* WHEN SECTION: BEST WINDOW BANNER */}
      <div className="bg-gradient-to-r from-[#10B981]/15 via-[#10B981]/10 to-[#121614] p-4 rounded-xl border border-[#10B981]/40 flex items-center justify-between z-10 glow-green">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#10B981]/20 border border-[#10B981]/50 flex items-center justify-center text-[#10B981]">
            <CalendarClock className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-[#10B981] font-bold tracking-widest uppercase">
              {isTelugu ? TELUGU_DICTIONARY.whenTitle : 'BEST ACTION WINDOW'}
            </span>
            <span className="text-sm font-extrabold text-[#F4F4F0] tracking-wide font-mono">
              {isTelugu ? TELUGU_DICTIONARY.bestWindow : decision.bestWindow}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
