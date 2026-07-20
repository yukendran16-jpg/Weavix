import React from "react";
import { TrendingUp, BarChart2, PieChart, Landmark, Users, ArrowUpRight } from "lucide-react";
import { translations, LanguageType } from "../translations";
import { ProductionLog } from "../types";

interface Props {
  language: LanguageType;
  history: ProductionLog[];
}

export default function AnalyticsView({ language, history }: Props) {
  const t = translations[language];

  // Dynamic weekly production calculation merged with baseline defaults
  const baseStats = [
    { day: language === "ta" ? "திங்கள்" : "Mon", meters: 4.1 },
    { day: language === "ta" ? "செவ்வாய்" : "Tue", meters: 4.8 },
    { day: language === "ta" ? "புதன்" : "Wed", meters: 5.2 },
    { day: language === "ta" ? "வியாழன்" : "Thu", meters: 5.5 },
    { day: language === "ta" ? "வெள்ளி" : "Fri", meters: 4.2 },
    { day: language === "ta" ? "சனி" : "Sat", meters: 4.9 },
  ];

  // Overwrite older days with real-time logging entries in history (up to last 6)
  const weeklyStats = [...baseStats];
  const recentLogs = history.slice(0, 6).reverse();
  
  recentLogs.forEach((log, idx) => {
    if (idx < weeklyStats.length) {
      const dateObj = new Date(log.date);
      // Fallback if date parsing yields invalid value
      const dayName = isNaN(dateObj.getTime())
        ? (language === "ta" ? "நாட்கள்" : "Day")
        : dateObj.toLocaleDateString(language === "ta" ? "ta-IN" : "en-US", { weekday: "short" });
      
      // Update chart indices with real-time logs
      weeklyStats[weeklyStats.length - 1 - idx] = {
        day: dayName,
        meters: log.metersWoven || 4.5
      };
    }
  });

  const maxVal = Math.max(...weeklyStats.map(item => item.meters), 7);

  // Dynamic yarn weight calculations from ledger
  const cumulativeYarn = history.reduce((sum, item) => sum + (item.yarnConsumedKg || 0), 0);
  const yarnConsumptions = [
    { 
      material: language === "ta" ? "மல்பெரி பட்டு" : "Mulberry Silk", 
      weight: `${(cumulativeYarn * 0.65).toFixed(2)} Kg`, 
      percent: 65, 
      color: "bg-[#1F3A5F]" 
    },
    { 
      material: language === "ta" ? "சுத்தமான ஜரிகை நூல்" : "Zari Pure Thread", 
      weight: `${(cumulativeYarn * 0.20).toFixed(2)} Kg`, 
      percent: 20, 
      color: "bg-amber-500" 
    },
    { 
      material: language === "ta" ? "இயற்கை பருத்தி" : "Organic Cotton", 
      weight: `${(cumulativeYarn * 0.15).toFixed(2)} Kg`, 
      percent: 15, 
      color: "bg-teal-600" 
    },
  ];

  // Dynamic score index average for the benchmark board
  const aiInspections = history.filter(item => item.type === "ai");
  const averageQuality = aiInspections.length > 0
    ? Math.round(aiInspections.reduce((sum, val) => sum + (val.qualityScore || 90), 0) / aiInspections.length)
    : 96.8;

  return (
    <div className="space-y-6 text-left">
      {/* Header Info */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm">
        <h3 className="text-2xl font-black text-[#1F3A5F] tracking-tight">{t.analyticsTitle}</h3>
        <p className="text-gray-500 font-semibold mt-1 text-sm">
          {language === "ta" 
            ? "உங்கள் நெசவுத் தரம் மற்றும் வாராந்திர உற்பத்திக் கண்ணோட்டம்." 
            : "Deep insights into your looms output, quality control, and material stocks."}
        </p>
      </div>

      {/* Production Chart Card */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
          <h4 className="text-lg font-black text-slate-800 flex items-center">
            <BarChart2 className="mr-2 h-5 w-5 text-teal-600" />
            {t.weeklyProduction}
          </h4>
          <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center border border-emerald-100">
            <ArrowUpRight className="h-3.5 w-3.5 mr-0.5" />
            +12% {language === "ta" ? "உயர்வு" : "vs last week"}
          </span>
        </div>

        {/* Custom SVG Bar Chart */}
        <div className="flex items-end justify-between h-44 pt-6 px-2 border-b border-gray-100">
          {weeklyStats.map((item, index) => {
            const hPercent = Math.round((item.meters / maxVal) * 100);
            return (
              <div key={index} className="flex flex-col items-center flex-1 group">
                <div className="relative w-8 bg-slate-50 hover:bg-teal-50 rounded-t-lg h-32 flex flex-col justify-end">
                  {/* Tooltip value */}
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow z-20">
                    {item.meters.toFixed(1)} m
                  </span>
                  {/* Color fill bar */}
                  <div
                    className="w-full bg-[#1F3A5F] group-hover:bg-[#2E8B8B] rounded-t-lg transition-all duration-300"
                    style={{ height: `${hPercent}%` }}
                  ></div>
                </div>
                <span className="text-[11px] font-bold text-gray-400 mt-2.5 truncate max-w-[60px] text-center">
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid of relative stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Yarn Usage Pie-styled progress lists */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
          <h4 className="text-lg font-black text-slate-800 flex items-center">
            <PieChart className="mr-2 h-5 w-5 text-teal-600" />
            {t.yarnUsage}
          </h4>

          <div className="space-y-4 pt-1">
            {yarnConsumptions.map((y, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-sm font-bold text-slate-700">
                  <span>{y.material}</span>
                  <span className="font-mono text-slate-500">{y.weight} ({y.percent}%)</span>
                </div>
                {/* Visual bar progress */}
                <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`${y.color} h-full rounded-full`} style={{ width: `${y.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cooperative Benchmark Board */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
          <h4 className="text-lg font-black text-slate-800 flex items-center">
            <Landmark className="mr-2 h-5 w-5 text-teal-600" />
            {t.weaverMetrics}
          </h4>

          <div className="space-y-3.5">
            {/* Stat 1 */}
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-gray-100">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
                  <Users className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-slate-700">
                  {language === "ta" ? "கூட்டுறவு சராசரி உற்பத்தி" : "Co-op Average Production"}
                </span>
              </div>
              <span className="font-mono font-extrabold text-sm text-slate-800">4.5 m / {language === "ta" ? "நாள்" : "day"}</span>
            </div>

            {/* Stat 2 */}
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-gray-100">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-blue-50 text-blue-700 rounded-xl">
                  <Landmark className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-slate-700">
                  {language === "ta" ? "உங்கள் கூட்டுறவு தகுதி நிலை" : "Your Cooperative Rank"}
                </span>
              </div>
              <span className="font-mono font-extrabold text-sm text-[#1F3A5F]">#4 / 120 weavers</span>
            </div>

            {/* Quality metric average */}
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-2xl border border-gray-100">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-slate-700">
                  {language === "ta" ? "நெசவுத் தரம் (A ரகம்)" : "A-Grade Defect-Free Ratio"}
                </span>
              </div>
              <span className="font-mono font-extrabold text-sm text-emerald-600">{averageQuality}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
