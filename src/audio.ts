import { SynthPreset, Track } from "./types";

class SalonSoundEngine {
  private ctx: AudioContext | null = null;
  private mainGain: GainNode | null = null;
  
  // Audio Nodes definitions
  private padGain: GainNode | null = null;
  private padOscillators: OscillatorNode[] = [];
  private padFilter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  private chimeGain: GainNode | null = null;
  private chimeTimeoutId: any = null;

  private noiseSource: AudioBufferSourceNode | null = null;
  private dryerGain: GainNode | null = null;
  private waterGain: GainNode | null = null;
  private waterFilter: BiquadFilterNode | null = null;
  private waterLfo: OscillatorNode | null = null;

  private vinylCrackles: GainNode | null = null;
  private crackleIntervalId: any = null;

  private scissorsGain: GainNode | null = null;
  private scissorsIntervalId: any = null;

  private trackSequencerIntervalId: any = null;
  private beatCounter: number = 0;

  private currentPreset: SynthPreset | null = null;
  private activeTrack: Track | null = null;
  private isMutedState: boolean = false;
  private masterVolume: number = 0.6; // initial volume
  private rhythmVolume: number = 0.4; // active rhythm level

  public onTrackTimeUpdate: ((seconds: number) => void) | null = null;
  private trackSecondsElapsed: number = 0;
  private trackTimerId: any = null;

  constructor() {}

  // Initialize browser AudioContext gracefully on User Interaction
  public async init() {
    if (this.ctx) return;
    
    // Create audio context
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtxClass) {
      console.warn("Web Audio API not supported in this browser");
      return;
    }
    this.ctx = new AudioCtxClass();
    
    // Main Master volume node
    this.mainGain = this.ctx.createGain();
    this.mainGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
    this.mainGain.connect(this.ctx.destination);

    // Initialize all custom synthesizer streams
    this.setupPadSynth();
    this.setupNoises();
    this.setupChimes();
    this.setupScissors();
    this.setupVinylCrackle();

    // Trigger state resumed
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }
  }

  // Toggle/Suspend/Resume context state seamlessly
  public async toggleContextActive(): Promise<boolean> {
    if (!this.ctx) return false;
    if (this.ctx.state === "running") {
      await this.ctx.suspend();
      return false;
    } else {
      await this.ctx.resume();
      return true;
    }
  }

  public getContextState(): "suspended" | "running" | "closed" | "none" {
    return this.ctx ? this.ctx.state : "none";
  }

  // Set master volume
  public setVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.mainGain && this.ctx) {
      this.mainGain.gain.setTargetAtTime(this.isMutedState ? 0 : this.masterVolume, this.ctx.currentTime, 0.1);
    }
  }

  // Setter/Getter for lofi beats
  public setRhythmVolume(vol: number) {
    this.rhythmVolume = Math.max(0, Math.min(1, vol));
  }

  public getRhythmVolume(): number {
    return this.rhythmVolume;
  }

  public toggleMute(muted: boolean) {
    this.isMutedState = muted;
    this.setVolume(this.masterVolume);
  }

  public getIsMuted(): boolean {
    return this.isMutedState;
  }

  // Pad Synth Node Setup - warm major chord layers
  private setupPadSynth() {
    if (!this.ctx || !this.mainGain) return;

    this.padFilter = this.ctx.createBiquadFilter();
    this.padFilter.type = "lowpass";
    this.padFilter.frequency.setValueAtTime(320, this.ctx.currentTime);
    this.padFilter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    this.padGain = this.ctx.createGain();
    this.padGain.gain.setValueAtTime(0.08, this.ctx.currentTime); // Soft background pad level

    // Connect chord pad to lowpass filter then to main output
    this.padFilter.connect(this.padGain);
    this.padGain.connect(this.mainGain);

    // Setup an LFO to modulate filter cutoff for a breathing texture feel
    this.lfo = this.ctx.createOscillator();
    this.lfo.type = "sine";
    this.lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // ultra slow sweep

    this.lfoGain = this.ctx.createGain();
    this.lfoGain.gain.setValueAtTime(120, this.ctx.currentTime); // Sweep depth (320Hz +/- 120Hz)

    this.lfo.connect(this.lfoGain);
    if (this.padFilter && this.lfoGain) {
      this.lfoGain.connect(this.padFilter.frequency);
    }
    this.lfo.start();
  }

  // Procedural Noise Sources: Water flow & Dryer Cabinet hum
  private setupNoises() {
    if (!this.ctx || !this.mainGain) return;

    // Create 2.5 seconds of static white noise
    const bufferSize = this.ctx.sampleRate * 2.5;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    // Loopable noise source node
    this.noiseSource = this.ctx.createBufferSource();
    this.noiseSource.buffer = noiseBuffer;
    this.noiseSource.loop = true;

    // Blow dryer hum filter path (deep low rumble)
    const dryerFilter = this.ctx.createBiquadFilter();
    dryerFilter.type = "lowpass";
    dryerFilter.frequency.setValueAtTime(95, this.ctx.currentTime); // Low bass hum
    
    this.dryerGain = this.ctx.createGain();
    this.dryerGain.gain.setValueAtTime(0, this.ctx.currentTime); // Initial mute

    // Hair wash water filter path (warm mid-frequency rain spray)
    this.waterFilter = this.ctx.createBiquadFilter();
    this.waterFilter.type = "bandpass";
    this.waterFilter.frequency.setValueAtTime(450, this.ctx.currentTime);
    this.waterFilter.Q.setValueAtTime(0.8, this.ctx.currentTime);

    this.waterGain = this.ctx.createGain();
    this.waterGain.gain.setValueAtTime(0, this.ctx.currentTime); // Initial mute

    // Direct connections
    this.noiseSource.connect(dryerFilter);
    dryerFilter.connect(this.dryerGain);
    this.dryerGain.connect(this.mainGain);

    this.noiseSource.connect(this.waterFilter);
    this.waterFilter.connect(this.waterGain);
    this.waterGain.connect(this.mainGain);

    // LFO to sweep water filters, making it feel like wave movements or physical washing movements
    this.waterLfo = this.ctx.createOscillator();
    this.waterLfo.type = "sine";
    this.waterLfo.frequency.setValueAtTime(0.18, this.ctx.currentTime);
    
    const waterLfoGain = this.ctx.createGain();
    waterLfoGain.gain.setValueAtTime(180, this.ctx.currentTime); // modulates water flow frequency
    
    this.waterLfo.connect(waterLfoGain);
    waterLfoGain.connect(this.waterFilter.frequency);
    
    this.waterLfo.start();
    this.noiseSource.start();
  }

  // Setup Chimes Gain for manual or random scheduling
  private setupChimes() {
    if (!this.ctx || !this.mainGain) return;
    this.chimeGain = this.ctx.createGain();
    this.chimeGain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    this.chimeGain.connect(this.mainGain);
  }

  // Scissors clicks sound channel
  private setupScissors() {
    if (!this.ctx || !this.mainGain) return;
    this.scissorsGain = this.ctx.createGain();
    this.scissorsGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    this.scissorsGain.connect(this.mainGain);
  }

  // Cozy Vinyl Dusty Pop noise
  private setupVinylCrackle() {
    if (!this.ctx || !this.mainGain) return;
    this.vinylCrackles = this.ctx.createGain();
    this.vinylCrackles.gain.setValueAtTime(0.0, this.ctx.currentTime); // controlled by active lofi tracks
    this.vinylCrackles.connect(this.mainGain);
  }

  // Trigger individual beautiful, resonant wind chimes sound
  public triggerSingleChime() {
    if (!this.ctx || !this.chimeGain) return;

    const baseFreqs = [1200, 1450, 1720, 1950, 2200, 2600];
    const chimeCount = 2 + Math.floor(Math.random() * 2); // 2 or 3 chiming notes ringing closely

    for (let c = 0; c < chimeCount; c++) {
      const delay = c * (0.05 + Math.random() * 0.15); // Stagger chord plucking
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      // Select random chime frequency with small organic detune
      const freq = baseFreqs[Math.floor(Math.random() * baseFreqs.length)] * (0.98 + Math.random() * 0.04);
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);

      // Create rich resonant ring filter (comb/peaking)
      const filter = this.ctx.createBiquadFilter();
      filter.type = "peaking";
      filter.frequency.setValueAtTime(freq, this.ctx.currentTime + delay);
      filter.Q.setValueAtTime(8, this.ctx.currentTime + delay);
      filter.gain.setValueAtTime(12, this.ctx.currentTime + delay);

      // Short attack, long ringing exponential decay
      const now = this.ctx.currentTime + delay;
      gain.gain.setValueAtTime(0.0, now);
      gain.gain.linearRampToValueAtTime(0.35, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8 + Math.random() * 1.5);

      // Routing
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.chimeGain);

      osc.start(now);
      osc.stop(now + 3.5);
    }
  }

  // Physical modeling of scissors clicking "snip snip"
  public triggerScissorsSnip() {
    if (!this.ctx || !this.scissorsGain) return;

    const snipCount = 2; // "snip-snip" pair
    for (let s = 0; s < snipCount; s++) {
      const delay = s * 0.14; // Time between first and second snip
      const now = this.ctx.currentTime + delay;

      // Click filter
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(5200, now);
      filter.Q.setValueAtTime(3.0, now);

      // White noise snippet
      const osc = this.ctx.createOscillator(); // Dummy source to keep connections playing if needed, or buffer source for precise transient click
      
      // Use short custom noise buffer for click
      const bufferSize = this.ctx.sampleRate * 0.05; // 50ms snip
      const clickBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = clickBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / 150); // exp falloff inside buffer
      }

      const snipNode = this.ctx.createBufferSource();
      snipNode.buffer = clickBuffer;

      const clickGain = this.ctx.createGain();
      clickGain.gain.setValueAtTime(0.0, now);
      clickGain.gain.linearRampToValueAtTime(0.4, now + 0.001);
      clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      snipNode.connect(filter);
      filter.connect(clickGain);
      clickGain.connect(this.scissorsGain);

      snipNode.start(now);
      snipNode.stop(now + 0.06);
    }
  }

  // Manual interactive trigger for virtual Tibetean sound bowl
  public playSingingBowl() {
    if (!this.ctx || !this.mainGain) return;

    const frequencies = [144, 288, 432, 576, 720]; // Harmonious 432Hz fundamental scale
    const now = this.ctx.currentTime;

    frequencies.forEach((freq, idx) => {
      if (!this.ctx || !this.mainGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      // Warm low-pass
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 1.5, now);

      // Swelling slow impact, deep tranquil 6.0 seconds decay!
      const vol = idx === 0 ? 0.28 : 0.12 / idx;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.08); // soft touch
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.5 + (idx * 0.8)); // extreme decay

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.mainGain);

      osc.start(now);
      osc.stop(now + 10.0);
    });
  }

  // Convert Midi Notes to Frequencies
  private midiToFreq(note: number): number {
    return 440 * Math.pow(2, (note - 69) / 12);
  }

  // Trigger synth chords dynamically based on AI / fallback output
  public applyPreset(preset: SynthPreset) {
    this.currentPreset = preset;
    if (!this.ctx || !this.padGain || !this.padFilter || !this.lfo) return;

    const chordNotes = preset.synthChords || [57, 60, 64, 67, 71]; // standard fallback
    const waveform = preset.chordWaveform || "triangle";
    const lfoRate = preset.lfoRate || 0.12;

    // Apply slow sweeping changes
    this.lfo.frequency.setTargetAtTime(lfoRate, this.ctx.currentTime, 1.0);
    
    // Smoothly update noise volume guides
    if (this.dryerGain) {
      this.dryerGain.gain.setTargetAtTime(preset.dryerHum * 0.14, this.ctx.currentTime, 2.0);
    }
    if (this.waterGain) {
      this.waterGain.gain.setTargetAtTime(preset.waterWash * 0.22, this.ctx.currentTime, 2.0);
    }

    // Clear and respawn active pad oscillators with crossfade envelope
    this.padOscillators.forEach((osc) => {
      try { osc.stop(); } catch (e) {}
    });
    this.padOscillators = [];

    // Trigger chords
    chordNotes.forEach((note) => {
      if (!this.ctx || !this.padFilter) return;
      
      const osc = this.ctx.createOscillator();
      osc.type = waveform;
      
      const freq = this.midiToFreq(note);
      // Detune slightly for lush chorusing acoustic feel
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.detune.setValueAtTime((Math.random() * 2 - 1) * 8, this.ctx.currentTime);

      osc.connect(this.padFilter);
      osc.start();
      
      this.padOscillators.push(osc);
    });

    // Start background Wind Chimes random scheduler loop
    if (this.chimeTimeoutId) clearTimeout(this.chimeTimeoutId);
    
    const runChimesLoop = () => {
      if (!this.currentPreset) return;
      const density = this.currentPreset.chimeDensity;
      if (density > 0) {
        // High density = chimes often. Play random chance check every 5-9 seconds
        const delay = 4000 + Math.random() * 7000;
        const probability = density * 0.85;

        this.chimeTimeoutId = setTimeout(() => {
          if (Math.random() < probability) {
            this.triggerSingleChime();
          }
          runChimesLoop();
        }, delay);
      }
    };
    runChimesLoop();

    // Start background Scissors clicks random scheduler loop
    if (this.scissorsIntervalId) clearInterval(this.scissorsIntervalId);
    if (preset.scissorsPattern > 0) {
      const ms = Math.max(2500, 10000 - (preset.scissorsPattern * 1400));
      this.scissorsIntervalId = setInterval(() => {
        // 45% chance to click pairs rhythmically
        if (Math.random() < 0.6) {
          this.triggerScissorsSnip();
        }
      }, ms);
    }
  }

  // Procedural Music Playback / Custom Track Player
  // Integrates Vinyl crackle, felt piano chords, and soothing note motifs based on BPM!
  public startTrack(track: Track) {
    this.activeTrack = track;
    this.trackSecondsElapsed = 0;

    if (!this.ctx || !this.mainGain) return;

    // Smoothly slide vinyl crackle volume based on genre string
    const usesVinyl = track.style.toLowerCase().includes("lofi") || track.style.toLowerCase().includes("felt");
    if (this.vinylCrackles) {
      this.vinylCrackles.gain.setTargetAtTime(usesVinyl ? 0.44 : 0.05, this.ctx.currentTime, 1.5);
    }

    // Set up vinyl Crackle sounds
    if (this.crackleIntervalId) clearInterval(this.crackleIntervalId);
    if (usesVinyl) {
      this.crackleIntervalId = setInterval(() => {
        this.triggerVinylCrackle();
      }, 350 + Math.random() * 400);
    }

    // Setup Track Elapsed Timeline Timer
    if (this.trackTimerId) clearInterval(this.trackTimerId);
    this.trackTimerId = setInterval(() => {
      this.trackSecondsElapsed++;
      if (this.onTrackTimeUpdate) {
        this.onTrackTimeUpdate(this.trackSecondsElapsed % track.duration);
      }
    }, 1000);

    // Setup track generative instruments loop sequencer
    if (this.trackSequencerIntervalId) clearInterval(this.trackSequencerIntervalId);
    
    // Tick at intervals relative to BPM
    const subdivisionMs = (60 / track.bpm) * 1000; // time per beat
    this.beatCounter = 0;

    this.trackSequencerIntervalId = setInterval(() => {
      this.playSequencerBeat();
    }, subdivisionMs);
  }

  public stopTrack() {
    this.activeTrack = null;
    if (this.trackSequencerIntervalId) {
      clearInterval(this.trackSequencerIntervalId);
      this.trackSequencerIntervalId = null;
    }
    if (this.crackleIntervalId) {
      clearInterval(this.crackleIntervalId);
      this.crackleIntervalId = null;
    }
    if (this.trackTimerId) {
      clearInterval(this.trackTimerId);
      this.trackTimerId = null;
    }
    if (this.vinylCrackles) {
      this.vinylCrackles.gain.setTargetAtTime(0, this.ctx?.currentTime || 0, 1.0);
    }
  }

  public getActiveTrack(): Track | null {
    return this.activeTrack;
  }

  public getTrackSecondsElapsed(): number {
    return this.trackSecondsElapsed;
  }

  // Generates tiny pops and dust spikes of real high-quality cozy vinyl records
  private triggerVinylCrackle() {
    if (!this.ctx || !this.vinylCrackles) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Highpass filter for thin pop
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(3500 + Math.random() * 2000, now);
    filter.Q.setValueAtTime(4, now);

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(80 + Math.random() * 200, now);

    // Instant click envelope
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06 + Math.random() * 0.12, now + 0.001);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.008 + Math.random() * 0.015);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.vinylCrackles);

    osc.start(now);
    osc.stop(now + 0.03);
  }

  // Procedural music logic running on beats
  private playSequencerBeat() {
    if (!this.ctx || !this.mainGain || !this.activeTrack) return;

    const now = this.ctx.currentTime;
    const beat = this.beatCounter;
    this.beatCounter = (this.beatCounter + 1) % 16; // 16 beat patterns

    // Base scale frequencies based on active preset chord scale notes, transposed up for sweet melody
    let rootMidi = 57; // A
    if (this.currentPreset && this.currentPreset.synthChords.length > 0) {
      rootMidi = this.currentPreset.synthChords[0];
    }

    // Melodic pentatonic scale offsets
    const pentatonic = [0, 2, 4, 7, 9, 12, 14, 16, 19];

    // Play a gentle low felt-piano key on beat 0 and 8 (Bar start)
    if (beat === 0 || beat === 8) {
      const bassOsc = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      const bassFilter = this.ctx.createBiquadFilter();

      bassFilter.type = "lowpass";
      bassFilter.frequency.setValueAtTime(140, now);

      bassOsc.type = "sine";
      bassOsc.frequency.setValueAtTime(this.midiToFreq(rootMidi - 12), now); // One octave down

      bassGain.gain.setValueAtTime(0, now);
      bassGain.gain.linearRampToValueAtTime(0.18, now + 0.05);
      bassGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);

      bassOsc.connect(bassFilter);
      bassFilter.connect(bassGain);
      bassGain.connect(this.mainGain);

      bassOsc.start(now);
      bassOsc.stop(now + 2.5);
    }

    // Play soft high-piano/chime notes in relaxing polyrhythmic patterns
    const melodicBeats = [0, 3, 6, 8, 11, 14];
    if (melodicBeats.includes(beat) && Math.random() < 0.85) {
      // Pick random pentatonic note
      const scaleDegree = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      const noteMidi = rootMidi + 12 + scaleDegree; // one/two octaves up

      const synthOsc = this.ctx.createOscillator();
      const synthGain = this.ctx.createGain();
      const synthFilter = this.ctx.createBiquadFilter();

      synthFilter.type = "lowpass";
      synthFilter.frequency.setValueAtTime(580, now);

      synthOsc.type = "triangle"; // soft felt feel
      synthOsc.frequency.setValueAtTime(this.midiToFreq(noteMidi), now);

      synthGain.gain.setValueAtTime(0, now);
      synthGain.gain.linearRampToValueAtTime(0.08, now + 0.015); // soft strike
      synthGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2); // sweet echo

      synthOsc.connect(synthFilter);
      synthFilter.connect(synthGain);
      synthGain.connect(this.mainGain);

      synthOsc.start(now);
      synthOsc.stop(now + 1.5);
    }

    // ------------------ NEW COZY RHYTHM GENERATOR ------------------
    if (this.rhythmVolume > 0.02) {
      // 1. Cozy Kick Drum on beats 0, 8 (standard lounge rhythm) and syncopations
      if (beat === 0 || beat === 8 || (beat === 10 && Math.random() < 0.4)) {
        try {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          
          osc.type = "sine";
          osc.frequency.setValueAtTime(95, now);
          osc.frequency.exponentialRampToValueAtTime(40, now + 0.1);
          
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(this.rhythmVolume * 0.35, now + 0.005);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
          
          osc.connect(gain);
          gain.connect(this.mainGain);
          
          osc.start(now);
          osc.stop(now + 0.25);
        } catch (e) {}
      }

      // 2. Soft Whispering Snare/Brush click on backbeats 4 and 12
      if (beat === 4 || beat === 12) {
        try {
          const snareFilter = this.ctx.createBiquadFilter();
          snareFilter.type = "bandpass";
          snareFilter.frequency.setValueAtTime(140, now);
          snareFilter.Q.setValueAtTime(1.2, now);

          const snareBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.15, this.ctx.sampleRate);
          const data = snareBuffer.getChannelData(0);
          for (let i = 0; i < data.length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / 900);
          }

          const snareSource = this.ctx.createBufferSource();
          snareSource.buffer = snareBuffer;

          const snareGain = this.ctx.createGain();
          snareGain.gain.setValueAtTime(0, now);
          snareGain.gain.linearRampToValueAtTime(this.rhythmVolume * 0.12, now + 0.003);
          snareGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

          snareSource.connect(snareFilter);
          snareFilter.connect(snareGain);
          snareGain.connect(this.mainGain);

          snareSource.start(now);
          snareSource.stop(now + 0.18);
        } catch (e) {}
      }

      // 3. High-hat tapping on beats 2, 6, 10, 14
      if ([2, 6, 10, 14].includes(beat) && Math.random() < 0.8) {
        try {
          const hatFilter = this.ctx.createBiquadFilter();
          hatFilter.type = "highpass";
          hatFilter.frequency.setValueAtTime(7500, now);

          const hatBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.03, this.ctx.sampleRate);
          const data = hatBuffer.getChannelData(0);
          for (let i = 0; i < data.length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / 300);
          }

          const hatSource = this.ctx.createBufferSource();
          hatSource.buffer = hatBuffer;

          const hatGain = this.ctx.createGain();
          hatGain.gain.setValueAtTime(0, now);
          hatGain.gain.linearRampToValueAtTime(this.rhythmVolume * 0.06, now + 0.001);
          hatGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

          hatSource.connect(hatFilter);
          hatFilter.connect(hatGain);
          hatGain.connect(this.mainGain);

          hatSource.start(now);
          hatSource.stop(now + 0.04);
        } catch (e) {}
      }
    }
  }

  // Stop everything
  public shutdown() {
    this.stopTrack();
    this.padOscillators.forEach((osc) => {
      try { osc.stop(); } catch (e) {}
    });
    this.padOscillators = [];
    if (this.chimeTimeoutId) clearTimeout(this.chimeTimeoutId);
    if (this.scissorsIntervalId) clearInterval(this.scissorsIntervalId);
    if (this.crackleIntervalId) clearInterval(this.crackleIntervalId);
    if (this.lfo) {
      try { this.lfo.stop(); } catch (e) {}
    }
    if (this.waterLfo) {
      try { this.waterLfo.stop(); } catch (e) {}
    }
    if (this.noiseSource) {
      try { this.noiseSource.stop(); } catch (e) {}
    }
  }
}

export const audioEngine = new SalonSoundEngine();
