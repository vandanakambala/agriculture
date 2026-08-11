import React, { useState, useEffect } from 'react';
import NavRail from './components/NavRail';
import HeaderBar from './components/HeaderBar';
import LiveFieldCanvas from './components/LiveFieldCanvas';
import FieldInput from './components/FieldInput';
import ScanOverlay from './components/ScanOverlay';
import LeafLens from './components/LeafLens';
import DecisionPanel from './components/DecisionPanel';
import ActionClock from './components/ActionClock';
import WeatherRadar from './components/WeatherRadar';
import WhatIfSimulator from './components/WhatIfSimulator';
import RiskTrajectoryGraph from './components/RiskTrajectoryGraph';
import FieldMemory from './components/FieldMemory';

import { CROPS_DATA, INITIAL_WEATHER_TIMELINE } from './data/demoData';
import { calculateFieldDecision } from './utils/decisionEngine';

export default function App() {
  const [selectedCropKey, setSelectedCropKey] = useState('tomato');
  const [locationName, setLocationName] = useState('Vijayawada, AP');
  const [customImage, setCustomImage] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [viewMode, setViewMode] = useState('FARMER'); // FARMER | TECH
  const [language, setLanguage] = useState('EN'); // EN | TE
  const [activeSection, setActiveSection] = useState('field');
  const [fieldHealth, setFieldHealth] = useState(68);
  const [lastUpdated, setLastUpdated] = useState('UPDATED JUST NOW');

  // Load Scan History from localStorage
  const [historyLogs, setHistoryLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('field_x_history');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('localStorage error', e);
    }
    return [
      {
        cropName: 'Tomato',
        disease: 'Early Blight',
        location: 'Vijayawada, AP',
        recommendation: 'WAIT',
        timestamp: 'Today, 08:30 AM',
        cropKey: 'tomato'
      },
      {
        cropName: 'Rice',
        disease: 'Leaf Blast',
        location: 'Guntur, AP',
        recommendation: 'WAIT',
        timestamp: 'Yesterday, 14:15 PM',
        cropKey: 'rice'
      }
    ];
  });

  const crop = CROPS_DATA[selectedCropKey] || CROPS_DATA.tomato;

  // Calculate AI Field Decision dynamically
  const decision = calculateFieldDecision({
    crop,
    rainProbability: crop.weatherContext.rainProb,
    temperature: crop.weatherContext.temp,
    humidity: crop.weatherContext.humidity,
    windSpeed: crop.weatherContext.windSpeed,
    diseaseRisk: crop.risk
  });

  const handleRunScan = () => {
    setIsScanning(true);
  };

  const handleScanComplete = () => {
    setIsScanning(false);
    setFieldHealth(crop.fieldHealth);
    setLastUpdated('UPDATED JUST NOW');

    // Save to local session memory
    const newLog = {
      cropName: crop.name,
      disease: crop.disease,
      location: locationName,
      recommendation: decision.recommendation,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      cropKey: selectedCropKey
    };

    const updated = [newLog, ...historyLogs.slice(0, 7)];
    setHistoryLogs(updated);
    try {
      localStorage.setItem('field_x_history', JSON.stringify(updated));
    } catch (e) {
      console.warn(e);
    }

    // Scroll automatically to Decision Section
    const decisionElem = document.getElementById('decision');
    if (decisionElem) {
      decisionElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectHistoryLog = (log) => {
    if (log.cropKey && CROPS_DATA[log.cropKey]) {
      setSelectedCropKey(log.cropKey);
      setLocationName(log.location);
      setCustomImage(null);
    }
  };

  const handleClearHistory = () => {
    setHistoryLogs([]);
    try {
      localStorage.removeItem('field_x_history');
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D0C] text-[#F4F4F0] flex flex-row overflow-x-hidden selection:bg-[#00F0FF]/30">
      {/* 1. Left Navigation Rail */}
      <NavRail activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* 2. Main Application Shell */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Top Telemetry Header */}
        <HeaderBar
          fieldId={crop.fieldId}
          locationName={locationName}
          fieldStatus={fieldHealth < 75 ? 'ATTENTION REQUIRED' : 'OPTIMAL'}
          viewMode={viewMode}
          setViewMode={setViewMode}
          language={language}
          setLanguage={setLanguage}
          lastUpdated={lastUpdated}
        />

        {/* Cinematic Scan Animation Overlay */}
        <ScanOverlay isScanning={isScanning} onComplete={handleScanComplete} />

        {/* Command Center 3-Zone Content */}
        <main className="p-4 md:p-6 flex flex-col gap-6 max-w-[1600px] w-full mx-auto pb-16">
          {/* Top Section: Field & Scan Controls */}
          <section id="field" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Center Live Field Canvas (8 cols on lg) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <LiveFieldCanvas crop={crop} fieldHealth={fieldHealth} isScanning={isScanning} />
              
              <section id="scan">
                <FieldInput
                  selectedCropKey={selectedCropKey}
                  setSelectedCropKey={setSelectedCropKey}
                  locationName={locationName}
                  setLocationName={setLocationName}
                  customImage={customImage}
                  setCustomImage={setCustomImage}
                  onRunScan={handleRunScan}
                  isScanning={isScanning}
                />
              </section>
            </div>

            {/* Right Side: Leaf Lens Scientific Visual (5 cols on lg) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <LeafLens crop={crop} customImage={customImage} />
            </div>
          </section>

          {/* Decision Section & Action Clock */}
          <section id="decision" className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <DecisionPanel decision={decision} language={language} viewMode={viewMode} />
            </div>
            <div className="lg:col-span-5 flex flex-col gap-6">
              <ActionClock timeline={INITIAL_WEATHER_TIMELINE} />
              <RiskTrajectoryGraph points={decision.riskTrajectoryPoints} />
            </div>
          </section>

          {/* Weather Radar & What-If Simulator */}
          <section id="weather" className="pt-4">
            <WeatherRadar weatherData={INITIAL_WEATHER_TIMELINE} />
          </section>

          <section id="whatif" className="pt-4">
            <WhatIfSimulator decision={decision} />
          </section>

          {/* Field Memory Local Session History */}
          <section id="history" className="pt-4">
            <FieldMemory
              historyLogs={historyLogs}
              onSelectLog={handleSelectHistoryLog}
              onClearHistory={handleClearHistory}
            />
          </section>

          {/* Hackathon Footer Signoff */}
          <footer className="mt-8 pt-6 border-t border-[#242C28] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8A9A90] font-mono gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#F4F4F0]">FIELD//X</span>
              <span>— AI FIELD DECISION SYSTEM</span>
            </div>
            <div className="text-center sm:text-right font-semibold text-[#00F0FF]">
              “DON’T JUST DETECT THE DISEASE. DECIDE THE RIGHT MOMENT TO ACT.”
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
