import React, { useState } from "react";
import { SalonVibeParams } from "../types";
import { Coffee, ShieldOff, Sparkles, Sun, Moon, Wind, Scissors, Waves } from "lucide-react";
import { translations } from "../translations";

interface VibeSelectorProps {
  onCurate: (params: SalonVibeParams) => void;
  isLoading: boolean;
  lang: "th" | "en";
}

export default function VibeSelector({ onCurate, isLoading, lang }: VibeSelectorProps) {
  const t = translations[lang];

  const [params, setParams] = useState<SalonVibeParams>({
    style: "Minimalist Loft",
    timeOfDay: "Morning Ease",
    busyState: "Steady Vibe",
    treatmentType: "Styling & Cuts",
    customRequest: ""
  });

  const styles = [
    { name: "Minimalist Loft", label: t.styleMinimalist, desc: t.styleMinimalistDesc },
    { name: "Boho Chic", label: t.styleBoho, desc: t.styleBohoDesc },
    { name: "Modern Luxury", label: t.styleModern, desc: t.styleModernDesc },
    { name: "Cozy Vintage", label: t.styleCozy, desc: t.styleCozyDesc },
    { name: "Coastal Serene", label: t.styleCoastal, desc: t.styleCoastalDesc }
  ];

  const times = [
    { value: "Morning Ease", label: t.timeMorning, icon: Coffee },
    { value: "Midday Calm", label: t.timeMidday, icon: Sun },
    { value: "Sunset Wind-down", label: t.timeSunset, icon: Moon }
  ];

  const bustleLevels = [
    { value: "Quiet Studio", label: t.crowdQuietLabel, desc: t.crowdQuietDesc },
    { value: "Steady Vibe", label: t.crowdSteadyLabel, desc: t.crowdSteadyDesc },
    { value: "Bustling Salon", label: t.crowdBustlingLabel, desc: t.crowdBustlingDesc }
  ];

  const areas = [
    { value: "Styling & Cuts", label: t.areaStylingLabel, icon: Scissors, desc: t.areaStylingDesc },
    { value: "Wash Station", label: t.areaWashLabel, icon: Waves, desc: t.areaWashDesc },
    { value: "Hair Coloring", label: t.areaColoringLabel, icon: Wind, desc: t.areaColoringDesc },
    { value: "Scalp Spa", label: t.areaScalpLabel, icon: Sparkles, desc: t.areaScalpDesc }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCurate(params);
  };

  return (
    <div id="vibe-selector-card" className="bg-white rounded-[32px] border border-sage/10 p-7 natural-soft-shadow flex flex-col gap-6 relative overflow-hidden">
      <div>
        <h2 className="text-lg font-bold tracking-tight text-sage font-serif italic flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-sage animate-pulse" />
          {t.architectTitle}
        </h2>
        <p className="text-xs text-sage/60 mt-1">
          {t.architectDesc}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Salon Interior Style */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-sage/75">{t.interiorTitle}</label>
          <div className="grid grid-cols-1 gap-1.5 max-h-[160px] overflow-y-auto pr-1 select-none">
            {styles.map((st) => (
              <button
                key={st.name}
                type="button"
                id={`style-btn-${st.name.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setParams({ ...params, style: st.name })}
                className={`text-left p-3 rounded-xl border text-xs transition duration-200 cursor-pointer ${
                  params.style === st.name
                    ? "border-sage bg-linen text-sage font-semibold"
                    : "border-sage/10 hover:border-sage/30 text-sage/70 hover:bg-[#fcfcf9]"
                }`}
              >
                <div className="font-semibold">{st.label}</div>
                <div className="text-[10px] opacity-60 mt-0.5">{st.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Time of Day */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-sage/75">{t.timeTitle}</label>
          <div className="grid grid-cols-3 gap-2">
            {times.map((tItem) => {
              const IconComp = tItem.icon;
              return (
                <button
                  key={tItem.value}
                  type="button"
                  id={`time-btn-${tItem.value.toLowerCase()}`}
                  onClick={() => setParams({ ...params, timeOfDay: tItem.value })}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs gap-1.5 transition duration-200 cursor-pointer ${
                    params.timeOfDay === tItem.value
                      ? "border-sage bg-linen text-sage font-semibold"
                      : "border-sage/10 hover:border-sage/30 text-sage/60"
                  }`}
                >
                  <IconComp className="w-4 h-4 text-sage/70" />
                  <span className="text-[10px] font-medium text-center">{tItem.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bustle Level */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-sage/75">{t.crowdTitle}</label>
          <div className="grid grid-cols-1 gap-1.5">
            {bustleLevels.map((b) => (
              <button
                key={b.value}
                type="button"
                id={`steps-btn-${b.value.toLowerCase()}`}
                onClick={() => setParams({ ...params, busyState: b.value })}
                className={`text-left p-3 rounded-xl border text-xs transition duration-200 cursor-pointer ${
                  params.busyState === b.value
                    ? "border-sage bg-linen text-sage font-semibold"
                    : "border-sage/10 hover:border-sage/30 text-sage/70 hover:bg-[#fcfcf9]"
                }`}
              >
                <div className="font-semibold">{b.label}</div>
                <div className="text-[10px] opacity-60 mt-0.5">{b.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Treatment Area */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-sage/75">{t.focusTitle}</label>
          <div className="grid grid-cols-2 gap-1.5">
            {areas.map((a) => {
              const IconComp = a.icon;
              return (
                <button
                  key={a.value}
                  type="button"
                  id={`area-btn-${a.value.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setParams({ ...params, treatmentType: a.value })}
                  className={`text-left p-3 rounded-xl border text-xs flex flex-col gap-1 transition duration-200 cursor-pointer ${
                    params.treatmentType === a.value
                      ? "border-sage bg-linen text-sage font-semibold"
                      : "border-sage/10 hover:border-sage/30 text-sage/70 hover:bg-[#fcfcf9]"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    <IconComp className="w-3.5 h-3.5 text-sage/70" />
                    <span>{a.label}</span>
                  </div>
                  <div className="text-[9px] opacity-50 line-clamp-1">{a.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Request Prompt */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold uppercase tracking-[0.15em] text-sage/75 flex items-center justify-between">
            <span>{t.specialTitle}</span>
            <span className="text-[9px] font-normal opacity-40 italic">{t.specialOptional}</span>
          </label>
          <textarea
            value={params.customRequest}
            onChange={(e) => setParams({ ...params, customRequest: e.target.value })}
            placeholder={t.specialPlaceholder}
            className="w-full h-16 p-3 rounded-xl border border-sage/10 text-xs bg-linen/25 hover:bg-linen/40 focus:bg-white focus:outline-none focus:border-sage transition resize-none placeholder-sage/35 text-sage font-medium"
          />
        </div>

        {/* Submit Curation */}
        <button
          type="submit"
          id="curate-submit-btn"
          disabled={isLoading}
          className={`w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-widest transition duration-350 cursor-pointer flex items-center justify-center gap-2 ${
            isLoading
              ? "bg-sage/40 cursor-not-allowed text-white/50"
              : "bg-sage hover:bg-sage/90 text-white shadow-lg shadow-sage/15"
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>{t.compileBtnLoading}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-sand animate-pulse" />
              <span>{t.compileBtn}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
