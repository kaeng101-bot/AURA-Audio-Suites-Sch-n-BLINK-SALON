export interface TranslationSet {
  // Common / Header
  appTitle: string;
  appSubtitle: string;
  navAtmos: string;
  navTracks: string;
  navMixer: string;
  navInsights: string;
  langSwitch: string;
  muteLabel: string;
  mutedText: string;
  
  // Audio Gate Blocker
  unlockTitle: string;
  unlockSubtitle: string;
  unlockDesc: string;
  unlockButton: string;

  // Active Atmos Header Card
  defaultVibeLabel: string;
  geminiVibeLabel: string;
  acousticModeling: string;
  modelingStatus: string;
  comfortGrade: string;

  // Vibe Selector (Architect)
  architectTitle: string;
  architectDesc: string;
  interiorTitle: string;
  timeTitle: string;
  crowdTitle: string;
  focusTitle: string;
  specialTitle: string;
  specialOptional: string;
  specialPlaceholder: string;
  compileBtn: string;
  compileBtnLoading: string;

  // Vibe Values: style
  styleMinimalist: string;
  styleMinimalistDesc: string;
  styleBoho: string;
  styleBohoDesc: string;
  styleModern: string;
  styleModernDesc: string;
  styleCozy: string;
  styleCozyDesc: string;
  styleCoastal: string;
  styleCoastalDesc: string;

  // Vibe Values: time
  timeMorning: string;
  timeMidday: string;
  timeSunset: string;

  // Vibe Values: crowd
  crowdQuiet: string;
  crowdQuietLabel: string;
  crowdQuietDesc: string;
  crowdSteady: string;
  crowdSteadyLabel: string;
  crowdSteadyDesc: string;
  crowdBustling: string;
  crowdBustlingLabel: string;
  crowdBustlingDesc: string;

  // Vibe Values: areas
  areaStyling: string;
  areaStylingLabel: string;
  areaStylingDesc: string;
  areaWash: string;
  areaWashLabel: string;
  areaWashDesc: string;
  areaColoring: string;
  areaColoringLabel: string;
  areaColoringDesc: string;
  areaScalp: string;
  areaScalpLabel: string;
  areaScalpDesc: string;

  // Atmosphere Controller
  controllerActiveAtmos: string;
  controllerTitleFallback: string;
  controllerArtistFallback: string;
  controllerStatusWaiting: string;
  controllerPlaylistHeader: string;
  controllerTrackTimeBadge: string;
  controllerPauseTrack: string;
  controllerPlayTrack: string;

  // Manual Soundboard
  mixerTitle: string;
  mixerDesc: string;
  mixerEngineNotice: string;
  mixerLfoLabel: string;
  mixerLfoDesc: string;
  mixerDryerLabel: string;
  mixerDryerDesc: string;
  mixerWaterLabel: string;
  mixerWaterDesc: string;
  mixerScissorsLabel: string;
  mixerScissorsDesc: string;
  mixerLofiLabel: string;
  mixerLofiDesc: string;
  mixerInstrumentsHeader: string;
  mixerChimesButton: string;
  mixerScissorsButton: string;
  mixerBowlButton: string;

  // Footer Insights Cards
  insightMaskTitle: string;
  insightMaskDesc: string;
  insightSopoTitle: string;
  insightSopoDesc: string;
  insightCustomTitle: string;
  insightCustomDesc: string;

  // Helper Modal Guide
  guideTitle: string;
  guideDesc: string;
  guideSubHeading: string;
  guideStep1: string;
  guideStep2: string;
  guideStep3: string;
  guideStep4: string;
  guideStep5: string;
  guideStep6: string;
  guideFooterText: string;
  guideCloseBtn: string;

  // Global control buttons
  pauseAtmosBtn: string;
  resumeAtmosBtn: string;
}

export const translations: Record<"th" | "en", TranslationSet> = {
  th: {
    appTitle: "AURA | AUDIO SUITES",
    appSubtitle: "ระบบเสียงบำบัดสำหรับซาลอน • โหมดพิเศษ 432Hz",
    navAtmos: "สถาปัตยกรรมเสียง",
    navTracks: "คอลเลกชันเพลง",
    navMixer: "เครื่องผสมเสียง",
    navInsights: "ประโยชน์วิชาการ",
    langSwitch: "TH",
    muteLabel: "ปิดเสียงทั้งหมด",
    mutedText: "ปิดเสียง",

    unlockTitle: "เปิดใช้งานระบบเสียงบำบัดซาลอน",
    unlockSubtitle: "ปรับสมดุลคลื่นเสียงตามสภาพแวดล้อมทางธรรมชาติ",
    unlockDesc: "เชื่อมต่อเบราว์เซอร์ของคุณกับตัวสร้างเสียงความถี่พิเศษ AURA เพื่อสัมผัสประสาทสัมผัสแบบกลมกลืน รวมถึงระบบเสียงสังเคราะห์ คลื่นความถี่ผ่อนคลาย และเครื่องผสมบรรยากาศรอบตัว",
    unlockButton: "เปิดระบบบรรยากาศ (Initialize Atmos Engine)",

    defaultVibeLabel: "บรรยากาศเริ่มต้นของซาลอน",
    geminiVibeLabel: "บรรยากาศที่คัดสรรโดยผู้เชี่ยวชาญ Gemini AI",
    acousticModeling: "แบบจำลองอะคูสติกซาลอนเฉพาะบุคคล",
    modelingStatus: "คลื่นความถี่บำบัด 432Hz ทำงานอยู่",
    comfortGrade: "ระดับความสบายสูงสุด • พรีเมียมแอมเบียนต์",

    architectTitle: "สถาปนิกดีไซน์บรรยากาศ",
    architectDesc: "ปรับแต่งสภาพแวดล้อมเพื่อกลบเสียงรบกวน เจมินาย AI จะช่วยจัดคิวเพลงและแต่งความถี่เสียงให้เหมาะสมกับสไตล์การตกแต่งภายในของร้านและงานบริการ",
    interiorTitle: "ดีไซน์และการตกแต่งร้านซาลอน",
    timeTitle: "ช่วงเวลาในแต่ละวัน",
    crowdTitle: "ปริมาณลูกค้าและความคึกคักในร้าน",
    focusTitle: "พื้นที่และบริการหลักในร้าน",
    specialTitle: "ความต้องการเพิ่มเติม / คำขอพิเศษบำบัด",
    specialOptional: "เลือกใส่ได้",
    specialPlaceholder: "เช่น ขอเสียงโทนฝนตกคลอเบาๆ กลิ่นอายคล้ายเช้าวันอาทิตย์ที่แสนอบอุ่น...",
    compileBtn: "ประมวลการจัดบรรยากาศด้วย Gemini",
    compileBtnLoading: "กำลังถอดรหัสคลื่นเสียงธรรมชาติ...",

    styleMinimalist: "ดีไซน์ลอฟต์ มินิมอล (Minimalist Loft)",
    styleMinimalistDesc: "ปูนเปลือยดิ่ง, โทนขาวคลีน, โครงกระจกอุตสาหกรรม และความเรียบง่ายเรียบหรู",
    styleBoho: "โบโฮชิค ธรรมชาติ (Boho Chic)",
    styleBohoDesc: "ใบไม้สีเขียวอบอุ่น, งานทำมือเชือกถักมาคราเม, เฟอร์นิเจอร์เอิร์ธโทนสบายตาสุดฟิน",
    styleModern: "โมเดิร์นลักชูรี หรูหรา (Modern Luxury)",
    styleModernDesc: "ลายหินอ่อนตัดขอบทองแชมเปญ, มีความโมเดิร์นคอนทราสต์ที่โฉบเฉี่ยวสง่างาม",
    styleCozy: "โคซี่ วินเทจ ย้อนยุค (Cozy Vintage)",
    styleCozyDesc: "งานไม้เนื้ออุ่น, เก้าอี้หนังคลาสสิกแท้, แผ่นเสียงไวนิล และกลิ่นอายย้อนยุคอบอุ่น",
    styleCoastal: "ชายทะเล สงบผ่อนคลาย (Coastal Serene)",
    styleCoastalDesc: "ไม้ฟอกโทนสีฟ้าอ่อน, ผ้าลินินบางเบาคลุมหน้าต่าง, ลมทะเลพัดผ่านชายฝั่ง",

    timeMorning: "ยามเช้าอันสดใส (Morning Ease)",
    timeMidday: "กลางวันผ่อนคลาย (Midday Calm)",
    timeSunset: "เย็นค่ำแสนสงบ (Sunset Wind-down)",

    crowdQuiet: "Quiet Studio",
    crowdQuietLabel: "สตูดิโอเงียบสงบ (ลูกค้า 1-2 ท่าน)",
    crowdQuietDesc: "เป็นส่วนตัวสูง ต้องการเสียงดนตรีคลอบางเบาแสนอบอุ่น",
    crowdSteady: "Steady Vibe",
    crowdSteadyLabel: "ไหลเวียนสม่ำเสมอ (ระดับสแตนดาร์ด)",
    crowdSteadyDesc: "มีเสียงพูดคุยเบาๆ ในห้อง ต้องการคลื่นผ่อนคลายกลมกลืน",
    crowdBustling: "Bustling Salon",
    crowdBustlingLabel: "คึกคักหนาแน่น (ลูกค้าเต็มทุกเก้าอี้)",
    crowdBustlingDesc: "มีเสียงไดร์เป่าผมและจัดทรงรอบตัว ต้องการคลื่นความถี่สูงมากลบเสียงรบกวน",

    areaStyling: "Styling & Cuts",
    areaStylingLabel: "ตัดซอยและแต่งทรงผม",
    areaStylingDesc: "เน้นคลื่นความถี่กลมกลืนลดความดันโลหิตและจังหวะจริตเล็มผมแบบสม่ำเสมอ",
    areaWash: "Wash Station",
    areaWashLabel: "เตียงสระและทรีตเมนต์น้ำ",
    areaWashDesc: "คลื่นกลบเสียงไดร์รอบตัว ประสานจริตกระแสสายน้ำชโลมใจที่ผ่อนคลาย",
    areaColoring: "Hair Coloring",
    areaColoringLabel: "ทำสีผมและบำรุงลึก",
    areaColoringDesc: "ดนตรีบีทเนิบนุ่มสบายๆ สำหรับเซสชันยาวผ่อนคลายแบบมีระดับ",
    areaScalp: "Scalp Spa",
    areaScalpLabel: "สปาหนังศีรษะและบำรุงประสาท",
    areaScalpDesc: "สมาธิขั้นสูงสุด ปลดเปลื้องทุกอาการสายตาเหนื่อยล้าด้วยเสียงดนตรีบำบัดลึกซึ้ง",

    controllerActiveAtmos: "Atmosphere บรรยากาศที่กำลังทำงาน",
    controllerTitleFallback: "เตรียมคลื่นเสียงบำบัดผ่อนคลาย",
    controllerArtistFallback: "โหมดความเงียบสงบอย่างเป็นธรรมชาติ",
    controllerStatusWaiting: "ระบบกำลังรอเพื่อโหลดการจัดความถี่เสียง",
    controllerPlaylistHeader: "Atmos คอลเลกชันธรรมชาติ",
    controllerTrackTimeBadge: "คัดสรรเซสชัน 20 นาที",
    controllerPauseTrack: "หยุดเพลงชั่วคราว",
    controllerPlayTrack: "เล่นเพลงบรรเลง",

    mixerTitle: "เครื่องผสมบรรยากาศอะคูสติก",
    mixerDesc: "ผสมผสานคลื่นความปลอดภัยในใจ สรรค์สร้างบรรยากาศร้านซาลอนร่วมกับเสียงดนตรีหลัก หรือแตะเครื่องดนตรีคลาสสิกจำลอง",
    mixerEngineNotice: "หมายเหตุ: แถบเลื่อนปรับแต่งเสียงจะทำงานเมื่อคุณเปิดใช้งานสถาปัตยกรรมเสียงบำบัด (Atmos Engine) ด้านบนแล้ว",
    mixerLfoLabel: "คลื่นแกว่งความนุ่มนวล (Resonance Sweep)",
    mixerLfoDesc: "ควบคุมความเร็วรอบการกวาดเสียง LFO เพื่อขจัดอาการเหนื่อยล้าของหู",
    mixerDryerLabel: "เสียงอุ่นสปา (Therapeutic Spa Air)",
    mixerDryerDesc: "เสียงหมุนอุ่นๆ แบบอบใบหน้าหรือเซตลอนผมเพื่อสร้างเสียงสีขาวสบายน่าหลับ",
    mixerWaterLabel: "สายน้ำวอชสเปรย์ (Rinsing Shampoo Water)",
    mixerWaterDesc: "เสียงน้ำไหลระลอกคลื่นสระอย่างต่อเนื่องเพื่อกลบเสียงอึกทึกรอบกาย",
    mixerScissorsLabel: "กรรไกรแมคคานิคัล (Aesthetic Scissors Snips)",
    mixerScissorsDesc: "เสียงสึบสับตัดเล็มกรรไกรเหล็กผสานจังหวะเร้าสมองส่วนบนอย่างเพลิดเพลิน",
    mixerLofiLabel: "Lofi Percussion (จังหวะกลองพรีเมียม)",
    mixerLofiDesc: "เพิ่มหรือลดจังหวะกลอง Lofi ในการทำทรีตเมนต์ (Kick, Snares & Hi-hat)",
    mixerInstrumentsHeader: "เครื่องดนตรีจำลองประสาทสัมผัส",
    mixerChimesButton: "เขย่ากิ่งกระพรวน",
    mixerScissorsButton: "คลิปกรรไกรเล็ม",
    mixerBowlButton: "เคาะระฆังทิเบต",

    insightMaskTitle: "Stress Masking กลบเสียงแฝง",
    insightMaskDesc: "เสียงคลื่นความถี่ต่ำของฐานคอร์ดในช่วงไฟลท์ 412Hz - 432Hz จะวางทับเสียงไดร์ เสียงกริ่ง และเสียงกรรไกรรอบข้างได้อย่างแนบเนียนปลอดภัย",
    insightSopoTitle: "Acoustic Sleeping เหนี่ยวนำผ่อนคลาย",
    insightSopoDesc: "สเป็กตรัมเสียงรำงับประสาทแบบ Pink และ Brown Noise ช่วยจำลองเสียงพัดลมตู้ควบคุมนุ่มลึก ขับกล่อมเซสชันทรีตเมนต์ทำสีที่ยาวนานให้หลับสบายกว่าที่เคย",
    insightCustomTitle: "AI Curation ปรับอัติโนมัติ",
    insightCustomDesc: "ระบบเจมินาย AI ทำการรวบรวมรสนิยม คัดกรองตัวเลือกส่งข้อมูลเวกเตอร์แบบเรียลไทม์มาเปลี่ยนเสียงเครื่องสังเคราะห์แสงบนเว็บบราวเซอร์ของคุณทันที",

    guideTitle: "คู่มือการใช้งานระบบ AURA Atmos",
    guideDesc: "ระบบความปลอดภัยทางเสียงที่ได้รับการปูพื้นฐานมาอย่างใส่ใจ เพื่อปรับสมดุลทางอารมณ์และต้อนรับลูกค้าคนสำคัญที่สุดของ Schön Blink Salon ในระหว่างการใช้บริการ",
    guideSubHeading: "ขั้นตอนและเทคนิควิธีปรับใช้:",
    guideStep1: "คลิกปุ่ม **เปิดระบบบรรยากาศ (Initialize Atmos Engine)** ปลดล็อกความถี่ Web Audio จากระบบบราวเซอร์",
    guideStep2: "**วิธีหยุดเสียงชั่วคราว (เมื่อจำเป็น):** คลิกปุ่ม **หยุดเสียง (Pause Atmos)** บริเวณแถบแอปบาร์บนสุดด้านขวา เพื่อหยุดเสียงสังเคราะห์รอบลูปและเพลงคลอบำบัดทันที และกด **เล่นต่อ (Resume Atmos)** เพื่อดำเนินต่อเนื่อง",
    guideStep3: "**เพิ่มลดปุ่มจังหวะ (Lofi Rhythm):** เลื่อนมาข้างล่างสุดของช่องเครื่องผสมเสียงบำบัด แล้วคุณจะเห็นแถบปรับสไลด์ **Lofi Percussion (จังหวะกลองพรีเมียม)** สามารถใช้เมาส์เลื่อนเร่งกลองสลับจังหวะเบาๆ (กลองทุ้ม, แป้นเคาะแปรง, ไฮแฮท) เพื่อสร้างจินตนาการคาเฟ่แบบคูลๆ ได้",
    guideStep4: "ใช้ส่วน **สถาปนิกดีไซน์บรรยากาศ** เพื่อป้อนลักษณะตกแต่งร้าน ยามเวลา ช่วงจำนวนลูกค้า และคำขอพิเศษสุดแสนจินตนาการของคุณ",
    guideStep5: "กดปุ่ม **ประมวลการจัดบรรยากาศด้วย Gemini** บรรเลงเพลงและดึงชุดการตั้งค่าระดับเสียงบำบัดที่ถอดคลื่นเสียงโดยตรงผ่านปัญญาประดิษฐ์",
    guideStep6: "สลับปรับเร่งเสียงลมกระดิ่ง, เสียงสระล้างน้ำไหล, เสียงขับใบพัดลมส้ม สรรสร้างสูตรการนอนที่ผ่อนคลายที่สุดของคุณได้อย่างอิสระ",
    guideFooterText: "สถาปัตยกรรมวิชาการด้านประสาทสัมผัสทางจิตและกลิ่นอายธรรมชาติ ช่วยเสริมสร้างระดับประสบการณ์ระดับ Hi-End ท่องซาลอนอย่างไร้ความกังวล",
    guideCloseBtn: "รับทราบและเข้าใจการบำบัดเสียง",

    pauseAtmosBtn: "หยุดเสียง (Pause Atmos)",
    resumeAtmosBtn: "เล่นต่อ (Resume Atmos)"
  },
  en: {
    appTitle: "AURA | AUDIO SUITES",
    appSubtitle: "Salon Acoustic Treatment • 432Hz Core Mode",
    navAtmos: "Sound Architect",
    navTracks: "Curated Tracks",
    navMixer: "Soundboard Mixer",
    navInsights: "Insights",
    langSwitch: "EN",
    muteLabel: "Mute All Audio",
    mutedText: "Muted",

    unlockTitle: "Unlock Natural Atmospheric Flow",
    unlockSubtitle: "Connect your browser to the AURA natural generators",
    unlockDesc: "Unlocks the continuous relaxing procedural chord drone, gentle organic synthetic sweeps, random wind-chimes trigger schedule, and fully custom cozy environment mixers.",
    unlockButton: "Initialize Atmos Engine",

    defaultVibeLabel: "Default Studio Vibe",
    geminiVibeLabel: "Gemini AI Curated Atmosphere",
    acousticModeling: "Customized Salon Acoustic Modeling",
    modelingStatus: "Harmonized 432Hz healing soundwaves live",
    comfortGrade: "Comfort Grade • Premium Ambient",

    architectTitle: "Atmosphere Architect",
    architectDesc: "Configure safety sound conditions. Gemini AI will synthesize music lists and sound configurations to match your interior design style and work areas.",
    interiorTitle: "Interior Design Aesthetic",
    timeTitle: "Time of Day",
    crowdTitle: "Salon Crowd State",
    focusTitle: "Primary Treatment Focus",
    specialTitle: "Special Request / Cozy Prompts",
    specialOptional: "Optional",
    specialPlaceholder: "e.g. Rainy mood with Sage cozy ambiance, quiet Sunday morning wood plucks...",
    compileBtn: "Compile Atmosphere with Gemini",
    compileBtnLoading: "Analyzing Atmospheric Notes...",

    styleMinimalist: "Minimalist Loft",
    styleMinimalistDesc: "Crisp white, raw concrete, industrial glass, high clean lines",
    styleBoho: "Boho Chic",
    styleBohoDesc: "Warm foliage, macramé, earthy tones, cozy plants",
    styleModern: "Modern Luxury",
    styleModernDesc: "Marble gold fixtures, sleek high contrast, polished design",
    styleCozy: "Cozy Vintage",
    styleCozyDesc: "Warm wood, leather chairs, vinyl records, yesteryear comfort",
    styleCoastal: "Coastal Serene",
    styleCoastalDesc: "Pale blue woods, linen drapery, airy beachwood wind",

    timeMorning: "Morning Ease",
    timeMidday: "Midday Calm",
    timeSunset: "Sunset Wind-down",

    crowdQuiet: "Quiet Studio",
    crowdQuietLabel: "Peaceful Studio (1-2 Clients)",
    crowdQuietDesc: "Quiet & intimate. Needs delicate background comfort waves",
    crowdSteady: "Steady Vibe",
    crowdSteadyLabel: "Steady Flow (Balanced)",
    crowdSteadyDesc: "Gentle background bustle. Balanced acoustic mask waves",
    crowdBustling: "Bustling Salon",
    crowdBustlingLabel: "Bustling House (Fully Loaded)",
    crowdBustlingDesc: "High hair-dryer activity. Maximum acoustic shielding needed",

    areaStyling: "Styling & Cuts",
    areaStylingLabel: "Styling & Cuts",
    areaStylingDesc: "Symmetrical scissor clipping rhythm, blood pressure smoothing",
    areaWash: "Wash Station",
    areaWashLabel: "Wet Wash & Rinse",
    areaWashDesc: "Therapeutic sweeping sound of water to cover dry noise",
    areaColoring: "Hair Coloring",
    areaColoringLabel: "Color Balayage Lounge",
    areaColoringDesc: "Cozy, longer-duration chill beats to drift away easily",
    areaScalp: "Scalp Spa",
    areaScalpLabel: "Scalp Renewal Clinic",
    areaScalpDesc: "Deep meditative focus, zero dryness, restorative frequencies",

    controllerActiveAtmos: "Active Atmosphere",
    controllerTitleFallback: "Spooling Serene Vibe",
    controllerArtistFallback: "Acoustic Silence Generator",
    controllerStatusWaiting: "Procedural soundscape is waiting to start",
    controllerPlaylistHeader: "Atmos Collection",
    controllerTrackTimeBadge: "~20 Min Suites",
    controllerPauseTrack: "Pause Track",
    controllerPlayTrack: "Play Track",

    mixerTitle: "Acoustic Vibe Mixer",
    mixerDesc: "Blend cozy salon environmental frequencies. Adjust sliders over active music or tap virtual instruments below.",
    mixerEngineNotice: "Note: Mixers will modify the sound once the main Atmos Engine is started above.",
    mixerLfoLabel: "Resonance Sweep (LFO)",
    mixerLfoDesc: "Modulation cycle sweep rate to prevent ear sensory fatigue",
    mixerDryerLabel: "Comfort Hum (Blow Dryer)",
    mixerDryerDesc: "Soothing brown-noise airflow hum simulating client relaxation caps",
    mixerWaterLabel: "Shampoo Sink Stream",
    mixerWaterDesc: "Therapeutic water splash to wash out distracting high noises",
    mixerScissorsLabel: "Rhythmic Clippers/Scissors",
    mixerScissorsDesc: "Aesthetic ASMR clips providing reassuring and satisfying timing",
    mixerLofiLabel: "Lofi Percussion (Precussion Drums)",
    mixerLofiDesc: "Enhance or reduce Lofi beats during treatment (Kick, Snares & Hi-hat)",
    mixerInstrumentsHeader: "Virtual Tactile Instruments",
    mixerChimesButton: "Ring Chimes",
    mixerScissorsButton: "Clipping",
    mixerBowlButton: "Tibetan Bowl",

    insightMaskTitle: "Stress Masking Science",
    insightMaskDesc: "Continuous 412Hz - 432Hz deep base drone chords gently overlay street chatter, hair washing spray, and ambient clipper rings safely.",
    insightSopoTitle: "Auditory Soporifics",
    insightSopoDesc: "Synthesized pink and brown noises act as deep, sleep-inducing cabinet hum filters, keeping coloring sessions tranquil for hours.",
    insightCustomTitle: "Real-time AI Curation",
    insightCustomDesc: "Our Gemini AI curates instrumental track progressions and feeds specific frequency MIDI vectors down to your local browser synthesizers instantly due to our server integration.",

    guideTitle: "Aura Atmos Guide",
    guideDesc: "Thoughtfully crafted soundproofing and acoustic design tailored to elevate comfort levels and soothe esteemed clients at Schön Blink Salon.",
    guideSubHeading: "Operations Manual or Key Controls:",
    guideStep1: "Click **Initialize Atmos Engine** to start and unlock the continuous synthesizer Web Audio framework.",
    guideStep2: "**How to Stop All Sounds (วิธีหยุดเสียง):** Click the **หยุดเสียง (Pause Atmos)** button in the top bar to stop all synthesis loops and music immediately. Click **เล่นต่อ (Resume Atmos)** to continue where you left off.",
    guideStep3: "**Adjusting Beats (จังหวะ Lofi):** Scroll to the bottom of the **Acoustic Vibe Mixer** card on the right and turn up the **Lofi Percussion (จังหวะกลองพรีเมียม)** slider to add relaxing, beautiful drum beats (composed of soft kick, snare, and hi-hats).",
    guideStep4: "Use the **Atmosphere Architect** to select your salon's design style, time of day, and special customized requests.",
    guideStep5: "Tap **Compile Atmosphere with Gemini** to let our model generate tracks and load synthesizer settings.",
    guideStep6: "Tweak and blend wind chimes, washing water sprays, and dryer comfort hums. Try striking virtual tactile bells anytime.",
    guideFooterText: "Continuous, non-fatiguing playback. Ideal for high-end boutique styling chairs or relaxing back-wash basins.",
    guideCloseBtn: "Understand & Relax",

    pauseAtmosBtn: "Pause Atmos",
    resumeAtmosBtn: "Resume Atmos"
  }
};
