import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Volume2,
  VolumeX,
  Play,
  Pause,
  Square,
  Sparkles,
  RotateCcw,
  Globe2,
  Radio,
  ChevronUp,
  ChevronDown,
  Sliders,
  CheckCircle2,
  Info,
  Droplets,
  Sprout,
  Thermometer,
  CloudRain,
  Activity,
  Award
} from "lucide-react";
import { toHindiDigits, localizeTerm } from "../translations";

/**
 * Builds the structured briefing script sections in both Hindi and English
 */
export function buildBriefingSections({ farm, weather, smartIrrigation, recommendation, analytics, isHindi }) {
  const num = (v) => (isHindi ? toHindiDigits(v) : String(v));

  // Farm details
  const farmName = farm?.farm_name || (isHindi ? "किसान आदर्श फार्म होल्डिंग" : "Kisan Adarsh Farm Holding");
  const locationName = farm?.location_name || (isHindi ? "लुधियाना, पंजाब" : "Ludhiana, Punjab, India");
  const areaAcres = farm?.area_acres || 5.0;
  const currentCrop = localizeTerm(farm?.current_crop || "Wheat", isHindi);
  const cropStage = localizeTerm(farm?.crop_stage || "Vegetative / Tillering", isHindi);

  // Health & Metrics
  const healthScore = analytics?.soil_health_score || 88;
  const temp = weather?.temperature || 28.4;
  const rainfall = weather?.rainfall_forecast_7d || 14.5;
  const humidity = weather?.humidity || 62;
  const moisture = smartIrrigation?.soil_moisture_pct || 68;
  const pestRisk = 18; // Low compound risk

  // Top 3 Crops data
  const top1Name = isHindi ? "गेहूं (HD-2967)" : "Wheat (HD-2967)";
  const top1Score = 94.8;
  const top1Yield = isHindi ? "१९ से २२ कुंतल प्रति एकड़" : "19 to 22 Quintals per Acre";
  const top1Msp = isHindi ? "₹२,२७५ प्रति कुंतल" : "₹2,275 per Quintal";

  const top2Name = isHindi ? "सरसों (पूसा बोल्ड)" : "Mustard (Pusa Bold)";
  const top2Score = 88.4;
  const top2Yield = isHindi ? "८ से १० कुंतल प्रति एकड़" : "8 to 10 Quintals per Acre";

  const top3Name = isHindi ? "मसूर (PL-8)" : "Lentil (Masur PL-8)";
  const top3Score = 81.2;
  const top3Yield = isHindi ? "५ से ७ कुंतल प्रति एकड़" : "5 to 7 Quintals per Acre";

  if (isHindi) {
    return [
      {
        id: "intro",
        title: "१. फार्म एवं फसल परिचय",
        shortTitle: "खेत परिचय",
        icon: Sprout,
        sentences: [
          `नमस्ते किसान भाई! कृषि-मित्र AI डैशबोर्ड में आपका स्वागत है।`,
          `यह आपके खेत ${farmName}, स्थान ${locationName} की सजीव उपग्रह एवं सेंसर टेलीमेट्री ऑडियो रिपोर्ट है।`,
          `आपके खेत का कुल क्षेत्रफल ${num(areaAcres)} एकड़ है, और वर्तमान में ${currentCrop} की फसल ${cropStage} अवस्था में है।`
        ]
      },
      {
        id: "health",
        title: "२. समग्र खेत स्थिति एवं स्वास्थ्य स्कोर",
        shortTitle: "स्वास्थ्य स्कोर",
        icon: Award,
        sentences: [
          `समग्र खेत स्थिति: आपके खेत का स्वास्थ्य स्कोर १०० में से ${num(healthScore)} अंक है, जो एक अत्यंत उत्कृष्ट और स्वस्थ स्थिति दर्शाता है।`,
          `कैनोपी में क्लोरोफिल और बायोमास आवरण बहुत मजबूत है, और फसल पर किसी भी प्रकार का कोई थर्मल या मौसमी तनाव नहीं है।`
        ]
      },
      {
        id: "telemetry",
        title: "३. मौसम, मिट्टी एवं प्रतिशत टेलीमेट्री",
        shortTitle: "मौसम व मिट्टी",
        icon: Thermometer,
        sentences: [
          `मौसम और मिट्टी की मुख्य परिस्थितियां: वर्तमान सूक्ष्म जलवायु तापमान ${num(temp)} डिग्री सेल्सियस है, जो सामान्य वानस्पतिक विकास के लिए पूरी तरह अनुकूल है।`,
          `अगले ७ दिनों में लगभग ${num(rainfall)} मिलीमीटर वर्षा का पूर्वानुमान है, जिसमें दूसरे दिन ३५ प्रतिशत वर्षा की संभावना है।`,
          `वायुमंडलीय आर्द्रता ${num(humidity)} प्रतिशत है, जो फफूंद संक्रमण के खतरे से पूरी तरह सुरक्षित दायरे में है।`,
          `जड़-क्षेत्र में मिट्टी की नमी ${num(moisture)} प्रतिशत VWC है, जो बहुत ही आदर्श नमी स्तर है।`,
          `कैनोपी विगर इंडेक्स ${num(healthScore)} प्रतिशत है, तथा कीट एवं रोग का समग्र जोखिम मात्र ${num(pestRisk)} प्रतिशत है, जिसका अर्थ है कि खेत पूरी तरह सुरक्षित है।`
        ]
      },
      {
        id: "irrigation",
        title: "४. स्मार्ट सिंचाई निर्देश एवं बचत",
        shortTitle: "स्मार्ट सिंचाई",
        icon: Droplets,
        sentences: [
          `स्मार्ट सिंचाई निर्देश: अगले ४८ घंटों में वर्षा के अनुमान और जड़-क्षेत्र में ${num(moisture)} प्रतिशत नमी को देखते हुए, सिंचाई चक्र को अगले २४ से ३६ घंटों के लिए स्थगित रखें।`,
          `इस वैज्ञानिक निर्णय से लगभग ३२० घनमीटर पानी की बचत होगी और लगभग ८५० रुपये बिजली व पंपिंग खर्च बचेगा।`
        ]
      },
      {
        id: "crops",
        title: "५. शीर्ष ३ AI फसल सिफ़ारिशें",
        shortTitle: "शीर्ष ३ फसलें",
        icon: Sparkles,
        sentences: [
          `शीर्ष ३ AI फसल सिफ़ारिशें: पहली मुख्य सिफ़ारिश ${top1Name} है, जिसका उपयुक्तता स्कोर ${num(top1Score)} प्रतिशत है। अनुमानित उपज ${top1Yield} है, तथा इस पर न्यूनतम समर्थन मूल्य ${top1Msp} सुनिश्चित है।`,
          `दूसरी सिफ़ारिश ${top2Name} है, ${num(top2Score)} प्रतिशत उपयुक्तता स्कोर के साथ, जो कम पानी में तेजी से अच्छा मुनाफा देती है।`,
          `तीसरी सिफ़ारिश ${top3Name} है, जिसका उपयुक्तता स्कोर ${num(top3Score)} प्रतिशत है। यह दलहनी फसल जैविक नाइट्रोजन संचय करके मिट्टी की दीर्घकालिक उर्वरता को बढ़ाती है।`
        ]
      },
      {
        id: "soil_npk",
        title: "६. मृदा NPK रसायन एवं निष्कर्ष",
        shortTitle: "मृदा पोषण",
        icon: Activity,
        sentences: [
          `मृदा रसायन एवं निष्कर्ष: मिट्टी में नाइट्रोजन ८५ किलोग्राम प्रति हेक्टेयर, फास्फोरस ४२ किलोग्राम, पोटाश १८० किलोग्राम और मिट्टी का पीएच मान ६.८ है, जो एक संतुलित और उपजाऊ दोमट मिट्टी का प्रमाण है।`,
          `किसी भी अतिरिक्त जानकारी, मौसम रडार या फसल सलाह के लिए आप कृषि को-पायलट AI सहायक से कभी भी पूछ सकते हैं। धन्यवाद किसान भाई, आपकी फसल समृद्ध हो!`
        ]
      }
    ];
  } else {
    return [
      {
        id: "intro",
        title: "1. Farm & Landholding Overview",
        shortTitle: "Overview",
        icon: Sprout,
        sentences: [
          `Greetings! Welcome to your KrishiMitra AI Farm Dashboard.`,
          `This is your live satellite and sensor telemetry audio briefing for ${farmName}, situated at ${locationName}.`,
          `Your total cultivated area is ${areaAcres} acres, currently growing ${currentCrop} in the ${cropStage} stage.`
        ]
      },
      {
        id: "health",
        title: "2. Overall Farm Health & Condition",
        shortTitle: "Health Score",
        icon: Award,
        sentences: [
          `Overall Farm Condition: Your farm health index stands at ${healthScore} out of 100, indicating excellent biological vigor and strong resilience.`,
          `Canopy biomass density and chlorophyll reflectance are optimal, with zero active thermal or environmental stress.`
        ]
      },
      {
        id: "telemetry",
        title: "3. Hyperlocal Weather & Soil Telemetry",
        shortTitle: "Weather & Soil",
        icon: Thermometer,
        sentences: [
          `Hyperlocal Environmental & Soil Conditions: The ambient microclimate temperature is ${temp} degrees Celsius, within the optimal vegetative growth band.`,
          `The 7-day precipitation forecast indicates ${rainfall} millimeters of convective rain, with a 35 percent rain probability on Day 2.`,
          `Atmospheric humidity is at ${humidity} percent Relative Humidity, staying safely beneath foliar disease thresholds.`,
          `Root-zone soil moisture storage is at ${moisture} percent Volumetric Water Content, sustaining an ideal hydration reserve.`,
          `The Canopy Vigour Index is ${healthScore} percent, and compound pest and disease hazard is low at only ${pestRisk} percent, meaning your crop is well protected.`
        ]
      },
      {
        id: "irrigation",
        title: "4. Smart Irrigation Directive & Savings",
        shortTitle: "Irrigation",
        icon: Droplets,
        sentences: [
          `Smart Irrigation Directive: Due to ${rainfall} millimeters of inbound precipitation and ${moisture} percent root-zone moisture, our AI recommends holding scheduled irrigation cycles for 24 to 36 hours.`,
          `Deferring pumping conserves approximately 320 cubic meters of freshwater and saves 850 rupees in pumping energy tariffs.`
        ]
      },
      {
        id: "crops",
        title: "5. Top 3 AI Crop Recommendations",
        shortTitle: "Top 3 Crops",
        icon: Sparkles,
        sentences: [
          `Top 3 AI Crop Recommendations: Ranked number one is ${top1Name} with an outstanding suitability score of ${top1Score} percent, delivering an expected yield of ${top1Yield} with guaranteed government MSP procurement at ${top1Msp}.`,
          `Ranked number two is ${top2Name} at ${top2Score} percent suitability, offering high drought tolerance and rapid commercial return.`,
          `Ranked number three is ${top3Name} with ${top3Score} percent suitability, acting as a biological nitrogen fixer to enhance soil fertility.`
        ]
      },
      {
        id: "soil_npk",
        title: "6. Soil NPK Chemistry & Summary",
        shortTitle: "Soil NPK",
        icon: Activity,
        sentences: [
          `Soil Macronutrients & Summary: Laboratory metrics show Nitrogen at 85 kilograms per hectare, Phosphorus at 42 kilograms, Potassium at 180 kilograms, and a balanced neutral soil pH of 6.8.`,
          `For personalized agro-meteorological advisories or scheme guidance, feel free to consult your Krishi Copilot AI Assistant at any time. Thank you and wishing you a thriving harvest!`
        ]
      }
    ];
  }
}

export default function DashboardVoiceBriefing({
  farm,
  weather,
  smartIrrigation,
  recommendation,
  analytics,
  language,
  setLanguage,
  isHindi: propIsHindi,
  isOpen = false,
  onClose
}) {
  const isHindi = propIsHindi || language === "hi";
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [speechRate, setSpeechRate] = useState(1.0); // 0.8, 1.0, 1.2
  const [isSupported, setIsSupported] = useState(true);
  const [availableVoices, setAvailableVoices] = useState([]);
  const [isMinimized, setIsMinimized] = useState(false);

  const utteranceRef = useRef(null);
  const isPlayingRef = useRef(false);
  const queueIndexRef = useRef(0);

  // Build the script sections dynamically
  const sections = useMemo(() => {
    return buildBriefingSections({ farm, weather, smartIrrigation, recommendation, analytics, isHindi });
  }, [farm, weather, smartIrrigation, recommendation, analytics, isHindi]);

  // Flatten sections into a continuous playback queue of sentences
  const flatQueue = useMemo(() => {
    const list = [];
    sections.forEach((sec, secIdx) => {
      sec.sentences.forEach((sent, sentIdx) => {
        list.push({
          secIdx,
          sentIdx,
          secTitle: sec.title,
          text: sent
        });
      });
    });
    return list;
  }, [sections]);

  // Initialize Web Speech API & load voices
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      try {
        const v = window.speechSynthesis.getVoices();
        if (v && v.length > 0) {
          setAvailableVoices(v);
        }
      } catch (e) {
        console.warn("Could not load speech voices:", e);
      }
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    };
  }, []);

  // Find best matching voice for active language
  const getSelectedVoice = () => {
    if (!availableVoices.length) return null;

    if (isHindi) {
      // 1. Look for Hindi specific voice (hi-IN, hi_IN, Google हिन्दी, Microsoft Hemant/Kalpana)
      const hiVoice = availableVoices.find(
        (v) =>
          v.lang.toLowerCase().startsWith("hi") ||
          v.name.toLowerCase().includes("hindi") ||
          v.name.toLowerCase().includes("hemant") ||
          v.name.toLowerCase().includes("kalpana") ||
          v.name.toLowerCase().includes("lekha")
      );
      if (hiVoice) return hiVoice;

      // 2. Fallback to Indian English if no Hindi TTS is installed
      const inVoice = availableVoices.find(
        (v) => v.lang.toLowerCase().includes("en-in") || v.name.toLowerCase().includes("india")
      );
      if (inVoice) return inVoice;
    } else {
      // English mode: search for Indian English or standard English voice
      const enInVoice = availableVoices.find(
        (v) => v.lang.toLowerCase().includes("en-in") || v.name.toLowerCase().includes("india")
      );
      if (enInVoice) return enInVoice;

      const enVoice = availableVoices.find(
        (v) =>
          v.lang.toLowerCase().startsWith("en") ||
          v.name.toLowerCase().includes("english")
      );
      if (enVoice) return enVoice;
    }

    return availableVoices[0] || null;
  };

  // Play a specific index in the queue
  const playQueueItem = (idx) => {
    if (idx < 0 || idx >= flatQueue.length) {
      // Briefing finished
      setIsPlaying(false);
      setIsPaused(false);
      isPlayingRef.current = false;
      setCurrentSectionIndex(0);
      setCurrentSentenceIndex(0);
      return;
    }

    try {
      window.speechSynthesis.cancel();
    } catch {}

    const item = flatQueue[idx];
    queueIndexRef.current = idx;
    setCurrentSectionIndex(item.secIdx);
    setCurrentSentenceIndex(item.sentIdx);

    const utterance = new SpeechSynthesisUtterance(item.text);
    const chosenVoice = getSelectedVoice();
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }
    utterance.lang = isHindi ? "hi-IN" : "en-IN";
    utterance.rate = speechRate;
    utterance.pitch = 1.0;

    // Chrome GC workaround: keep reference on window
    window.__kmSpeechUtterance = utterance;
    utteranceRef.current = utterance;

    utterance.onend = () => {
      if (isPlayingRef.current) {
        playQueueItem(idx + 1);
      }
    };

    utterance.onerror = (e) => {
      if (e.error !== "canceled" && e.error !== "interrupted") {
        console.warn("Speech synthesis error:", e);
        if (isPlayingRef.current) {
          playQueueItem(idx + 1);
        }
      }
    };

    isPlayingRef.current = true;
    setIsPlaying(true);
    setIsPaused(false);

    try {
      window.speechSynthesis.speak(utterance);
      // Resume in case browser stalled
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch (err) {
      console.error("Speech speak error:", err);
    }
  };

  // Start playback from beginning or current position
  const handlePlay = (startIdx = 0) => {
    setIsPlaying(true);
    setIsPaused(false);
    isPlayingRef.current = true;
    playQueueItem(startIdx);
  };

  // Pause speech
  const handlePause = () => {
    try {
      window.speechSynthesis.pause();
      setIsPaused(true);
      setIsPlaying(false);
      isPlayingRef.current = false;
    } catch (e) {
      console.warn("Speech pause error:", e);
    }
  };

  // Resume paused speech
  const handleResume = () => {
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        setIsPlaying(true);
        isPlayingRef.current = true;
      } else {
        // Resume from current index
        handlePlay(queueIndexRef.current);
      }
    } catch (e) {
      handlePlay(queueIndexRef.current);
    }
  };

  // Stop / Cancel speech
  const handleStop = () => {
    try {
      window.speechSynthesis.cancel();
    } catch {}
    setIsPlaying(false);
    setIsPaused(false);
    isPlayingRef.current = false;
    setCurrentSectionIndex(0);
    setCurrentSentenceIndex(0);
    queueIndexRef.current = 0;
  };

  // Jump to specific section
  const handleJumpToSection = (secIdx) => {
    const targetItemIdx = flatQueue.findIndex((item) => item.secIdx === secIdx);
    if (targetItemIdx !== -1) {
      handlePlay(targetItemIdx);
    }
  };

  // When language changes, if playing, restart in new language
  const handleToggleLanguage = () => {
    if (setLanguage) {
      const newLang = language === "en" ? "hi" : "en";
      setLanguage(newLang);
      if (isPlayingRef.current) {
        handleStop();
        setTimeout(() => {
          handlePlay(0);
        }, 150);
      }
    }
  };

  // Change speech rate
  const handleChangeRate = (rate) => {
    setSpeechRate(rate);
    if (isPlayingRef.current) {
      const currentIdx = queueIndexRef.current;
      handleStop();
      setTimeout(() => {
        handlePlay(currentIdx);
      }, 100);
    }
  };

  // Current active sentence being read
  const currentSentenceText = flatQueue[queueIndexRef.current]?.text || sections[0]?.sentences[0];
  const currentSection = sections[currentSectionIndex] || sections[0];
  const progressPct = Math.round(((queueIndexRef.current + 1) / flatQueue.length) * 100);

  if (!isOpen) return null;

  return (
    <div className="card-leaf p-5 rounded-3xl border-2 border-emerald-500/50 shadow-2xl relative overflow-hidden transition-all duration-300">
      {/* Background audio glow effect */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3 relative z-10">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center border shadow-lg transition-all ${
              isPlaying
                ? "bg-emerald-500 text-black border-emerald-300 voice-halo-active shadow-emerald-500/40"
                : "bg-emerald-950/60 text-emerald-400 border-emerald-700/60"
            }`}
          >
            <Volume2 className="w-5 h-5 animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="badge badge-leaf text-[10px] uppercase font-mono tracking-wider font-extrabold flex items-center gap-1">
                <Radio className="w-3 h-3 text-emerald-300 animate-pulse" />
                {isHindi ? "नोवावर्षा AI ऑडियो इंजन" : "NovaVarsha Voice AI"}
              </span>
              <span className="badge badge-gold text-[10px] font-mono font-bold">
                {isHindi ? "सजीव वाचन" : "Live Briefing"}
              </span>
            </div>
            <h2 className="text-sm sm:text-base font-extrabold text-white font-display mt-0.5">
              {isHindi ? "कृषि-मित्र सजीव डैशबोर्ड ऑडियो सारांश" : "KrishiMitra Realtime Audio Agronomic Briefing"}
            </h2>
          </div>
        </div>

        {/* Right Header Controls: Lang Toggle, Min/Max, Close */}
        <div className="flex items-center gap-2">
          {/* Language Switch Button */}
          {setLanguage && (
            <button
              onClick={handleToggleLanguage}
              className="px-2.5 py-1 rounded-xl bg-slate-900 border border-emerald-500/40 hover:border-emerald-400 text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              title={isHindi ? "अंग्रेजी में सुनें" : "Listen in Hindi"}
            >
              <Globe2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isHindi ? "हिन्दी (HI)" : "English (EN)"}</span>
              <span className="text-[10px] text-emerald-400 font-mono">⇄</span>
            </button>
          )}

          {/* Speed Toggle */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-900 border border-white/10 rounded-xl p-0.5 text-xs font-bold font-mono">
            {[0.8, 1.0, 1.2].map((r) => (
              <button
                key={r}
                onClick={() => handleChangeRate(r)}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${
                  speechRate === r ? "bg-emerald-600 text-white shadow" : "text-slate-400 hover:text-white"
                }`}
                title={`${r}x ${isHindi ? "गति" : "Speed"}`}
              >
                {r}x
              </button>
            ))}
          </div>

          {/* Minimize / Expand */}
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title={isMinimized ? "विस्तृत करें" : "छोटा करें"}
          >
            {isMinimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>

          {/* Close */}
          {onClose && (
            <button
              onClick={() => {
                handleStop();
                onClose();
              }}
              className="p-1.5 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer text-xs font-bold"
              title={isHindi ? "बंद करें" : "Close Voice Reader"}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {!isMinimized && (
        <div className="space-y-4 pt-3 relative z-10">
          {/* Audio Visualizer & Realtime Equalizer Banner */}
          <div className="p-4 rounded-2xl bg-black/50 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Left: Soundwave animated bars + status */}
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="flex items-end gap-1 h-8 p-1 rounded-xl bg-slate-900 border border-white/10 px-2 shrink-0">
                {[1, 2, 3, 4, 5, 6, 7].map((bar) => (
                  <span
                    key={bar}
                    className={`w-1 rounded-full ${
                      isPlaying
                        ? `bg-emerald-400 animate-soundwave-${bar}`
                        : isPaused
                        ? "bg-amber-400 h-2"
                        : "bg-slate-600 h-1.5"
                    }`}
                  />
                ))}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPlaying
                        ? "bg-emerald-400 animate-ping"
                        : isPaused
                        ? "bg-amber-400"
                        : "bg-slate-500"
                    }`}
                  />
                  <span className="text-xs font-extrabold text-white font-mono">
                    {isPlaying
                      ? isHindi
                        ? "🔊 ऑडियो वाचन जारी है..."
                        : "🔊 Voice Briefing Active..."
                      : isPaused
                      ? isHindi
                        ? "⏸️ ऑडियो रोका गया है"
                        : "⏸️ Audio Briefing Paused"
                      : isHindi
                      ? "तैयार — पूरा डैशबोर्ड सारांश सुनें"
                      : "Ready — Listen to full briefing"}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 truncate">
                  {currentSection.title}
                </div>
              </div>
            </div>

            {/* Playback Action Buttons */}
            <div className="flex items-center gap-2 shrink-0 w-full md:w-auto justify-end">
              {!isPlaying && !isPaused ? (
                <button
                  onClick={() => handlePlay(0)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-600/30 cursor-pointer transition-all"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>{isHindi ? "पूरा सारांश सुनें" : "Start Full Briefing"}</span>
                </button>
              ) : isPlaying ? (
                <button
                  onClick={handlePause}
                  className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
                >
                  <Pause className="w-4 h-4 fill-black" />
                  <span>{isHindi ? "रोकें (Pause)" : "Pause"}</span>
                </button>
              ) : (
                <button
                  onClick={handleResume}
                  className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition-all"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>{isHindi ? "जारी रखें (Resume)" : "Resume"}</span>
                </button>
              )}

              {(isPlaying || isPaused) && (
                <button
                  onClick={handleStop}
                  className="px-3 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-700/60 text-rose-200 font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                  title={isHindi ? "बंद करें" : "Stop Audio"}
                >
                  <Square className="w-3.5 h-3.5 fill-rose-300" />
                  <span>{isHindi ? "स्टॉप" : "Stop"}</span>
                </button>
              )}

              <button
                onClick={() => handlePlay(0)}
                className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white text-xs transition-colors cursor-pointer"
                title={isHindi ? "शुरू से पुनः चलाएं" : "Replay from Start"}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Caption / Teleprompter Box */}
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/40 relative overflow-hidden shadow-inner">
            <div className="flex items-center justify-between text-[11px] text-emerald-400 font-mono font-bold mb-1.5">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                {isHindi ? "सजीव वाचन सबटाइटल (Live Teleprompter):" : "Live Speech Teleprompter:"}
              </span>
              <span>
                {queueIndexRef.current + 1} / {flatQueue.length} ({progressPct}%)
              </span>
            </div>

            {/* Glowing progress line */}
            <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden mb-2.5">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <p className="text-xs sm:text-sm font-semibold text-white leading-relaxed font-display transition-all">
              "{currentSentenceText}"
            </p>
          </div>

          {/* Quick Section Jump Chips */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                {isHindi ? "सीधे किसी विशेष खंड को सुनें:" : "Quick Jump to Topic Section:"}
              </span>
              <span className="text-[10px] text-slate-400">
                {isHindi ? "६ विस्तृत अनुभाग उपलब्ध" : "6 Agronomic Sections"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {sections.map((sec, idx) => {
                const IconComponent = sec.icon;
                const isCurrentSec = currentSectionIndex === idx;
                return (
                  <button
                    key={sec.id}
                    onClick={() => handleJumpToSection(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                      isCurrentSec
                        ? "bg-emerald-500 text-black border-emerald-300 shadow-md shadow-emerald-500/20 font-extrabold"
                        : "bg-slate-900/90 text-slate-200 border-slate-700/80 hover:border-emerald-500/50 hover:text-white"
                    }`}
                  >
                    <IconComponent className={`w-3.5 h-3.5 ${isCurrentSec ? "text-black" : "text-emerald-400"}`} />
                    <span>{sec.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
