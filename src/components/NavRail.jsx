import React from 'react';
import { Radio, Scan, CloudRain, Zap, Sliders, Clock, ShieldCheck } from 'lucide-react';

export default function NavRail({ activeSection, setActiveSection }) {
  const navItems = [
    { id: 'field', label: 'FIELD', icon: Radio, symbol: '◉' },
    { id: 'scan', label: 'SCAN', icon: Scan, symbol: '⌁' },
    { id: 'decision', label: 'DECISION', icon: Zap, symbol: '◈' },
    { id: 'weather', label: 'WEATHER', icon: CloudRain, symbol: '◌' },
    { id: 'whatif', label: 'WHAT IF', icon: Sliders, symbol: '◇' },
    { id: 'history', label: 'HISTORY', icon: Clock, symbol: '≡' },
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className="w-16 md:w-20 bg-[#121614] border-r border-[#242C28] flex flex-col items-center justify-between py-5 z-40 select-none flex-shrink-0">
      {/* Brand Logo */}
      <div className="flex flex-col items-center group cursor-pointer" onClick={() => scrollToSection('field')}>
        <div className="w-10 h-10 rounded-lg bg-[#171B19] border border-[#00F0FF]/40 flex items-center justify-center glow-cyan mb-1 transition-all group-hover:scale-105">
          <span className="font-mono text-[#00F0FF] font-extrabold text-sm tracking-tighter">FX</span>
        </div>
        <div className="text-[10px] font-mono tracking-widest text-[#F4F4F0] font-bold text-center leading-tight">
          FIELD<br /><span className="text-[#00F0FF]">//X</span>
        </div>
      </div>

      {/* Navigation Icons Rail */}
      <nav className="flex flex-col gap-4 my-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              title={item.label}
              className={`relative group flex flex-col items-center justify-center w-11 h-11 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-[#171B19] text-[#00F0FF] border border-[#00F0FF]/50 shadow-[0_0_12px_rgba(0,240,255,0.25)]'
                  : 'text-[#8A9A90] hover:text-[#F4F4F0] hover:bg-[#171B19]/60'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
              <span className="text-[9px] font-mono font-medium tracking-tight mt-0.5">{item.label}</span>
              
              {isActive && (
                <span className="absolute -right-[19px] top-1/2 -translate-y-1/2 w-1.5 h-6 bg-[#00F0FF] rounded-l-full glow-cyan" />
              )}
            </button>
          );
        })}
      </nav>

      {/* System Status Indicator */}
      <div className="flex flex-col items-center text-center px-1">
        <div className="w-8 h-8 rounded-full bg-[#10B981]/10 border border-[#10B981]/30 flex items-center justify-center mb-1">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
          </span>
        </div>
        <span className="text-[8px] font-mono text-[#10B981] font-semibold tracking-wider uppercase leading-tight">SYSTEM<br />ONLINE</span>
      </div>
    </aside>
  );
}
