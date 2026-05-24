import React, { useState, useEffect } from "react";
import VibeSelector from "./components/VibeSelector";
import AtmosphereController from "./components/AtmosphereController";
import ManualSoundboard from "./components/ManualSoundboard";
import { Track, SynthPreset, SalonVibeParams, CuratedResponse } from "./types";
import { audioEngine } from "./audio";
import { 
  Music, Sparkles, Volume2, VolumeX, RefreshCw, Scissors, Heart, Headphones,
  Coffee, Sunset, Volume1, MoonStar, Check, HelpCircle
} from "lucide-react";
import { translations } from "./translations";
import SchonBlinkLogo from "./components/SchonBlinkLogo";

const INITIAL_TRACKS: Track[] = [
  { id: "1", title: "Soft Light on Ivy", artist: "Hale Lounge", duration: 184, bpm: 72, themeColor: "#EAD6BD", style: "Minimal Acoustic Harp & Guitar" },
  { id: "2", title: "Awakening Stream", artist: "Nook Whisperer", duration: 210, bpm: 68, themeColor: "#DFE5D4", style: "Ambient Felt Piano" },
  { id: "3", title: "Cozy Linen", artist: "Dew & Loom", duration: 154, bpm: 70, themeColor: "#F4EFEB", style: "Warm Acoustic Plucks" },
  { id: "4", title: "Greenhouse Solitaire", artist: "Pond Trio", duration: 242, bpm: 65, themeColor: "#CCD5C5", style: "Peaceful Ambient Flute" },
  { id: "5", title: "Warm Tea Ritual", artist: "Aiko Grove", duration: 198, bpm: 74, themeColor: "#EAE3D2", style: "Subtle Asian Koto Lounge" }
];

const INITIAL_PRESET: SynthPreset = {
  synthChords: [57, 60, 64, 67, 71], // Am9 Chord drones
  chordWaveform: "triangle",
  lfoRate: 0.15,
  chimeDensity: 0.4,
  dryerHum: 0.05,
  waterWash: 0.2,
  scissorsPattern: 1.5,
  ambientReverb: 0.7
};

export default function App() {
  const [lang, setLang] = useState<"th" | "en">("th");
  const t = translations[lang];

  const [isEngineActive, setIsEngineActive] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isAtmosPaused, setIsAtmosPaused] = useState<boolean>(false);
  const [rhythmVolume, setRhythmVolume] = useState<number>(0.4);
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [tracks, setTracks] = useState<Track[]>(INITIAL_TRACKS);
  const [preset, setPreset] = useState<SynthPreset>(INITIAL_PRESET);
  
  const [curationInfo, setCurationInfo] = useState<{
    title: string;
    explanation: string;
    isDemo: boolean;
    message?: string;
  }>({
    title: "Morning Golden Meadow Welcome",
    explanation: "A bright, restorative soundscape to welcome salon clients with warm acoustic guitar chords, slow peaceful wind chimes, and a very light gentle breeze to mimic fresh morning air.",
    isDemo: true
  });

  const [volume, setVolume] = useState<number>(0.6);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [showHelperModal, setShowHelperModal] = useState<boolean>(false);

  // Synchronize audio engine feedback with state timer
  useEffect(() => {
    audioEngine.onTrackTimeUpdate = (secs) => {
      setSecondsElapsed(secs);
    };

    return () => {
      audioEngine.shutdown();
    };
  }, []);

  // Unlocks Web Audio API AudioContext safely on click
  const handleActivateEngine = async () => {
    try {
      await audioEngine.init();
      audioEngine.setRhythmVolume(rhythmVolume);
      setIsEngineActive(true);
      setIsAtmosPaused(false);
      
      // Start initial welcome track
      const firstTrack = tracks[0];
      audioEngine.applyPreset(preset);
      audioEngine.startTrack(firstTrack);
      setActiveTrack(firstTrack);
      setIsPlaying(true);
    } catch (e) {
      console.error("Failed to unlock Audio API:", e);
    }
  };

  // Turn off or on all sounds globally using browser AudioContext suspend/resume state
  const handleToggleAtmosActive = async () => {
    if (!isEngineActive) {
      await handleActivateEngine();
      return;
    }
    const isNowActive = await audioEngine.toggleContextActive();
    setIsAtmosPaused(!isNowActive);
  };

  const handleRhythmVolumeChange = (vol: number) => {
    setRhythmVolume(vol);
    audioEngine.setRhythmVolume(vol);
  };

  // Curate music by POSTing to server-side Gemini endpoint
  const handleCurate = async (params: SalonVibeParams) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/curate-music", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...params, lang }),
      });

      const data: CuratedResponse = await response.json();

      setTracks(data.tracks);
      setPreset(data.preset);
      setCurationInfo({
        title: data.title,
        explanation: data.explanation,
        isDemo: data.isDemo,
        message: data.message
      });

      // If already playing or activated, immediately shift context
      if (isEngineActive) {
        audioEngine.applyPreset(data.preset);
        const firstTrack = data.tracks[0];
        audioEngine.startTrack(firstTrack);
        setActiveTrack(firstTrack);
        setIsPlaying(true);
      } else {
        // Automatically unlock engine now if they click compile first
        await handleActivateEngine();
      }
    } catch (error) {
      console.error("Curation error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Play/Pause switches
  const handleTrackToggle = (track: Track) => {
    if (!isEngineActive) {
      handleActivateEngine();
      return;
    }

    if (activeTrack?.id === track.id) {
      if (isPlaying) {
        audioEngine.stopTrack();
        setIsPlaying(false);
      } else {
        audioEngine.startTrack(track);
        setIsPlaying(true);
      }
    } else {
      audioEngine.stopTrack();
      audioEngine.startTrack(track);
      setActiveTrack(track);
      setIsPlaying(true);
    }
  };

  // Skip forward trigger
  const handleNextTrack = () => {
    if (tracks.length === 0) return;
    const currentIndex = activeTrack ? tracks.findIndex(t => t.id === activeTrack.id) : -1;
    const nextIndex = (currentIndex + 1) % tracks.length;
    handleTrackToggle(tracks[nextIndex]);
  };

  // Adjust volume sliders
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    audioEngine.setVolume(vol);
    if (isMuted && vol > 0) {
      setIsMuted(false);
      audioEngine.toggleMute(false);
    }
  };

  // Mute volume buttons
  const handleToggleMute = () => {
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    audioEngine.toggleMute(nextMute);
  };

  // Dynamic slider preset modifications
  const handlePresetChange = (updatedPreset: SynthPreset) => {
    setPreset(updatedPreset);
    if (isEngineActive) {
      audioEngine.applyPreset(updatedPreset);
    }
  };

  // Instant trigger sounds
  const handleTriggerChime = () => {
    if (isEngineActive) audioEngine.triggerSingleChime();
  };

  const handleTriggerScissors = () => {
    if (isEngineActive) audioEngine.triggerScissorsSnip();
  };

  const handleTriggerSingingBowl = () => {
    if (isEngineActive) audioEngine.playSingingBowl();
  };

  return (
    <div className="min-h-screen bg-linen text-natural-black font-sans flex flex-col relative overflow-x-hidden selection:bg-sand/60">
      
      {/* Decorative Warm Natural Tone Backdrops */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-sand/20 to-sage/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[600px] h-[600px] bg-gradient-to-br from-sand/40 to-linen/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Main Header / Top App Bar */}
      <header className="border-b border-sage/15 bg-white/65 backdrop-blur-md sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Playful Brand Logo */}
            <a href="#" className="flex-shrink-0">
              <SchonBlinkLogo size="sm" />
            </a>
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold tracking-tight text-natural-black font-serif italic">
                AURA <span className="font-normal opacity-30 ml-0.5">|</span> <span className="serif-italic font-normal text-sage ml-0.5">{t.headerSubtitle}</span>
              </h1>
              <p className="text-[9px] text-sage/60 uppercase tracking-widest font-semibold mt-0.5">{t.headerMotto}</p>
            </div>
          </div>

          {/* Bilingual Selector & Navigation mimic from Natural Tones theme */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <nav className="flex gap-4 sm:gap-5 md:gap-7 text-[10px] uppercase tracking-[0.2em] font-bold text-sage/70">
              <a href="#vibe-selector-card" className="hover:text-sage transition-colors">{t.navAtmos}</a>
              <a href="#atmosphere-controller-deck" className="hover:text-sage transition-colors">{t.navTracks}</a>
              <a href="#manual-soundboard-card" className="hover:text-sage transition-colors">{t.navMixer}</a>
              <a href="#salon-features-banner" className="hover:text-sage transition-colors">{t.navInsights}</a>
            </nav>

            {/* Bilingual Switcher Pill */}
            <div className="flex bg-[#f2efe9] rounded-full p-1 border border-sage/10 select-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]">
              <button
                onClick={() => setLang("th")}
                className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  lang === "th" ? "bg-sage text-white shadow-sm" : "text-sage/60 hover:text-sage"
                }`}
              >
                TH
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all duration-200 cursor-pointer ${
                  lang === "en" ? "bg-sage text-white shadow-sm" : "text-sage/60 hover:text-sage"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Master volume controls & help bar */}
          <div className="flex items-center gap-3">
            {/* Global Atmos Stop/Pause Toggle */}
            {isEngineActive && (
              <button
                id="atmos-global-pause-btn"
                onClick={handleToggleAtmosActive}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300 text-[10px] font-extrabold uppercase tracking-wider cursor-pointer ${
                  isAtmosPaused 
                    ? "bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100 shadow-sm" 
                    : "bg-sage hover:bg-sage/90 border-transparent text-white shadow-sm"
                }`}
              >
                {isAtmosPaused ? (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 block animate-pulse" />
                    <span>{t.resumeAtmosBtn}</span>
                  </>
                ) : (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-white block animate-ping" />
                    <span>{t.pauseAtmosBtn}</span>
                  </>
                )}
              </button>
            )}

            {/* Master Volume Controller */}
            <div className="flex items-center gap-2 bg-white/80 px-3 py-1.5 rounded-full border border-sage/10 shadow-sm">
              <button 
                id="master-mute-btn"
                aria-label={isMuted ? "Unmute sound" : "Mute sound"}
                onClick={handleToggleMute} 
                className="text-sage hover:text-natural-black transition cursor-pointer"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-rose-600" /> : volume < 0.3 ? <Volume1 className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                id="master-volume-input"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 sm:w-28 h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-sage"
              />
              <span className="font-mono text-[10px] text-sage/80 pr-1">{isMuted ? t.mutedText : `${Math.round(volume * 100)}%`}</span>
            </div>

            {/* Help guidelines indicator */}
            <button
              id="help-modal-trigger"
              onClick={() => setShowHelperModal(true)}
              className="p-2 rounded-full text-sage/50 hover:text-sage hover:bg-white/50 transition border border-transparent hover:border-sage/10"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Body Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex flex-col gap-8">
        
        {/* Welcome Activation Gate Overlay when Web Audio is suspended / context not triggered */}
        {!isEngineActive && (
          <div 
            id="audio-gate-blocker" 
            className="w-full bg-sage rounded-[40px] p-8 md:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-20 -mb-20 blur-2xl pointer-events-none" />

            <div className="flex-1 flex flex-col md:flex-row items-center gap-6 z-10 text-center md:text-left">
              {/* Added Brand Logo prominently on gate entrance */}
              <SchonBlinkLogo size="sm" className="shadow-lg border border-white/10 shrink-0" />
              
              <div className="flex flex-col gap-2">
                <span className="inline-block px-3 py-1 bg-white/10 text-white text-[10px] uppercase tracking-widest font-bold rounded-full mb-1 w-fit mx-auto md:mx-0">
                  {t.acousticModeling}
                </span>
                <h2 className="text-3.5xl font-serif italic tracking-wide text-white">{t.unlockTitle}</h2>
                <p className="text-xs text-white/80 max-w-lg mt-1 leading-relaxed">
                  {t.unlockDesc}
                </p>
              </div>
            </div>

            <button
              id="unlock-audio-engine-btn"
              onClick={handleActivateEngine}
              className="font-bold bg-white text-sage hover:bg-[#fdfaf5] active:scale-[0.98] py-4.5 px-10 rounded-2xl text-xs uppercase tracking-widest transition shadow-lg shrink-0 flex items-center justify-center gap-2 cursor-pointer mt-4 md:mt-0 border border-white/20"
            >
              <Headphones className="w-4 h-4 text-sage animate-bounce" />
              <span>{t.unlockButton}</span>
            </button>
          </div>
        )}

        {/* Hero Active Atmosphere Card - Natural Tones Layout */}
        <div id="curation-info-header" className="bg-white rounded-[48px] p-10 md:p-12 natural-soft-shadow flex flex-col justify-between relative overflow-hidden border border-sage/5">
          {/* Abstract Shape Background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#fdfaf5] rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f2efe9] rounded-full -ml-20 -mb-20 blur-2xl opacity-60 pointer-events-none"></div>

          <div className="relative z-10">
            <span className="inline-block px-3 py-1 bg-linen text-sage text-[10px] uppercase tracking-widest font-bold rounded-full mb-6">
              {curationInfo.isDemo ? t.defaultVibeLabel : t.geminiVibeLabel}
            </span>
            <h2 id="hero-curated-title" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl serif-italic leading-[0.9] text-natural-black">
              {curationInfo.isDemo ? (lang === "th" ? "คัดสรรเพลย์ลิสต์ต้อนรับแสงทองสวยงาม" : curationInfo.title) : curationInfo.title}
            </h2>
            <p className="mt-6 text-sage/85 max-w-2xl text-sm sm:text-base leading-relaxed">
              {curationInfo.isDemo ? (lang === "th" ? "บรรยากาศยามเช้าอันแสนอบอุ่นเพื่อต้อนรับลูกค้าคนพิเศษ สุนทรียภาพแห่งเสียงอรรถรสจากคอร์ดกีตาร์อะคูสติกแผ่วเบา โมบายกระดิ่ง และความเงียบสงบสร้างสัมผัสปลอบประโลมที่ลงตัวที่สุดสำหรับร้านทำผม" : curationInfo.explanation) : curationInfo.explanation}
            </p>
            {curationInfo.message && (
              <p className="text-[10px] text-sage/50 italic font-mono mt-3 uppercase tracking-wider">{curationInfo.message}</p>
            )}
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between pt-8 mt-10 border-t border-linen gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-sand rounded-full flex items-center justify-center text-sage">
                <Music className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-natural-black uppercase tracking-wider">{t.acousticModeling}</h3>
                <p className="text-xs text-sage/60">{t.modelingStatus}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1 bg-linen/70 border border-sage/10 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider text-sage shadow-sm">
              <Heart className="w-3.5 h-3.5 text-sage fill-sage/40 animate-pulse mr-1" />
              <span>{t.comfortGrade}</span>
            </div>
          </div>
        </div>

        {/* Dashboard 3-column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column 1 - Configuration Vibe sidebar selector (4 grid cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <VibeSelector onCurate={handleCurate} isLoading={isLoading} lang={lang} />
          </div>

          {/* Column 2 - Central Media controller and visual list (4 grid cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <AtmosphereController
              tracks={tracks}
              activeTrack={activeTrack}
              isPlaying={isPlaying}
              onTrackToggle={handleTrackToggle}
              onNextTrack={handleNextTrack}
              secondsElapsed={secondsElapsed}
              lang={lang}
            />
          </div>

          {/* Column 3 - Manual acoustic levels blending sensory mixer board (4 grid cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <ManualSoundboard
              preset={preset}
              onPresetChange={handlePresetChange}
              onTriggerChime={handleTriggerChime}
              onTriggerScissors={handleTriggerScissors}
              onTriggerSingingBowl={handleTriggerSingingBowl}
              isEngineActive={isEngineActive}
              rhythmVolume={rhythmVolume}
              onRhythmVolumeChange={handleRhythmVolumeChange}
              lang={lang}
            />
          </div>

        </div>

        {/* Informative footer layout from theme */}
        <section id="salon-features-banner" className="bg-sage text-white rounded-[40px] p-8 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-2 p-1 border-r border-white/10 last:border-0 pr-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <Coffee className="w-4 h-4" />
              </div>
              <h4 className="font-serif italic text-lg text-white">{t.featuresMaskingTitle}</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              {t.featuresMaskingDesc}
            </p>
          </div>

          <div className="flex flex-col gap-2 p-1 border-r border-white/10 last:border-0 pr-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <Sunset className="w-4 h-4" />
              </div>
              <h4 className="font-serif italic text-lg text-white">{t.featuresQuietTitle}</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              {t.featuresQuietDesc}
            </p>
          </div>

          <div className="flex flex-col gap-2 p-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white">
                <MoonStar className="w-3.5 h-3.5" />
              </div>
              <h4 className="font-serif italic text-lg text-white">{t.featuresAITitle}</h4>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              {t.featuresAIDesc}
            </p>
          </div>
        </section>

      </main>

      {/* Helper Modal Overlay */}
      {showHelperModal && (
        <div id="helper-modal" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-md w-full p-8 shadow-2xl flex flex-col gap-5 border border-sage/10 animate-[fadeIn_0.2s_ease-out]">
            <div className="flex items-center justify-between border-b border-linen pb-4">
              <h3 className="font-bold text-natural-black flex items-center gap-2 font-serif text-lg">
                <Music className="w-4 h-4 text-sage" />
                {t.guideHeaderTitle}
              </h3>
              <button 
                id="close-help-modal"
                onClick={() => setShowHelperModal(false)}
                className="text-sage/40 hover:text-sage font-bold text-xs p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            
            <div className="text-xs text-sage/80 flex flex-col gap-4 leading-relaxed">
              <p>
                {t.guideWelcome}
              </p>
              
              <div className="p-4 bg-linen rounded-2xl flex flex-col gap-2 font-sans">
                <div className="font-bold text-natural-black flex items-center gap-1.5 text-xs uppercase tracking-wide">
                  <Check className="w-3.5 h-3.5 text-sage" />
                  <span>{t.guideUsageTitle}</span>
                </div>
                <ul className="list-disc pl-4 space-y-1.5 text-[11px] text-sage/70">
                  <li>{t.guideUsageStep1}</li>
                  <li>{t.guideUsageStep2}</li>
                  <li>{t.guideUsageStep3}</li>
                  <li>{t.guideUsageStep4}</li>
                  <li>{t.guideUsageStep5}</li>
                </ul>
              </div>

              <p className="text-[10px] text-sage/50 italic pr-2">
                {t.guideFooterNote}
              </p>
            </div>

            <button
              id="confirm-help-modal-btn"
              onClick={() => setShowHelperModal(false)}
              className="w-full py-4.5 rounded-2xl bg-sage hover:bg-sage/90 text-white text-xs font-bold uppercase tracking-widest transition cursor-pointer"
            >
              {t.guideDismissBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
