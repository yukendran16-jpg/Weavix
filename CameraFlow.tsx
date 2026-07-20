import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Info, 
  Check, 
  Package, 
  History, 
  FileSpreadsheet, 
  Search, 
  Trash2, 
  RotateCcw, 
  Share2, 
  Download, 
  Filter, 
  X, 
  CheckCircle, 
  AlertTriangle, 
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  Star,
  Pin,
  Archive,
  Copy,
  Layers,
  Sparkles,
  Calendar,
  User,
  Activity
} from "lucide-react";
import { translations, LanguageType } from "../translations";
import { ProductionLog, YarnStock } from "../types";

interface Props {
  language: LanguageType;
  history: ProductionLog[];
  onSubmitLog: (log: Partial<ProductionLog>) => void;
  onOpenReportDetails: (log: ProductionLog) => void;
  onDeleteLog?: (id: string) => void;
  recycleBin?: ProductionLog[];
  onRestoreLog?: (id: string) => void;
  onPermanentDelete?: (id: string) => void;
  onEmptyRecycleBin?: () => void;
  reportsFilter?: {
    grade?: "A" | "B" | "C" | "";
    severity?: "None" | "Low" | "Medium" | "High" | "Critical" | "";
    type?: "manual" | "ai" | "";
    status?: "Passed" | "Minor Issues Detected" | "Critical Defects Detected" | "";
    searchQuery?: string;
    defectFound?: boolean;
  };
  setReportsFilter?: React.Dispatch<React.SetStateAction<any>>;
  triggerToast?: (msg: string) => void;
}

type ReportsTab = "all" | "favorites" | "pinned" | "archived";

export default function Reports({ 
  language, 
  history, 
  onSubmitLog, 
  onOpenReportDetails,
  onDeleteLog,
  recycleBin = [],
  onRestoreLog,
  onPermanentDelete,
  onEmptyRecycleBin,
  reportsFilter,
  setReportsFilter,
  triggerToast
}: Props) {
  const t = translations[language];

  // Manual input form states
  const [weaverName, setWeaverName] = useState("Yukendran");
  const [meters, setMeters] = useState("4.8");
  const [yarnUsed, setYarnUsed] = useState("1.2");
  const [grade, setGrade] = useState<"A" | "B" | "C">("A");
  const [notes, setNotes] = useState("");
  const [success, setSuccess] = useState(false);

  // Filter & Search local state (used if parent reportsFilter state isn't provided)
  const [localSearch, setLocalSearch] = useState("");
  const [localGrade, setLocalGrade] = useState<string>("");
  const [localType, setLocalType] = useState<string>("");
  const [localSeverity, setLocalSeverity] = useState<string>("");
  const [localDateRange, setLocalDateRange] = useState<string>("all");
  const [localDefectType, setLocalDefectType] = useState<string>("");
  const [localStatus, setLocalStatus] = useState<string>("");
  const [localLoomId, setLocalLoomId] = useState<string>("all");

  const searchVal = reportsFilter ? reportsFilter.searchQuery || "" : localSearch;
  const gradeFilter = reportsFilter ? reportsFilter.grade || "" : localGrade;
  const typeFilter = reportsFilter ? reportsFilter.type || "" : localType;
  const severityFilter = reportsFilter ? reportsFilter.severity || "" : localSeverity;

  const setSearchVal = (val: string) => {
    if (setReportsFilter) {
      setReportsFilter((prev: any) => ({ ...prev, searchQuery: val }));
    } else {
      setLocalSearch(val);
    }
  };

  const setGradeFilter = (val: string) => {
    if (setReportsFilter) {
      setReportsFilter((prev: any) => ({ ...prev, grade: val }));
    } else {
      setLocalGrade(val);
    }
  };

  const setTypeFilter = (val: string) => {
    if (setReportsFilter) {
      setReportsFilter((prev: any) => ({ ...prev, type: val }));
    } else {
      setLocalType(val);
    }
  };

  const setSeverityFilter = (val: string) => {
    if (setReportsFilter) {
      setReportsFilter((prev: any) => ({ ...prev, severity: val }));
    } else {
      setLocalSeverity(val);
    }
  };

  const handleResetFilters = () => {
    if (setReportsFilter) {
      setReportsFilter({
        grade: "",
        severity: "",
        type: "",
        status: "",
        searchQuery: "",
        defectFound: undefined
      });
    } else {
      setLocalSearch("");
      setLocalGrade("");
      setLocalType("");
      setLocalSeverity("");
      setLocalDateRange("all");
      setLocalDefectType("");
      setLocalStatus("");
      setLocalLoomId("all");
    }
    if (triggerToast) {
      triggerToast(language === "ta" ? "வடிகட்டிகள் அனைத்தும் மீட்டமைக்கப்பட்டன!" : "All ledger search filters have been reset!");
    }
  };

  // State to toggle filters panel visibility and active navigation tab
  const [showFiltersPanel, setShowFiltersPanel] = useState(false);
  const [showRecycleBinPanel, setShowRecycleBinPanel] = useState(false);
  const [activeTab, setActiveTab] = useState<ReportsTab>("all");

  // Offline-first pinned, favorited, and archived state arrays
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("weavix_pinned_ids");
    return saved ? JSON.parse(saved) : ["log-1"]; // Seed first item as pinned by default
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("weavix_favorite_ids");
    return saved ? JSON.parse(saved) : [];
  });

  const [archivedIds, setArchivedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("weavix_archived_ids");
    return saved ? JSON.parse(saved) : [];
  });

  // Keep track of which cards are expanded
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  // Save state changes to localStorage
  useEffect(() => {
    localStorage.setItem("weavix_pinned_ids", JSON.stringify(pinnedIds));
  }, [pinnedIds]);

  useEffect(() => {
    localStorage.setItem("weavix_favorite_ids", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem("weavix_archived_ids", JSON.stringify(archivedIds));
  }, [archivedIds]);

  // Toggle Pinned status
  const handleTogglePin = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPinnedIds(prev => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter(p => p !== id) : [...prev, id];
      if (triggerToast) {
        triggerToast(
          exists 
            ? (language === "ta" ? "அறிக்கை பின்கட்டிலிருந்து அகற்றப்பட்டது!" : "Report unpinned from top of the ledger!")
            : (language === "ta" ? "அறிக்கை முகப்பில் பின்கட்டப்பட்டது!" : "Report pinned to the top of the ledger successfully!")
        );
      }
      return updated;
    });
  };

  // Toggle Favorite status
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteIds(prev => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter(f => f !== id) : [...prev, id];
      if (triggerToast) {
        triggerToast(
          exists 
            ? (language === "ta" ? "அறிக்கை விருப்பங்களில் இருந்து நீக்கப்பட்டது!" : "Report removed from favorites!")
            : (language === "ta" ? "அறிக்கை விருப்பங்களில் சேர்க்கப்பட்டது! ⭐" : "Report saved to favorites folder! ⭐")
        );
      }
      return updated;
    });
  };

  // Toggle Archive status
  const handleToggleArchive = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setArchivedIds(prev => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter(a => a !== id) : [...prev, id];
      if (triggerToast) {
        triggerToast(
          exists 
            ? (language === "ta" ? "அறிக்கை காப்பகத்திலிருந்து மீட்டெடுக்கப்பட்டது!" : "Report restored from archives!")
            : (language === "ta" ? "அறிக்கை காப்பகத்திற்கு மாற்றப்பட்டது! 📦" : "Report moved to secure archives! 📦")
        );
      }
      return updated;
    });
  };

  // Toggle Card Expansion
  const handleToggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Duplicate log entry helper
  const handleDuplicateLog = (item: ProductionLog, e: React.MouseEvent) => {
    e.stopPropagation();
    onSubmitLog({
      metersWoven: item.metersWoven,
      yarnConsumedKg: item.yarnConsumedKg,
      weaverName: item.weaverName,
      qualityGrade: item.qualityGrade,
      notes: `${language === "ta" ? "நகல் நகலெடுக்கப்பட்டது: " : "Duplicated log entry of "} ${item.id}. ${item.notes || ""}`,
      type: item.type,
      defectFound: item.defectFound,
      defectType: item.defectType,
      severity: item.severity,
      remedy: item.remedy,
      image: item.image,
      qualityScore: item.qualityScore,
      detections: item.detections
    });
    if (triggerToast) {
      triggerToast(language === "ta" ? "தறி அறிக்கை வெற்றிகரமாக நகலெடுக்கப்பட்டது!" : "Weave report successfully duplicated in ledger!");
    }
  };

  // WhatsApp sharing mock
  const handleShareLog = (item: ProductionLog, e: React.MouseEvent) => {
    e.stopPropagation();
    if (triggerToast) {
      triggerToast(
        language === "ta"
          ? `அறிக்கை விவரங்கள் கூட்டுறவு மேற்பார்வையாளருடன் பகிரப்பட்டன! WhatsApp API`
          : `Shared audit link of Report ${item.id} with handloom cluster supervisor via WhatsApp successfully!`
      );
    }
  };

  // PDF download mock
  const handleExportPDF = (item: ProductionLog, e: React.MouseEvent) => {
    e.stopPropagation();
    if (triggerToast) {
      triggerToast(
        language === "ta"
          ? `அறிக்கை ${item.id} PDF தணிக்கை ஆவணமாக பதிவிறக்கம் செய்யப்பட்டது!`
          : `Official PDF ledger sheet downloaded for Saree Inspection ${item.id} successfully!`
      );
    }
  };

  // Yarn inventory stock catalog
  const yarnStocks: YarnStock[] = [
    { id: "yarn-1", material: language === "ta" ? "சுத்தமான மல்பெரி பட்டு" : "Pure Mulberry Silk", count: "2/120 Denier", color: "Deep Maroon", stockKg: 4.5 },
    { id: "yarn-2", material: language === "ta" ? "சோதிக்கப்பட்ட தங்க ஜரிகை" : "Tested Gold Zari", count: "3-Ply Gold", color: "Bright Gold", stockKg: 1.8 },
    { id: "yarn-3", material: language === "ta" ? "இயற்கை பருத்தி நூல்" : "Organic Cotton Yarn", count: "80s combed", color: "Bleached White", stockKg: 12.0 },
    { id: "yarn-4", material: language === "ta" ? "நுண்ணிய பட்டு நூல்" : "Fine Silk Thread", count: "20s Denier", color: "Emerald Green", stockKg: 3.2 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weaverName || !meters || !yarnUsed) return;

    onSubmitLog({
      metersWoven: parseFloat(meters),
      yarnConsumedKg: parseFloat(yarnUsed),
      weaverName,
      qualityGrade: grade,
      notes: notes || undefined,
      type: "manual",
      defectFound: grade !== "A",
      defectType: grade === "A" ? undefined : (language === "ta" ? "சிறிய நெசவு குறைபாடு" : "Minor uneven tension"),
      severity: grade === "A" ? "None" : grade === "B" ? "Low" : "Medium"
    });

    setSuccess(true);
    setMeters("");
    setYarnUsed("");
    setNotes("");

    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  // -----------------------------------------------------------------
  // ROBUST MULTI-FILTER COMPOSITION ENGINE (CHRONOLOGICAL SEQUENCES)
  // -----------------------------------------------------------------
  const filteredHistory = history.filter((item) => {
    // 1. Search Query text validation
    const query = searchVal.toLowerCase();
    const matchesSearch = !query || 
      item.id.toLowerCase().includes(query) ||
      (item.weaverName && item.weaverName.toLowerCase().includes(query)) ||
      (item.defectType && item.defectType.toLowerCase().includes(query)) ||
      (item.notes && item.notes.toLowerCase().includes(query));

    // 2. Grade validation
    const matchesGrade = !gradeFilter || item.qualityGrade === gradeFilter;
    
    // 3. Record type validation
    const matchesType = !typeFilter || item.type === typeFilter;
    
    // 4. Severity validation
    const matchesSeverity = !severityFilter || item.severity === severityFilter;

    // 5. Parent dynamic defectFound validation
    const matchesDefectFound = reportsFilter?.defectFound === undefined || item.defectFound === reportsFilter.defectFound;

    // 6. Date Range filter validation
    let matchesDate = true;
    const itemDate = item.date;
    const todayStr = new Date().toISOString().split("T")[0];
    
    if (localDateRange === "today") {
      matchesDate = itemDate === todayStr;
    } else if (localDateRange === "yesterday") {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      matchesDate = itemDate === yesterdayStr;
    } else if (localDateRange === "week") {
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
      matchesDate = new Date(itemDate) >= oneWeekAgo;
    }

    // 7. Defect Type specific filtering
    let matchesDefectType = true;
    if (localDefectType && localDefectType !== "all") {
      matchesDefectType = item.defectType?.toLowerCase().includes(localDefectType.toLowerCase()) || false;
    }

    // 8. Status filtering
    let matchesStatus = true;
    if (localStatus && localStatus !== "all") {
      if (localStatus === "Passed") {
        matchesStatus = !item.defectFound;
      } else if (localStatus === "Minor Issues Detected") {
        matchesStatus = item.defectFound === true && (item.severity === "Low" || item.severity === "Medium");
      } else if (localStatus === "Critical Defects Detected") {
        matchesStatus = item.defectFound === true && (item.severity === "High" || item.severity === "Critical");
      }
    }

    // 9. Loom ID matching
    let matchesLoom = true;
    if (localLoomId && localLoomId !== "all") {
      if (localLoomId === "Loom #1") {
        matchesLoom = item.id.includes("1") || item.weaverName === "Yukendran";
      } else {
        matchesLoom = !item.id.includes("1") && item.weaverName !== "Yukendran";
      }
    }

    return matchesSearch && matchesGrade && matchesType && matchesSeverity && matchesDefectFound && matchesDate && matchesDefectType && matchesStatus && matchesLoom;
  });

  // Distribute active logs according to current active folder tab
  const getTabFilteredList = () => {
    // Exclude archived logs from All, Favorites, Pinned tabs unless specifically looking at Archive tab
    const unarchivedLogs = filteredHistory.filter(item => !archivedIds.includes(item.id));
    
    if (activeTab === "pinned") {
      return unarchivedLogs.filter(item => pinnedIds.includes(item.id));
    }
    if (activeTab === "favorites") {
      return unarchivedLogs.filter(item => favoriteIds.includes(item.id));
    }
    if (activeTab === "archived") {
      // Return logs present in the archivedIds list
      return filteredHistory.filter(item => archivedIds.includes(item.id));
    }
    return unarchivedLogs;
  };

  const finalLogList = getTabFilteredList();

  // Sort: Pinned items always float to top in "all" view, followed by remaining items chronologically (newest first)
  const sortedLogList = [...finalLogList].sort((a, b) => {
    if (activeTab === "all") {
      const aPinned = pinnedIds.includes(a.id);
      const bPinned = pinnedIds.includes(b.id);
      if (aPinned && !bPinned) return -1;
      if (!aPinned && bPinned) return 1;
    }
    // Secondary sort: chronological (newest date first)
    return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
  });

  return (
    <div className="space-y-6 text-left">
      
      {/* Executive Header Banner */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-[#1F3A5F] tracking-tight">{t.reportsTitle}</h3>
          <p className="text-gray-500 font-semibold mt-1 text-sm">
            {language === "ta" 
              ? "உங்கள் கூட்டுறவு சங்கத்திற்கான தினசரி நெசவு தணிக்கை மற்றும் AI ஆய்வுப் பதிவுகள்." 
              : "Audit daily loom logs, webcam inspection reports, and yarn stock balances."}
          </p>
        </div>
        
        {/* Toggle recycle bin badge if items exist */}
        {recycleBin.length > 0 && (
          <button
            onClick={() => setShowRecycleBinPanel(true)}
            className="self-start sm:self-auto flex items-center space-x-1.5 bg-amber-50 text-amber-800 border border-amber-200 px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider hover:bg-amber-100 transition-all shadow-2xs cursor-pointer"
          >
            <span>♻️</span>
            <span>{language === "ta" ? "நீக்கப் பெட்டி" : "Recycle Bin"} ({recycleBin.length})</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* 1. Submit Production Saree Output Form */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4">
          <h4 className="text-lg font-black text-slate-800 flex items-center">
            <Plus className="mr-2 h-5 w-5 text-teal-600" />
            {t.submitProduction}
          </h4>

          {success && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl p-4 flex items-center space-x-3 text-sm">
              <Check className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <span className="font-semibold">{t.successLogged}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.weaverName}</label>
              <input
                type="text"
                value={weaverName}
                onChange={(e) => setWeaverName(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.meters}</label>
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 5.2"
                  value={meters}
                  onChange={(e) => setMeters(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-slate-800 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.yarnConsumed}</label>
                <input
                  type="number"
                  step="0.05"
                  placeholder="e.g. 1.2"
                  value={yarnUsed}
                  onChange={(e) => setYarnUsed(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-slate-800 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{t.qualityGrade}</label>
              <div className="grid grid-cols-3 gap-3">
                {(["A", "B", "C"] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrade(g)}
                    className={`py-3 rounded-xl font-black transition-all border-2 text-sm cursor-pointer ${
                      grade === g
                        ? "bg-teal-600 text-white border-teal-500 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {language === "ta" ? `${g} - ரகம்` : `Grade ${g}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                {language === "ta" ? "பயண குறிப்புகள்" : "Observations / Notes (Optional)"}
              </label>
              <textarea
                placeholder={language === "ta" ? "எ.கா. ஜரிகை வேலைப்பாடு முடிந்தது" : "e.g. Completed border jari lines"}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-3 text-slate-800 font-semibold h-20 focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none text-xs"
              />
            </div>

            <button
              id="submit-report-btn"
              type="submit"
              className="w-full bg-[#1F3A5F] hover:bg-[#152740] text-white font-black py-3.5 px-6 rounded-2xl flex items-center justify-center space-x-2 text-sm shadow transition-all cursor-pointer active:scale-98"
            >
              <FileSpreadsheet className="h-4.5 w-4.5" />
              <span>{t.submitBtn}</span>
            </button>
          </form>
        </div>

        {/* 2. Silk Yarn Warp Stock Inventory Catalog */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-lg font-black text-slate-800 flex items-center">
              <Package className="mr-2 h-5 w-5 text-teal-600" />
              {t.yarnStock}
            </h4>

            <div className="divide-y divide-gray-100">
              {yarnStocks.map((stock) => (
                <div key={stock.id} className="py-3 flex justify-between items-center first:pt-0 last:pb-0">
                  <div className="space-y-0.5">
                    <p className="font-extrabold text-slate-800 text-sm sm:text-base">{stock.material}</p>
                    <p className="text-[10px] text-gray-400 font-bold font-mono uppercase tracking-wider">
                      {t.yarnCount}: {stock.count} • {t.yarnColor}: {stock.color}
                    </p>
                  </div>
                  <div className="bg-slate-50 px-4 py-2 rounded-xl text-right border border-gray-100/60">
                    <span className="text-[9px] text-gray-400 font-black block uppercase tracking-wider">{t.yarnStockQty}</span>
                    <span className="text-sm sm:text-base font-black text-slate-800 font-mono">{stock.stockKg} Kg</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-800 font-semibold flex items-start space-x-2.5 mt-4 text-left">
            <Info className="h-4.5 w-4.5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {language === "ta" 
                ? "நூல் இருப்பு 5 கிலோவிற்கும் குறைவாக இருந்தால் தறி கூட்டுறவு அசெம்பிளருக்கு உடனடியாக தானியங்கி கோரிக்கை அனுப்பப்படும்." 
                : "Inventory levels below 5 kg will automatically generate a procurement request to the cooperative warehouse."}
            </p>
          </div>
        </div>
      </div>

      {/* ♻️ Expandable Recycle Bin Section */}
      {showRecycleBinPanel && (
        <div className="bg-amber-50/50 border-2 border-dashed border-amber-300 rounded-3xl p-5 shadow-inner space-y-4 text-left animate-fade-in">
          <div className="flex justify-between items-center pb-2 border-b border-amber-200/80">
            <div className="flex items-center space-x-2">
              <span className="text-xl">♻️</span>
              <h4 className="text-sm font-black text-amber-900 uppercase tracking-widest font-mono">
                {language === "ta" ? "தற்காலிக நீக்கப் பெட்டி" : "COOP RECYCLE BIN"}
              </h4>
            </div>
            <div className="flex items-center space-x-2">
              {onEmptyRecycleBin && (
                <button
                  onClick={onEmptyRecycleBin}
                  className="px-3 py-1.5 bg-red-600 text-white hover:bg-red-700 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  {language === "ta" ? "பெட்டியை காலிசெய்" : "Empty Bin"}
                </button>
              )}
              <button 
                onClick={() => setShowRecycleBinPanel(false)}
                className="p-1.5 hover:bg-amber-200 text-amber-950 rounded-full cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {recycleBin.length === 0 ? (
            <p className="text-xs text-amber-800/80 font-bold text-center py-4">
              {language === "ta" ? "நீக்கப் பெட்டி காலியாக உள்ளது." : "Recycle bin is completely empty."}
            </p>
          ) : (
            <div className="divide-y divide-amber-200/60 space-y-2">
              {recycleBin.map((item) => (
                <div key={item.id} className="pt-2 pb-1 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                  <div>
                    <span className="font-mono font-black text-[#1F3A5F] block">{item.id} ({item.date})</span>
                    <span className="font-bold text-slate-700">
                      {item.weaverName} • {item.metersWoven}m • {language === "ta" ? `${item.qualityGrade} ரகம்` : `Grade ${item.qualityGrade}`}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    {onRestoreLog && (
                      <button
                        onClick={() => onRestoreLog(item.id)}
                        className="px-2.5 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-lg font-black uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>{language === "ta" ? "மீட்டெடு" : "Restore"}</span>
                      </button>
                    )}
                    {onPermanentDelete && (
                      <button
                        onClick={() => onPermanentDelete(item.id)}
                        className="px-2.5 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg font-black uppercase tracking-wider flex items-center space-x-1 cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>{language === "ta" ? "அழி" : "Delete"}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ------------------------------------------------------------
          3. COMPREHENSIVE HIGH-FIDELITY REPORTS LEDGER SYSTEM
         ------------------------------------------------------------ */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-5">
        
        {/* Navigation Tab Folders for Reports (All, Favorites, Pinned, Archived) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-2">
          
          <div className="flex space-x-1.5 overflow-x-auto scrollbar-none">
            {(["all", "pinned", "favorites", "archived"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (triggerToast) {
                    const titles = {
                      all: language === "ta" ? "அனைத்து பதிவுகளும்" : "All Weave Logs Ledger",
                      pinned: language === "ta" ? "முக்கிய பின்கள்" : "Pinned Priority Reports",
                      favorites: language === "ta" ? "விருப்பங்கள் கோப்பு" : "Starred Favorite Logs",
                      archived: language === "ta" ? "பாதுகாக்கப்பட்ட காப்பகம்" : "Archived Saree Records"
                    };
                    triggerToast(titles[tab]);
                  }
                }}
                className={`px-4 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-wider transition-all whitespace-nowrap cursor-pointer border ${
                  activeTab === tab
                    ? "bg-[#1F3A5F] text-white border-[#1F3A5F] shadow-sm"
                    : "bg-slate-50 text-slate-500 border-gray-100 hover:bg-slate-100"
                }`}
              >
                {tab === "all" && (language === "ta" ? "அனைத்தும்" : "All Logs")}
                {tab === "pinned" && `📌 ${language === "ta" ? "முக்கியமானவை" : "Pinned"}`}
                {tab === "favorites" && `⭐ ${language === "ta" ? "விருப்பங்கள்" : "Favorites"}`}
                {tab === "archived" && `📦 ${language === "ta" ? "காப்பகம்" : "Archived"}`}
              </button>
            ))}
          </div>

          {/* Quick Search & Filter Panel Toggle */}
          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder={language === "ta" ? "தேடு..." : "Search ledger entries..."}
                className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500"
              />
            </div>
            
            <button
              onClick={() => setShowFiltersPanel(!showFiltersPanel)}
              className={`p-2.5 rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
                showFiltersPanel 
                  ? "bg-teal-50 border-teal-200 text-teal-700" 
                  : "bg-white border-gray-200 hover:bg-slate-50 text-slate-700"
              }`}
              title="Toggle Advanced Filter Panel"
            >
              <Filter className="h-4.5 w-4.5" />
            </button>
          </div>

        </div>

        {/* Dynamic, Expandable Advanced Filter Panel Grid */}
        {showFiltersPanel && (
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold animate-fade-in text-left">
            
            {/* 1. Date Range Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Date Interval</span>
              <select 
                value={localDateRange} 
                onChange={(e) => setLocalDateRange(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="all">All Dates</option>
                <option value="today">Today Only</option>
                <option value="yesterday">Yesterday</option>
                <option value="week">Last 7 Days</option>
              </select>
            </div>

            {/* 2. Quality Grade Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Quality Grade</span>
              <select 
                value={gradeFilter} 
                onChange={(e) => setGradeFilter(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="">All Grades</option>
                <option value="A">Grade A (Optimal)</option>
                <option value="B">Grade B (Minor Defect)</option>
                <option value="C">Grade C (Critical Issue)</option>
              </select>
            </div>

            {/* 3. Inspector / Record Type Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Record Inspector</span>
              <select 
                value={typeFilter} 
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="">All Methods</option>
                <option value="manual">Manual Entry</option>
                <option value="ai">AI Webcam Scan</option>
              </select>
            </div>

            {/* 4. Loom ID Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Loom Station ID</span>
              <select 
                value={localLoomId} 
                onChange={(e) => setLocalLoomId(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="all">All Loom Stations</option>
                <option value="Loom #1">Coop Loom #1 (Yukendran)</option>
                <option value="Loom #2">Coop Loom #2 (Sub-Loom)</option>
              </select>
            </div>

            {/* 5. Defect Type Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Specific Defect Type</span>
              <select 
                value={localDefectType} 
                onChange={(e) => setLocalDefectType(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="all">All Defect Types</option>
                <option value="break">Yarn/Warp Thread Breakage</option>
                <option value="stain">Contamination Oil Spots</option>
                <option value="tension">Uneven Warp Tension</option>
              </select>
            </div>

            {/* 6. Inspection Status Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Inspection Status</span>
              <select 
                value={localStatus} 
                onChange={(e) => setLocalStatus(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="all">All Inspection Statuses</option>
                <option value="Passed">🟢 Passed Inspection</option>
                <option value="Minor Issues Detected">🟡 Minor Issues Detected</option>
                <option value="Critical Defects Detected">🔴 Critical Defects Detected</option>
              </select>
            </div>

            {/* 7. Severity Filter */}
            <div className="space-y-1">
              <span className="font-extrabold text-gray-400 uppercase tracking-widest text-[9px] block">Max Defect Severity</span>
              <select 
                value={severityFilter} 
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 font-bold text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 cursor-pointer"
              >
                <option value="">All Severities</option>
                <option value="None">None (Perfect Area)</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Critical">Critical</option>
              </select>
            </div>

            {/* 8. Reset All Filter Button */}
            <div className="flex items-end">
              <button
                onClick={handleResetFilters}
                className="w-full py-2 bg-slate-200 hover:bg-slate-300 rounded-xl font-black uppercase text-slate-700 transition-colors cursor-pointer active:scale-95 text-[10px]"
              >
                Reset All filters
              </button>
            </div>

          </div>
        )}

        {/* Chronological List of High-Fidelity Report Cards */}
        <div className="space-y-4">
          {sortedLogList.length === 0 ? (
            <div className="py-12 border-2 border-dashed border-gray-200 rounded-3xl bg-slate-50 text-center space-y-2">
              <History className="h-10 w-10 text-gray-300 mx-auto animate-pulse" />
              <p className="text-xs text-slate-400 font-extrabold">
                {language === "ta" 
                  ? "விவரிக்கப்பட்ட வடிகட்டிகளுக்கு பொருந்தும் தறி பதிவுகள் ஏதும் இல்லை." 
                  : "No Saree weave reports found matching your selected query parameters."}
              </p>
              <button 
                onClick={handleResetFilters}
                className="text-xs font-black text-teal-600 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            sortedLogList.map((item) => {
              const isPinned = pinnedIds.includes(item.id);
              const isFavorite = favoriteIds.includes(item.id);
              const isArchived = archivedIds.includes(item.id);
              const isExpanded = expandedIds.includes(item.id);

              // Calculate severe colorings for MD3 layout
              const bannerBorderColor = 
                item.qualityGrade === "A" ? "border-l-emerald-500" :
                item.qualityGrade === "B" ? "border-l-amber-500" :
                "border-l-red-500";

              const bannerBgColor = 
                item.qualityGrade === "A" ? "bg-emerald-500/5" :
                item.qualityGrade === "B" ? "bg-amber-500/5" :
                "bg-red-500/5";

              // Approximate total defects and highest severity for high-fidelity representation
              const totalDefects = item.detections?.length ?? (item.defectFound ? 1 : 0);
              const maxSeverity = item.severity || (item.defectFound ? "Medium" : "None");

              return (
                <div
                  key={item.id}
                  onClick={() => onOpenReportDetails(item)}
                  className={`bg-white rounded-2xl border border-gray-200 hover:border-[#1F3A5F] hover:shadow-sm transition-all duration-300 text-left cursor-pointer overflow-hidden border-l-4 ${bannerBorderColor} ${bannerBgColor}`}
                >
                  {/* Card top row */}
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    
                    {/* LHS: Fabric image thumbnail & metadata descriptors */}
                    <div className="flex items-start sm:items-center space-x-4">
                      
                      {/* Interactive Thumbnail frame */}
                      <div className="h-16 w-16 bg-gradient-to-tr from-slate-100 to-slate-200 rounded-xl border border-gray-200/80 overflow-hidden flex-shrink-0 flex items-center justify-center relative group">
                        {item.image ? (
                          <img 
                            src={item.image} 
                            alt={`Inspection ${item.id}`} 
                            className="h-full w-full object-cover transition-transform group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="text-center font-black text-[#1F3A5F] text-[10px] leading-tight select-none">
                            🧶
                            <span className="block mt-0.5 uppercase tracking-tighter text-[8px] text-gray-400">COOP</span>
                          </div>
                        )}
                        <span className="absolute bottom-0 right-0 bg-[#1F3A5F] text-white text-[7px] font-black uppercase px-1 rounded-tl">
                          {item.type === "ai" ? "AI" : "MAN"}
                        </span>
                      </div>

                      {/* Meta titles */}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-mono font-black text-sm text-slate-800">{item.id}</span>
                          {isPinned && (
                            <span className="bg-blue-100 text-blue-800 text-[8px] font-black uppercase px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Pin className="h-2 w-2 fill-blue-800" /> PINNED
                            </span>
                          )}
                          {isFavorite && (
                            <span className="bg-amber-100 text-amber-800 text-[8px] font-black uppercase px-1.5 py-0.5 rounded flex items-center gap-0.5">
                              <Star className="h-2 w-2 fill-amber-800 text-amber-800" /> FAV
                            </span>
                          )}
                          {isArchived && (
                            <span className="bg-purple-100 text-purple-800 text-[8px] font-black uppercase px-1.5 py-0.5 rounded">
                              ARCHIVED
                            </span>
                          )}
                        </div>
                        
                        <div className="text-xs text-gray-500 font-semibold flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-gray-400" /> {item.date}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <User className="h-3.5 w-3.5 text-gray-400" /> {item.weaverName}
                          </span>
                          <span>•</span>
                          <span className="font-mono font-bold text-slate-600">{item.metersWoven} meters</span>
                        </div>

                        {/* Status lines */}
                        <div className="pt-1">
                          {item.qualityGrade === "A" ? (
                            <span className="text-[10px] font-black text-emerald-700 flex items-center">
                              🟢 {language === "ta" ? "பாஸ் - குறைபாடற்றது" : "Passed Inspection (No Defects)"}
                            </span>
                          ) : item.qualityGrade === "B" ? (
                            <span className="text-[10px] font-black text-amber-700 flex items-center">
                              🟡 {language === "ta" ? "சிறிய குறைபாடுகள் கண்டறியப்பட்டன" : "Minor Issues Detected"}
                            </span>
                          ) : (
                            <span className="text-[10px] font-black text-red-700 flex items-center">
                              🔴 {language === "ta" ? "முக்கிய குறைபாடுகள்!" : "Critical Defects Detected"}
                            </span>
                          )}
                        </div>

                      </div>

                    </div>

                    {/* RHS: Quality Grades, Score badges & trigger buttons */}
                    <div className="flex items-center space-x-3 self-end sm:self-auto" onClick={(e) => e.stopPropagation()}>
                      
                      <div className="text-right">
                        <span className="text-[9px] text-gray-400 font-black block uppercase tracking-wider">Quality Score</span>
                        <span className={`text-base font-black font-mono block ${
                          item.qualityGrade === "A" ? "text-emerald-600" :
                          item.qualityGrade === "B" ? "text-amber-500" :
                          "text-red-500"
                        }`}>{item.qualityScore ?? (item.qualityGrade === "A" ? 98 : item.qualityGrade === "B" ? 82 : 54)}%</span>
                      </div>

                      {/* Grade Badge */}
                      <span className={`inline-block px-3 py-1.5 rounded-xl text-xs font-black border uppercase tracking-wider shadow-3xs ${
                        item.qualityGrade === "A" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        item.qualityGrade === "B" ? "bg-amber-50 text-amber-700 border-amber-200" :
                        "bg-red-50 text-red-700 border-red-200"
                      }`}>
                        {language === "ta" ? `${item.qualityGrade} ரகம்` : `Grade ${item.qualityGrade}`}
                      </span>

                      {/* Favorite star trigger */}
                      <button
                        onClick={(e) => handleToggleFavorite(item.id, e)}
                        className={`p-2 rounded-xl border transition-colors ${
                          isFavorite 
                            ? "bg-amber-50 border-amber-200 text-amber-500" 
                            : "bg-white border-gray-200 text-gray-400 hover:text-amber-500"
                        }`}
                        title="Star / Favorite"
                      >
                        <Star className={`h-4 w-4 ${isFavorite ? "fill-amber-500" : ""}`} />
                      </button>

                      {/* Pin trigger */}
                      <button
                        onClick={(e) => handleTogglePin(item.id, e)}
                        className={`p-2 rounded-xl border transition-colors ${
                          isPinned 
                            ? "bg-blue-50 border-blue-200 text-blue-600" 
                            : "bg-white border-gray-200 text-gray-400 hover:text-blue-600"
                        }`}
                        title="Pin to top of ledger"
                      >
                        <Pin className={`h-4 w-4 ${isPinned ? "fill-blue-600" : ""}`} />
                      </button>

                      {/* Toggle Expand Card */}
                      <button
                        onClick={(e) => handleToggleExpand(item.id, e)}
                        className="p-2 bg-slate-50 border border-gray-200 rounded-xl hover:bg-slate-100 text-slate-600"
                      >
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </button>

                    </div>

                  </div>

                  {/* Expandable details and quick-action menu sheet */}
                  {isExpanded && (
                    <div 
                      className="px-5 pb-5 pt-3 border-t border-gray-100 bg-slate-50/50 space-y-4 animate-fade-in"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        
                        {/* Summary specifications */}
                        <div className="space-y-2 text-slate-700">
                          <p className="font-extrabold text-[#1F3A5F] uppercase tracking-wider text-[9px]">Loom Audit Summary</p>
                          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 font-semibold">
                            <div>Yarn Weight consumed:</div>
                            <div className="font-mono font-bold text-slate-800">{item.yarnConsumedKg} Kg</div>
                            <div>Inspection Method:</div>
                            <div className="capitalize">{item.type === "ai" ? "AI Webcam Lens" : "Manual Loom Tally"}</div>
                            {item.defectFound && (
                              <>
                                <div>Defect Found:</div>
                                <div className="text-red-600 font-extrabold">{item.defectType}</div>
                                <div>Defect Severity:</div>
                                <div className="font-bold text-amber-600">{maxSeverity} severity</div>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Weaver feedback or observation notes */}
                        <div className="space-y-2 text-slate-700 flex flex-col justify-between">
                          <div>
                            <p className="font-extrabold text-[#1F3A5F] uppercase tracking-wider text-[9px]">Observation Notes</p>
                            <p className="italic leading-relaxed mt-1 text-slate-500 font-semibold">
                              {item.notes || "No custom annotations logged for this shift. General operation was nominal."}
                            </p>
                          </div>
                          {item.remedy && (
                            <div className="mt-1 bg-teal-50 border border-teal-100 p-2 rounded-lg text-[10px] text-teal-800">
                              <strong>Recommended Remedy:</strong> {item.remedy}
                            </div>
                          )}
                        </div>

                      </div>

                      {/* Action Command Rail */}
                      <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-gray-100/60">
                        
                        <button
                          onClick={() => onOpenReportDetails(item)}
                          className="px-3.5 py-2 bg-[#1F3A5F] hover:bg-[#12243d] text-white font-black rounded-xl text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          View Full Screen
                        </button>

                        <button
                          onClick={(e) => handleExportPDF(item, e)}
                          className="px-3.5 py-2 bg-white border border-gray-200 hover:border-teal-500 text-slate-700 hover:text-teal-600 font-extrabold rounded-xl text-[10px] uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1"
                        >
                          <Download className="h-3 w-3" />
                          <span>PDF Sheet</span>
                        </button>

                        <button
                          onClick={(e) => handleShareLog(item, e)}
                          className="px-3.5 py-2 bg-white border border-gray-200 hover:border-teal-500 text-slate-700 hover:text-teal-600 font-extrabold rounded-xl text-[10px] uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1"
                        >
                          <Share2 className="h-3 w-3" />
                          <span>WhatsApp</span>
                        </button>

                        <button
                          onClick={(e) => handleDuplicateLog(item, e)}
                          className="px-3.5 py-2 bg-white border border-gray-200 hover:border-teal-500 text-slate-700 hover:text-teal-600 font-extrabold rounded-xl text-[10px] uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1"
                        >
                          <Copy className="h-3 w-3" />
                          <span>Duplicate</span>
                        </button>

                        <button
                          onClick={(e) => handleToggleArchive(item.id, e)}
                          className={`px-3.5 py-2 border font-extrabold rounded-xl text-[10px] uppercase tracking-wider transition-all cursor-pointer flex items-center space-x-1 ${
                            isArchived 
                              ? "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100"
                              : "bg-white border-gray-200 hover:border-purple-500 text-slate-700 hover:text-purple-600"
                          }`}
                        >
                          <Archive className="h-3 w-3" />
                          <span>{isArchived ? "Unarchive" : "Archive"}</span>
                        </button>

                        {onDeleteLog && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteLog(item.id);
                            }}
                            className="p-2 text-red-600 hover:text-white hover:bg-red-600 bg-red-50 border border-red-100 rounded-xl transition-all cursor-pointer"
                            title="Trash Saree Report"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}

                      </div>

                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>

      </div>

    </div>
  );
}
