import React, { useState, useEffect } from "react";
import {
  Sparkles,
  CheckCircle,
  AlertTriangle,
  ShieldAlert,
  FileText,
  Clock,
  Compass,
  ArrowRight,
  TrendingUp,
  Activity,
  FileDown,
  Share2,
  Maximize,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Award,
  Check,
  ThumbsUp,
  ThumbsDown,
  Layers,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { LanguageType } from "../translations";
import { getDetailedMockReport, DetailedInspectionReport } from "../data/mockReports";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  language: LanguageType;
  onSaveInspection?: (report: any) => void;
  onNavigateToTab?: (tab: string) => void;
}

const localT = {
  en: {
    statusPassed: "Passed Inspection",
    statusMinor: "Minor Issues Detected",
    statusCritical: "Critical Defects Detected",
    zoomPanInstructions: "💡 Double-click the image to toggle 2.5x Zoom. Drag or swipe inside to pan when zoomed in.",
    zoomIn: "Zoom In",
    zoomOut: "Zoom Out",
    resetZoom: "Reset Zoom",
    toggleBoxes: "Toggle Boxes",
    inspectionId: "Inspection ID",
    inspectionDateTime: "Date & Time",
    processingTime: "Processing Time",
    totalDefects: "Total Defects Found",
    mostCritical: "Most Critical Defect",
    overallStatus: "Overall Quality Status",
    defectName: "Defect Name",
    confidence: "Confidence Score",
    severity: "Severity",
    location: "Location on Fabric",
    cause: "Possible Cause",
    remedy: "Recommended Fix",
    repairTime: "Est. Repair Time",
    qualityScore: "Quality Score",
    qualityGrade: "Quality Grade",
    immediateActions: "Immediate Actions",
    preventiveActions: "Preventive Actions",
    bestPractices: "Best Practices",
    aiInsights: "AI Intelligent Observations",
    commonDefect: "Most Common Defect",
    rootCause: "Likely Root Cause",
    wastage: "Estimated Material Wastage",
    prodImpact: "Productivity Impact",
    riskLevel: "Risk Level",
    weavingConsistency: "Overall Weaving Consistency",
    saveInspection: "Save Inspection",
    exportPdf: "Export PDF Ledger",
    shareReport: "Share Report",
    analyzeAnother: "Analyze Another Image",
    returnDashboard: "Return to Dashboard",
    timeline: "Inspection Workflow Timeline",
    tImageCaptured: "Image Captured",
    tImageValidated: "Image Validated",
    tAiAnalysis: "AI Analysis Completed",
    tReportGenerated: "Inspection Report Generated",
    tSaved: "Saved Successfully",
    rateTitle: "Weaver Validation & Feedback",
    ratePrompt: "Please rate the accuracy of Weavix AI detection to optimize future training models:",
    correct: "Correct Detection",
    incorrect: "Incorrect Detection",
    commentsPlaceholder: "Add any weaving notes or correction observations (optional)...",
    submitFeedback: "Submit Weaver Feedback",
    feedbackSuccess: "Thank you! Feedback saved locally to optimize upcoming AI models.",
    savedSuccess: "Inspection report logged to Cooperative Ledger!",
    exporting: "Generating print-friendly PDF ledger...",
    sharedSuccess: "Report link copied to clipboard successfully!",
    futureCaps: "🔮 Modular AI Extensions Core",
    futureCapsDesc: "This report architecture is fully compatible with upcoming neural model expansions without layout redesign:",
    futureCap1: "Real-time Pattern Comparison",
    futureCap2: "Multi-spectral Color Consistency",
    futureCap3: "Advanced Predictive Defect Prevention",
    futureCap4: "Co-op Supply Chain Thread Analytics",
    quickSelectors: "Select Fabric Inspection Result:",
    btnBroken: "Broken Thread Report (Critical)",
    btnStain: "Oil Stain Report (Minor)",
    btnPerfect: "Perfect Weave Report (Passed)",
    defectLevelCritical: "Critical",
    defectLevelHigh: "High",
    defectLevelMedium: "Medium",
    defectLevelLow: "Low",
    defectLevelNormal: "Normal",
    gradeExcellent: "Excellent",
    gradeGood: "Good",
    gradeNeedsAttention: "Needs Attention",
    gradeCritical: "Critical"
  },
  ta: {
    statusPassed: "ஆய்வு தேர்ச்சி பெற்றது",
    statusMinor: "சிறிய குறைபாடுகள் உள்ளன",
    statusCritical: "ஆபத்தான பிழைகள் கண்டறியப்பட்டன",
    zoomPanInstructions: "💡 2.5x ஜூம் செய்ய இருமுறை தட்டவும். ஜூம் செய்யும்போது இழுத்து நகர்த்தலாம்.",
    zoomIn: "ஜூம் செய் (+)",
    zoomOut: "ஜூம் குறை (-)",
    resetZoom: "இயல்பு நிலை",
    toggleBoxes: "பெட்டிகளைக் காட்டு/மறை",
    inspectionId: "ஆய்வு ஐடி",
    inspectionDateTime: "தேதி மற்றும் நேரம்",
    processingTime: "ஆய்வு எடுத்த நேரம்",
    totalDefects: "கண்டறியப்பட்ட பிழைகள்",
    mostCritical: "முக்கிய குறைபாடு",
    overallStatus: "ஒட்டுமொத்த தரம்",
    defectName: "குறைபாடு பெயர்",
    confidence: "நம்பகத்தன்மை அளவு",
    severity: "தீவிரம்",
    location: "குறைபாடு உள்ள இடம்",
    cause: "சாத்தியமான காரணம்",
    remedy: "பரிந்துரைக்கப்பட்ட தீர்வு",
    repairTime: "சரிசெய்யும் நேரம்",
    qualityScore: "தர மதிப்பெண்",
    qualityGrade: "தர நிலை (Grade)",
    immediateActions: "உடனடி நடவடிக்கைகள்",
    preventiveActions: "முன்னெச்சரிக்கை நடவடிக்கைகள்",
    bestPractices: "சிறந்த நெறிமுறைகள்",
    aiInsights: "AI அறிவார்ந்த அவதானிப்புகள்",
    commonDefect: "அதிகமான குறைபாடு",
    rootCause: "முக்கிய மூல காரணம்",
    wastage: "மதிப்பிடப்பட்ட நூல் வீணடிப்பு",
    prodImpact: "உற்பத்தி பாதிப்பு",
    riskLevel: "ஆபத்து நிலை",
    weavingConsistency: "ஒட்டுமொத்த நெசவு சீரான தன்மை",
    saveInspection: "ஆய்வைச் சேமி",
    exportPdf: "PDF கோப்பு பதிவிறக்கு",
    shareReport: "அறிக்கையைப் பகிர்",
    analyzeAnother: "மறுபடி ஸ்கேன் செய்",
    returnDashboard: "விவரப்பலகை திரும்பு",
    timeline: "ஆய்வு செயல்முறை காலவரிசை",
    tImageCaptured: "புகைப்படம் எடுக்கப்பட்டது",
    tImageValidated: "படம் சரிபார்க்கப்பட்டது",
    tAiAnalysis: "AI பகுப்பாய்வு முடிந்தது",
    tReportGenerated: "அறிக்கை உருவாக்கப்பட்டது",
    tSaved: "வெற்றிகரமாக சேமிக்கப்பட்டது",
    rateTitle: "நெசவாளர் கருத்து மற்றும் சரிபார்ப்பு",
    ratePrompt: "எதிர்கால AI மாதிரிகளை மேம்படுத்த துல்லியத்தை மதிப்பீடு செய்யவும்:",
    correct: "சரியான கண்டறிதல்",
    incorrect: "தவறான கண்டறிதல்",
    commentsPlaceholder: "கூடுதல் நெசவுக் குறிப்புகள் அல்லது கருத்துக்கள் (விருப்பப்பட்டால்)...",
    submitFeedback: "நெசவாளர் கருத்தை அனுப்பு",
    feedbackSuccess: "நன்றி! உங்கள் கருத்து வெற்றிகரமாக சேமிக்கப்பட்டது.",
    savedSuccess: "துணி தர ஆய்வு அறிக்கை கூட்டுறவு பதிவேட்டில் சேமிக்கப்பட்டது!",
    exporting: "PDF கோப்பு உருவாக்கப்படுகிறது...",
    sharedSuccess: "அறிக்கை இணைப்பு நகலெடுக்கப்பட்டது!",
    futureCaps: "🔮 எதிர்கால AI விரிவாக்கங்கள்",
    futureCapsDesc: "இந்த வடிவமைப்பு எதிர்கால செயற்கை நுண்ணறிவு அம்சங்களுடன் எளிதாக இணையும் வகையில் வடிவமைக்கப்பட்டுள்ளது:",
    futureCap1: "நிகழ்நேர வடிவ ஒப்பீடு (Pattern Comparison)",
    futureCap2: "வண்ண சீரான பகுப்பாய்வு",
    futureCap3: "முன்கூட்டியே பிழை தடுக்கும் முறை",
    futureCap4: "கூட்டுறவு சங்கிலி நூல் பகுப்பாய்வு",
    quickSelectors: "துணி தர ஆய்வு முடிவு தேர்வு செய்க:",
    btnBroken: "நூல் அறுப்பு அறிக்கை (Critical)",
    btnStain: "எண்ணெய் கறை அறிக்கை (Minor)",
    btnPerfect: "சரியான நெசவு அறிக்கை (Passed)",
    defectLevelCritical: "மிகக் கடினம்",
    defectLevelHigh: "அதிகம்",
    defectLevelMedium: "நடுத்தரம்",
    defectLevelLow: "குறைவு",
    defectLevelNormal: "சாதாரண",
    gradeExcellent: "மிகச் சிறந்தது",
    gradeGood: "நல்லது",
    gradeNeedsAttention: "கவனம் தேவை",
    gradeCritical: "அபாயகரமானது"
  }
};

export default function QualityInspection({ language, onSaveInspection, onNavigateToTab }: Props) {
  const tLocal = localT[language];

  // Selected report type state (broken, stain, perfect)
  // Loads "broken" thread report by default to display rich defects instantly without rerun
  const [reportType, setReportType] = useState<"broken" | "stain" | "perfect">("broken");
  const report: DetailedInspectionReport = getDetailedMockReport(reportType, language);

  // Image manipulation state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showBoxes, setShowBoxes] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Accordion state for defect details
  const [expandedDetections, setExpandedDetections] = useState<{ [id: string]: boolean }>({});

  // User feedback states (persisted locally per report id)
  const [feedback, setFeedback] = useState<{
    [reportId: string]: { rating: boolean | null; comment: string; submitted: boolean };
  }>({});

  // Action Center interaction states
  const [savedStatus, setSavedStatus] = useState<boolean>(false);
  const [showShareModal, setShowShareModal] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<string | null>(null);

  // Initialize or fetch feedback for current report
  const currentFeedback = feedback[report.id] || { rating: null, comment: "", submitted: false };

  // Reset image zoom & pan whenever reportType changes
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setSavedStatus(false);
    // Expand all defects by default
    const initialExpanded: { [id: string]: boolean } = {};
    report.detections.forEach((det) => {
      initialExpanded[det.id] = true;
    });
    setExpandedDetections(initialExpanded);
  }, [reportType]);

  // Pan Gestures - Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom === 1) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoom === 1) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Pan Gestures - Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    if (zoom === 1 || e.touches.length !== 1) return;
    setIsDragging(true);
    setDragStart({
      x: e.touches[0].clientX - pan.x,
      y: e.touches[0].clientY - pan.y
    });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || zoom === 1 || e.touches.length !== 1) return;
    setPan({
      x: e.touches[0].clientX - dragStart.x,
      y: e.touches[0].clientY - dragStart.y
    });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Double Click / Double Tap to toggle zoom
  const handleDoubleClick = () => {
    if (zoom > 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else {
      setZoom(2.5);
    }
  };

  // Expand/Collapse defect detail card
  const toggleDefectExpansion = (id: string) => {
    setExpandedDetections((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Action Center: Save Report to Cooperative Ledger
  const handleSaveReport = () => {
    setSavedStatus(true);
    if (onSaveInspection) {
      onSaveInspection({
        weaverName: "Yukendran",
        metersWoven: report.qualityScore >= 90 ? 14.8 : 13.5,
        yarnConsumedKg: report.qualityScore >= 90 ? 3.6 : 3.3,
        qualityGrade: report.grade,
        notes: `AI QUALITY AUDIT [${report.id}]: Status: ${report.summary.status}, Grade: ${report.grade}, Score: ${report.qualityScore}%. ${report.summary.mostSevereDefect}`,
        type: "ai",
        defectFound: report.summary.totalDefects > 0,
        defectType: report.summary.mostSevereDefect,
        severity: report.summary.mostSevereDefect !== "None" ? "High" : "None",
        remedy: report.recommendations.immediateActions[0]?.description || "Maintain current loom speed.",
        image: report.originalImage
      });
    }
    triggerLocalToast(tLocal.savedSuccess);
  };

  // Action Center: Export PDF Ledger (Prints cleanly)
  const handleExportPDF = () => {
    setIsExporting(true);
    triggerLocalToast(tLocal.exporting);
    setTimeout(() => {
      setIsExporting(false);
      window.print();
    }, 1500);
  };

  // Action Center: Share Report Dialog
  const handleShareReport = () => {
    setShowShareModal(true);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(`https://weavix.ai/report/${report.id}`);
    triggerLocalToast(tLocal.sharedSuccess);
    setShowShareModal(false);
  };

  // User feedback rating
  const handleRateAccuracy = (rating: boolean) => {
    setFeedback((prev) => ({
      ...prev,
      [report.id]: {
        ...currentFeedback,
        rating
      }
    }));
  };

  // User feedback text change
  const handleCommentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFeedback((prev) => ({
      ...prev,
      [report.id]: {
        ...currentFeedback,
        comment: e.target.value
      }
    }));
  };

  // Submit Feedback
  const handleSubmitFeedback = () => {
    setFeedback((prev) => ({
      ...prev,
      [report.id]: {
        ...currentFeedback,
        submitted: true
      }
    }));
    triggerLocalToast(tLocal.feedbackSuccess);
  };

  const triggerLocalToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => {
      setShowToast(null);
    }, 3500);
  };

  // Color mapper for Circular Quality Progress
  const getQualityColorClass = (score: number) => {
    if (score >= 90) return { stroke: "stroke-emerald-500", text: "text-emerald-600", bg: "bg-emerald-50", label: tLocal.gradeExcellent };
    if (score >= 80) return { stroke: "stroke-yellow-500", text: "text-yellow-600", bg: "bg-yellow-50", label: tLocal.gradeGood };
    if (score >= 70) return { stroke: "stroke-orange-500", text: "text-orange-600", bg: "bg-orange-50", label: tLocal.gradeNeedsAttention };
    return { stroke: "stroke-red-500", text: "text-red-600", bg: "bg-red-50", label: tLocal.gradeCritical };
  };

  const scoreMeta = getQualityColorClass(report.qualityScore);

  return (
    <div className="space-y-6 pb-12 print:bg-white print:p-0">
      
      {/* Toast Alert Box */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-6 z-50 bg-[#1F3A5F] text-white px-5 py-4 rounded-2xl shadow-2xl border border-[#D6A84F]/30 flex items-center space-x-3 max-w-sm"
          >
            <CheckCircle className="h-5 w-5 text-[#D4AF37] shrink-0" />
            <span className="text-xs font-bold leading-relaxed">{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Report Modal overlay */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-lg font-black text-slate-800 flex items-center space-x-2">
              <Share2 className="h-5 w-5 text-teal-600" />
              <span>{tLocal.shareReport}</span>
            </h3>
            <p className="text-xs text-gray-500 font-medium">
              Create a secure handloom share link for cooperative weavers or society officials:
            </p>
            <div className="bg-slate-50 border border-gray-100 p-3 rounded-xl flex justify-between items-center">
              <span className="font-mono text-xs text-slate-600 font-bold">https://weavix.ai/report/{report.id}</span>
              <button
                id="modal-copy-btn"
                onClick={copyShareLink}
                className="bg-teal-600 text-white font-extrabold text-[10px] uppercase px-3 py-1.5 rounded-lg hover:bg-teal-700"
              >
                Copy
              </button>
            </div>
            <div className="pt-2 flex justify-end space-x-2">
              <button
                id="modal-close-btn"
                onClick={() => setShowShareModal(false)}
                className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INSTANT ANALYSIS CHIP BAR (Requirement 11 - Display instantly, select reports) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-3 print:hidden">
        <span className="text-xs font-black text-slate-500 uppercase tracking-wider font-mono flex items-center">
          <Layers className="h-4 w-4 mr-1.5 text-teal-600 animate-pulse" />
          {tLocal.quickSelectors}
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full md:w-auto">
          <button
            id="btn-sel-broken"
            onClick={() => setReportType("broken")}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
              reportType === "broken"
                ? "bg-red-50 text-red-700 border-red-500 shadow-sm"
                : "bg-white hover:bg-slate-50 text-slate-700 border-gray-200"
            }`}
          >
            {tLocal.btnBroken}
          </button>
          <button
            id="btn-sel-stain"
            onClick={() => setReportType("stain")}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
              reportType === "stain"
                ? "bg-amber-50 text-amber-700 border-amber-500 shadow-sm"
                : "bg-white hover:bg-slate-50 text-slate-700 border-gray-200"
            }`}
          >
            {tLocal.btnStain}
          </button>
          <button
            id="btn-sel-perfect"
            onClick={() => setReportType("perfect")}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border transition-all ${
              reportType === "perfect"
                ? "bg-emerald-50 text-emerald-700 border-emerald-500 shadow-sm"
                : "bg-white hover:bg-slate-50 text-slate-700 border-gray-200"
            }`}
          >
            {tLocal.btnPerfect}
          </button>
        </div>
      </div>

      {/* 1. INSPECTION STATUS BANNER (Requirement 1) */}
      <div className="print:block">
        {reportType === "perfect" && (
          <div className="bg-emerald-50 border-2 border-emerald-500/80 rounded-3xl p-5 shadow-sm text-left flex items-center space-x-4">
            <div className="p-3 bg-emerald-500 text-white rounded-2xl">
              <CheckCircle className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-black text-emerald-900 tracking-tight">🟢 {tLocal.statusPassed}</h3>
              <p className="text-xs text-emerald-700 font-semibold mt-1">
                {language === "ta" ? "கைத்தறி சேலை நெசவு 100% சரியாக உள்ளது." : "Loom weave structure is completely flawless and ready for export."}
              </p>
            </div>
          </div>
        )}

        {reportType === "stain" && (
          <div className="bg-amber-50 border-2 border-amber-500/80 rounded-3xl p-5 shadow-sm text-left flex items-center space-x-4">
            <div className="p-3 bg-amber-500 text-white rounded-2xl">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-black text-amber-950 tracking-tight">🟡 {tLocal.statusMinor}</h3>
              <p className="text-xs text-amber-800 font-semibold mt-1">
                {language === "ta" ? "சிறிய எண்ணெய் கறைகள் கண்டறியப்பட்டுள்ளன. கறைகளை நீக்கவும்." : "Loom spots found on upper fabric segment. Recommend simple chalk blot removal."}
              </p>
            </div>
          </div>
        )}

        {reportType === "broken" && (
          <div className="bg-red-50 border-2 border-red-500/80 rounded-3xl p-5 shadow-sm text-left flex items-center space-x-4">
            <div className="p-3 bg-red-500 text-white rounded-2xl">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <div>
              <h3 className="text-xl font-black text-red-950 tracking-tight">🔴 {tLocal.statusCritical}</h3>
              <p className="text-xs text-red-800 font-semibold mt-1">
                {language === "ta" ? "முறுக்கு நூல் அறுப்பு கண்டறியப்பட்டது. உடனடியாக நெசவு கம்பியை முடிச்சுப் போடவும்." : "Snagged threads observed on warp matrix. Stop loom node instantly."}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 2. INSPECTION IMAGE WITH ZOOM & PAN OVERLAY (Requirement 2) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-sm space-y-4 text-left print:hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono">
              📷 {language === "ta" ? "அசல் துணி இமேஜ் (AI மேலடுக்கு)" : "Original Weave Frame & AI Overlay"}
            </h4>
            <p className="text-[11px] text-gray-400 font-semibold mt-0.5">{tLocal.zoomPanInstructions}</p>
          </div>
          
          {/* Zoom controls strip */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-zoom-out"
              onClick={() => {
                const nz = Math.max(zoom - 0.5, 1);
                setZoom(nz);
                if (nz === 1) setPan({ x: 0, y: 0 });
              }}
              disabled={zoom === 1}
              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors disabled:opacity-50"
              title={tLocal.zoomOut}
            >
              <ZoomOut className="h-4.5 w-4.5" />
            </button>
            <span className="text-xs font-bold font-mono px-2 bg-slate-50 py-1.5 rounded-lg border border-gray-200">
              {zoom.toFixed(1)}x
            </span>
            <button
              id="btn-zoom-in"
              onClick={() => setZoom(Math.min(zoom + 0.5, 4))}
              disabled={zoom === 4}
              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors disabled:opacity-50"
              title={tLocal.zoomIn}
            >
              <ZoomIn className="h-4.5 w-4.5" />
            </button>
            <button
              id="btn-zoom-reset"
              onClick={() => {
                setZoom(1);
                setPan({ x: 0, y: 0 });
              }}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-700 transition-colors"
            >
              {tLocal.resetZoom}
            </button>
            <button
              id="btn-toggle-boxes"
              onClick={() => setShowBoxes(!showBoxes)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                showBoxes
                  ? "bg-teal-50 text-teal-700 border-teal-300"
                  : "bg-white text-slate-600 border-gray-200"
              }`}
            >
              {tLocal.toggleBoxes}
            </button>
          </div>
        </div>

        {/* Viewport Canvas container */}
        <div
          className="relative overflow-hidden border border-gray-200 rounded-2xl bg-black select-none cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onDoubleClick={handleDoubleClick}
          style={{ height: "420px" }}
        >
          <div
            className="w-full h-full relative transition-transform duration-100 ease-out origin-center"
            style={{
              transform: `scale(${zoom}) translate(${pan.x / (zoom || 1)}px, ${pan.y / (zoom || 1)}px)`
            }}
          >
            <img
              src={report.originalImage}
              alt="Fabric inspection view"
              className="w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />

            {/* Bounding Boxes Overlay */}
            {showBoxes &&
              report.detections.map((det) => (
                <div
                  key={det.id}
                  className={`absolute border-2 rounded-xl shadow-lg flex flex-col justify-between p-2 transition-all group ${
                    det.severity === "Critical"
                      ? "border-red-500 bg-red-500/10"
                      : det.severity === "High"
                      ? "border-rose-500 bg-rose-500/10"
                      : det.severity === "Medium"
                      ? "border-amber-500 bg-amber-500/10"
                      : det.severity === "Low"
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-emerald-500 bg-emerald-500/10"
                  }`}
                  style={{
                    left: `${det.x}%`,
                    top: `${det.y}%`,
                    width: `${det.width}%`,
                    height: `${det.height}%`
                  }}
                >
                  <div className="bg-black/80 text-white text-[8px] sm:text-[10px] font-mono font-black px-1.5 py-0.5 rounded-lg w-fit whitespace-nowrap">
                    {det.label} ({det.confidence}%)
                  </div>
                  
                  {/* Subtle pulsing anchor dot in center */}
                  <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex h-3.5 w-3.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                      det.severity === "Critical" ? "bg-red-400" : "bg-amber-400"
                    }`}></span>
                    <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${
                      det.severity === "Critical" ? "bg-red-500" : "bg-amber-500"
                    }`}></span>
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Print Only Image Box */}
      <div className="hidden print:block text-left mb-6">
        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono border-b pb-1 mb-2">
          📷 Weaving Inspection Frame Detail
        </h4>
        <div className="relative border border-slate-300 rounded-xl overflow-hidden h-64">
          <img
            src={report.originalImage}
            alt="Original weave"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 3. INSPECTION SUMMARY (Requirement 3) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm text-left space-y-4">
        <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-gray-100 pb-2">
          📊 {language === "ta" ? "ஆய்வு சுருக்க விவரம்" : "Inspection Audit Summary"}
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.inspectionId}</span>
            <span className="text-sm font-mono font-extrabold text-slate-800">{report.id}</span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.inspectionDateTime}</span>
            <span className="text-sm font-bold text-slate-800">{report.summary.inspectionTime}</span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.processingTime}</span>
            <span className="text-sm font-mono font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-lg w-fit">
              {report.summary.processingTime}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.totalDefects}</span>
            <span className="text-sm font-black text-slate-800 font-mono">
              {report.summary.totalDefects}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.mostCritical}</span>
            <span className={`text-sm font-black ${
              report.summary.totalDefects > 0 ? "text-red-600" : "text-emerald-600"
            }`}>
              {report.summary.mostSevereDefect}
            </span>
          </div>

          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.overallStatus}</span>
            <span className={`text-xs font-black px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border ${
              report.summary.status === "Passed"
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-red-50 text-red-700 border-red-200"
            }`}>
              {report.summary.status === "Passed" ? "Passed" : "Needs Attention"}
            </span>
          </div>
        </div>
      </div>

      {/* 4. DEFECT DETAILS (Requirement 4 - Expandable Cards) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm text-left space-y-4">
        <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono">
          🔍 {language === "ta" ? "குறைபாடு விவர அட்டவணை" : "Fabric Defect Catalog & Diagnostics"}
        </h4>

        {report.detections.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 border border-dashed border-gray-200 rounded-2xl">
            <CheckCircle className="h-8 w-8 text-emerald-500 mx-auto mb-2 animate-bounce" />
            <span className="text-xs font-black text-slate-800 uppercase tracking-wider block">
              {language === "ta" ? "பிழைகள் எதுவும் இல்லை" : "Zero Defects Scanned"}
            </span>
            <p className="text-[11px] text-gray-400 font-medium mt-1">
              {language === "ta" ? "கைத்தறி பட்டுச்சேலை முற்றிலும் தூய்மையாக நெசவு செய்யப்பட்டுள்ளது." : "The current weft layout shows 100% structurally continuous silk thread lanes."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {report.detections.map((det) => {
              const isExpanded = !!expandedDetections[det.id];
              return (
                <div
                  key={det.id}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isExpanded ? "border-teal-500 shadow-md bg-teal-50/5" : "border-gray-200 hover:border-teal-300"
                  }`}
                >
                  {/* Card Header (Clickable for Expand/Collapse) */}
                  <button
                    id={`btn-expand-${det.id}`}
                    onClick={() => toggleDefectExpansion(det.id)}
                    className="w-full p-4 flex justify-between items-center text-left hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`h-3 w-3 rounded-full shrink-0 ${
                        det.severity === "Critical" ? "bg-red-600 animate-ping" :
                        det.severity === "High" ? "bg-rose-500" :
                        det.severity === "Medium" ? "bg-amber-500" : "bg-blue-500"
                      }`} />
                      <div>
                        <span className="text-sm font-extrabold text-slate-800">{det.label}</span>
                        <div className="flex items-center space-x-2 mt-0.5 text-[10px] font-mono text-gray-400 font-bold uppercase tracking-wider">
                          <span>{tLocal.confidence}: {det.confidence}%</span>
                          <span>•</span>
                          <span className={`px-1.5 py-0.2 rounded-full ${
                            det.severity === "Critical" ? "bg-red-50 text-red-600" :
                            det.severity === "High" ? "bg-rose-50 text-rose-600" :
                            det.severity === "Medium" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                          }`}>{det.severity}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">
                        {det.repairTime}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4.5 w-4.5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-4.5 w-4.5 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {/* Expandable Panel */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-gray-100"
                      >
                        <div className="p-4 bg-slate-50/50 space-y-4 text-xs">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block flex items-center">
                                <Compass className="h-3 w-3 mr-1 text-teal-600" />
                                {tLocal.location}
                              </span>
                              <span className="font-mono text-slate-700 font-black">
                                {language === "ta" ? "இணைப்பு ஒருங்கிணைப்பு" : "Pixel Loom Anchor"}: X: {det.x}%, Y: {det.y}% (Dim: {det.width}x{det.height})
                              </span>
                            </div>

                            <div className="space-y-1">
                              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block flex items-center">
                                <Clock className="h-3 w-3 mr-1 text-teal-600" />
                                {tLocal.repairTime}
                              </span>
                              <span className="font-bold text-slate-700">{det.repairTime}</span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.cause}</span>
                            <p className="bg-white border border-gray-100 p-2.5 rounded-xl text-slate-600 font-medium leading-relaxed">
                              {det.cause}
                            </p>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block text-teal-700">{tLocal.remedy}</span>
                            <p className="bg-teal-50/40 border border-teal-100 p-2.5 rounded-xl text-teal-800 font-bold leading-relaxed">
                              {det.recommendation}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. QUALITY SCORE (Requirement 5 - Circular Progress) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        
        {/* Quality Score Card */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm flex flex-col justify-center items-center text-center space-y-4 md:col-span-1">
          <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono">
            🎯 {tLocal.qualityScore}
          </h4>

          {/* SVG Circular progress */}
          <div className="relative h-32 w-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="8"
              />
              {/* Foreground animated circle */}
              <motion.circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                className={`${scoreMeta.stroke}`}
                strokeWidth="8"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: 251.2 - (251.2 * report.qualityScore) / 100 }}
                transition={{ duration: 1, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-3xl font-mono font-black text-slate-800">{report.qualityScore}%</span>
              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{scoreMeta.label}</span>
            </div>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.qualityGrade}</span>
            <div className="text-5xl font-mono font-black text-teal-600 tracking-tight bg-teal-50 px-6 py-2 rounded-2xl w-fit mx-auto border border-teal-100">
              {report.grade}
            </div>
          </div>
        </div>

        {/* 6. AI RECOMMENDATIONS GROUPED (Requirement 6) */}
        <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm md:col-span-2 space-y-4 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono flex items-center border-b border-gray-100 pb-2">
              <Sparkles className="h-4.5 w-4.5 text-teal-600 mr-1.5 shrink-0" />
              <span>💡 {language === "ta" ? "AI பரிந்துரைக்கப்பட்ட நடவடிக்கைகள்" : "AI Recommended Action Modules"}</span>
            </h4>

            {/* Recommendations categorized */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-left">
              
              {/* Immediate Actions */}
              <div className="space-y-2.5 border-r border-gray-100 pr-2 last:border-r-0">
                <span className="text-[10px] font-black text-red-500 uppercase tracking-wider font-mono flex items-center">
                  ⚠️ {tLocal.immediateActions}
                </span>
                {report.recommendations.immediateActions.length === 0 ? (
                  <p className="text-[11px] text-gray-400 font-medium">None required. Excellent thread lane continuity.</p>
                ) : (
                  report.recommendations.immediateActions.map((rec, i) => (
                    <div key={i} className="bg-red-50/50 p-2.5 rounded-xl border border-red-100 space-y-1">
                      <h5 className="font-extrabold text-xs text-red-950">{rec.title}</h5>
                      <p className="text-[10px] text-red-800 leading-relaxed">{rec.description}</p>
                      <div className="flex justify-between items-center pt-1 text-[9px] font-mono text-red-600 font-bold">
                        <span>Prio: {rec.priority}</span>
                        <span>{rec.estimatedTime}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Preventive Actions */}
              <div className="space-y-2.5 border-r border-gray-100 pr-2 last:border-r-0">
                <span className="text-[10px] font-black text-amber-600 uppercase tracking-wider font-mono flex items-center">
                  ⚙️ {tLocal.preventiveActions}
                </span>
                {report.recommendations.preventiveActions.map((rec, i) => (
                  <div key={i} className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-100 space-y-1">
                    <h5 className="font-extrabold text-xs text-amber-950">{rec.title}</h5>
                    <p className="text-[10px] text-amber-800 leading-relaxed">{rec.description}</p>
                    <div className="flex justify-between items-center pt-1 text-[9px] font-mono text-amber-600 font-bold">
                      <span>Prio: {rec.priority}</span>
                      <span>{rec.estimatedTime}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Best Practices */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider font-mono flex items-center">
                  🏆 {tLocal.bestPractices}
                </span>
                {report.recommendations.bestPractices.map((rec, i) => (
                  <div key={i} className="bg-emerald-50/50 p-2.5 rounded-xl border border-emerald-100 space-y-1">
                    <h5 className="font-extrabold text-xs text-emerald-950">{rec.title}</h5>
                    <p className="text-[10px] text-emerald-800 leading-relaxed">{rec.description}</p>
                    <div className="flex justify-between items-center pt-1 text-[9px] font-mono text-emerald-600 font-bold">
                      <span>Prio: {rec.priority}</span>
                      <span>{rec.estimatedTime}</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* 7. AI INSIGHTS OBSERVATIONS (Requirement 7) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm text-left space-y-4">
        <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono border-b border-gray-100 pb-2">
          🧠 {tLocal.aiInsights}
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.commonDefect}</span>
            <span className="text-sm font-extrabold text-slate-800">{report.insights.mostCommonDefect}</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.rootCause}</span>
            <span className="text-sm font-bold text-slate-700">{report.insights.likelyRootCause}</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.wastage}</span>
            <span className="text-sm font-mono font-black text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-lg w-fit">
              {report.insights.estimatedMaterialWastage}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.prodImpact}</span>
            <span className="text-sm font-bold text-slate-700">{report.insights.estimatedProductivityImpact}</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.riskLevel}</span>
            <span className={`text-xs font-black px-2.5 py-0.5 rounded-full uppercase border font-mono w-fit block ${
              report.insights.riskLevel === "Critical" ? "bg-red-50 text-red-700 border-red-200" :
              report.insights.riskLevel === "High" ? "bg-rose-50 text-rose-700 border-rose-200" :
              report.insights.riskLevel === "Medium" ? "bg-amber-50 text-amber-700 border-amber-200" :
              "bg-emerald-50 text-emerald-700 border-emerald-200"
            }`}>
              {report.insights.riskLevel}
            </span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">{tLocal.weavingConsistency}</span>
            <span className="text-sm font-mono font-black text-slate-800">{report.insights.overallWeavingConsistency}</span>
          </div>

        </div>
      </div>

      {/* 9. INSPECTION TIMELINE (Requirement 9) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm text-left space-y-5">
        <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono">
          ⏱️ {tLocal.timeline}
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 relative">
          
          <div className="flex sm:flex-col items-center text-left sm:text-center space-x-3 sm:space-x-0 space-y-0 sm:space-y-2 z-10">
            <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow">
              <Check className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-slate-800 block">{tLocal.tImageCaptured}</span>
              <span className="text-[9px] text-gray-400 font-mono font-bold">Loom Camera v2</span>
            </div>
          </div>

          <div className="flex sm:flex-col items-center text-left sm:text-center space-x-3 sm:space-x-0 space-y-0 sm:space-y-2 z-10">
            <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow">
              <Check className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-slate-800 block">{tLocal.tImageValidated}</span>
              <span className="text-[9px] text-gray-400 font-mono font-bold">Weft Density OK</span>
            </div>
          </div>

          <div className="flex sm:flex-col items-center text-left sm:text-center space-x-3 sm:space-x-0 space-y-0 sm:space-y-2 z-10">
            <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow">
              <Check className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-slate-800 block">{tLocal.tAiAnalysis}</span>
              <span className="text-[9px] text-gray-400 font-mono font-bold">Gemini Omni Active</span>
            </div>
          </div>

          <div className="flex sm:flex-col items-center text-left sm:text-center space-x-3 sm:space-x-0 space-y-0 sm:space-y-2 z-10">
            <div className="h-8 w-8 rounded-full bg-emerald-500 text-white flex items-center justify-center border-2 border-white shadow">
              <Check className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-extrabold text-slate-800 block">{tLocal.tReportGenerated}</span>
              <span className="text-[9px] text-gray-400 font-mono font-bold">Schema v1.2</span>
            </div>
          </div>

          {/* Dynamically lights up green when report is saved! */}
          <div className="flex sm:flex-col items-center text-left sm:text-center space-x-3 sm:space-x-0 space-y-0 sm:space-y-2 z-10">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center border-2 border-white shadow transition-all duration-300 ${
              savedStatus
                ? "bg-emerald-500 text-white"
                : "bg-slate-200 text-slate-500 animate-pulse"
            }`}>
              {savedStatus ? <Check className="h-4.5 w-4.5" /> : <Clock className="h-4 w-4" />}
            </div>
            <div>
              <span className={`text-xs font-extrabold block ${savedStatus ? "text-slate-800" : "text-slate-400"}`}>
                {tLocal.tSaved}
              </span>
              <span className="text-[9px] text-gray-400 font-mono font-bold">
                {savedStatus ? "Co-op Sync" : "Awaiting Save"}
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* 10. USER FEEDBACK FOR AI IMPROVEMENT (Requirement 10) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm text-left space-y-4">
        <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider font-mono">
          🗳️ {tLocal.rateTitle}
        </h4>
        <p className="text-xs text-gray-500 font-medium">
          {tLocal.ratePrompt}
        </p>

        {currentFeedback.submitted ? (
          <div className="p-5 bg-teal-50 border border-teal-200 rounded-2xl flex items-center space-x-3">
            <CheckCircle className="h-6 w-6 text-teal-600" />
            <span className="text-xs font-black text-teal-900">{tLocal.feedbackSuccess}</span>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex space-x-4">
              <button
                id="btn-feedback-correct"
                onClick={() => handleRateAccuracy(true)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all ${
                  currentFeedback.rating === true
                    ? "bg-emerald-50 border-emerald-500 text-emerald-700 scale-102"
                    : "bg-white hover:bg-slate-50 border-gray-200 text-slate-700"
                }`}
              >
                <ThumbsUp className="h-4 w-4" />
                <span>✔ {tLocal.correct}</span>
              </button>

              <button
                id="btn-feedback-incorrect"
                onClick={() => handleRateAccuracy(false)}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all ${
                  currentFeedback.rating === false
                    ? "bg-rose-50 border-rose-500 text-rose-700 scale-102"
                    : "bg-white hover:bg-slate-50 border-gray-200 text-slate-700"
                }`}
              >
                <ThumbsDown className="h-4 w-4" />
                <span>✖ {tLocal.incorrect}</span>
              </button>
            </div>

            <textarea
              id="txt-feedback-comment"
              rows={3}
              value={currentFeedback.comment}
              onChange={handleCommentChange}
              placeholder={tLocal.commentsPlaceholder}
              className="w-full bg-slate-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-teal-500 p-4 rounded-xl text-xs font-semibold placeholder-gray-400 text-slate-800"
            />

            <button
              id="btn-submit-feedback"
              onClick={handleSubmitFeedback}
              disabled={currentFeedback.rating === null}
              className="w-full bg-slate-800 hover:bg-slate-900 text-white font-black py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
            >
              {tLocal.submitFeedback}
            </button>
          </div>
        )}
      </div>

      {/* 12. FUTURE COMPATIBILITY PLACEHOLDERS (Requirement 12) */}
      <div className="bg-gradient-to-r from-slate-900 to-[#1F3A5F] rounded-3xl p-6 text-white text-left space-y-4 shadow-md border border-[#D6A84F]/10">
        <div className="space-y-1">
          <h4 className="text-sm font-black text-teal-300 uppercase tracking-wider font-mono flex items-center">
            <Sparkles className="h-5 w-5 text-[#D4AF37] mr-1.5 shrink-0" />
            <span>{tLocal.futureCaps}</span>
          </h4>
          <p className="text-[11px] text-slate-300 font-medium">
            {tLocal.futureCapsDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-1">
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block font-mono">Pattern AI</span>
            <h5 className="font-extrabold text-xs text-white">{tLocal.futureCap1}</h5>
            <p className="text-[10px] text-slate-400 leading-normal">Compare loom outputs directly to digital master CAD designs or SVG templates.</p>
          </div>

          <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-1">
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block font-mono">Color Spectrometry</span>
            <h5 className="font-extrabold text-xs text-white">{tLocal.futureCap2}</h5>
            <p className="text-[10px] text-slate-400 leading-normal">Analyze zari embroidery hue consistency under dynamic loom lighting automatically.</p>
          </div>

          <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-1">
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block font-mono">Predictive AI</span>
            <h5 className="font-extrabold text-xs text-white">{tLocal.futureCap3}</h5>
            <p className="text-[10px] text-slate-400 leading-normal">Forecast loom mechanism wear or yarn failure based on vibration telemetry.</p>
          </div>

          <div className="p-3.5 bg-white/5 border border-white/10 rounded-xl space-y-1">
            <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block font-mono">Supply Chain</span>
            <h5 className="font-extrabold text-xs text-white">{tLocal.futureCap4}</h5>
            <p className="text-[10px] text-slate-400 leading-normal">Directly update the state cooperative registry with denier, yield, and subsidy ledger points.</p>
          </div>
        </div>
      </div>

      {/* 8. ACTION CENTER (Requirement 8) */}
      <div className="bg-slate-50 border border-gray-200 rounded-3xl p-5 text-left space-y-4 print:hidden">
        <div className="flex flex-wrap gap-3">
          
          <button
            id="qi-save-btn"
            onClick={handleSaveReport}
            className="flex-1 min-w-[140px] bg-[#1F3A5F] hover:bg-slate-900 text-white font-black py-4 px-6 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all shadow-md"
          >
            <CheckCircle className="h-4.5 w-4.5 text-[#D4AF37]" />
            <span>{tLocal.saveInspection}</span>
          </button>

          <button
            id="qi-pdf-btn"
            onClick={handleExportPDF}
            disabled={isExporting}
            className="flex-1 min-w-[140px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all border border-gray-200"
          >
            <FileDown className="h-4.5 w-4.5" />
            <span>{tLocal.exportPdf}</span>
          </button>

          <button
            id="qi-share-btn"
            onClick={handleShareReport}
            className="flex-1 min-w-[140px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all border border-gray-200"
          >
            <Share2 className="h-4.5 w-4.5" />
            <span>{tLocal.shareReport}</span>
          </button>

          <button
            id="qi-another-btn"
            onClick={() => {
              // Simply shifts reporting presets instantly to simulate loading another image
              const next: { [key: string]: "perfect" | "broken" | "stain" } = {
                broken: "stain",
                stain: "perfect",
                perfect: "broken"
              };
              setReportType(next[reportType]);
              triggerLocalToast(tLocal.analyzeAnother);
            }}
            className="flex-1 min-w-[140px] bg-[#2E8B8B] hover:bg-teal-700 text-white font-extrabold py-4 px-6 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all"
          >
            <RefreshCw className="h-4 w-4" />
            <span>{tLocal.analyzeAnother}</span>
          </button>

          <button
            id="qi-return-btn"
            onClick={() => {
              if (onNavigateToTab) onNavigateToTab("home");
            }}
            className="flex-1 min-w-[140px] bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-all"
          >
            <ArrowRight className="h-4.5 w-4.5" />
            <span>{tLocal.returnDashboard}</span>
          </button>

        </div>
      </div>

    </div>
  );
}
