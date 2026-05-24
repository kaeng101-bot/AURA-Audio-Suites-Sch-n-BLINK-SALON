import React from "react";
import { SynthPreset } from "../types";
import { Sliders, Wind, Waves, Scissors, BellRing, Sparkles, Music } from "lucide-react";
import { translations } from "../translations";

interface ManualSoundboardProps {
  preset: SynthPreset;
  onPresetChange: (updatedPreset: SynthPreset) => void;
  onTriggerChime: () => void;
  onTriggerScissors: () => void;
  onTriggerSingingBowl: () => void;
  isEngineActive: boolean;
  rhythmVolume: number;
  onRhythmVolumeChange: (vol: number) => void;
  lang: "th" | "en";
}

export default function ManualSoundboard({
  preset,
  onPresetChange,
  onTriggerChime,
  onTriggerScissors,
  onTriggerSingingBowl,
  isEngineActive,
  rhythmVolume,
  onRhythmVolumeChange,
  lang,
}: ManualSoundboardProps) {
  const t = translations[lang];
  
  const handleSliderChange = (key: keyof SynthPreset, val: number) => {
    onPresetChange({
      ...preset,
      [key]: val
    });
  };

  const sliders = [
    {
      key: "dryerHum" as const,
      label: t.mixerDryerLabel,
      desc: t.mixerDryerDesc,
      icon: Wind,
      min: 0,
      max: 0.3,
      step: 0.01,
      accent: "text-sage bg-sand"
    },
    {
      key: "waterWash" as const,
      label: t.mixerWaterLabel,
      desc: t.mixerWaterDesc,
      icon: Waves,
      min: 0,
      max: 0.8,
      step: 0.02,
      accent: "text-sage bg-linen"
    },
    {
      key: "chimeDensity" as const,
      label: lang === "th" ? "โมบายกระดิ่งแก้ว (Crystal Wind Chimes)" : "Glass Wind Chimes",
      desc: lang === "th" ? "เสียงโมบายใบแก้วกระทบกันอย่างต่อเนื่องแสนไพเราะ" : "Automated crystalline chime drops",
      icon: BellRing,
      min: 0,
      max: 1.0,
      step: 0.05,
      accent: "text-sage bg-linen"
    },
    {
      key: "scissorsPattern" as const,
      label: t.mixerScissorsLabel,
      desc: t.mixerScissorsDesc,
      icon: Scissors,
      min: 0,
      max: 5.0,
      step: 0.1,
      accent: "text-sage bg-sand"
    }
  ];

  return (
    <div id="manual-soundboard-card" className="bg-white rounded-[32px] border border-sage/10 p-7 natural-soft-shadow flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-sage font-serif italic flex items-center gap-2">
          <Sliders className="w-5 h-5 text-sage" />
          {t.mixerTitle}
        </h2>
        <p className="text-xs text-sage/60 mt-1">
          {t.mixerDesc}
        </p>
      </div>

      {!isEngineActive && (
        <div className="p-3 bg-linen rounded-xl border border-sage/5 text-[10px] text-sage/60 leading-normal text-center select-none">
          {t.mixerEngineNotice}
        </div>
      )}

      {/* Sliders Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sliders.map((sl) => {
          const IconComp = sl.icon;
          const currentVal = preset[sl.key] as number;
          const pct = ((currentVal - sl.min) / (sl.max - sl.min)) * 100;

          return (
            <div key={sl.key} id={`slider-box-${sl.key}`} className="p-4 rounded-2xl border border-sage/5 bg-linen/35 flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className={`p-1.5 rounded-lg ${sl.accent}`}>
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-natural-black">{sl.label}</h3>
                    <p className="text-[10px] text-sage/50 mt-0.5 leading-tight">{sl.desc}</p>
                  </div>
                </div>
                <span className="font-mono text-[10px] font-bold text-sage">
                  {Math.round(pct)}%
                </span>
              </div>

              {/* Slider Input */}
              <input
                type="range"
                id={`slider-input-${sl.key}`}
                min={sl.min}
                max={sl.max}
                step={sl.step}
                value={currentVal}
                onChange={(e) => handleSliderChange(sl.key, parseFloat(e.target.value))}
                className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-sage"
              />
            </div>
          );
        })}

        {/* Cohesive Lofi Rhythm beats custom slider controller */}
        <div id="slider-box-lofi-beats" className="p-4 rounded-2xl border border-amber-900/10 bg-[#fbf9f4] flex flex-col gap-3 md:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg text-amber-900 bg-sand/60">
                <Music className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-natural-black">{t.mixerLofiLabel}</h3>
                <p className="text-[10px] text-sage/60 mt-0.5 leading-none">{t.mixerLofiDesc}</p>
              </div>
            </div>
            <span className="font-mono text-[10px] font-bold text-sage">
              {Math.round(rhythmVolume * 100)}%
            </span>
          </div>

          <input
            type="range"
            id="slider-input-lofi-beats"
            min="0"
            max="1"
            step="0.05"
            value={rhythmVolume}
            onChange={(e) => onRhythmVolumeChange(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-sage"
          />
        </div>
      </div>

      <div className="border-t border-linen pt-5 flex flex-col gap-3">
        <h4 className="text-[10px] uppercase tracking-[0.15em] font-bold text-sage/70">{t.mixerInstrumentsHeader}</h4>
        
        <div className="grid grid-cols-3 gap-3">
          {/* Strike Wind Chime */}
          <button
            type="button"
            id="trigger-chime-btn"
            disabled={!isEngineActive}
            onClick={onTriggerChime}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition text-xs font-medium cursor-pointer ${
              isEngineActive
                ? "border-sage/30 bg-[#f5f5f0] hover:bg-linen text-sage hover:scale-[1.02] active:scale-[0.98]"
                : "border-sage/5 bg-linen/20 text-sage/40 cursor-not-allowed"
            }`}
          >
            <BellRing className="w-4 h-4 text-sage" />
            <span className="text-[9px] font-bold">{t.mixerChimesButton}</span>
          </button>

          {/* Trigger Shear Scissors Click */}
          <button
            type="button"
            id="trigger-scissors-btn"
            disabled={!isEngineActive}
            onClick={onTriggerScissors}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition text-xs font-medium cursor-pointer ${
              isEngineActive
                ? "border-sage/30 bg-[#f5f5f0] hover:bg-linen text-sage hover:scale-[1.02] active:scale-[0.98]"
                : "border-sage/5 bg-linen/20 text-sage/40 cursor-not-allowed"
            }`}
          >
            <Scissors className="w-4 h-4 text-sage" />
            <span className="text-[9px] font-bold">{t.mixerScissorsButton}</span>
          </button>

          {/* Strike Tibetan Singing Bowl */}
          <button
            type="button"
            id="trigger-singing-bowl-btn"
            disabled={!isEngineActive}
            onClick={onTriggerSingingBowl}
            className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition text-xs font-medium cursor-pointer col-span-1 ${
              isEngineActive
                ? "border-sage/30 bg-[#e0d8cc]/80 hover:bg-[#e0d8cc] text-[#5a5a40] hover:scale-[1.02] active:scale-[0.98]"
                : "border-sage/5 bg-linen/20 text-sage/40 cursor-not-allowed"
            }`}
          >
            <Sparkles className="w-4 h-4 text-sage animate-pulse" />
            <span className="text-[9px] font-bold">{t.mixerBowlButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
