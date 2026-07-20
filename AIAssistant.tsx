import React, { useState, useEffect } from "react";
import { Play, Pause, AlertTriangle, Check, RefreshCw, Activity, Layers, ShieldAlert } from "lucide-react";
import { translations, LanguageType } from "../translations";
import { LoomStatus } from "../types";

interface Props {
  language: LanguageType;
}

export default function SmartMonitoring({ language }: Props) {
  const t = translations[language];

  // Mock Loom data
  const [loom, setLoom] = useState<LoomStatus>({
    id: "loom-1",
    name: "Loom #1 (Kanchipuram Silk)",
    status: "weaving",
    speedRPM: 82,
    temperatureC: 28,
    tensionGrams: 240,
    vibrationLevel: "Normal",
    completedMeters: 14.2,
    targetMeters: 18.0,
    yarnType: "Zari Pure Silk",
    countValue: "2/120 Denier Silk",
  });

  const [threadBreakAlert, setThreadBreakAlert] = useState(true);

  // Live telemetry simulation
  useEffect(() => {
    if (loom.status !== "weaving") return;

    const interval = setInterval(() => {
      setLoom((prev) => {
        const delta = Math.random() > 0.8 ? 0.1 : 0.05;
        const nextMeters = Math.min(prev.completedMeters + delta, prev.targetMeters);
        
        // Slightly fluctuate speed and tension
        const speedNoise = Math.floor((Math.random() - 0.5) * 4);
        const tensionNoise = Math.floor((Math.random() - 0.5) * 10);
        
        return {
          ...prev,
          completedMeters: parseFloat(nextMeters.toFixed(2)),
          speedRPM: Math.max(75, Math.min(90, prev.speedRPM + speedNoise)),
          tensionGrams: Math.max(220, Math.min(260, prev.tensionGrams + tensionNoise)),
          status: nextMeters >= prev.targetMeters ? "paused" : "weaving",
        };
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [loom.status]);

  const toggleLoomStatus = () => {
    setLoom((prev) => ({
      ...prev,
      status: prev.status === "weaving" ? "paused" : "weaving",
      speedRPM: prev.status === "weaving" ? 0 : 82,
    }));
  };

  const mendThread = () => {
    setThreadBreakAlert(false);
    // Restore normal loom params
    setLoom((prev) => ({
      ...prev,
      status: "weaving",
      speedRPM: 82,
      vibrationLevel: "Normal",
    }));
  };

  const triggerMockError = () => {
    setThreadBreakAlert(true);
    setLoom((prev) => ({
      ...prev,
      status: "paused",
      speedRPM: 0,
      vibrationLevel: "Warning",
    }));
  };

  const progressPercent = Math.min(100, Math.round((loom.completedMeters / loom.targetMeters) * 100));

  return (
    <div className="space-y-6">
      {/* Thread Breakage Alert Banner */}
      {threadBreakAlert && (
        <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-5 shadow-sm animate-pulse">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-red-500 text-white rounded-full">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <div className="flex-1 space-y-1">
              <h4 className="font-bold text-red-900 text-lg flex items-center">
                <AlertTriangle className="mr-2 h-5 w-5 text-red-600" />
                {t.alertTitle}
              </h4>
              <p className="text-red-700 font-medium">
                {t.alertThreadBreak}
              </p>
              <div className="pt-3">
                <button
                  id="mend-thread-btn"
                  onClick={mendThread}
                  className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center space-x-2 text-base transition-colors"
                >
                  <Check className="h-5 w-5" />
                  <span>{language === "ta" ? "நூல் இணைத்து விட்டேன்" : "Thread Repaired & Start"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Loom Status Card */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-600 font-mono">
              {loom.yarnType} • {loom.countValue}
            </span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{loom.name}</h3>
          </div>
          <span
            className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-bold border-2 ${
              loom.status === "weaving"
                ? "bg-emerald-50 text-emerald-700 border-emerald-500 animate-pulse"
                : loom.status === "paused"
                ? "bg-amber-50 text-amber-700 border-amber-500"
                : "bg-gray-50 text-gray-700 border-gray-400"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-current mr-2"></span>
            {loom.status === "weaving" ? t.weaving : loom.status === "paused" ? t.paused : t.offline}
          </span>
        </div>

        {/* Meters Production Circle Progress */}
        <div className="my-8 flex flex-col items-center">
          <div className="relative flex items-center justify-center">
            {/* SVG Progress Circle */}
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-gray-100 fill-none"
                strokeWidth="14"
              />
              <circle
                cx="80"
                cy="80"
                r="70"
                className="stroke-teal-600 fill-none transition-all duration-500"
                strokeWidth="14"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * progressPercent) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-black text-slate-800 font-sans">{progressPercent}%</span>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-0.5">{t.completed}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-center mt-6 w-full max-w-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500 font-medium">{t.completed}</p>
              <p className="text-xl font-bold text-slate-800 mt-0.5">{loom.completedMeters} m</p>
            </div>
            <div className="bg-slate-50 p-3 rounded-xl border border-gray-100">
              <p className="text-xs text-gray-500 font-medium">{t.target}</p>
              <p className="text-xl font-bold text-slate-800 mt-0.5">{loom.targetMeters} m</p>
            </div>
          </div>
        </div>

        {/* Big Large Button for Rural Weavers (Large Touch Target) */}
        <div className="grid grid-cols-1 gap-4 pt-2">
          <button
            id="toggle-loom-btn"
            onClick={toggleLoomStatus}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center space-x-3 shadow-md transition-all ${
              loom.status === "weaving"
                ? "bg-slate-800 text-white hover:bg-slate-900"
                : "bg-teal-600 text-white hover:bg-teal-700"
            }`}
          >
            {loom.status === "weaving" ? (
              <>
                <Pause className="h-6 w-6" />
                <span>{language === "ta" ? "தறியை நிறுத்து" : "Pause Loom"}</span>
              </>
            ) : (
              <>
                <Play className="h-6 w-6 fill-current" />
                <span>{language === "ta" ? "தறியைத் துவங்கு" : "Start Loom"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Loom Health Sensors & Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* RPM Speed Card */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.loomSpeed}</span>
            <p className="text-3xl font-bold text-slate-800 font-mono">{loom.speedRPM}</p>
            <p className="text-xs text-emerald-600 font-bold flex items-center">
              <Activity className="h-3.5 w-3.5 mr-1" />
              {language === "ta" ? "சீரான சுழற்சி" : "Optimal Speed"}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
            <Layers className="h-6 w-6" />
          </div>
        </div>

        {/* Warp Yarn Tension Card */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.loomTension}</span>
            <p className="text-3xl font-bold text-slate-800 font-mono">{loom.tensionGrams}g</p>
            <p className={`text-xs font-bold ${loom.tensionGrams > 255 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {loom.tensionGrams > 255 ? t.tensionHigh : t.tensionOk}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Activity className="h-6 w-6" />
          </div>
        </div>

        {/* Vibration Status Card */}
        <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.loomVibration}</span>
            <p className={`text-3xl font-black ${
              loom.vibrationLevel === "Normal" ? "text-emerald-600" : "text-amber-600"
            }`}>
              {loom.vibrationLevel === "Normal" ? t.normal : t.warning}
            </p>
            <p className="text-xs text-gray-500 font-medium">
              {loom.vibrationLevel === "Normal" 
                ? (language === "ta" ? "அதிர்வு குறைவாக உள்ளது" : "Low micro-vibrations")
                : t.alertVibration}
            </p>
          </div>
          <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${
            loom.vibrationLevel === "Normal" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
          }`}>
            <AlertTriangle className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Simulator Actions */}
      <div className="bg-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-600 space-y-2 sm:space-y-0">
        <span className="font-semibold text-slate-700">
          ⚙️ {language === "ta" ? "டெமோ எச்சரிக்கை சிமுலேட்டர்:" : "Simulation controls for testing weavers app:"}
        </span>
        <button
          id="simulate-break-btn"
          onClick={triggerMockError}
          className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-xl flex items-center space-x-1.5 transition-colors"
        >
          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          <span>{language === "ta" ? "நூல் அறுப்பை உருவகப்படுத்துக" : "Simulate Yarn Break"}</span>
        </button>
      </div>
    </div>
  );
}
