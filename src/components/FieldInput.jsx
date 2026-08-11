import React, { useRef, useState } from 'react';
import { Upload, MapPin, Play, ChevronDown, Check, AlertCircle } from 'lucide-react';
import { CROPS_DATA } from '../data/demoData';

export default function FieldInput({
  selectedCropKey,
  setSelectedCropKey,
  locationName,
  setLocationName,
  customImage,
  setCustomImage,
  onRunScan,
  isScanning
}) {
  const fileInputRef = useRef(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target.result);
        setErrorMsg('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePresetSelect = (key) => {
    setSelectedCropKey(key);
    setCustomImage(null);
    setErrorMsg('');
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(3);
        const lng = pos.coords.longitude.toFixed(3);
        setLocationName(`Lat ${lat}, Lng ${lng} (Detected)`);
        setIsLocating(false);
        setErrorMsg('');
      },
      (err) => {
        setIsLocating(false);
        setLocationName('Vijayawada, AP (Default)');
        setErrorMsg('Location access permission denied. Using regional default.');
      }
    );
  };

  const handleScanClick = () => {
    if (!locationName) {
      setErrorMsg('Add field location to calculate weather-aware timing.');
      return;
    }
    setErrorMsg('');
    onRunScan();
  };

  const currentCropObj = CROPS_DATA[selectedCropKey] || CROPS_DATA.tomato;

  return (
    <div className="glass-panel p-4 md:p-5 rounded-xl border border-[#242C28] flex flex-col gap-4 font-mono select-none">
      <div className="flex items-center justify-between border-b border-[#242C28] pb-2.5">
        <span className="text-xs font-bold text-[#F4F4F0] tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00F0FF]"></span>
          FIELD INPUT SYSTEM
        </span>
        <span className="text-[10px] text-[#8A9A90]">PARAM FX-CTRL</span>
      </div>

      {/* Preset Quick Select Thumbnails & File Drag Area */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] text-[#8A9A90] uppercase tracking-wider flex items-center justify-between">
          <span>LEAF SAMPLE PHOTO</span>
          <span className="text-[9px] text-[#00F0FF]">DRAG OR SELECT PRESET</span>
        </label>

        {/* Presets */}
        <div className="grid grid-cols-4 gap-2">
          {Object.keys(CROPS_DATA).map((key) => {
            const cropItem = CROPS_DATA[key];
            const isSelected = selectedCropKey === key && !customImage;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetSelect(key)}
                className={`relative rounded-lg overflow-hidden border transition-all h-16 flex flex-col items-center justify-center p-1 group ${
                  isSelected
                    ? 'border-[#00F0FF] bg-[#00F0FF]/10 glow-cyan ring-1 ring-[#00F0FF]'
                    : 'border-[#242C28] bg-[#171B19] hover:border-[#8A9A90]'
                }`}
              >
                <img
                  src={cropItem.image}
                  alt={cropItem.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D0C] via-transparent to-transparent" />
                <span className="relative z-10 text-[10px] font-bold text-[#F4F4F0] uppercase tracking-wider">
                  {cropItem.name}
                </span>
                {isSelected && (
                  <span className="absolute top-1 right-1 z-10 w-3.5 h-3.5 rounded-full bg-[#00F0FF] text-[#0B0D0C] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Drop Custom File Upload Box */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`w-full py-2.5 px-3 rounded-lg border border-dashed text-xs flex items-center justify-center gap-2 transition-all ${
            customImage
              ? 'border-[#10B981] bg-[#10B981]/10 text-[#10B981]'
              : 'border-[#242C28] bg-[#171B19]/50 text-[#8A9A90] hover:border-[#00F0FF] hover:text-[#00F0FF]'
          }`}
        >
          <Upload className="w-4 h-4" />
          <span>{customImage ? 'CUSTOM LEAF IMAGE LOADED ✓' : 'UPLOAD LEAF PHOTO'}</span>
        </button>
      </div>

      {/* Crop Dropdown & Location Input */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Crop Selection */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] text-[#8A9A90] uppercase tracking-wider">CROP TYPE</label>
          <div className="relative">
            <select
              value={selectedCropKey}
              onChange={(e) => handlePresetSelect(e.target.value)}
              className="w-full bg-[#171B19] border border-[#242C28] rounded-lg px-3 py-2 text-xs font-bold text-[#F4F4F0] appearance-none focus:outline-none focus:border-[#00F0FF] cursor-pointer"
            >
              <option value="tomato">Tomato (Early Blight)</option>
              <option value="rice">Rice (Leaf Blast)</option>
              <option value="cotton">Cotton (Bacterial Spot)</option>
              <option value="chilli">Chilli (Cercospora)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#8A9A90] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Location Selector */}
        <div className="flex flex-col gap-1">
          <label className="text-[10px] text-[#8A9A90] uppercase tracking-wider flex items-center justify-between">
            <span>FIELD LOCATION</span>
          </label>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder="e.g. Vijayawada, AP"
              className="w-full bg-[#171B19] border border-[#242C28] rounded-lg px-3 py-2 text-xs font-mono font-medium text-[#F4F4F0] focus:outline-none focus:border-[#00F0FF]"
            />
            <button
              type="button"
              onClick={handleGeolocate}
              disabled={isLocating}
              title="Use Current Location"
              className="p-2 rounded-lg bg-[#171B19] border border-[#242C28] text-[#00F0FF] hover:border-[#00F0FF] transition-all flex-shrink-0"
            >
              <MapPin className={`w-4 h-4 ${isLocating ? 'animate-bounce' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Error Feedback */}
      {errorMsg && (
        <div className="p-2 rounded bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 text-[#FF4D4D] text-[11px] flex items-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Primary CTA Run Field Scan Button */}
      <button
        type="button"
        onClick={handleScanClick}
        disabled={isScanning}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-[#FFB703] to-[#FF8C00] text-[#0B0D0C] font-mono font-extrabold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg shadow-[#FFB703]/20 hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50"
      >
        <Play className="w-4 h-4 fill-current" />
        <span>{isScanning ? 'EXECUTING SCAN SEQUENCE...' : 'RUN FIELD SCAN →'}</span>
      </button>
    </div>
  );
}
