import React, { useState, useEffect } from "react";
import { 
  Home as HomeIcon, 
  Camera as CameraIcon, 
  BarChart2, 
  Settings as SettingsIcon, 
  Sparkles, 
  Languages, 
  ChevronLeft, 
  Activity, 
  CheckCircle, 
  TrendingUp, 
  FileSpreadsheet,
  ArrowRight,
  Cpu,
  Scissors,
  Bell,
  CheckCircle2,
  HelpCircle,
  FileText,
  User,
  Zap,
  Clock,
  Shield,
  Search,
  Download,
  Calendar,
  LayoutDashboard,
  Volume2,
  ListFilter,
  Check,
  AlertTriangle,
  ShieldAlert,
  Globe,
  Share2,
  ChevronRight,
  Award,
  BookOpen
} from "lucide-react";
import { translations, LanguageType } from "./translations";
import SmartMonitoring from "./components/SmartMonitoring";
import QualityInspection from "./components/QualityInspection";
import ProductionDashboard from "./components/ProductionDashboard";
import Reports from "./components/Reports";
import AIAssistant from "./components/AIAssistant";
import AnalyticsView from "./components/AnalyticsView";
import SettingsView from "./components/SettingsView";
import ThreadBreakDetection from "./components/ThreadBreakDetection";
import CameraFlow from "./components/CameraFlow";
import { ProductionLog } from "./types";

export default function App() {
  // Navigation Flow State: "splash" | "welcome" | "app"
  const [appFlow, setAppFlow] = useState<"splash" | "welcome" | "app">("splash");
  const [splashProgress, setSplashProgress] = useState(0);

  // Core Localization and Tab State
  const [language, setLanguage] = useState<LanguageType>("en");
  const [activeTab, setActiveTab] = useState<string>("home");

  // Expanded Settings States
  const [theme, setTheme] = useState<"light" | "dark" | "system">(() => {
    return (localStorage.getItem("weavix-theme") as any) || "light";
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem("weavix-user-profile");
    return saved ? JSON.parse(saved) : {
      name: "Yukendran",
      role: "Master Weaver & Supervisor",
      cluster: "Kanchipuram North Silk Cluster",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
    };
  });

  const [aiSettings, setAiSettings] = useState(() => {
    const saved = localStorage.getItem("weavix-ai-settings");
    return saved ? JSON.parse(saved) : {
      confidenceThreshold: 0.75,
      showBoundingBoxes: true,
      showConfidence: true,
      enableSuggestions: true,
      enableRootCause: true,
      enableRecommendations: true,
      enableInsights: true
    };
  });

  const [cameraSettings, setCameraSettings] = useState(() => {
    const saved = localStorage.getItem("weavix-camera-settings");
    return saved ? JSON.parse(saved) : {
      defaultCamera: "environment",
      flashMode: "off",
      resolution: "1080p",
      autoCompress: true,
      autoSave: true
    };
  });

  const [notificationSettings, setNotificationSettings] = useState(() => {
    const saved = localStorage.getItem("weavix-notification-settings");
    return saved ? JSON.parse(saved) : {
      aiCompleted: true,
      criticalDefect: true,
      dailySummary: true,
      weeklySummary: false,
      monthlySummary: false,
      productionTarget: true,
      softwareUpdates: true,
      systemNotifications: true
    };
  });

  useEffect(() => {
    const root = window.document.documentElement;
    localStorage.setItem("weavix-theme", theme);
    
    const applyTheme = (currentTheme: "light" | "dark" | "system") => {
      root.classList.remove("light", "dark");
      if (currentTheme === "system") {
        const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        root.classList.add(systemTheme);
      } else {
        root.classList.add(currentTheme);
      }
    };

    applyTheme(theme);

    if (theme === "system") {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleChange = () => applyTheme("system");
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("weavix-user-profile", JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem("weavix-ai-settings", JSON.stringify(aiSettings));
  }, [aiSettings]);

  useEffect(() => {
    localStorage.setItem("weavix-camera-settings", JSON.stringify(cameraSettings));
  }, [cameraSettings]);

  useEffect(() => {
    localStorage.setItem("weavix-notification-settings", JSON.stringify(notificationSettings));
  }, [notificationSettings]);
  
  // Reports detail sub-screens
  const [reportsSubScreen, setReportsSubScreen] = useState<"list" | "detail">("list");
  const [selectedReport, setSelectedReport] = useState<ProductionLog | null>(null);

  // Camera sub-steps
  const [cameraStep, setCameraStep] = useState<"input" | "preview" | "result">("input");

  // General App Config/UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [monitoringActive, setMonitoringActive] = useState(true);

  // Toast confirmation alerts
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Shared Production and Inspection Log database
  const [history, setHistory] = useState<ProductionLog[]>([
    { 
      id: "log-1", 
      date: "2026-07-16", 
      metersWoven: 5.8, 
      yarnConsumedKg: 1.45, 
      weaverName: "Yukendran", 
      qualityGrade: "A", 
      notes: "Saree body completed successfully with optimal warp tension. Handloom certification seal stamped.", 
      type: "ai",
      defectFound: false,
      severity: "None",
      qualityScore: 98,
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80",
      detections: []
    },
    { 
      id: "log-2", 
      date: "2026-07-15", 
      metersWoven: 5.5, 
      yarnConsumedKg: 1.35, 
      weaverName: "Yukendran", 
      qualityGrade: "A", 
      notes: "Optimal golden Jari insertion. Zero density variations detected.", 
      type: "ai",
      defectFound: false,
      severity: "None",
      qualityScore: 96,
      image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=300&q=80",
      detections: []
    },
    { 
      id: "log-3", 
      date: "2026-07-14", 
      metersWoven: 4.8, 
      yarnConsumedKg: 1.25, 
      weaverName: "Yukendran", 
      qualityGrade: "B", 
      notes: "Minor pick tension imbalance in secondary weft boundary.", 
      type: "ai",
      defectFound: true,
      defectType: "Minor Pick Tension Variance",
      severity: "Low",
      remedy: "Tap the shuttle guide screw slightly clockwise to level pick tension.",
      qualityScore: 84,
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=300&q=80",
      detections: [
        {
          id: "det-1",
          label: "Tension Loose",
          confidence: 88,
          x: 42, y: 55, width: 12, height: 18,
          severity: "Low",
          cause: "Slightly loose guide spindle",
          recommendation: "Increase spring drag weight",
          repairTime: "2 Minutes"
        }
      ]
    },
    { 
      id: "log-4", 
      date: "2026-07-13", 
      metersWoven: 5.2, 
      yarnConsumedKg: 1.30, 
      weaverName: "Yukendran", 
      qualityGrade: "A", 
      notes: "Perfect Mulberry silk body weave. Double shuttle alignment verified.", 
      type: "manual" 
    },
    { 
      id: "log-5", 
      date: "2026-07-12", 
      metersWoven: 4.0, 
      yarnConsumedKg: 1.15, 
      weaverName: "Yukendran", 
      qualityGrade: "C", 
      notes: "Warp thread snapped during border zari transition. Promptly repaired.", 
      type: "ai",
      defectFound: true,
      defectType: "Warp Thread Snag / Breakage",
      severity: "Critical",
      remedy: "Knot the snapped thread using a tight weaver's lock and decrease warp tension weights.",
      qualityScore: 61,
      image: "https://images.unsplash.com/photo-1528896925141-0002120e7362?auto=format&fit=crop&w=300&q=80",
      detections: [
        {
          id: "det-2",
          label: "Broken Thread",
          confidence: 94,
          x: 65, y: 30, width: 25, height: 15,
          severity: "Critical",
          cause: "High friction on harness reeds",
          recommendation: "Knot immediately and lubricate comb guides",
          repairTime: "5 Minutes"
        }
      ]
    },
    { 
      id: "log-6", 
      date: "2026-07-11", 
      metersWoven: 6.0, 
      yarnConsumedKg: 1.50, 
      weaverName: "Yukendran", 
      qualityGrade: "A", 
      notes: "High-density weave shift. Excellent consistency in green silk border.", 
      type: "manual" 
    },
    { 
      id: "log-7", 
      date: "2026-07-10", 
      metersWoven: 5.1, 
      yarnConsumedKg: 1.22, 
      weaverName: "Subramani", 
      qualityGrade: "B", 
      notes: "Minor surface oil spot observed near border boundary.", 
      type: "ai",
      defectFound: true,
      defectType: "Surface Oil Spots",
      severity: "Medium",
      remedy: "Blot the oil spot gently with pure dry talcum or cornstarch powder.",
      qualityScore: 78,
      image: "https://images.unsplash.com/photo-1576016770956-debb63d900bb?auto=format&fit=crop&w=300&q=80",
      detections: [
        {
          id: "det-3",
          label: "Oil Spotting",
          confidence: 91,
          x: 20, y: 72, width: 15, height: 12,
          severity: "Medium",
          cause: "Jacquard harness pulley oil leak",
          recommendation: "Blot with dry starch, oil once weekly",
          repairTime: "3 Minutes"
        }
      ]
    }
  ]);

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Thread breakage detected on Loom #1", time: "10m ago", read: false, type: "error" },
    { id: 2, text: "Quality inspection completed with A-Grade", time: "2h ago", read: false, type: "success" },
    { id: 3, text: "New Tamil Nadu Handloom Weaver subsidy open", time: "5h ago", read: true, type: "info" }
  ]);

  const t = translations[language];

  // 1. Splash Screen Auto Loader (1.5s completion)
  useEffect(() => {
    if (appFlow === "splash") {
      const interval = setInterval(() => {
        setSplashProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setAppFlow("welcome");
            }, 300);
            return 100;
          }
          return prev + 10;
        });
      }, 120);
      return () => clearInterval(interval);
    }
  }, [appFlow]);

  // 2. Real-time Clock trigger
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Language Toggler
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ta" : "en"));
  };

  // Toast message trigger helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Shared state variables for Recycle Bin and Multi-Filter
  const [recycleBin, setRecycleBin] = useState<ProductionLog[]>([]);
  const [reportsFilter, setReportsFilter] = useState<{
    grade?: "A" | "B" | "C" | "";
    severity?: "None" | "Low" | "Medium" | "High" | "Critical" | "";
    type?: "manual" | "ai" | "";
    status?: "Passed" | "Minor Issues Detected" | "Critical Defects Detected" | "";
    searchQuery?: string;
  }>({
    grade: "",
    severity: "",
    type: "",
    status: "",
    searchQuery: ""
  });

  const handleDeleteLog = (logId: string) => {
    const logToDelete = history.find(item => item.id === logId);
    if (logToDelete) {
      setRecycleBin((prev) => [logToDelete, ...prev]);
      setHistory((prev) => prev.filter(item => item.id !== logId));
      triggerToast(language === "ta" ? "அறிக்கை தற்காலிக நீக்கப் பெட்டிக்கு மாற்றப்பட்டது!" : "Report moved to Recycle Bin!");
    }
  };

  const handleRestoreLog = (logId: string) => {
    const logToRestore = recycleBin.find(item => item.id === logId);
    if (logToRestore) {
      setHistory((prev) => [logToRestore, ...prev]);
      setRecycleBin((prev) => prev.filter(item => item.id !== logId));
      triggerToast(language === "ta" ? "அறிக்கை மீட்டெடுக்கப்பட்டது!" : "Report restored from Recycle Bin successfully!");
    }
  };

  const handlePermanentDeleteLog = (logId: string) => {
    setRecycleBin((prev) => prev.filter(item => item.id !== logId));
    triggerToast(language === "ta" ? "அறிக்கை நிரந்தரமாக நீக்கப்பட்டது!" : "Report permanently deleted!");
  };

  const handleEmptyRecycleBin = () => {
    setRecycleBin([]);
    triggerToast(language === "ta" ? "நீக்கப் பெட்டி காலியாக்கப்பட்டது!" : "Recycle Bin cleared permanently!");
  };

  // Weaver Feedback / Rating State
  const [feedbackRating, setFeedbackRating] = useState<"correct" | "incorrect" | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  // Reset feedback state whenever selected report changes
  useEffect(() => {
    setFeedbackRating(null);
    setFeedbackText("");
    setFeedbackSuccess(false);
  }, [selectedReport?.id]);

  // Action Helpers
  const handleStartMonitoring = () => {
    setMonitoringActive(true);
    triggerToast(
      language === "ta" 
        ? "AI நிகழ்நேர தறி கண்காணிப்பு வெற்றிகரமாக துவங்கப்பட்டது!" 
        : "AI Real-time Smart Monitoring initialized on all loom nodes!"
    );
  };

  const handleExportData = () => {
    triggerToast(
      language === "ta" 
        ? "தரவுகள் வெற்றிகரமாக தணிக்கை கோப்பாக பதிவிறக்கம் செய்யப்பட்டன!" 
        : "Production logs exported as official Ledger PDF successfully!"
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map(n => ({ ...n, read: true })));
  };

  // Shared state adder
  const handleAddLog = (newLog: Partial<ProductionLog>) => {
    const completeLog: ProductionLog = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split("T")[0],
      metersWoven: newLog.metersWoven || 4.5,
      yarnConsumedKg: newLog.yarnConsumedKg || 1.1,
      weaverName: newLog.weaverName || "Yukendran",
      qualityGrade: newLog.qualityGrade || "A",
      notes: newLog.notes,
      type: newLog.type || "manual",
      defectFound: newLog.defectFound,
      defectType: newLog.defectType,
      severity: newLog.severity as any,
      remedy: newLog.remedy,
      image: newLog.image,
      inspectionId: newLog.inspectionId,
      qualityScore: newLog.qualityScore,
      detections: newLog.detections
    };
    setHistory((prev) => [completeLog, ...prev]);
    return completeLog;
  };

  // Human readable date/times
  const formattedDate = currentTime.toLocaleDateString(language === "ta" ? "ta-IN" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const formattedTime = currentTime.toLocaleTimeString(language === "ta" ? "ta-IN" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  // State-Aware Back Button Handler
  const handleBackNavigation = () => {
    if (activeTab === "reports" && reportsSubScreen === "detail") {
      setReportsSubScreen("list");
      setSelectedReport(null);
    } else if (activeTab === "camera" && cameraStep === "result") {
      setCameraStep("preview");
    } else if (activeTab === "camera" && cameraStep === "preview") {
      setCameraStep("input");
    } else {
      // Return to main landing dashboard
      setActiveTab("home");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 font-sans antialiased flex flex-col relative overflow-x-hidden select-none">
      
      {/* Toast Alert Popup */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#1F3A5F] text-white px-5 py-4 rounded-2xl shadow-2xl border border-[#D6A84F]/30 flex items-center space-x-3.5 animate-slide-up max-w-sm">
          <div className="p-1.5 bg-[#2E8B8B] rounded-lg">
            <Check className="h-5 w-5 text-[#D4AF37]" />
          </div>
          <span className="text-xs font-black tracking-wide leading-relaxed">{toastMessage}</span>
        </div>
      )}

      {/* ------------------------------------------------------------
          FLOW 1: IMMERSIVE SPLASH SCREEN (Glowing Thread Spinner)
         ------------------------------------------------------------ */}
      {appFlow === "splash" && (
        <div className="fixed inset-0 z-50 bg-[#1F3A5F] flex flex-col items-center justify-center text-white p-6 overflow-hidden">
          {/* Glowing thread circles in bg */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="30" stroke="#D4AF37" strokeWidth="0.5" fill="none" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="45" stroke="#2E8B8B" strokeWidth="0.3" fill="none" />
            </svg>
          </div>

          <div className="relative flex flex-col items-center space-y-6 max-w-sm text-center">
            
            {/* Spinning Golden Jacquard logo wheel */}
            <div className="relative p-6 bg-slate-900/40 rounded-full border border-[#D6A84F]/30 shadow-2xl animate-pulse">
              <svg className="w-16 h-16 text-teal-400 animate-spin" style={{ animationDuration: "6s" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                <path d="M6 3v18M12 3v18M18 3v18" strokeLinecap="round" strokeDasharray="1 3" />
                <circle cx="12" cy="12" r="4" className="fill-[#D4AF37] stroke-none" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tight bg-gradient-to-r from-white via-slate-100 to-[#D4AF37] bg-clip-text text-transparent">
                Weavix AI
              </h1>
              <p className="text-[10px] font-mono tracking-widest text-teal-300 uppercase">
                {language === "ta" ? "கைத்தறி நெசவுப் புரட்சி" : "The Handloom Intelligence Node"}
              </p>
            </div>

            {/* Custom loader bar */}
            <div className="w-48 space-y-2 pt-4">
              <div className="h-1 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-teal-400 to-[#D4AF37] rounded-full transition-all duration-100"
                  style={{ width: `${splashProgress}%` }}
                ></div>
              </div>
              <p className="text-[9px] font-mono font-bold text-slate-300">
                {language === "ta" ? "லோடிங் ஆகிறது..." : "SYNCHRONIZING REEDS..."} {splashProgress}%
              </p>
            </div>

          </div>
        </div>
      )}

      {/* ------------------------------------------------------------
          FLOW 2: PREMIUM WELCOME SCREEN (Language & Greeting Selection)
         ------------------------------------------------------------ */}
      {appFlow === "welcome" && (
        <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#1F3A5F] to-slate-900 flex flex-col justify-between text-white p-6">
          
          {/* Subtle grid decoration */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <line x1="0" y1="20" x2="100" y2="20" stroke="#FFF" strokeWidth="0.1" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#FFF" strokeWidth="0.1" />
              <line x1="0" y1="80" x2="100" y2="80" stroke="#FFF" strokeWidth="0.1" />
            </svg>
          </div>

          {/* Welcome Screen Top - Quick Lang Toggle */}
          <div className="flex justify-between items-center relative z-10">
            <div className="flex items-center space-x-2 bg-white/10 px-3 py-1.5 rounded-full border border-white/10">
              <Award className="h-4 w-4 text-[#D4AF37]" />
              <span className="text-[10px] font-extrabold font-mono text-teal-300 uppercase tracking-widest">Co-op Verified</span>
            </div>
            
            <button
              id="welcome-lang-toggle"
              onClick={toggleLanguage}
              className="flex items-center space-x-2 bg-white/15 hover:bg-white/20 px-4 py-2 rounded-full border border-white/15 text-xs font-extrabold tracking-wider transition-all"
            >
              <Globe className="h-4 w-4 text-[#D4AF37]" />
              <span>{language === "en" ? "தமிழ்" : "English"}</span>
            </button>
          </div>

          {/* Welcome Screen Center content */}
          <div className="my-auto max-w-md mx-auto text-center space-y-6 relative z-10 py-8">
            
            <div className="space-y-3">
              <h2 className="text-4.5xl font-black leading-tight tracking-tight">
                {language === "ta" ? "வணக்கம், நெசவாளர்!" : "Vanakkam, Weaver!"}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 font-medium leading-relaxed">
                {language === "ta" 
                  ? "விவிக்ஸ் செயற்கை நுண்ணறிவு மூலம் உங்கள் கைத்தறியை சீராக இயக்கி, சேலை தரத்தை உயர்த்தி கூடுதல் லாபம் ஈட்டுங்கள்."
                  : "Weavix is your advanced AI companion designed to monitor warp threads, detect breakage, audit fabric grade, and sync production metrics seamlessly."}
              </p>
            </div>

            {/* Quick stats panel */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-5 grid grid-cols-2 gap-4">
              <div className="text-left space-y-1 border-r border-white/10 pr-2">
                <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest block">AI ACCURACY</span>
                <span className="text-xl font-mono font-black text-white">99.4% Scan</span>
              </div>
              <div className="text-left space-y-1 pl-2">
                <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest block">TAMIL NADU</span>
                <span className="text-sm font-extrabold text-white leading-none">Cooperative Ready</span>
              </div>
            </div>

          </div>

          {/* Welcome Screen Bottom Action */}
          <div className="w-full max-w-sm mx-auto space-y-4 relative z-10 pb-4">
            <button
              id="get-started-btn"
              onClick={() => setAppFlow("app")}
              className="w-full bg-gradient-to-r from-teal-500 via-teal-600 to-[#1F3A5F] hover:from-teal-600 hover:to-slate-900 text-white font-black py-4 px-6 rounded-2xl flex items-center justify-center space-x-2 text-lg shadow-2xl transition-all duration-300 hover:scale-102 border border-[#D6A84F]/30"
            >
              <span>{language === "ta" ? "உள்ளே செல்ல" : "Let's Weave"}</span>
              <ArrowRight className="h-5 w-5 text-[#D4AF37]" />
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">
              {language === "ta" ? "தமிழ்நாடு கைத்தறி நெசவாளர் கூட்டுறவு ஆதரவு பெற்றது" : "Supported by Handloom Cooperative Society"}
            </p>
          </div>

        </div>
      )}

      {/* ------------------------------------------------------------
          FLOW 3: FULL SCREEN APP SHELL
         ------------------------------------------------------------ */}
      {appFlow === "app" && (
        <div className="flex-1 flex flex-col relative pb-28">
          
          {/* Top Bar Navigation Header */}
          <header className="bg-gradient-to-r from-[#1F3A5F] to-slate-900 text-white sticky top-0 z-30 px-4 py-3.5 border-b border-[#D6A84F]/20 shadow-md">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              
              {/* Brand Logo Header */}
              <div className="flex items-center space-x-2.5">
                <div 
                  className="p-1.5 bg-gradient-to-br from-teal-500 to-[#1F3A5F] rounded-xl border border-[#D6A84F]/30 cursor-pointer"
                  onClick={() => setActiveTab("home")}
                >
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
                    <circle cx="12" cy="12" r="3" className="fill-[#D6A84F] stroke-none" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-extrabold text-lg leading-none tracking-tight">Weavix</span>
                  <span className="text-[8px] text-teal-400 uppercase tracking-widest font-mono font-bold">Loom #1 Online</span>
                </div>
              </div>

              {/* Central Search/Status string */}
              <div className="hidden md:flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 max-w-xs flex-1">
                <Search className="h-4 w-4 text-slate-400 shrink-0" />
                <input 
                  type="text"
                  placeholder={language === "ta" ? "தறி வினவல் தேடவும்..." : "Search loom metrics..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none text-xs focus:outline-none focus:ring-0 text-white placeholder-slate-400 w-full font-semibold"
                />
              </div>

              {/* Action and Configuration Buttons */}
              <div className="flex items-center space-x-3">
                
                {/* Clock indicator */}
                <div className="hidden sm:flex items-center space-x-1.5 text-slate-300 font-mono text-[10px] bg-white/5 px-2.5 py-1 rounded-xl">
                  <Clock className="h-3 w-3 text-teal-400" />
                  <span className="font-bold">{formattedTime}</span>
                </div>

                {/* Translate Button */}
                <button
                  id="top-lang-toggle"
                  onClick={toggleLanguage}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white transition-all flex items-center space-x-1"
                >
                  <Languages className="h-4.5 w-4.5 text-[#D4AF37]" />
                  <span className="text-[10px] font-bold uppercase hidden sm:inline">{language === "en" ? "தமிழ்" : "English"}</span>
                </button>

                {/* Notification Panel */}
                <div className="relative">
                  <button
                    id="notifications-bell"
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white transition-all relative"
                  >
                    <Bell className="h-4.5 w-4.5 text-slate-200" />
                    <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
                  </button>

                  {/* Dropdown panel */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-slate-200 p-4 text-slate-800 z-50 space-y-3">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                        <span className="font-extrabold text-sm text-[#14375A]">{language === "ta" ? "அறிவிப்புகள்" : "Notifications"}</span>
                        <button 
                          onClick={markAllNotificationsRead}
                          className="text-[10px] font-bold text-teal-600 hover:underline"
                        >
                          {language === "ta" ? "அனைத்தும் வாசி" : "Mark all read"}
                        </button>
                      </div>
                      <div className="divide-y divide-slate-50">
                        {notifications.map(n => (
                          <div key={n.id} className="py-2.5 first:pt-0 last:pb-0 text-left space-y-0.5">
                            <div className="flex justify-between">
                              <p className={`text-xs font-bold leading-tight ${n.read ? "text-slate-500" : "text-slate-800"}`}>
                                {n.text}
                              </p>
                              {n.type === "error" && <span className="h-2 w-2 rounded-full bg-red-500 shrink-0 mt-1"></span>}
                            </div>
                            <span className="text-[9px] text-slate-400 font-bold font-mono">{n.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </header>

          {/* Main Content Viewport */}
          <main className="max-w-7xl mx-auto px-4 py-6 w-full flex-1">
            
            {/* Top Back-Navigator Button Bar (Only shown on non-home pages) */}
            {activeTab !== "home" && (
              <div className="mb-4 flex justify-between items-center bg-white border border-slate-200 px-4 py-2.5 rounded-2xl shadow-sm">
                <button
                  id="top-back-navigator-btn"
                  onClick={handleBackNavigation}
                  className="inline-flex items-center space-x-1.5 text-xs font-black text-teal-600 hover:text-teal-800 transition-colors uppercase tracking-wider"
                >
                  <ChevronLeft className="h-4.5 w-4.5 stroke-[3]" />
                  <span>{language === "ta" ? "பின்னால்" : "Back"}</span>
                </button>
                <div className="text-right">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block font-mono">CURRENT NODE</span>
                  <span className="text-xs font-extrabold text-[#1F3A5F]">
                    {activeTab === "camera" && (language === "ta" ? "ஸ்மார்ட் கண்காணிப்பு" : "Smart Fabric Camera")}
                    {activeTab === "quality_inspection" && (language === "ta" ? "துணி தர ஆய்வு" : "Defect Audit Scan")}
                    {activeTab === "dashboard" && (language === "ta" ? "நெசவு விபரப்பலகை" : "Production Analytics")}
                    {activeTab === "reports" && reportsSubScreen === "list" && (language === "ta" ? "கூட்டுறவு தணிக்கை" : "Reports Ledger")}
                    {activeTab === "reports" && reportsSubScreen === "detail" && (language === "ta" ? "விரிவான தணிக்கை அறிக்கை" : "Receipt Ledger Detail")}
                    {activeTab === "settings" && (language === "ta" ? "அமைப்புகள்" : "Settings Profile")}
                    {activeTab === "ai_assistant" && (language === "ta" ? "விவிக்ஸ் AI தோழன்" : "AI Assistant")}
                  </span>
                </div>
              </div>
            )}

            {/* ------------------------------------------------------------
                TAB 1: HOME LANDING DASHBOARD
               ------------------------------------------------------------ */}
            <div className={activeTab === "home" ? "block space-y-6" : "hidden"}>
              
              {/* 1. Welcoming Hero banner */}
              <div className="bg-gradient-to-r from-[#1F3A5F] via-[#1F3A5F] to-[#2E8B8B] rounded-3xl p-6 text-white relative overflow-hidden shadow-md border border-[#D6A84F]/10">
                <div className="absolute right-0 top-0 bottom-0 opacity-15 pointer-events-none w-1/2">
                  <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0,50 Q25,0 50,50 T100,50" fill="none" stroke="#D4AF37" strokeWidth="2" />
                    <path d="M0,60 Q25,10 50,60 T100,60" fill="none" stroke="#FFF" strokeWidth="1" />
                  </svg>
                </div>

                <div className="space-y-4 max-w-xl relative z-10 text-left">
                  <div className="flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full border border-white/10 w-fit">
                    <Activity className="h-4 w-4 text-[#D4AF37] animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest font-mono text-teal-300">SYSTEM STABLE</span>
                  </div>
                  
                  <div className="space-y-1.5">
                    <h2 className="text-2.5xl sm:text-3.5xl font-black tracking-tight leading-tight">
                      {language === "ta" ? "வணக்கம், யுகேந்திரன்!" : "Vanakkam, Yukendran!"}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                      {language === "ta" 
                        ? "இன்றைய நெசவு இலக்கை அடைய தறி #1 தடையின்றி இயங்குகிறது. AI கண்காணிப்பு இயக்கத்தில் உள்ளது." 
                        : "Your Jacquard Loom #1 is weaving smoothly. AI quality auditing and breakage monitoring are fully synchronized."}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      id="hero-start-monitor-btn"
                      onClick={handleStartMonitoring}
                      className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md flex items-center space-x-1.5"
                    >
                      <Zap className="h-4 w-4 text-[#D4AF37]" />
                      <span>{language === "ta" ? "செயற்கை நுண்ணறிவு இயக்கு" : "Activate AI Monitoring"}</span>
                    </button>
                    
                    <button
                      id="hero-export-ledger-btn"
                      onClick={handleExportData}
                      className="bg-white/10 hover:bg-white/15 text-white font-extrabold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all border border-white/10 flex items-center space-x-1.5"
                    >
                      <Download className="h-4 w-4" />
                      <span>{language === "ta" ? "கோப்பு பதிவிறக்கு" : "Export Daily Report"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* 2. Micro Real-time Loom Telemetry Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm text-left flex items-center space-x-3">
                  <div className="p-2.5 bg-teal-50 text-teal-600 rounded-xl">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">{language === "ta" ? "தறி வேகம்" : "Loom Speed"}</span>
                    <span className="text-base font-mono font-black text-slate-800">82 RPM</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm text-left flex items-center space-x-3">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">{language === "ta" ? "நூல் இழுவிசை" : "Warp Tension"}</span>
                    <span className="text-base font-mono font-black text-slate-800">240g</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm text-left flex items-center space-x-3">
                  <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">{language === "ta" ? "இன்றைய நெசவு" : "Woven Today"}</span>
                    <span className="text-base font-mono font-black text-slate-800">14.2m / 15m</span>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm text-left flex items-center space-x-3">
                  <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl">
                    <Award className="h-5 w-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">{language === "ta" ? "மதிப்பீடு" : "Loom Grade"}</span>
                    <span className="text-base font-black text-slate-800 uppercase">Grade A</span>
                  </div>
                </div>
              </div>

              {/* 3. FOUR LARGE FEATURE CARDS FOR RURAL WEAVERS */}
              <div className="space-y-3">
                <h3 className="text-xs font-black tracking-widest text-[#14375A] uppercase font-mono pb-1">
                  {language === "ta" ? "முக்கிய சேவைகள்" : "CORE UTILITIES"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  
                  {/* Card 1: Smart Monitoring */}
                  <div 
                    id="home-card-monitoring"
                    onClick={() => {
                      setActiveTab("camera");
                      setCameraStep("input");
                    }}
                    className="bg-white hover:bg-slate-50 rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-44 text-left group"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl group-hover:scale-110 transition-transform">
                        <CameraIcon className="h-6 w-6" />
                      </div>
                      <span className="text-[8px] font-mono font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full uppercase">AI SCAN</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-base text-slate-800 flex items-center">
                        <span>1. {language === "ta" ? "ஸ்மார்ட் கண்காணிப்பு" : "Smart Monitoring"}</span>
                        <ChevronRight className="h-4 w-4 ml-1 text-slate-300 group-hover:translate-x-1 transition-transform" />
                      </h4>
                      <p className="text-xs text-gray-400 font-bold leading-tight uppercase tracking-wider">
                        {language === "ta" ? "முறுக்கு நூல் உடைப்பு ஸ்கேன்" : "Warp Breakage Sensor"}
                      </p>
                    </div>
                  </div>

                  {/* Card 2: Quality Inspection */}
                  <div 
                    id="home-card-quality"
                    onClick={() => {
                      setActiveTab("quality_inspection");
                    }}
                    className="bg-white hover:bg-slate-50 rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-44 text-left group"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl group-hover:scale-110 transition-transform">
                        <Sparkles className="h-6 w-6 text-emerald-600" />
                      </div>
                      <span className="text-[8px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase">Fabric Grade</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-base text-slate-800 flex items-center">
                        <span>2. {language === "ta" ? "துணி தர ஆய்வு" : "Quality Inspection"}</span>
                        <ChevronRight className="h-4 w-4 ml-1 text-slate-300 group-hover:translate-x-1 transition-transform" />
                      </h4>
                      <p className="text-xs text-gray-400 font-bold leading-tight uppercase tracking-wider">
                        {language === "ta" ? "சேலை பட்டுத் தரம் தணிக்கை" : "Weave Structure Audit"}
                      </p>
                    </div>
                  </div>

                  {/* Card 3: Production Dashboard */}
                  <div 
                    id="home-card-dashboard"
                    onClick={() => {
                      setActiveTab("dashboard");
                    }}
                    className="bg-white hover:bg-slate-50 rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-44 text-left group"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
                        <BarChart2 className="h-6 w-6 text-blue-600" />
                      </div>
                      <span className="text-[8px] font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full uppercase">Analytics</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-base text-slate-800 flex items-center">
                        <span>3. {language === "ta" ? "உற்பத்தி விபரப்பலகை" : "Production Dashboard"}</span>
                        <ChevronRight className="h-4 w-4 ml-1 text-slate-300 group-hover:translate-x-1 transition-transform" />
                      </h4>
                      <p className="text-xs text-gray-400 font-bold leading-tight uppercase tracking-wider">
                        {language === "ta" ? "தினசரி நெசவு மீட்டர்கள்" : "Daily Meters Log"}
                      </p>
                    </div>
                  </div>

                  {/* Card 4: Reports */}
                  <div 
                    id="home-card-reports"
                    onClick={() => {
                      setActiveTab("reports");
                      setReportsSubScreen("list");
                    }}
                    className="bg-white hover:bg-slate-50 rounded-3xl border border-gray-200 p-5 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-44 text-left group"
                  >
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl group-hover:scale-110 transition-transform">
                        <FileSpreadsheet className="h-6 w-6 text-amber-600" />
                      </div>
                      <span className="text-[8px] font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full uppercase">Coop Ledger</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-base text-slate-800 flex items-center">
                        <span>4. {language === "ta" ? "கூட்டுறவு தணிக்கை" : "Reports Ledger"}</span>
                        <ChevronRight className="h-4 w-4 ml-1 text-slate-300 group-hover:translate-x-1 transition-transform" />
                      </h4>
                      <p className="text-xs text-gray-400 font-bold leading-tight uppercase tracking-wider">
                        {language === "ta" ? "சங்க வரவு-செலவு பதிவுகள்" : "Export Official Logs"}
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* 4. Real-time Weavix Log feed and Assistant Box */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
                
                {/* Real-time feed of loom notifications */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
                  <h4 className="text-xs font-black tracking-widest text-[#14375A] uppercase font-mono pb-2 border-b border-slate-100 flex items-center justify-between">
                    <span>{language === "ta" ? "சமீபத்திய நிகழ்வுகள்" : "REAL-TIME WEAVIX LEDGER"}</span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </h4>

                  <div className="space-y-4 relative pl-4 border-l-2 border-slate-100 text-left">
                    
                    <div className="relative space-y-0.5">
                      <div className="absolute -left-[23px] top-0.5 p-1 bg-amber-100 text-amber-600 rounded-full border-2 border-white shadow">
                        <Scissors className="h-3 w-3" />
                      </div>
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-xs text-slate-800">
                          {language === "ta" ? "நூல் அறுப்பு கண்டறியப்பட்டது" : "Warp Snag Remedied"}
                        </h4>
                        <span className="text-[9px] font-bold text-gray-400 font-mono">10m ago</span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium leading-normal">
                        {language === "ta" ? "தறி 1-ல் 12.4 மீட்டரில் நூல் இழை அறுந்து சரி செய்யப்பட்டது." : "Warp breakage scanned at 12.4m on Loom #1. Tie knot approved by weaver."}
                      </p>
                    </div>

                    <div className="relative space-y-0.5">
                      <div className="absolute -left-[23px] top-0.5 p-1 bg-emerald-100 text-emerald-600 rounded-full border-2 border-white shadow">
                        <CheckCircle className="h-3 w-3" />
                      </div>
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-xs text-slate-800">
                          {language === "ta" ? "பட்டு தரம் சான்றளிக்கப்பட்டது" : "Silk Fabric Grade Certified"}
                        </h4>
                        <span className="text-[9px] font-bold text-gray-400 font-mono">2h ago</span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium leading-normal">
                        {language === "ta" ? "பட்டுச்சேலை ஜரிகை பார்டர் 99.4% குறைபாடற்றதாக தணிக்கை செய்யப்பட்டது." : "Co-op audit graded current weave block as A-Grade with 99.4% uniform thread consistency."}
                      </p>
                    </div>

                    <div className="relative space-y-0.5">
                      <div className="absolute -left-[23px] top-0.5 p-1 bg-blue-100 text-blue-600 rounded-full border-2 border-white shadow">
                        <Activity className="h-3 w-3" />
                      </div>
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-xs text-slate-800">
                          {language === "ta" ? "அச்சுகள் சீரமைக்கப்பட்டன" : "Loom Reed Aligned"}
                        </h4>
                        <span className="text-[9px] font-bold text-gray-400 font-mono">4h ago</span>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium leading-normal">
                        {language === "ta" ? "குழித் தறி #1 வெற்றிகரமாக சீரமைக்கப்பட்டு நெசவு தொடங்கியது." : "Reed block alignment matched Jacquard card set #402 cleanly. Warp initialized."}
                      </p>
                    </div>

                  </div>
                </div>

                {/* Quick AI Help/Schemes card */}
                <div className="bg-[#1F3A5F] rounded-3xl p-6 text-white text-left space-y-4 flex flex-col justify-between border border-[#D6A84F]/20 shadow-md">
                  <div className="space-y-2">
                    <div className="p-2.5 bg-teal-600/30 border border-[#D6A84F]/30 rounded-xl w-fit">
                      <Sparkles className="h-5 w-5 text-[#D4AF37]" />
                    </div>
                    <h4 className="font-black text-base">{language === "ta" ? "உதவிக்கு கேளுங்கள்" : "Weavix AI Assistant"}</h4>
                    <p className="text-xs text-slate-300 font-medium leading-relaxed">
                      {language === "ta"
                        ? "அரசு மானியங்கள், நெசவு தொழில்நுட்பங்கள் அல்லது கூட்டுறவு திட்டங்கள் பற்றி எங்களிடம் தமிழில் கேளுங்கள்."
                        : "Ask Weavix about TN weaver subsidies, free electricity schemes, or custom loom troubleshooting rules instantly."}
                    </p>
                  </div>

                  <button
                    id="home-open-assistant-btn"
                    onClick={() => setActiveTab("ai_assistant")}
                    className="w-full bg-[#2E8B8B] hover:bg-teal-700 text-white font-extrabold text-xs uppercase tracking-wider py-3 px-4 rounded-xl flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <span>{language === "ta" ? "கேள்வி கேளுங்கள்" : "Chat with Assistant"}</span>
                    <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
                  </button>
                </div>

              </div>

            </div>

            {/* ------------------------------------------------------------
                TAB 2: SMART MONITORING CAMERA SCAN FLOW
               ------------------------------------------------------------ */}
            <div className={activeTab === "camera" ? "block" : "hidden"}>
              <div className="max-w-5xl mx-auto space-y-6">
                <CameraFlow 
                  language={language}
                  onSaveReport={(reportData) => {
                    const completeLog = handleAddLog(reportData);
                    setSelectedReport(completeLog);
                    setReportsSubScreen("detail");
                    setActiveTab("reports");
                    return completeLog;
                  }}
                  onNavigateToTab={(tab) => {
                    setActiveTab(tab);
                    setReportsSubScreen("list");
                  }}
                  cameraStep={cameraStep}
                  setCameraStep={setCameraStep}
                />
              </div>
            </div>

            {/* ------------------------------------------------------------
                SUB-TAB: DETAILED QUALITY INSPECTION
               ------------------------------------------------------------ */}
            <div className={activeTab === "quality_inspection" ? "block animate-fade-in" : "hidden"}>
              <div className="max-w-5xl mx-auto space-y-6">
                <QualityInspection 
                  language={language} 
                  onSaveInspection={handleAddLog}
                  onNavigateToTab={(tab) => {
                    setActiveTab(tab);
                    setReportsSubScreen("list");
                  }}
                />
              </div>
            </div>

            {/* ------------------------------------------------------------
                TAB 3: PRODUCTION DASHBOARD / ANALYTICS
               ------------------------------------------------------------ */}
            <div className={activeTab === "dashboard" ? "block" : "hidden"}>
              <div className="space-y-6 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 gap-6">
                  <AnalyticsView 
                    language={language} 
                    history={history}
                  />
                  <ProductionDashboard 
                    language={language} 
                    history={history}
                    onNavigateToReportsWithFilter={(filter) => {
                      setReportsFilter(filter);
                      setActiveTab("reports");
                      setReportsSubScreen("list");
                    }}
                    triggerToast={triggerToast}
                  />
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------
                TAB 4: REPORTS LEDGER FLOW (List view + Deep Detailed View)
               ------------------------------------------------------------ */}
            <div className={activeTab === "reports" ? "block" : "hidden"}>
              
              {/* Reports List Screen */}
              {reportsSubScreen === "list" && (
                <div className="max-w-5xl mx-auto space-y-6">
                  <Reports 
                    language={language} 
                    history={history}
                    onSubmitLog={handleAddLog}
                    onOpenReportDetails={(report) => {
                      setSelectedReport(report);
                      setReportsSubScreen("detail");
                    }}
                    onDeleteLog={handleDeleteLog}
                    recycleBin={recycleBin}
                    onRestoreLog={handleRestoreLog}
                    onPermanentDelete={handlePermanentDeleteLog}
                    onEmptyRecycleBin={handleEmptyRecycleBin}
                    reportsFilter={reportsFilter}
                    setReportsFilter={setReportsFilter}
                    triggerToast={triggerToast}
                  />
                </div>
              )}

              {/* Reports Deep Detailed Screen */}
              {reportsSubScreen === "detail" && selectedReport && (
                <div className="max-w-2.5xl mx-auto space-y-6 text-left animate-fade-in">
                  
                  {/* Back button and title */}
                  <div className="flex items-center justify-between pb-2">
                    <button
                      onClick={() => setReportsSubScreen("list")}
                      className="inline-flex items-center space-x-1 bg-slate-50 border border-gray-200 text-slate-700 hover:bg-slate-100 text-xs font-black uppercase tracking-wider py-2 px-3.5 rounded-xl transition-all"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{language === "ta" ? "பட்டியலுக்குத் திரும்பு" : "Back to Ledger"}</span>
                    </button>
                    
                    <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                      WEAVIX LEDGER NODE #{selectedReport.id.slice(-8).toUpperCase()}
                    </span>
                  </div>

                  {/* Main High-Fidelity Ledger Card */}
                  <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
                    
                    {/* Ledger Banner Accent */}
                    <div className="bg-gradient-to-r from-[#1F3A5F] to-slate-900 px-6 py-6 text-white flex justify-between items-center border-b border-[#D6A84F]/30">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <Award className="h-5 w-5 text-[#D4AF37]" />
                          <h3 className="font-sans font-black text-xl tracking-tight">Weavix Ledger Audit</h3>
                        </div>
                        <p className="text-[10px] font-mono tracking-widest text-teal-400 uppercase">
                          {language === "ta" ? "கூட்டுறவு தணிக்கை அறிக்கை" : "Cooperative Ledger Audit"}
                        </p>
                      </div>

                      <span className="bg-emerald-500/20 text-emerald-400 text-xs font-black px-3.5 py-1.5 rounded-full border border-emerald-500/40 uppercase font-mono tracking-wider">
                        {language === "ta" ? "பாதுகாக்கப்பட்டது" : "Verified Node"}
                      </span>
                    </div>

                    <div className="p-6 space-y-6">
                      
                      {/* 1. Inspection Status Banner */}
                      <div>
                        {selectedReport.qualityGrade === "A" ? (
                          <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3.5 rounded-2xl flex items-center space-x-3">
                            <span className="flex-shrink-0 text-xl">🟢</span>
                            <div>
                              <p className="text-sm font-black uppercase tracking-wider text-emerald-800">
                                {language === "ta" ? "தேர்ச்சி பெற்றது" : "Passed Inspection"}
                              </p>
                              <p className="text-xs text-emerald-700/95 font-semibold mt-0.5">
                                {language === "ta" ? "அனைத்து நெசவு அளவீடுகளும் உகந்ததாக உள்ளன. குறைபாடுகள் எதுவும் இல்லை." : "All parameters are completely optimal. Zero warp gaps or weft friction."}
                              </p>
                            </div>
                          </div>
                        ) : selectedReport.qualityGrade === "B" ? (
                          <div className="bg-amber-50 border border-amber-200 text-amber-950 px-4 py-3.5 rounded-2xl flex items-center space-x-3">
                            <span className="flex-shrink-0 text-xl">🟡</span>
                            <div>
                              <p className="text-sm font-black uppercase tracking-wider text-amber-900">
                                {language === "ta" ? "சிறிய குறைபாடுகள் கண்டறியப்பட்டன" : "Minor Issues Detected"}
                              </p>
                              <p className="text-xs text-amber-800 font-semibold mt-0.5">
                                {language === "ta" ? "சிறிய பழுது தேவைப்படுகிறது. நெசவை தொடரலாம்." : "Minor pick tension correction recommended. Continuous monitoring active."}
                              </p>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-red-50 border border-red-200 text-red-950 px-4 py-3.5 rounded-2xl flex items-center space-x-3">
                            <span className="flex-shrink-0 text-xl">🔴</span>
                            <div>
                              <p className="text-sm font-black uppercase tracking-wider text-red-900">
                                {language === "ta" ? "முக்கிய குறைபாடுகள் கண்டறியப்பட்டன" : "Critical Defects Detected"}
                              </p>
                              <p className="text-xs text-red-800 font-semibold mt-0.5">
                                {language === "ta" ? "உடனடி நடவடிக்கை தேவை. நெசவாளர் தறியை சரிபார்க்கவும்." : "Thread breakaway detected. Action required to prevent material wastage."}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Header receipt metadata */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-slate-100 pb-5 text-xs">
                        <div>
                          <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">{language === "ta" ? "தணிக்கை ஐடி" : "Audit ID"}</span>
                          <span className="font-mono font-extrabold text-slate-800 text-xs break-all">{selectedReport.id}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">{language === "ta" ? "தேதி & நேரம்" : "Date & Time"}</span>
                          <span className="font-bold text-slate-800 text-xs">{selectedReport.date} • 11:24 AM</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">{language === "ta" ? "நெசவாளர்" : "Weaver Name"}</span>
                          <span className="font-extrabold text-slate-800 text-xs">{selectedReport.weaverName}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 font-bold block uppercase tracking-wider text-[9px]">{language === "ta" ? "வகை" : "Record Type"}</span>
                          <span className="font-black text-teal-600 uppercase text-xs">
                            {selectedReport.type === "ai" ? "AI SCAN AUDIT" : "MANUAL INPUT"}
                          </span>
                        </div>
                      </div>

                      {/* Fabric Evidence Image */}
                      {selectedReport.image && (
                        <div className="space-y-2">
                          <span className="text-xs font-black text-gray-400 uppercase tracking-wider">{language === "ta" ? "தணிக்கை புகைப்பட ஆதாரம்" : "Fabric Image Evidence"}</span>
                          <div className="relative rounded-2xl overflow-hidden border border-slate-200 max-h-64 shadow-inner">
                            <img 
                              src={selectedReport.image} 
                              alt="Fabric Evidence Scan" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            
                            {/* Bounding box marker simulator for AI scan */}
                            {selectedReport.type === "ai" && selectedReport.defectFound && (
                              <div className="absolute inset-0 flex items-center justify-center">
                                <div className="border-4 border-red-500 bg-red-500/15 text-white font-black px-2 py-1 rounded text-[10px] uppercase animate-pulse border-dashed">
                                  {selectedReport.defectType} • Severity: {selectedReport.severity}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Yield statistics & Quality metrics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        
                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
                          <span className="text-gray-400 text-[10px] font-black block uppercase tracking-wider">{language === "ta" ? "விளைச்சல்" : "Yield"}</span>
                          <p className="text-2xl font-mono font-black text-[#14375A] mt-1">{selectedReport.metersWoven} m</p>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
                          <span className="text-gray-400 text-[10px] font-black block uppercase tracking-wider">{language === "ta" ? "நூல் பயன்பாடு" : "Yarn Used"}</span>
                          <p className="text-2xl font-mono font-black text-teal-700 mt-1">{selectedReport.yarnConsumedKg} Kg</p>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
                          <span className="text-gray-400 text-[10px] font-black block uppercase tracking-wider">{language === "ta" ? "தர மதிப்பீடு" : "Quality Score"}</span>
                          <p className="text-2xl font-mono font-black text-indigo-700 mt-1">
                            {selectedReport.qualityGrade === "A" ? "98%" : selectedReport.qualityGrade === "B" ? "82%" : "58%"}
                          </p>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
                          <span className="text-gray-400 text-[10px] font-black block uppercase tracking-wider">{language === "ta" ? "தர ரகம்" : "Quality Grade"}</span>
                          <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-black mt-1 uppercase ${
                            selectedReport.qualityGrade === "A" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                            selectedReport.qualityGrade === "B" ? "bg-amber-50 text-amber-700 border border-amber-200" :
                            "bg-red-50 text-red-700 border border-red-200"
                          }`}>
                            {selectedReport.qualityGrade}
                          </span>
                        </div>

                      </div>

                      {/* Weaving Speed PPM or RPM Correlation */}
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex items-center justify-between text-xs text-slate-700">
                        <div className="flex items-center space-x-2">
                          <Activity className="h-4.5 w-4.5 text-teal-600 animate-pulse" />
                          <span className="font-extrabold">{language === "ta" ? "நெசவு வேகம் (PPM):" : "Weaving Tempo (PPM):"}</span>
                        </div>
                        <span className="font-mono font-black text-slate-800 text-sm">
                          {selectedReport.qualityGrade === "A" ? "45 PPM (Optimal Speed)" : selectedReport.qualityGrade === "B" ? "41 PPM (Slowing Pick)" : "28 PPM (Loom Stall / Friction)"}
                        </span>
                      </div>

                      {/* 2. Defect List & Confidence details */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                          <h4 className="font-black text-xs text-slate-800 uppercase tracking-widest">
                            {language === "ta" ? "குறைபாடு பகுப்பாய்வு தரவு" : "DEFECT INTENSITY LOGS"}
                          </h4>
                          <span className="text-[10px] font-mono text-gray-400">COOP-AI MODEL V1.2</span>
                        </div>

                        {selectedReport.defectFound ? (
                          <div className="space-y-3.5 text-sm">
                            <div className="bg-red-50 border border-red-200 text-red-950 p-4 rounded-xl flex items-center space-x-3">
                              <ShieldAlert className="h-5 w-5 text-red-600 shrink-0" />
                              <div className="text-left">
                                <span className="text-[10px] font-black text-red-600 block uppercase tracking-wider">PRIMARY DEFECT TYPE</span>
                                <span className="font-extrabold text-slate-800">{selectedReport.defectType}</span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                              <div className="bg-slate-50 p-3 rounded-xl border border-gray-100">
                                <span className="text-gray-400 font-bold block">CONFIDENCE SCORE</span>
                                <span className="font-extrabold text-indigo-700 font-mono text-sm">
                                  {selectedReport.qualityGrade === "B" ? "94.2%" : "96.8%"}
                                </span>
                              </div>
                              <div className="bg-slate-50 p-3 rounded-xl border border-gray-100">
                                <span className="text-gray-400 font-bold block">SEVERITY LEVEL</span>
                                <span className="font-black text-red-600 uppercase text-sm">{selectedReport.severity}</span>
                              </div>
                              <div className="bg-slate-50 p-3 rounded-xl border border-gray-100 col-span-2 sm:col-span-1">
                                <span className="text-gray-400 font-bold block">LOCATION MATRIX</span>
                                <span className="font-mono font-bold text-slate-700 text-sm">X:142px | Y:84px</span>
                              </div>
                            </div>

                            {/* 3. AI Recommendations (Cause, Remedy, Priority) */}
                            <div className="space-y-2 border-t border-slate-100 pt-3 text-xs">
                              <span className="text-gray-400 font-black block uppercase tracking-widest">{language === "ta" ? "அறிவுரை" : "AI RESOLUTION PLAN"}</span>
                              <div className="bg-teal-50/50 text-teal-950 p-4 rounded-xl border border-teal-100/60 space-y-3">
                                <div>
                                  <span className="font-black text-[10px] text-teal-800 uppercase block">Probable Cause:</span>
                                  <p className="font-bold text-slate-800 mt-0.5">
                                    {selectedReport.qualityGrade === "B" 
                                      ? "Minor shuttle misalignment or tension variations in silk strands during the weft launch."
                                      : "Excessive yarn friction on the Jacquard card hooks. Heavy oil blockage on needle eye."}
                                  </p>
                                </div>
                                <div>
                                  <span className="font-black text-[10px] text-teal-800 uppercase block">Suggested Remedy & Fix:</span>
                                  <p className="font-bold text-slate-800 mt-0.5 leading-relaxed">
                                    {selectedReport.remedy || "Verify loom alignment and proceed with manual comb adjustment."}
                                  </p>
                                </div>
                                <div className="grid grid-cols-2 gap-4 pt-1 text-[10px] uppercase font-bold text-slate-500">
                                  <div>
                                    <span className="block text-gray-400">Est. Repair Time:</span>
                                    <span className="text-slate-800 font-extrabold">{selectedReport.qualityGrade === "B" ? "5 Minutes" : "15 Minutes (Stall Required)"}</span>
                                  </div>
                                  <div>
                                    <span className="block text-gray-400">Priority Level:</span>
                                    <span className={`font-black ${selectedReport.qualityGrade === "C" ? "text-red-600" : "text-amber-600"}`}>
                                      {selectedReport.qualityGrade === "C" ? "CRITICAL (IMMEDIATE FIX)" : "MEDIUM"}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl flex items-center space-x-2.5">
                              <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                              <div className="text-left text-sm">
                                <span className="text-xs font-black text-emerald-600 block uppercase tracking-wider">HEALTH STATUS</span>
                                <span className="font-black">Optimal Warp Quality. Perfect Loom Alignment.</span>
                              </div>
                            </div>
                            <p className="text-xs font-semibold text-slate-500 leading-relaxed pl-1">
                              {language === "ta" 
                                ? "பட்டு நூலின் அடர்த்தி மற்றும் ஜரிகை சீராக அமைந்துள்ளது. எந்தவொரு நூல் உடைப்போ அல்லது வண்ணக்கறையோ கண்டறியப்படவில்லை." 
                                : "No defects identified. Thread pick map matches the digital pattern. Weft and warp tension is completely balanced. Safe to increase loom pick rate."}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* 4. Performance & Diagnostics (Consistency, Wastage, Impact) */}
                      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                        <h4 className="font-black text-xs text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">
                          {language === "ta" ? "விளைச்சல் செயல்திறன் கண்டறிதல்" : "PERFORMANCE & DIAGNOSTICS"}
                        </h4>
                        
                        <div className="grid grid-cols-2 gap-4 text-xs">
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">Weaving Consistency</span>
                            <span className="font-extrabold text-slate-800">
                              {selectedReport.qualityGrade === "A" ? "98.4% (Excellent)" : selectedReport.qualityGrade === "B" ? "84.2% (Moderate)" : "62.1% (Low / Variable)"}
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">Estimated Material Wastage</span>
                            <span className="font-extrabold text-slate-800">
                              {selectedReport.qualityGrade === "A" ? "0.0% (0.00m)" : selectedReport.qualityGrade === "B" ? "1.5% (0.07m)" : "8.4% (0.42m)"}
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">Productivity Impact</span>
                            <span className="font-extrabold text-slate-800">
                              {selectedReport.qualityGrade === "A" ? "None (Continuous throughput)" : selectedReport.qualityGrade === "B" ? "5-minute minor shift lag" : "15-minute complete loom shutdown"}
                            </span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">Saree Valuation Risk Level</span>
                            <span className={`font-black uppercase ${
                              selectedReport.qualityGrade === "A" ? "text-emerald-600" :
                              selectedReport.qualityGrade === "B" ? "text-amber-600" : "text-red-600"
                            }`}>
                              {selectedReport.qualityGrade === "A" ? "Zero Risk" : selectedReport.qualityGrade === "B" ? "Low Risk" : "High Risk / Reject Danger"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* User comments/notes if any */}
                      {selectedReport.notes && (
                        <div className="space-y-1.5">
                          <span className="text-xs font-black text-gray-400 uppercase tracking-wider">{language === "ta" ? "நெசவாளர் குறிப்பு" : "Observations & Notes"}</span>
                          <p className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed whitespace-pre-line">
                            {selectedReport.notes}
                          </p>
                        </div>
                      )}

                      {/* 5. Process & System Workflow Timeline */}
                      <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 text-xs">
                        <h4 className="font-black text-[10px] text-gray-400 uppercase tracking-widest mb-3">AI ANALYSIS PROCESS STATUS</h4>
                        <div className="space-y-3 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-teal-100">
                          
                          <div className="flex items-start space-x-3 relative">
                            <span className="h-4 w-4 bg-teal-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold shrink-0">✓</span>
                            <div>
                              <span className="font-bold text-slate-800">Image Captured & Normalized</span>
                              <span className="text-gray-400 block text-[10px]">Pixel matrices aligned to 1280x720p Resolution. Lighting balanced (120ms)</span>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3 relative">
                            <span className="h-4 w-4 bg-teal-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold shrink-0">✓</span>
                            <div>
                              <span className="font-bold text-slate-800">Core Contrast Matrix Filtering</span>
                              <span className="text-gray-400 block text-[10px]">Warp line profiles extracted. Minor background noise removed (80ms)</span>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3 relative">
                            <span className="h-4 w-4 bg-teal-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold shrink-0">✓</span>
                            <div>
                              <span className="font-bold text-slate-800">Neural Pattern Inspection</span>
                              <span className="text-gray-400 block text-[10px]">Deep weave anomaly checks. Confidence ratios matched against ledger standards (210ms)</span>
                            </div>
                          </div>

                          <div className="flex items-start space-x-3 relative">
                            <span className="h-4 w-4 bg-teal-600 rounded-full flex items-center justify-center text-[10px] text-white font-bold shrink-0">✓</span>
                            <div>
                              <span className="font-bold text-slate-800">Report Logged to Cooperative Node</span>
                              <span className="text-gray-400 block text-[10px]">Dynamic statistics synchronized across cooperative dashboard and inventory logs</span>
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* 6. Weaver Validation Feedback Rating Form */}
                      <div className="bg-teal-50/30 rounded-2xl p-5 border border-teal-100/50 text-xs space-y-3">
                        <div className="flex items-center space-x-1.5">
                          <Award className="h-4 w-4 text-teal-600 shrink-0" />
                          <h4 className="font-black text-teal-900 uppercase tracking-wider">COOP WEAVER VALIDATION FEEDBACK</h4>
                        </div>
                        <p className="text-gray-500 font-semibold leading-relaxed">
                          {language === "ta" 
                            ? "நெசவாளரே, இந்த AI தணிக்கை துல்லியமாக இருந்ததா? உங்கள் பதில் எங்கள் கூட்டுறவு மாதிரியை தொடர்ந்து மேம்படுத்தும்." 
                            : "As a weaver, do you agree with this AI inspection outcome? Rating this ledger record provides training accuracy feedback."}
                        </p>

                        {feedbackSuccess ? (
                          <div className="bg-emerald-100/60 border border-emerald-200 p-4 rounded-xl text-emerald-900 font-bold flex items-center space-x-2 animate-fade-in">
                            <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                            <span>
                              {language === "ta" 
                                ? "பதில் சமர்ப்பிக்கப்பட்டது! உங்கள் கருத்துகளுக்கு நன்றி." 
                                : "Validation logged successfully! Your feedback directly trains our local coop AI model."}
                            </span>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <button
                                type="button"
                                onClick={() => setFeedbackRating("correct")}
                                className={`px-4 py-2 rounded-xl font-black uppercase tracking-wider border-2 transition-all flex items-center space-x-1.5 ${
                                  feedbackRating === "correct"
                                    ? "bg-emerald-600 text-white border-emerald-500 shadow-sm"
                                    : "bg-white text-slate-700 border-gray-200 hover:border-gray-300"
                                }`}
                              >
                                <span>👍</span>
                                <span>{language === "ta" ? "சரி" : "Accurate"}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setFeedbackRating("incorrect")}
                                className={`px-4 py-2 rounded-xl font-black uppercase tracking-wider border-2 transition-all flex items-center space-x-1.5 ${
                                  feedbackRating === "incorrect"
                                    ? "bg-red-600 text-white border-red-500 shadow-sm"
                                    : "bg-white text-slate-700 border-gray-200 hover:border-gray-300"
                                }`}
                              >
                                <span>👎</span>
                                <span>{language === "ta" ? "தவறு" : "Inaccurate"}</span>
                              </button>
                            </div>

                            {feedbackRating && (
                              <div className="space-y-2 animate-fade-in">
                                <label className="font-bold text-slate-600 block">
                                  {language === "ta" ? "கூடுதல் கருத்துகள் (விருப்பம்)" : "Optional feedback remarks:"}
                                </label>
                                <textarea
                                  value={feedbackText}
                                  onChange={(e) => setFeedbackText(e.target.value)}
                                  placeholder={language === "ta" ? "எ.கா. நூல் உடைப்பை சரியாக கண்டறிந்தது..." : "e.g. AI was correct, caught small break at the edge..."}
                                  className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-slate-700 focus:outline-none focus:ring-1.5 focus:ring-teal-500 resize-none h-16"
                                />
                                <button
                                  type="button"
                                  onClick={() => setFeedbackSuccess(true)}
                                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-black uppercase tracking-wider rounded-xl transition-all shadow-xs"
                                >
                                  {language === "ta" ? "கருத்தை சமர்ப்பி" : "Submit Validation"}
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Official Stamp */}
                      <div className="pt-4 flex justify-between items-center text-xs border-t border-slate-100">
                        <div>
                          <span className="text-gray-400 font-bold block uppercase">LEDNEY BLOCK</span>
                          <span className="font-mono text-slate-400">#042-YARN-LEDGER</span>
                        </div>
                        <div className="text-right">
                          <span className="text-gray-400 font-bold block uppercase">VERIFY TIMESTAMP</span>
                          <span className="font-mono text-slate-500">{new Date().toDateString()}</span>
                        </div>
                      </div>

                      {/* Simulated Sharing action buttons */}
                      <div className="grid grid-cols-2 gap-4 pt-2">
                        <button
                          id="details-export-pdf-btn"
                          onClick={() => triggerToast(language === "ta" ? "அறிக்கை PDF ஆக பதிவிறக்கம் செய்யப்பட்டது!" : "Official Ledger PDF compiled and saved to device downloads!")}
                          className="py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5"
                        >
                          <Download className="h-4 w-4" />
                          <span>{language === "ta" ? "பிடிஎஃப் பதிவிறக்கு" : "Export PDF"}</span>
                        </button>

                        <button
                          id="details-share-coop-btn"
                          onClick={() => triggerToast(language === "ta" ? "கூட்டுறவு மேலாளருக்கு அறிக்கை பகிரப்பட்டது!" : "Ledger audit report shared directly to Weaver Cooperative WhatsApp group!")}
                          className="py-3 bg-gradient-to-r from-teal-500 to-[#1F3A5F] text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
                        >
                          <Share2 className="h-4 w-4 text-[#D4AF37]" />
                          <span>{language === "ta" ? "சங்கத்திற்கு அனுப்பு" : "Share with Co-op"}</span>
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* ------------------------------------------------------------
                TAB 5: WEAVER SETTINGS
               ------------------------------------------------------------ */}
            <div className={activeTab === "settings" ? "block" : "hidden"}>
              <div className="max-w-5xl mx-auto space-y-6">
                <SettingsView 
                  language={language}
                  setLanguage={setLanguage}
                  theme={theme}
                  setTheme={setTheme}
                  aiSettings={aiSettings}
                  setAiSettings={setAiSettings}
                  cameraSettings={cameraSettings}
                  setCameraSettings={setCameraSettings}
                  notificationSettings={notificationSettings}
                  setNotificationSettings={setNotificationSettings}
                  userProfile={userProfile}
                  setUserProfile={setUserProfile}
                  history={history}
                  setHistory={setHistory}
                  onLogout={() => {
                    setAppFlow("welcome");
                    triggerToast(language === "ta" ? "வெற்றிகரமாக வெளியேறப்பட்டது!" : "Successfully logged out!");
                  }}
                  triggerToast={triggerToast}
                />
              </div>
            </div>

            {/* ------------------------------------------------------------
                SUB-TABS: AI Assistant and auxiliary features
               ------------------------------------------------------------ */}
            <div className={activeTab === "ai_assistant" ? "block animate-fade-in" : "hidden"}>
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden h-[72vh] flex flex-col">
                  <AIAssistant language={language} isOpen={true} onClose={() => setActiveTab("home")} />
                </div>
              </div>
            </div>

            <div className={activeTab === "thread_break" ? "block animate-fade-in" : "hidden"}>
              <div className="max-w-5xl mx-auto space-y-6">
                <ThreadBreakDetection language={language} />
              </div>
            </div>

            <div className={activeTab === "monitoring" ? "block animate-fade-in" : "hidden"}>
              <div className="max-w-5xl mx-auto space-y-6">
                <SmartMonitoring language={language} />
              </div>
            </div>

          </main>

          {/* ------------------------------------------------------------
              FLOATING GLASSMORPHIC BOTTOM NAVIGATION BAR
              Visible globally when appFlow === "app". Handles tab-switching.
             ------------------------------------------------------------ */}
          <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 px-6 py-3 rounded-full shadow-2xl flex items-center space-x-6 md:space-x-10 max-w-lg w-[92%] justify-around transition-all">
            
            {/* 🏠 Tab 1: Home */}
            <button
              id="bottom-nav-home"
              onClick={() => {
                setActiveTab("home");
              }}
              className={`flex flex-col items-center space-y-1 relative focus:outline-none group ${
                activeTab === "home" ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <HomeIcon className="h-5.5 w-5.5 transition-transform group-hover:scale-110" />
              <span className="text-[9px] font-black uppercase tracking-wider">{language === "ta" ? "முகப்பு" : "Home"}</span>
              {activeTab === "home" && (
                <span className="absolute -bottom-1 h-1 w-4 bg-[#D6A84F] rounded-full animate-pulse"></span>
              )}
            </button>

            {/* 📷 Tab 2: Camera (Smart Monitoring Scan Flow) */}
            <button
              id="bottom-nav-camera"
              onClick={() => {
                setActiveTab("camera");
                setCameraStep("input");
              }}
              className={`flex flex-col items-center space-y-1 relative focus:outline-none group ${
                activeTab === "camera" ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <div className="relative">
                <CameraIcon className="h-5.5 w-5.5 transition-transform group-hover:scale-110" />
                <span className="absolute -top-1 -right-1 h-1.5 w-1.5 bg-red-500 rounded-full"></span>
              </div>
              <span className="text-[9px] font-black uppercase tracking-wider">{language === "ta" ? "கேமரா" : "Camera"}</span>
              {activeTab === "camera" && (
                <span className="absolute -bottom-1 h-1 w-4 bg-[#D6A84F] rounded-full animate-pulse"></span>
              )}
            </button>

            {/* 📊 Tab 3: Dashboard (Production metrics) */}
            <button
              id="bottom-nav-dashboard"
              onClick={() => {
                setActiveTab("dashboard");
              }}
              className={`flex flex-col items-center space-y-1 relative focus:outline-none group ${
                activeTab === "dashboard" ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <BarChart2 className="h-5.5 w-5.5 transition-transform group-hover:scale-110" />
              <span className="text-[9px] font-black uppercase tracking-wider">{language === "ta" ? "அளவீடு" : "Dashboard"}</span>
              {activeTab === "dashboard" && (
                <span className="absolute -bottom-1 h-1 w-4 bg-[#D6A84F] rounded-full animate-pulse"></span>
              )}
            </button>

            {/* 📄 Tab 4: Reports Ledger */}
            <button
              id="bottom-nav-reports"
              onClick={() => {
                setActiveTab("reports");
                setReportsSubScreen("list");
              }}
              className={`flex flex-col items-center space-y-1 relative focus:outline-none group ${
                activeTab === "reports" ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <FileSpreadsheet className="h-5.5 w-5.5 transition-transform group-hover:scale-110" />
              <span className="text-[9px] font-black uppercase tracking-wider">{language === "ta" ? "அறிக்கைகள்" : "Reports"}</span>
              {activeTab === "reports" && (
                <span className="absolute -bottom-1 h-1 w-4 bg-[#D6A84F] rounded-full animate-pulse"></span>
              )}
            </button>

            {/* ⚙ Tab 5: Settings */}
            <button
              id="bottom-nav-settings"
              onClick={() => {
                setActiveTab("settings");
              }}
              className={`flex flex-col items-center space-y-1 relative focus:outline-none group ${
                activeTab === "settings" ? "text-teal-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <SettingsIcon className="h-5.5 w-5.5 transition-transform group-hover:scale-110" />
              <span className="text-[9px] font-black uppercase tracking-wider">{language === "ta" ? "அமைப்புகள்" : "Settings"}</span>
              {activeTab === "settings" && (
                <span className="absolute -bottom-1 h-1 w-4 bg-[#D6A84F] rounded-full animate-pulse"></span>
              )}
            </button>

          </nav>

        </div>
      )}

    </div>
  );
}
