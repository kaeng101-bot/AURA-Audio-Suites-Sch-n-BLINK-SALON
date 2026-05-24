export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number; // in seconds
  bpm: number;
  themeColor: string; // Hex code matching visual styling
  style: string; // Short style description (e.g. "Warm Felt Piano & Vinyl")
}

export interface SynthPreset {
  synthChords: number[]; // MIDI note keys for chord drones
  chordWaveform: "sine" | "triangle";
  lfoRate: number; // LFO modulation speed (0.05 to 0.4 Hz)
  chimeDensity: number; // frequency/prob of wind-chime triggers (0 to 1)
  dryerHum: number; // blow dryer comfort hum sound volume helper (0 to 1)
  waterWash: number; // scalp wash water stream volume helper (0 to 1)
  scissorsPattern: number; // scissor snip clicking speed indicator (0 to 5)
  ambientReverb: number; // depth/spaciousness multiplier (0.3 to 0.95)
}

export interface CuratedResponse {
  title: string;
  explanation: string;
  tracks: Track[];
  preset: SynthPreset;
  isDemo: boolean;
  message?: string;
}

export interface SalonVibeParams {
  style: string;
  timeOfDay: string;
  busyState: string;
  treatmentType: string;
  customRequest: string;
}
