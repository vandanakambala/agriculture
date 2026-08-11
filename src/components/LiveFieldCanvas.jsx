import React, { useEffect, useRef } from 'react';
import { ShieldAlert, Activity, Droplets, Clock } from 'lucide-react';

export default function LiveFieldCanvas({ crop, fieldHealth, isScanning }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let scanY = 0;
    let scanDirection = 1;
    let particleOffset = 0;

    // Responsive Canvas Resizing
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle system for ambient weather moisture
    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * (canvas.width || 600),
      y: Math.random() * (canvas.height || 400),
      radius: Math.random() * 1.5 + 0.5,
      speedY: Math.random() * 0.4 + 0.1,
      opacity: Math.random() * 0.5 + 0.2
    }));

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // 1. Dark Telemetry Grid
      ctx.strokeStyle = 'rgba(36, 44, 40, 0.4)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // 2. Abstract Topographical Field Contours
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
      ctx.lineWidth = 1.5;
      const time = Date.now() * 0.001;

      for (let r = 50; r < Math.min(width, height) * 0.45; r += 35) {
        ctx.beginPath();
        for (let angle = 0; angle <= Math.PI * 2; angle += 0.1) {
          const distortion = Math.sin(angle * 4 + time + r * 0.02) * 12;
          const cx = width / 2;
          const cy = height / 2;
          const x = cx + (r + distortion) * Math.cos(angle);
          const y = cy + (r + distortion) * Math.sin(angle);
          if (angle === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      // 3. Crop Row Vectors with Glowing Nodes
      ctx.strokeStyle = 'rgba(46, 56, 51, 0.6)';
      ctx.lineWidth = 2;
      const rows = 8;
      const startY = height * 0.2;
      const rowGap = (height * 0.6) / rows;

      for (let i = 0; i <= rows; i++) {
        const y = startY + i * rowGap;
        ctx.beginPath();
        ctx.moveTo(width * 0.15, y);
        ctx.lineTo(width * 0.85, y);
        ctx.stroke();

        // Hotspot Pulsing Point on certain rows
        if (i === 3 || i === 5) {
          const hotspotX = width * (0.35 + i * 0.08);
          const pulseSize = 6 + Math.sin(time * 3 + i) * 3;
          ctx.fillStyle = i === 3 ? '#FFB703' : '#FF4D4D';
          ctx.beginPath();
          ctx.arc(hotspotX, y, pulseSize, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = i === 3 ? 'rgba(255, 183, 3, 0.4)' : 'rgba(255, 77, 77, 0.4)';
          ctx.beginPath();
          ctx.arc(hotspotX, y, pulseSize * 2.2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 4. Floating Weather Moisture Particles
      ctx.fillStyle = '#00F0FF';
      particles.forEach((p) => {
        p.y += p.speedY;
        if (p.y > height) p.y = 0;
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // 5. AI Laser Sweep Line (Active during Scan or Idle)
      if (isScanning) {
        scanY += 3 * scanDirection;
        if (scanY > height || scanY < 0) scanDirection *= -1;

        const scanGradient = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 5);
        scanGradient.addColorStop(0, 'rgba(0, 240, 255, 0)');
        scanGradient.addColorStop(1, 'rgba(0, 240, 255, 0.4)');
        ctx.fillStyle = scanGradient;
        ctx.fillRect(width * 0.1, scanY - 20, width * 0.8, 20);

        ctx.strokeStyle = '#00F0FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(width * 0.1, scanY);
        ctx.lineTo(width * 0.8, scanY);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isScanning]);

  const healthColor =
    fieldHealth >= 80 ? 'text-[#10B981] border-[#10B981]/50 glow-green' :
    fieldHealth >= 65 ? 'text-[#FFB703] border-[#FFB703]/50 glow-amber' :
    'text-[#FF4D4D] border-[#FF4D4D]/50 glow-red';

  const pulseBg =
    fieldHealth >= 80 ? 'bg-[#10B981]' :
    fieldHealth >= 65 ? 'bg-[#FFB703]' :
    'bg-[#FF4D4D]';

  return (
    <div className="relative w-full h-[380px] md:h-[420px] bg-[#121614] rounded-xl border border-[#242C28] overflow-hidden select-none">
      {/* Background Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Grid Reticle Corners */}
      <div className="absolute inset-3 border border-[#00F0FF]/15 pointer-events-none rounded-lg corner-brackets" />

      {/* Field Identification Header */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-0.5 font-mono">
        <span className="text-[10px] text-[#8A9A90] tracking-widest uppercase">FIELD VECTOR MAP</span>
        <span className="text-sm font-bold text-[#F4F4F0] flex items-center gap-2">
          {crop?.name || 'Tomato'} Sector FX-001
          <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse"></span>
        </span>
      </div>

      {/* Central Pulsing Field Health Indicator */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <div className="relative flex flex-col items-center">
          {/* Animated Radial Rings */}
          <div className={`absolute -inset-6 rounded-full opacity-30 animate-ping ${pulseBg}`} />
          <div className={`w-32 h-32 md:w-36 md:h-36 rounded-full glass-panel flex flex-col items-center justify-center border-2 ${healthColor} shadow-2xl transition-all duration-500 pointer-events-auto cursor-pointer hover:scale-105`}>
            <span className="text-[10px] font-mono text-[#8A9A90] tracking-widest uppercase font-semibold">FIELD HEALTH</span>
            <span className={`text-4xl md:text-5xl font-mono font-extrabold tracking-tight ${healthColor.split(' ')[0]}`}>
              {fieldHealth}%
            </span>
            <span className="text-[9px] font-mono text-[#F4F4F0]/80 tracking-wider uppercase mt-1">
              {fieldHealth >= 80 ? 'STABLE' : fieldHealth >= 65 ? 'ATTENTION REQ.' : 'CRITICAL'}
            </span>
          </div>
        </div>
      </div>

      {/* Telemetry Pin Signals Around Field */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#171B19]/90 border border-[#FFB703]/40 text-[#FFB703] text-[10px] font-mono">
        <ShieldAlert className="w-3.5 h-3.5" />
        <span>DISEASE SIGNAL: <strong className="text-[#F4F4F0]">{crop?.disease || 'Early Blight'}</strong></span>
      </div>

      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#171B19]/90 border border-[#00F0FF]/40 text-[#00F0FF] text-[10px] font-mono">
        <Droplets className="w-3.5 h-3.5" />
        <span>MOISTURE: <strong className="text-[#F4F4F0]">{crop?.weatherContext?.humidity || 72}%</strong></span>
      </div>

      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#171B19]/90 border border-[#10B981]/40 text-[#10B981] text-[10px] font-mono">
        <Clock className="w-3.5 h-3.5" />
        <span>ACTION WINDOW: <strong className="text-[#F4F4F0]">TOMORROW 06:00 AM</strong></span>
      </div>
    </div>
  );
}
