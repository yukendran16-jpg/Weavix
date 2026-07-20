export type Language = "en" | "ta";

export interface LoomStatus {
  id: string;
  name: string;
  status: "weaving" | "paused" | "offline";
  speedRPM: number;
  temperatureC: number;
  tensionGrams: number;
  vibrationLevel: "Normal" | "Warning" | "Critical";
  completedMeters: number;
  targetMeters: number;
  yarnType: string;
  countValue: string; // e.g. 80s Cotton
}

export interface DefectResult {
  defectFound: boolean;
  defectType: string;
  severity: "None" | "Low" | "Medium" | "High";
  details: string;
  remedy: string;
}

export interface AIDetection {
  id: string;
  label: string;
  confidence: number;
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  width: number; // percentage (0-100)
  height: number; // percentage (0-100)
  severity: "Critical" | "High" | "Medium" | "Low" | "Normal";
  cause: string;
  recommendation: string;
  repairTime: string;
}

export interface InspectionReport {
  id: string;
  originalImage: string;
  qualityScore: number;
  detections: AIDetection[];
  summary: {
    totalDefects: number;
    mostSevereDefect: string;
    inspectionTime: string;
    processingTime: string;
    status: "Passed" | "Needs Attention";
  };
}

export interface ProductionLog {
  id: string;
  date: string;
  metersWoven: number;
  yarnConsumedKg: number;
  weaverName: string;
  qualityGrade: "A" | "B" | "C";
  notes?: string;
  type?: "manual" | "ai";
  defectFound?: boolean;
  defectType?: string;
  severity?: "None" | "Low" | "Medium" | "High" | "Critical";
  remedy?: string;
  image?: string;
  inspectionId?: string;
  qualityScore?: number;
  detections?: AIDetection[];
}

export interface YarnStock {
  id: string;
  material: string; // Cotton, Silk, Linen
  count: string; // 80s, 100s, 40s
  color: string;
  stockKg: number;
}
