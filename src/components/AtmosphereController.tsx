import React from "react";
import { Track } from "../types";
import { Play, Pause, SkipForward, Music, Clock, Settings2, Sliders } from "lucide-react";
import { translations } from "../translations";

interface AtmosphereControllerProps {
  tracks: Track[];
  activeTrack: Track | null;
  isPlaying: boolean;
  onTrackToggle: (track: Track) => void;
  onNextTrack: () => void;
  secondsElapsed: number;
  lang: "th" | "en";
}

export default function AtmosphereController({
  tracks,
  activeTrack,
  isPlaying,
  onTrackToggle,
  onNextTrack,
  secondsElapsed,
  lang,
}: AtmosphereControllerProps) {
  const t = translations[lang];
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const getPercentage = () => {
    if (!activeTrack) return 0;
    const progress = secondsElapsed % activeTrack.duration;
    return (progress / activeTrack.duration) * 100;
  };

  return (
    <div id="atmosphere-controller-deck" className="bg-white rounded-[32px] border border-sage/10 p-7 natural-soft-shadow flex flex-col gap-6 h-full">
      {/* Media Player Head */}
      <div className="flex flex-col md:flex-row items-center gap-6 pb-6 border-b border-linen">
        
        {/* Record Plate representation */}
        <div className="relative w-28 h-28 flex-shrink-0">
          <div 
            id="spinning-disc"
            style={{ 
              backgroundColor: activeTrack?.themeColor || "#e0d8cc",
              transition: "background-color 0.8s ease-in-out"
            }}
            className="w-full h-full rounded-full flex items-center justify-center shadow-md relative overflow-hidden"
          >
            {/* Spinning groove pattern */}
            <div className={`absolute inset-0 border border-[#5a5a40]/10 rounded-full ${isPlaying ? "animate-[spin_9s_linear_infinite]" : ""}`}>
              <div className="absolute inset-2 border border-[#5a5a40]/5 rounded-full" />
              <div className="absolute inset-4 border border-[#5a5a40]/5 rounded-full" />
              <div className="absolute inset-8 border border-[#5a5a40]/5 rounded-full" />
              <div className="absolute inset-12 border border-[#5a5a40]/5 rounded-full" />
            </div>

            {/* Middle label */}
            <div className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center z-10">
              <div className="w-3.5 h-3.5 bg-sage rounded-full" />
            </div>
            
            {/* Soft decorative gloss glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none" />
          </div>

          {/* Sinker arm */}
          <div className="absolute -top-1 -right-1 bg-sage border border-white/20 w-3 h-10 rounded-full transform rotate-45 origin-bottom pointer-events-none opacity-40" />
        </div>

        {/* Track Metadata and controls */}
        <div className="flex-1 w-full text-center md:text-left flex flex-col gap-1.5 font-sans">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-linen text-sage text-[9px] uppercase tracking-widest font-bold rounded-full w-fit mx-auto md:mx-0">
            <Music className="w-3 h-3" />
            <span>{t.controllerActiveAtmos}</span>
          </div>

          <h3 id="currently-playing-title" className="text-lg font-bold text-natural-black font-serif italic tracking-wide truncate max-w-[280px]">
            {activeTrack ? activeTrack.title : t.controllerTitleFallback}
          </h3>
          <p id="currently-playing-artist" className="text-xs text-sage/75">
            {activeTrack ? activeTrack.artist : t.controllerArtistFallback}
          </p>
          <p className="text-[10px] text-sage/50 italic mt-0.5">
            {activeTrack ? activeTrack.style : t.controllerStatusWaiting}
          </p>

          {/* Music Progress Bar */}
          <div className="mt-3 flex flex-col gap-1 w-full">
            <div className="w-full bg-[#f2efe9] h-[3px] rounded-full overflow-hidden">
              <div 
                id="playback-progress-bar"
                style={{ width: `${getPercentage()}%` }}
                className="bg-sage h-full transition-[width] duration-1000 ease-linear"
              />
            </div>
            <div className="flex items-center justify-between text-[9px] text-sage/50 font-mono">
              <span>{formatTime(activeTrack ? secondsElapsed % activeTrack.duration : 0)}</span>
              <span>{formatTime(activeTrack ? activeTrack.duration : 0)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Playlist List Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-sage/70">{t.controllerPlaylistHeader}</h4>
        <span className="text-[9px] font-bold text-sage/50 font-mono uppercase tracking-wider flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {t.controllerTrackTimeBadge}
        </span>
      </div>

      {/* Track Grid Playlist Selection list */}
      <div className="flex-1 overflow-y-auto max-h-[350px] pr-1 flex flex-col gap-2">
        {tracks.map((tr) => {
          const isThisActive = activeTrack?.id === tr.id;
          return (
            <div
              key={tr.id}
              id={`track-card-${tr.id}`}
              onClick={() => onTrackToggle(tr)}
              className={`rounded-2xl p-3 border transition duration-200 cursor-pointer flex items-center justify-between text-left group ${
                isThisActive
                  ? "border-sage bg-[#f5f5f0] shadow-sm text-sage"
                  : "border-sage/10 hover:border-sage/25 bg-white hover:bg-linen/20"
              }`}
            >
              <div className="flex items-center gap-3 w-4/5">
                {/* Visual badge */}
                <div 
                  style={{ backgroundColor: tr.themeColor }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden shadow-inner font-mono text-sage font-bold text-xs"
                >
                  {isThisActive && isPlaying ? (
                    <div className="flex items-end gap-0.5 h-3.5 w-4 z-10">
                      <div className="w-0.5 bg-sage h-full animate-[pulse_0.6s_infinite_alternative]" />
                      <div className="w-0.5 bg-sage h-2/3 animate-[pulse_0.9s_infinite_alternative]" style={{ animationDelay: "0.2s" }} />
                      <div className="w-0.5 bg-sage h-1/2 animate-[pulse_0.75s_infinite_alternative]" style={{ animationDelay: "0.4s" }} />
                    </div>
                  ) : (
                    <span className="z-10 text-[10px] opacity-70">{tr.id}</span>
                  )}
                  {/* Backdrop tint layer */}
                  <div className="absolute inset-0 bg-white/10" />
                </div>

                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold text-natural-black group-hover:text-sage transition truncate">
                    {tr.title}
                  </span>
                  <span className="text-[10px] text-sage/60 group-hover:text-sage/85 transition mt-0.5">
                    {tr.artist} • <span className="font-mono text-[9px]">{tr.bpm} BPM</span>
                  </span>
                  <span className="text-[9px] text-sage/50 mt-0.5 line-clamp-1 italic">
                    {tr.style}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <button
                id={`play-track-btn-${tr.id}`}
                aria-label={isThisActive && isPlaying ? "Pause Track" : "Play Track"}
                type="button"
                className={`p-2 rounded-full border flex items-center justify-center transition cursor-pointer ${
                  isThisActive
                    ? "bg-sage border-sage text-white hover:bg-sage/90"
                    : "bg-linen border-sage/10 text-sage hover:bg-sand/30"
                }`}
              >
                {isThisActive && isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 translate-x-px" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
