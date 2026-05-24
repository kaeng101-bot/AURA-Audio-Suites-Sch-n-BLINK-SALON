import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client lazily as per guidelines to avoid crashes if the key is missing on startup
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return aiClient;
}

// Local Fallback Presets for a wide variety of combinations in case of missing API key or error
const LOCAL_FALLBACKS = [
  {
    title: "Morning Golden Meadow",
    explanation: "A bright, restorative soundscape to welcome salon clients with warm acoustic guitar chords, slow peaceful wind chimes, and a very light gentle breeze to mimic fresh morning air.",
    tracks: [
      { id: "1", title: "Soft Light on Ivy", artist: "Hale Lounge", duration: 184, bpm: 72, themeColor: "#EAD6BD", style: "Minimal Acoustic Harp & Guitar" },
      { id: "2", title: "Awakening Stream", artist: "Nook Whisperer", duration: 210, bpm: 68, themeColor: "#DFE5D4", style: "Ambient Felt Piano" },
      { id: "3", title: "Cozy Linen", artist: "Dew & Loom", duration: 154, bpm: 70, themeColor: "#F4EFEB", style: "Warm Acoustic Plucks" },
      { id: "4", title: "Greenhouse Solitaire", artist: "Pond Trio", duration: 242, bpm: 65, themeColor: "#CCD5C5", style: "Peaceful Ambient Flute" },
      { id: "5", title: "Warm Tea Ritual", artist: "Aiko Grove", duration: 198, bpm: 74, themeColor: "#EAE3D2", style: "Subtle Asian Koto Lounge" }
    ],
    preset: {
      synthChords: [57, 60, 64, 67, 71], // Am9
      chordWaveform: "triangle" as const,
      lfoRate: 0.15,
      chimeDensity: 0.4,
      dryerHum: 0.05,
      waterWash: 0.2,
      scissorsPattern: 1.5,
      ambientReverb: 0.7
    }
  },
  {
    title: "Midday Calm Renewal",
    explanation: "A smooth lofi-infused soundscape carefully sculpted to keep energy peaceful but focused during a busy shift. Combines warm bass resonances with crisp, soft wind textures.",
    tracks: [
      { id: "1", title: "Coffee & Snippets", artist: "Lofi Curl", duration: 165, bpm: 82, themeColor: "#CDA291", style: "Cozy Jazz-hop Beats" },
      { id: "2", title: "Velvet Shampoo", artist: "The Soft Bristle", duration: 195, bpm: 80, themeColor: "#DEC7BF", style: "Chill Ambient Fender Rhodes" },
      { id: "3", title: "Comb & Rhythm", artist: "Braid Waves", duration: 172, bpm: 85, themeColor: "#DBCFBE", style: "Subtle Vinyl Dusty Lofi" },
      { id: "4", title: "Sunbeam After Balayage", artist: "Aura Gloss", duration: 220, bpm: 78, themeColor: "#E6DBC9", style: "Dreamy Warm Synthesized Pads" },
      { id: "5", title: "Sleek and Smooth", artist: "Satin Scissors", duration: 188, bpm: 84, themeColor: "#D3CDCE", style: "Silky Ambient R&B Chill" }
    ],
    preset: {
      synthChords: [53, 57, 60, 64, 69], // Fmaj9
      chordWaveform: "sine" as const,
      lfoRate: 0.25,
      chimeDensity: 0.6,
      dryerHum: 0.15,
      waterWash: 0.3,
      scissorsPattern: 3.5,
      ambientReverb: 0.5
    }
  },
  {
    title: "Serene Spa Oasis",
    explanation: "Our absolute deepest relaxation protocol. Modeled for restorative styling sessions or scalp renewal treatments with continuous singing-bowl drones, high ambient reverb, and pure flowing water sounds.",
    tracks: [
      { id: "1", title: "Scalp Massage Nirvana", artist: "Prana Bowl", duration: 320, bpm: 55, themeColor: "#B5C9C3", style: "Deep Meditative Singing Bowls" },
      { id: "2", title: "Eucalyptus Mist", artist: "Thermae Spirit", duration: 280, bpm: 48, themeColor: "#C3D1CA", style: "Ultra-Slow Ambient Pad Drones" },
      { id: "3", title: "Gentle Rinse Ripple", artist: "Source Aura", duration: 345, bpm: 50, themeColor: "#A6BAC1", style: "Soft Water Floats with Flute" },
      { id: "4", title: "Mind Silence Touch", artist: "Zen Weaver", duration: 290, bpm: 52, themeColor: "#BAC7BE", style: "Ethereal Chimes and Warm Droning" },
      { id: "5", title: "Restorative Braid", artist: "Looming Shanti", duration: 310, bpm: 56, themeColor: "#C7D4B6", style: "Cozy Acoustic Sitar & Sitar Drone" }
    ],
    preset: {
      synthChords: [52, 59, 62, 66, 67], // Em9
      chordWaveform: "sine" as const,
      lfoRate: 0.08,
      chimeDensity: 0.8,
      dryerHum: 0.0,
      waterWash: 0.7,
      scissorsPattern: 0.5,
      ambientReverb: 0.95
    }
  }
];

// Curate music endpoint (takes design constraints and feeds to Gemini API or fallbacks)
app.post("/api/curate-music", async (req, res) => {
  const { style, timeOfDay, busyState, treatmentType, customRequest, lang } = req.body;

  try {
    const ai = getGeminiClient();

    // Check if Gemini API is available
    if (!ai) {
      console.log("No Gemini API key or SDK initialized. Using high-fidelity local procedural scheduler.");
      // Select the fallback that matches the requested vibe closest
      let selection = LOCAL_FALLBACKS[0];
      if (treatmentType === "hairspa" || customRequest?.toLowerCase().includes("spa") || customRequest?.toLowerCase().includes("relax")) {
        selection = LOCAL_FALLBACKS[2];
      } else if (timeOfDay === "afternoon" || timeOfDay === "evening" || busyState === "bustling") {
        selection = LOCAL_FALLBACKS[1];
      }
      return res.json({
        ...selection,
        isDemo: true,
        message: "Enjoy these beautiful fallback ambient recommendations, simulated locally in your browser."
      });
    }

    const systemPrompt = `You are a specialist music therapist and acoustic atmosphere designer for upscale, relaxing, and comfortable hair salons and hair spas.
You craft gorgeous background soundscapes. You combine a track elements list and exact parameters for a Web Audio synthesizer playing in the client browser.

Based on the parameters received, output a beautifully detailed JSON block containing:
1. "title": A descriptive, human, elegant title in ${lang === "th" ? "Thai language / ภาษาไทย" : "English language"}.
2. "explanation": A 2-sentence thoughtful description of why this arrangement suits the current salon atmosphere (referencing the chosen time, bustle level, and treatment type) in ${lang === "th" ? "Thai language / ภาษาไทย" : "English language"}.
3. "tracks": An array of exactly 5 visually pleasing instrumental tracks that fit the mood. Each track has:
   - "id": unique string "1" to "5"
   - "title": beautiful relaxing song title
   - "artist": appropriate serene styling-project or artist name
   - "duration": approximate duration in seconds (120 to 300)
   - "bpm": track tempo in BPM (45 to 90)
   - "themeColor": a gorgeous, warm aesthetic hex code (like #E6DFD3, #DCCFB8, #CBD5C0) matching the vibe
   - "style": instrumental description (e.g. "Ambient Acoustic Fender Rhodes", "Cozy Lo-Fi Acoustic Guitar", "Felt Piano Drones")
4. "preset": Configuration for our browser Web Audio synthesizer containing:
   - "synthChords": An array of exactly 5 MIDI note numbers for the lush baseline chord. MUST form safe, relaxing chord tones. For example:
     - Major 9th / 7th chords: [48, 55, 59, 62, 64] (Cmaj9), [53, 57, 60, 64, 69] (Fmaj9), [57, 60, 64, 67, 71] (Am9)
     - Deep spa chords: [50, 57, 60, 64, 67] (Dm9) or [52, 59, 62, 66, 67] (Em9/11)
   - "chordWaveform": Must be exactly one of "sine" or "triangle". Avoid "sawtooth" as it's too harsh for relaxing spas.
   - "lfoRate": LFO modulation rate in Hz (0.05 to 0.4) for sweeping waves on the warm synth pad.
   - "chimeDensity": Wind chimes chime rate (0.0 to 1.0)
   - "dryerHum": Low-frequency soothing brown dryer hum level (0.0 to 0.3)
   - "waterWash": Therapeutic running water volume/wash level (0.0 to 0.8)
   - "scissorsPattern": Scissor snipping speed pattern (0.0 to 5.0)
   - "ambientReverb": Reverb mix and feedback level (0.3 to 0.95)`;

    const userPrompt = `A client has requested a custom music and synth ambient configuration for their salon with the following details:
- Salon Design Style: ${style || "Cozy Chic"}
- Time of Day: ${timeOfDay || "Midday"}
- Bustle Level: ${busyState || "Steady"}
- Primary Treatment Area: ${treatmentType || "Haircut & Styling"}
- Client Custom Vibe Request: "${customRequest || "Something comforting, eye-safe, and deeply calming."}"

Please generate the optimal therapeutic sound profile.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["title", "explanation", "tracks", "preset"],
          properties: {
            title: { type: Type.STRING },
            explanation: { type: Type.STRING },
            tracks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["id", "title", "artist", "duration", "bpm", "themeColor", "style"],
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  artist: { type: Type.STRING },
                  duration: { type: Type.INTEGER },
                  bpm: { type: Type.INTEGER },
                  themeColor: { type: Type.STRING },
                  style: { type: Type.STRING }
                }
              }
            },
            preset: {
              type: Type.OBJECT,
              required: ["synthChords", "chordWaveform", "lfoRate", "chimeDensity", "dryerHum", "waterWash", "scissorsPattern", "ambientReverb"],
              properties: {
                synthChords: {
                  type: Type.ARRAY,
                  items: { type: Type.INTEGER }
                },
                chordWaveform: {
                  type: Type.STRING,
                  description: "Must be 'sine' or 'triangle'"
                },
                lfoRate: { type: Type.NUMBER },
                chimeDensity: { type: Type.NUMBER },
                dryerHum: { type: Type.NUMBER },
                waterWash: { type: Type.NUMBER },
                scissorsPattern: { type: Type.NUMBER },
                ambientReverb: { type: Type.NUMBER }
              }
            }
          }
        }
      }
    });

    const bodyText = response.text;
    if (!bodyText) {
      throw new Error("Received empty response string from Gemini model");
    }

    const curatedResult = JSON.parse(bodyText.trim());
    return res.json({
      ...curatedResult,
      isDemo: false
    });

  } catch (error) {
    console.error("Gemini compilation curation error, returning premium fallback scenario:", error);
    // Safe recovery to local fallback preset to ensure UI operates with zero downtime
    const selection = LOCAL_FALLBACKS[Math.floor(Math.random() * LOCAL_FALLBACKS.length)];
    return res.json({
      ...selection,
      isDemo: true,
      message: "Enjoy these beautiful procedurally curated fallback tracks."
    });
  }
});


// Setup development or production build flow
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serving built production static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Relaxing hair salon sound server actively listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
