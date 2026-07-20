import React, { useState, useRef } from "react";
import { 
  User, Bell, Phone, Sparkles, BookOpen, Globe, Moon, Sun, Monitor, 
  Cpu, Camera, HardDrive, Info, Check, LogOut, Edit, Save, X, 
  ChevronDown, Play, AlertCircle, FileText, Settings, Upload, RefreshCw
} from "lucide-react";
import { LanguageType } from "../translations";
import { ProductionLog } from "../types";

interface Props {
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
  aiSettings: {
    confidenceThreshold: number;
    showBoundingBoxes: boolean;
    showConfidence: boolean;
    enableSuggestions: boolean;
    enableRootCause: boolean;
    enableRecommendations: boolean;
    enableInsights: boolean;
  };
  setAiSettings: React.Dispatch<React.SetStateAction<{
    confidenceThreshold: number;
    showBoundingBoxes: boolean;
    showConfidence: boolean;
    enableSuggestions: boolean;
    enableRootCause: boolean;
    enableRecommendations: boolean;
    enableInsights: boolean;
  }>>;
  cameraSettings: {
    defaultCamera: string;
    flashMode: string;
    resolution: string;
    autoCompress: boolean;
    autoSave: boolean;
  };
  setCameraSettings: React.Dispatch<React.SetStateAction<{
    defaultCamera: string;
    flashMode: string;
    resolution: string;
    autoCompress: boolean;
    autoSave: boolean;
  }>>;
  notificationSettings: {
    aiCompleted: boolean;
    criticalDefect: boolean;
    dailySummary: boolean;
    weeklySummary: boolean;
    monthlySummary: boolean;
    productionTarget: boolean;
    softwareUpdates: boolean;
    systemNotifications: boolean;
  };
  setNotificationSettings: React.Dispatch<React.SetStateAction<{
    aiCompleted: boolean;
    criticalDefect: boolean;
    dailySummary: boolean;
    weeklySummary: boolean;
    monthlySummary: boolean;
    productionTarget: boolean;
    softwareUpdates: boolean;
    systemNotifications: boolean;
  }>>;
  userProfile: {
    name: string;
    role: string;
    cluster: string;
    photo: string;
  };
  setUserProfile: React.Dispatch<React.SetStateAction<{
    name: string;
    role: string;
    cluster: string;
    photo: string;
  }>>;
  history: ProductionLog[];
  setHistory: React.Dispatch<React.SetStateAction<ProductionLog[]>>;
  onLogout: () => void;
  triggerToast: (msg: string) => void;
}

export default function SettingsView({
  language,
  setLanguage,
  theme,
  setTheme,
  aiSettings,
  setAiSettings,
  cameraSettings,
  setCameraSettings,
  notificationSettings,
  setNotificationSettings,
  userProfile,
  setUserProfile,
  history,
  setHistory,
  onLogout,
  triggerToast
}: Props) {

  // Local state for UI components
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(userProfile.name);
  const [editRole, setEditRole] = useState(userProfile.role);
  const [editCluster, setEditCluster] = useState(userProfile.cluster);
  const [editPhoto, setEditPhoto] = useState(userProfile.photo);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Accordions and Modals state
  const [activeSupportSection, setActiveSupportSection] = useState<string | null>(null);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Form states inside Help & Support
  const [bugSubject, setBugSubject] = useState("");
  const [bugDesc, setBugDesc] = useState("");
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackText, setFeedbackText] = useState("");

  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  // Storage and Offline metadata calculation
  const calculatedStorage = ((JSON.stringify(history).length + JSON.stringify(aiSettings).length) / 1024 / 1024 + 1.24).toFixed(2); // MB

  // Handle Profile Save
  const handleSaveProfile = () => {
    setUserProfile({
      name: editName,
      role: editRole,
      cluster: editCluster,
      photo: editPhoto
    });
    setIsEditingProfile(false);
    triggerToast(language === "ta" ? "சுயவிவரம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது!" : "Profile updated successfully!");
  };

  // Handle Export Local Database
  const handleExportDB = () => {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `weavix_ledger_backup_${new Date().toISOString().split("T")[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      triggerToast(language === "ta" ? "உள்ளூர் லெட்ஜர் கோப்பு பதிவிறக்கம் செய்யப்பட்டது!" : "Local Ledger database backup file exported!");
    } catch (e) {
      triggerToast(language === "ta" ? "ஏற்றுமதியில் தோல்வி!" : "Database export failed.");
    }
  };

  // Handle Import Local Database
  const handleImportDB = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
          triggerToast(language === "ta" ? "காப்புப்பிரதி வெற்றிகரமாக மீட்டமைக்கப்பட்டது!" : "Ledger backup restored successfully!");
        } else {
          throw new Error("Invalid format");
        }
      } catch (err) {
        triggerToast(language === "ta" ? "தவறான காப்புப்பிரதி கோப்பு!" : "Invalid backup file structure.");
      }
    };
    reader.readAsText(file);
  };

  // Handle Clear Cache
  const handleClearCache = () => {
    if (confirm(language === "ta" ? "தரவுகளை அழிக்க விரும்புகிறீர்களா? இதனால் உங்கள் அமைப்புகளும் லெட்ஜர் வரலாறும் மீட்டமைக்கப்படும்." : "Are you sure you want to clear cache? This will reset local configuration cache.")) {
      localStorage.clear();
      triggerToast(language === "ta" ? "கேச் நினைவகம் அழிக்கப்பட்டது!" : "Local storage cache cleared. Reset complete!");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  };

  // Handle Bug Submit
  const handleBugSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bugSubject || !bugDesc) {
      triggerToast(language === "ta" ? "தயவுசெய்து அனைத்து விவரங்களையும் நிரப்பவும்" : "Please complete all bug fields");
      return;
    }
    triggerToast(language === "ta" ? "பிழை அறிக்கை அனுப்பப்பட்டது! எங்கள் பொறியாளர்கள் விரைவில் சரிசெய்வார்கள்." : "Bug report submitted to Weavix engineering! Thank you.");
    setBugSubject("");
    setBugDesc("");
  };

  // Handle Feedback Submit
  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText) {
      triggerToast(language === "ta" ? "தயவுசெய்து கருத்தை உள்ளிடவும்" : "Please enter your feedback comments");
      return;
    }
    triggerToast(language === "ta" ? "கருத்து சமர்ப்பிக்கப்பட்டது! உங்கள் ஆதரவிற்கு நன்றி." : "Feedback logged successfully! We appreciate your support.");
    setFeedbackText("");
  };

  // Simulated FAQ and User Guide Accordion Items
  const faqItems = [
    {
      qEn: "How does the AI identify thread breakage?",
      qTa: "AI எவ்வாறு நூல் அறுப்பைக் கண்டறிகிறது?",
      aEn: "Our server-side YOLOv8 neural network is trained on micro-level handloom fabrics. It scans pixel densities to locate loose threads, gaps, and weft tension variances in under 2 seconds.",
      aTa: "எங்கள் சர்வர்-பக்க YOLOv8 நரம்பியல் நெட்வொர்க் கைத்தறி துணிகளில் பயிற்சியளிக்கப்பட்டது. இது 2 விநாடிகளுக்குள் தளர்வான இழைகள், இடைவெளிகள் மற்றும் இழுவிசை வேறுபாடுகளைக் கண்டறிய பிக்சல் அடர்த்தியை ஸ்கேன் செய்கிறது."
    },
    {
      qEn: "Can I use Weavix when the loom shed has no internet?",
      qTa: "தறி கூடத்தில் இணையம் இல்லாதபோது நான் வாவிக்ஸ் பயன்படுத்தலாமா?",
      aEn: "Yes, fully! Camera capture, manual log creation, and dashboard views run entirely offline. AI scan requests are cached locally and will auto-upload as soon as your device connects to the network.",
      aTa: "ஆம், முற்றிலும்! கேமரா பிடிப்பு, தினசரி லெட்ஜர் பதிவுகள் மற்றும் விபரப்பலகை ஆஃப்லைனில் இயங்கும். AI கோரிக்கைகள் சேமிக்கப்பட்டு, இணையம் கிடைத்தவுடன் தானாகவே ஒத்திசைக்கப்படும்."
    },
    {
      qEn: "What are the benefits of the TN Govt free electricity scheme?",
      qTa: "தமிழக அரசின் இலவச மின்சாரத் திட்டத்தின் நன்மைகள் என்ன?",
      aEn: "Handloom weavers in Tamil Nadu get up to 200 units of electricity completely free. This keeps electrical jacquard accessory costs low and maximizes cooperative profits.",
      aTa: "தமிழகத்தில் உள்ள கைத்தறி நெசவாளர்களுக்கு 200 யூனிட் மின்சாரம் முற்றிலும் இலவசமாக வழங்கப்படுகிறது. இது ஜாக்கார்ட் சாதன செலவைக் குறைத்து லாபத்தை உயர்த்துகிறது."
    }
  ];

  const guideSteps = [
    {
      titleEn: "1. Position the Loom Camera",
      titleTa: "1. தறி கேமராவை சீரமைக்கவும்",
      descEn: "Open the Camera Scan tab. Place your smartphone about 15-20cm from the newly woven fabric, keeping warp threads aligned inside the dotted guidelines.",
      descTa: "கேமரா ஸ்கேன் தாவலைத் திறக்கவும். புதிதாக நெய்த துணியிலிருந்து 15-20 செமீ தூரத்தில் மொபைலை வைத்து, வழிகாட்டி கோடுகளுக்குள் இழைகளை சீரமைக்கவும்."
    },
    {
      titleEn: "2. Trigger AI Quality Inspection",
      titleTa: "2. AI தர ஆய்வைத் தொடங்கவும்",
      descEn: "Tap 'Analyze Weave'. Our micro-contrast pipeline will compress, validate, and upload the snapshot to retrieve bounding boxes, severity score, and mechanical action remedies.",
      descTa: "'AI பகுப்பாய்வு செய்' என்பதை அழுத்தவும். எங்கள் கணினி பார்வை செயலி படத்தை கம்ப்ரெஸ் செய்து, குறைபாடு வகை, தீவிரத்தன்மை மற்றும் சரிசெய்யும் வழிகளை வழங்கும்."
    },
    {
      titleEn: "3. Commit to Ledger & Review Analytics",
      titleTa: "3. லெட்ஜரில் பதிவு செய்து பகுப்பாய்வைச் சரிபார்க்கவும்",
      descEn: "Successful audits auto-save to the cooperative database, instantly updating yarn consumption, weaver efficiency metrics, and daily production charts.",
      descTa: "வெற்றிகரமான ஆய்வுகள் தானாகவே லெட்ஜரில் சேமிக்கப்பட்டு, நூல் பயன்பாடு, நெசவு செயல்திறன் மற்றும் உற்பத்தி விளக்கப்படங்களை உடனுக்குடன் புதுப்பிக்கும்."
    }
  ];

  const tutorialVideos = [
    { title: "Fixing Warp Thread Breaks", duration: "3:45", views: "1,240 weavers", url: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "Aligning Jacquard Reed Gears", duration: "5:12", views: "980 weavers", url: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "Optimizing Warp Sizing Weights", duration: "4:20", views: "1.5k weavers", url: "https://www.w3schools.com/html/mov_bbb.mp4" }
  ];

  return (
    <div className="space-y-6 text-left pb-16 dark:text-slate-100">
      
      {/* ⚙️ Page Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="space-y-1 text-center md:text-left">
          <div className="flex justify-center md:justify-start items-center space-x-2">
            <Settings className="h-6 w-6 text-teal-600 dark:text-teal-400 animate-spin" style={{ animationDuration: "12s" }} />
            <h3 className="text-2xl font-black text-slate-800 dark:text-white">
              {language === "ta" ? "நெசவாளர் அமைப்புகள் & சுயவிவரம்" : "Weavix Control Panel"}
            </h3>
          </div>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-xs sm:text-sm">
            {language === "ta" ? "உங்கள் தறி அமைப்புகள், AI பகுப்பாய்வு அளவைகள் மற்றும் ஆஃப்லைன் லெட்ஜரை மேலாண்மை செய்யுங்கள்." : "Configure weaver accounts, AI threshold parameters, system hardware, and offline ledger syncs."}
          </p>
        </div>
        
        {/* System Online Status */}
        <div className="flex items-center space-x-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-2xl shrink-0 shadow-sm">
          <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>
          <div className="text-left font-mono">
            <span className="text-[9px] text-slate-400 dark:text-slate-500 block uppercase font-bold tracking-widest">AI Status</span>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase">🟢 AI Online (v1.4)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Main settings accordions (Span 8) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. ACCOUNT SECTION */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight">
                <User className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
                {language === "ta" ? "நெசவாளர் கணக்கு விவரங்கள்" : "Weaver Account & Cluster"}
              </h4>
              {!isEditingProfile && (
                <button
                  id="edit-profile-btn"
                  onClick={() => setIsEditingProfile(true)}
                  className="inline-flex items-center space-x-1 text-teal-600 dark:text-teal-400 hover:underline text-xs font-black uppercase tracking-wider"
                >
                  <Edit className="h-4 w-4" />
                  <span>{language === "ta" ? "தொகு" : "Edit Profile"}</span>
                </button>
              )}
            </div>

            {isEditingProfile ? (
              <div className="space-y-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{language === "ta" ? "நெசவாளர் பெயர்" : "Weaver Name"}</label>
                    <input 
                      type="text" 
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-white font-medium focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{language === "ta" ? "நெசவாளர் பங்கு" : "User Role"}</label>
                    <input 
                      type="text" 
                      value={editRole}
                      onChange={(e) => setEditRole(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-white font-medium focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{language === "ta" ? "கூட்டுறவு கிளஸ்டர்" : "Cluster Name"}</label>
                    <input 
                      type="text" 
                      value={editCluster}
                      onChange={(e) => setEditCluster(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-white font-medium focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">{language === "ta" ? "சுயவிவரப் படம் URL" : "Profile Photo URL"}</label>
                    <input 
                      type="text" 
                      value={editPhoto}
                      onChange={(e) => setEditPhoto(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-slate-800 dark:text-white font-medium focus:ring-2 focus:ring-teal-500 text-xs font-mono"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-2">
                  <button
                    id="save-profile-btn"
                    onClick={handleSaveProfile}
                    className="flex items-center space-x-1 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs uppercase tracking-wider py-3 px-5 rounded-xl transition-all shadow-sm"
                  >
                    <Save className="h-4 w-4" />
                    <span>{language === "ta" ? "சேமி" : "Save Changes"}</span>
                  </button>
                  <button
                    onClick={() => {
                      setEditName(userProfile.name);
                      setEditRole(userProfile.role);
                      setEditCluster(userProfile.cluster);
                      setEditPhoto(userProfile.photo);
                      setIsEditingProfile(false);
                    }}
                    className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-bold text-xs uppercase tracking-wider py-3 px-5 rounded-xl transition-all"
                  >
                    {language === "ta" ? "ரத்து" : "Cancel"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-800/80">
                <div className="relative">
                  <img 
                    src={userProfile.photo} 
                    alt="Weaver Avatar" 
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-teal-500/30"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                </div>
                <div className="text-center sm:text-left space-y-0.5 flex-1">
                  <h5 className="font-extrabold text-slate-800 dark:text-white text-base leading-none">{userProfile.name}</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">{userProfile.role}</p>
                  <span className="inline-block text-[10px] bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-2.5 py-0.5 rounded-full border border-teal-100/50 font-black uppercase mt-1">
                    {userProfile.cluster}
                  </span>
                </div>
                
                <button
                  id="logout-btn"
                  onClick={onLogout}
                  className="bg-red-50 dark:bg-red-950/25 hover:bg-red-100 text-red-600 dark:text-red-400 border border-red-200/50 dark:border-red-900/40 font-black text-xs uppercase tracking-wider py-2.5 px-4 rounded-xl transition-colors flex items-center space-x-1.5"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{language === "ta" ? "வெளியேறு" : "Logout"}</span>
                </button>
              </div>
            )}
          </section>

          {/* 2. LANGUAGE & THEME IN GRIDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* LANGUAGE */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight border-b border-slate-100 dark:border-slate-800 pb-2.5">
                <Globe className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
                {language === "ta" ? "பயன்பாட்டு மொழி" : "Application Language"}
              </h4>
              <p className="text-xs text-slate-400 font-bold leading-normal">
                {language === "ta" ? "மொழியை மாற்றியவுடன் முழு பயன்பாடும் உடனடியாக தமிழாக்கம் செய்யப்படும்." : "Switch language immediately across all reports, instructions, and menus without restarting."}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  id="lang-en-btn"
                  onClick={() => {
                    setLanguage("en");
                    triggerToast("Language changed to English!");
                  }}
                  className={`py-3.5 px-3 rounded-2xl text-xs font-black transition-all border-2 flex flex-col items-center space-y-1 ${
                    language === "en"
                      ? "bg-teal-600 text-white border-teal-500 shadow-md"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span className="text-base">🇬🇧</span>
                  <span>English</span>
                </button>
                <button
                  id="lang-ta-btn"
                  onClick={() => {
                    setLanguage("ta");
                    triggerToast("மொழி தமிழாக மாற்றப்பட்டது!");
                  }}
                  className={`py-3.5 px-3 rounded-2xl text-xs font-black transition-all border-2 flex flex-col items-center space-y-1 ${
                    language === "ta"
                      ? "bg-teal-600 text-white border-teal-500 shadow-md"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span className="text-base">🇮🇳</span>
                  <span>தமிழ் (Tamil)</span>
                </button>
              </div>
            </section>

            {/* THEME */}
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight border-b border-slate-100 dark:border-slate-800 pb-2.5">
                <Sun className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
                {language === "ta" ? "காட்சி தீம்" : "Display Theme"}
              </h4>
              <p className="text-xs text-slate-400 font-bold leading-normal">
                {language === "ta" ? "கண் பாதுகாப்பு மற்றும் தறி வெளிச்சத்திற்கு ஏற்ப தீம் தேர்வு செய்யவும்." : "Optimize display for high loom sheds illumination or eye-safe dark environments."}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "light", labelEn: "Light", labelTa: "ஒளி", icon: Sun },
                  { value: "dark", labelEn: "Dark", labelTa: "இருள்", icon: Moon },
                  { value: "system", labelEn: "System", labelTa: "தானியங்கி", icon: Monitor }
                ].map((tOpt) => {
                  const Icon = tOpt.icon;
                  const active = theme === tOpt.value;
                  return (
                    <button
                      key={tOpt.value}
                      id={`theme-${tOpt.value}-btn`}
                      onClick={() => {
                        setTheme(tOpt.value as any);
                        triggerToast(language === "ta" ? `${tOpt.labelTa} தீம் மாற்றப்பட்டது!` : `Theme changed to ${tOpt.labelEn}!`);
                      }}
                      className={`py-3 px-1 rounded-xl text-[10px] sm:text-xs font-black transition-all border-2 flex flex-col items-center justify-center space-y-1 ${
                        active
                          ? "bg-teal-600 text-white border-teal-500 shadow-md"
                          : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                      <span>{language === "ta" ? tOpt.labelTa : tOpt.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </section>

          </div>

          {/* 3. NOTIFICATIONS TOGGLES */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight border-b border-slate-100 dark:border-slate-800 pb-3">
              <Bell className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
              {language === "ta" ? "தறி அறிவிப்பு கட்டுப்பாடுகள்" : "Loom Notifications Manager"}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: "aiCompleted", labelEn: "AI Analysis Completed", labelTa: "AI பகுப்பாய்வு நிறைவடைந்தது" },
                { key: "criticalDefect", labelEn: "Critical Defect Alerts", labelTa: "முக்கிய குறைபாடு எச்சரிக்கைகள்" },
                { key: "dailySummary", labelEn: "Daily Progress Summary", labelTa: "தினசரி உற்பத்திச் சுருக்கம்" },
                { key: "weeklySummary", labelEn: "Weekly Payout Summary", labelTa: "வாராந்திர வருவாய் அறிக்கை" },
                { key: "monthlySummary", labelEn: "Monthly Co-op Summary", labelTa: "மாதாந்திர கூட்டுறவு அறிக்கை" },
                { key: "productionTarget", labelEn: "Production Target Alerts", labelTa: "உற்பத்தி இலக்கு விழிப்பூட்டல்" },
                { key: "softwareUpdates", labelEn: "OTA Software Updates", labelTa: "மென்பொருள் புதுப்பிப்புகள்" },
                { key: "systemNotifications", labelEn: "Telemetry System Alerts", labelTa: "கணினி கணினி எச்சரிக்கைகள்" }
              ].map((notif) => {
                const checked = (notificationSettings as any)[notif.key];
                return (
                  <div key={notif.key} className="flex justify-between items-center py-2 px-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <span className="font-extrabold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                      {language === "ta" ? notif.labelTa : notif.labelEn}
                    </span>
                    
                    <button
                      id={`toggle-notif-${notif.key}`}
                      onClick={() => {
                        setNotificationSettings((prev: any) => ({
                          ...prev,
                          [notif.key]: !prev[notif.key]
                        }));
                        triggerToast(language === "ta" ? "அமைப்புகள் சேமிக்கப்பட்டன!" : "Notification preference updated.");
                      }}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                        checked ? "bg-teal-600 justify-end" : "bg-gray-200 dark:bg-slate-700 justify-start"
                      }`}
                    >
                      <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 4. AI SETTINGS */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight border-b border-slate-100 dark:border-slate-800 pb-3">
              <Cpu className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
              {language === "ta" ? "செயற்கை நுண்ணறிவு (AI) அளவைகள்" : "AI Inspection Core Parameters"}
            </h4>

            {/* Slider for confidence threshold */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm font-black text-slate-700 dark:text-slate-300">
                  {language === "ta" ? "AI பிழை கண்டறியும் வரம்பு" : "Minimum Object Detection Confidence"}
                </span>
                <span className="text-xs font-mono font-black text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50 px-2.5 py-1 rounded-lg">
                  {(aiSettings.confidenceThreshold * 100).toFixed(0)}%
                </span>
              </div>
              <input 
                id="confidence-slider"
                type="range" 
                min="0.5" 
                max="0.99" 
                step="0.05"
                value={aiSettings.confidenceThreshold}
                onChange={(e) => {
                  setAiSettings(prev => ({
                    ...prev,
                    confidenceThreshold: parseFloat(e.target.value)
                  }));
                }}
                className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-600"
              />
              <p className="text-[10px] text-slate-400 font-bold leading-normal">
                {language === "ta" ? "குறைந்த மதிப்பு அதிக தவறுகளையும், உயர்ந்த மதிப்பு உண்மையான பிழைகளை மட்டும் காட்டும்." : "Setting confidence lower catches more threads but might log false alarms; higher is strictly precise."}
              </p>
            </div>

            {/* AI Toggle Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: "showBoundingBoxes", labelEn: "Show Bounding Boxes", labelTa: "பெட்டிகளை மேலடுக்கில் காட்டு" },
                { key: "showConfidence", labelEn: "Show Confidence Percentage", labelTa: "நம்பிக்கை சதவீதத்தைக் காட்டு" },
                { key: "enableSuggestions", labelEn: "Enable AI Suggestions", labelTa: "AI தீர்வு பரிந்துரைகள்" },
                { key: "enableRootCause", labelEn: "Enable Root Cause Analysis", labelTa: "மூல காரண பகுப்பாய்வு" },
                { key: "enableRecommendations", labelEn: "Enable Preventive Recommendations", labelTa: "தடுப்பு பரிந்துரைகளை இயக்கு" },
                { key: "enableInsights", labelEn: "Enable AI Insights Insights", labelTa: "AI நுண்ணறிவு அறிக்கைகள்" }
              ].map((notif) => {
                const checked = (aiSettings as any)[notif.key];
                return (
                  <div key={notif.key} className="flex justify-between items-center py-2 px-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <span className="font-extrabold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                      {language === "ta" ? notif.labelTa : notif.labelEn}
                    </span>
                    
                    <button
                      id={`toggle-ai-${notif.key}`}
                      onClick={() => {
                        setAiSettings((prev: any) => ({
                          ...prev,
                          [notif.key]: !prev[notif.key]
                        }));
                        triggerToast(language === "ta" ? "AI அமைப்புகள் புதுப்பிக்கப்பட்டன!" : "AI inspection preference saved.");
                      }}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                        checked ? "bg-teal-600 justify-end" : "bg-gray-200 dark:bg-slate-700 justify-start"
                      }`}
                    >
                      <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. CAMERA SETTINGS */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight border-b border-slate-100 dark:border-slate-800 pb-3">
              <Camera className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
              {language === "ta" ? "கேமரா மற்றும் சாதன அமைப்புகள்" : "Camera & Hardware Configuration"}
            </h4>

            {/* Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Default Camera */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{language === "ta" ? "இயல்பு கேமரா" : "Default Lens"}</label>
                <select
                  id="camera-select"
                  value={cameraSettings.defaultCamera}
                  onChange={(e) => {
                    setCameraSettings(prev => ({ ...prev, defaultCamera: e.target.value }));
                    triggerToast(language === "ta" ? "கேமரா மாற்றப்பட்டது!" : "Default camera lens updated.");
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none"
                >
                  <option value="environment">{language === "ta" ? "பின்புற கேமரா" : "Back (Environment)"}</option>
                  <option value="user">{language === "ta" ? "முன்புற கேமரா" : "Front (Selfie)"}</option>
                </select>
              </div>

              {/* Flash Mode */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{language === "ta" ? "ஃப்ளாஷ் பயன்முறை" : "Flash Light"}</label>
                <select
                  id="flash-select"
                  value={cameraSettings.flashMode}
                  onChange={(e) => {
                    setCameraSettings(prev => ({ ...prev, flashMode: e.target.value }));
                    triggerToast(language === "ta" ? "ஃப்ளாஷ் முறை மாற்றப்பட்டது!" : "Flash preference saved.");
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none"
                >
                  <option value="off">{language === "ta" ? "ஆஃப்" : "Off"}</option>
                  <option value="on">{language === "ta" ? "ஆன்" : "On"}</option>
                  <option value="auto">{language === "ta" ? "தானியங்கி" : "Auto-Sensing"}</option>
                </select>
              </div>

              {/* Resolution */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">{language === "ta" ? "படத்தின் தரம்" : "Resolution"}</label>
                <select
                  id="resolution-select"
                  value={cameraSettings.resolution}
                  onChange={(e) => {
                    setCameraSettings(prev => ({ ...prev, resolution: e.target.value }));
                    triggerToast(language === "ta" ? "பிக்சல் தரம் மாற்றப்பட்டது!" : "Capture resolution locked.");
                  }}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none"
                >
                  <option value="1080p">Full HD (1080p)</option>
                  <option value="720p">HD Standard (720p)</option>
                  <option value="4k">Ultra HD (4K)</option>
                </select>
              </div>

            </div>

            {/* Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                { key: "autoCompress", labelEn: "Auto Image Compression (Fast Upload)", labelTa: "தானியங்கி பட கம்ப்ரெஸ் (விரைவு லோடு)" },
                { key: "autoSave", labelEn: "Auto Save Captured Images in Gallery", labelTa: "புகைப்படங்களை கேலரியில் சேமி" }
              ].map((notif) => {
                const checked = (cameraSettings as any)[notif.key];
                return (
                  <div key={notif.key} className="flex justify-between items-center py-2 px-3 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-100 dark:border-slate-800/80">
                    <span className="font-extrabold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                      {language === "ta" ? notif.labelTa : notif.labelEn}
                    </span>
                    
                    <button
                      id={`toggle-camera-${notif.key}`}
                      onClick={() => {
                        setCameraSettings((prev: any) => ({
                          ...prev,
                          [notif.key]: !prev[notif.key]
                        }));
                        triggerToast(language === "ta" ? "கேமரா அமைப்புகள் புதுப்பிக்கப்பட்டன!" : "Camera hardware saved.");
                      }}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                        checked ? "bg-teal-600 justify-end" : "bg-gray-200 dark:bg-slate-700 justify-start"
                      }`}
                    >
                      <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 6. HELP & SUPPORT (Interactive accordion + forms) */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center tracking-tight border-b border-slate-100 dark:border-slate-800 pb-3">
              <BookOpen className="mr-2.5 h-5.5 w-5.5 text-teal-600 dark:text-teal-400" />
              {language === "ta" ? "உதவி மற்றும் ஆதரவு மையம்" : "Weaver Support & Interactive Manual"}
            </h4>

            {/* Quick interactive blocks */}
            <div className="space-y-4">
              
              {/* Accordion A: User Guide */}
              <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
                <button
                  id="accordion-guide-btn"
                  onClick={() => setActiveSupportSection(activeSupportSection === "guide" ? null : "guide")}
                  className="w-full flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800/20 text-left"
                >
                  <span className="font-extrabold text-xs sm:text-sm text-slate-800 dark:text-white uppercase tracking-wider">{language === "ta" ? "📖 பயனர் கையேடு (User Guide)" : "📖 Step-by-Step User Guide"}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${activeSupportSection === "guide" ? "transform rotate-180" : ""}`} />
                </button>
                
                {activeSupportSection === "guide" && (
                  <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-slide-up text-xs sm:text-sm">
                    {guideSteps.map((step, sIdx) => (
                      <div key={sIdx} className="space-y-1">
                        <h5 className="font-extrabold text-teal-600 dark:text-teal-400">
                          {language === "ta" ? step.titleTa : step.titleEn}
                        </h5>
                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                          {language === "ta" ? step.descTa : step.descEn}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Accordion B: FAQs */}
              <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
                <button
                  id="accordion-faq-btn"
                  onClick={() => setActiveSupportSection(activeSupportSection === "faq" ? null : "faq")}
                  className="w-full flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800/20 text-left"
                >
                  <span className="font-extrabold text-xs sm:text-sm text-slate-800 dark:text-white uppercase tracking-wider">{language === "ta" ? "❓ அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQs)" : "❓ Frequently Asked Questions"}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${activeSupportSection === "faq" ? "transform rotate-180" : ""}`} />
                </button>
                
                {activeSupportSection === "faq" && (
                  <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 space-y-4 animate-slide-up text-xs sm:text-sm">
                    {faqItems.map((faq, fIdx) => (
                      <div key={fIdx} className="space-y-1 border-b border-slate-50 dark:border-slate-800/50 pb-3 last:border-b-0 last:pb-0">
                        <h5 className="font-black text-slate-800 dark:text-white">
                          Q: {language === "ta" ? faq.qTa : faq.qEn}
                        </h5>
                        <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed pl-4">
                          A: {language === "ta" ? faq.aTa : faq.aEn}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Accordion C: Tutorial Videos */}
              <div className="border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden">
                <button
                  id="accordion-videos-btn"
                  onClick={() => setActiveSupportSection(activeSupportSection === "videos" ? null : "videos")}
                  className="w-full flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-800/20 text-left"
                >
                  <span className="font-extrabold text-xs sm:text-sm text-slate-800 dark:text-white uppercase tracking-wider">{language === "ta" ? "🎥 தறி பயிற்சி வீடியோக்கள்" : "🎥 Handloom Tutorial Videos"}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${activeSupportSection === "videos" ? "transform rotate-180" : ""}`} />
                </button>
                
                {activeSupportSection === "videos" && (
                  <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-slide-up">
                    {tutorialVideos.map((vid, vIdx) => (
                      <div key={vIdx} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-150 dark:border-slate-800 p-3.5 rounded-2xl space-y-2">
                        {activeVideoIndex === vIdx ? (
                          <div className="aspect-video bg-slate-900 rounded-lg overflow-hidden">
                            <video src={vid.url} autoPlay controls className="w-full h-full object-contain" />
                          </div>
                        ) : (
                          <div 
                            onClick={() => setActiveVideoIndex(vIdx)}
                            className="aspect-video bg-slate-900/10 dark:bg-slate-950/40 rounded-xl relative flex items-center justify-center cursor-pointer group"
                          >
                            <Play className="h-8 w-8 text-teal-600 dark:text-teal-400 group-hover:scale-110 transition-transform" />
                            <span className="absolute bottom-1 right-2 bg-black/60 text-white font-mono text-[9px] px-1.5 py-0.5 rounded">
                              {vid.duration}
                            </span>
                          </div>
                        )}
                        <div className="text-xs">
                          <p className="font-extrabold text-slate-800 dark:text-white leading-tight">{vid.title}</p>
                          <p className="text-[10px] text-slate-400 font-bold mt-1">{vid.views}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Support Forms Grid: Report Bug & Feedback */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              
              {/* Report a Bug Form */}
              <form onSubmit={handleBugSubmit} className="space-y-3">
                <span className="text-[10px] font-black text-[#14375A] dark:text-teal-300 uppercase tracking-widest block font-mono">
                  {language === "ta" ? "பிழையைப் புகாரளி" : "Bug & Glitch Reporter"}
                </span>
                
                <input 
                  type="text" 
                  placeholder={language === "ta" ? "விஷயம் (எ.கா. கேமரா லோடிங் பிழை)" : "Subject (e.g. Camera black screen)"}
                  value={bugSubject}
                  onChange={(e) => setBugSubject(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs focus:ring-1.5 focus:ring-teal-500"
                />

                <textarea
                  placeholder={language === "ta" ? "விவரங்கள்..." : "Describe step-by-step how to reproduce the issue..."}
                  value={bugDesc}
                  onChange={(e) => setBugDesc(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs focus:ring-1.5 focus:ring-teal-500 h-20 resize-none"
                />

                <button
                  id="submit-bug-btn"
                  type="submit"
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-black text-[10px] uppercase tracking-wider rounded-xl transition-all"
                >
                  {language === "ta" ? "பிழையை சமர்ப்பி" : "Submit Bug Ticket"}
                </button>
              </form>

              {/* Send Feedback Form */}
              <form onSubmit={handleFeedbackSubmit} className="space-y-3">
                <span className="text-[10px] font-black text-[#14375A] dark:text-teal-300 uppercase tracking-widest block font-mono">
                  {language === "ta" ? "உங்கள் கருத்துக்களைப் பகிர்க" : "Weaver Experience Feedback"}
                </span>

                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFeedbackRating(star)}
                      className={`text-lg p-1 transition-all ${feedbackRating >= star ? "text-amber-500 scale-110" : "text-gray-300"}`}
                    >
                      ★
                    </button>
                  ))}
                  <span className="text-[10px] text-gray-400 font-bold ml-2">Rating: {feedbackRating}/5</span>
                </div>

                <textarea
                  placeholder={language === "ta" ? "உங்கள் யோசனைகள் அல்லது கருத்துக்கள்..." : "How can Weavix help your cooperative perform better?"}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs focus:ring-1.5 focus:ring-teal-500 h-20 resize-none"
                />

                <button
                  id="submit-feedback-btn"
                  type="submit"
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-black text-[10px] uppercase tracking-wider rounded-xl transition-all"
                >
                  {language === "ta" ? "கருத்தை அனுப்பு" : "Send Experience Review"}
                </button>
              </form>

            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Database stats, Support Helpline & About (Span 4) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* A. LOCAL LEDGER DATA MANAGEMENT */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <HardDrive className="mr-2 h-5 w-5 text-teal-600 dark:text-teal-400" />
              {language === "ta" ? "தரவு மேலாண்மை" : "Local Ledger Storage"}
            </h4>

            {/* Telemetry diagnostics */}
            <div className="space-y-3.5">
              
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-4 text-xs font-mono">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Used Space</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-100">{calculatedStorage} MB</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Ledger Records</span>
                  <span className="font-extrabold text-slate-800 dark:text-slate-100">{history.length} Saved</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Offline Sync</span>
                  <span className="font-extrabold text-emerald-600 dark:text-emerald-400">100% Synchronized</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase block">Last Backup</span>
                  <span className="font-extrabold text-slate-500 dark:text-slate-400">Synced just now</span>
                </div>
              </div>

              {/* Export Button */}
              <button
                id="export-db-btn"
                onClick={handleExportDB}
                className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-2xl flex items-center justify-center space-x-1.5 transition-colors border border-slate-200/50 dark:border-slate-700/60"
              >
                <Upload className="h-4 w-4" />
                <span>{language === "ta" ? "காப்புப்பிரதி எடு (Export)" : "Export Database"}</span>
              </button>

              {/* Import Button with custom file trigger */}
              <button
                id="import-db-trigger-btn"
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-2xl flex items-center justify-center space-x-1.5 transition-colors border border-slate-200/50 dark:border-slate-700/60"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{language === "ta" ? "மீட்டமை (Import Backup)" : "Import Backup"}</span>
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImportDB} 
                accept=".json" 
                className="hidden" 
              />

              {/* Reset Cash */}
              <button
                id="clear-cache-btn"
                onClick={handleClearCache}
                className="w-full bg-red-50 dark:bg-red-950/20 hover:bg-red-100 text-red-600 dark:text-red-400 border border-red-200/45 dark:border-red-900/30 font-black text-xs uppercase tracking-wider py-3.5 rounded-2xl flex items-center justify-center space-x-1.5 transition-colors"
              >
                <AlertCircle className="h-4.5 w-4.5" />
                <span>{language === "ta" ? "தற்காலிக நினைவகத்தை அழி" : "Clear Local Cache"}</span>
              </button>

            </div>
          </section>

          {/* B. OFFICIAL ABOUT CARD */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-black text-slate-800 dark:text-white flex items-center border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <Info className="mr-2 h-5 w-5 text-teal-600 dark:text-teal-400" />
              {language === "ta" ? "வாவிக்ஸ் பற்றி" : "About Weavix Platform"}
            </h4>

            {/* Build telemetry specs */}
            <div className="space-y-3.5 text-xs font-mono text-slate-500 dark:text-slate-400">
              <div className="flex justify-between items-center py-1.5 border-b border-slate-50 dark:border-slate-800/60">
                <span>Application Version:</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100">2.4.1-PROD</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-50 dark:border-slate-800/60">
                <span>Build Sequence:</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100">#9422-RELEASE</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-slate-50 dark:border-slate-800/60 text-left">
                <span>Developer Agency:</span>
                <span className="font-extrabold text-slate-800 dark:text-slate-100 text-right">Weavix Labs for TN Cooperatives</span>
              </div>
              <p className="text-[10px] font-sans font-medium text-slate-400 leading-normal pt-1 text-center md:text-left">
                {language === "ta" ? "வாவிக்ஸ் என்பது கைத்தறி கூட்டுறவு சங்கங்களுக்கான மேம்பட்ட செயற்கை நுண்ணறிவு தர மேலாண்மை தளமாகும்." : "Weavix is an enterprise-grade AI telemetry and fabric fault auditing system for Handloom Cooperatives."}
              </p>

              {/* Modals trigger */}
              <div className="grid grid-cols-2 gap-3.5 pt-2 font-sans font-black text-[10px] uppercase text-center text-teal-600 dark:text-teal-400">
                <button 
                  onClick={() => setShowPrivacyModal(true)} 
                  className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 py-2.5 px-2 rounded-xl border border-slate-150 dark:border-slate-700/80 hover:underline cursor-pointer"
                >
                  {language === "ta" ? "தனியுரிமைக் கொள்கை" : "Privacy Policy"}
                </button>
                <button 
                  onClick={() => setShowTermsModal(true)} 
                  className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 py-2.5 px-2 rounded-xl border border-slate-150 dark:border-slate-700/80 hover:underline cursor-pointer"
                >
                  {language === "ta" ? "விதிமுறைகள்" : "Terms & Conditions"}
                </button>
              </div>
            </div>
          </section>

          {/* C. TN COOPERATIVE HELPLINE CARD */}
          <section className="bg-gradient-to-br from-teal-600 to-[#1F3A5F] text-white rounded-3xl p-6 shadow-md space-y-4">
            <div className="space-y-1">
              <h5 className="font-black text-base flex items-center text-white">
                <Phone className="mr-2 h-5 w-5 text-[#D4AF37]" />
                {language === "ta" ? "உள்ளூர் தறி உதவி எண்" : "TN Cooperative Support"}
              </h5>
              <p className="text-teal-50 text-[10px] sm:text-xs font-bold leading-normal text-left">
                {language === "ta" ? "காஞ்சிபுரம் பட்டு நெசவாளர் கூட்டுறவு சங்கம் லிமிடெட், எண் 12, காஞ்சிபுரம்" : "Kanchipuram Silk Weavers Co-op Society Ltd., No. 12, Kanchipuram"}
              </p>
            </div>
            
            <a
              href="tel:18004254025"
              className="bg-white hover:bg-teal-50 text-slate-800 dark:text-slate-950 font-black py-3 px-4 rounded-2xl text-xs uppercase tracking-wider shadow transition-all block text-center font-mono"
            >
              Helpline: 1800-425-4025 (Govt of TN)
            </a>
          </section>

        </div>

      </div>

      {/* ------------------------------------------------------------
          MODALS: PRIVACY POLICY & TERMS MODALS
         ------------------------------------------------------------ */}
      {showPrivacyModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-lux max-w-lg w-full max-h-[80vh] overflow-y-auto space-y-4 animate-scale-up text-left">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-black text-base text-[#14375A] dark:text-white uppercase tracking-wider">{language === "ta" ? "தனியுரிமைக் கொள்கை" : "Weavix Privacy Policy"}</h4>
              <button onClick={() => setShowPrivacyModal(false)} className="p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-3 font-medium">
              <p>Weavix takes our weavers' privacy seriously. This policy describes how we collect and process camera images and local logs securely.</p>
              <p className="font-extrabold text-slate-700 dark:text-slate-300">1. Raw Image Privacy</p>
              <p>Camera photos of handloom fabric taken inside our scanner module are processed immediately server-side via TLS 1.3 encryption. Raw images are completely removed from servers within 3 minutes of inspection completion.</p>
              <p className="font-extrabold text-slate-700 dark:text-slate-300">2. Telemetry and Records</p>
              <p>Production logs and quality grades are saved on your secure local database and are shared strictly with verified Handloom Cooperatives under cooperative guidelines. No personal or financial metrics are ever distributed to third parties.</p>
            </div>
            <button
              onClick={() => setShowPrivacyModal(false)}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-colors"
            >
              {language === "ta" ? "புரிந்தது" : "Accept & Close"}
            </button>
          </div>
        </div>
      )}

      {showTermsModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-lux max-w-lg w-full max-h-[80vh] overflow-y-auto space-y-4 animate-scale-up text-left">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-black text-base text-[#14375A] dark:text-white uppercase tracking-wider">{language === "ta" ? "விதிமுறைகள் மற்றும் நிபந்தனைகள்" : "Weavix Terms & Conditions"}</h4>
              <button onClick={() => setShowTermsModal(false)} className="p-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500 hover:text-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-3 font-medium">
              <p>By using the Weavix application platform, you agree to comply with the following cooperative standards and fair usage policies.</p>
              <p className="font-extrabold text-slate-700 dark:text-slate-300">1. Quality Audits and Standard Marks</p>
              <p>The AI quality grade output is generated utilizing high-confidence object-detection models. This acts as a support companion for weavers and local supervisors to check and correct pick tension. Final cooperative certification and payout remains subject to manual master inspections.</p>
              <p className="font-extrabold text-slate-700 dark:text-slate-300">2. Local Hardware Integrity</p>
              <p>Weavers are requested to keep smart camera lenses wiped free of oil residue to maintain optimal detection scores. Tampering with telemetry sensors or submitting fraudulent logs may restrict account credentials.</p>
            </div>
            <button
              onClick={() => setShowTermsModal(false)}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-colors"
            >
              {language === "ta" ? "புரிந்தது" : "Accept & Close"}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
