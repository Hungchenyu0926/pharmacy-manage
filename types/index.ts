// ===== 慢箋個案（對應試算表欄位 A~J）=====
export interface Patient {
  rowIndex: number;        // Google Sheets 列號
  name: string;            // A: 個案姓名
  phone: string;           // B: 電話
  dob: string;             // C: 出生年月日 (YYYY-MM-DD)
  district: string;        // D: 居住里別
  firstPickupDate: string; // E: 第一次領藥日 (YYYY-MM-DD)
  pickedSecond: boolean;   // F: 已領第二次
  pickedThird: boolean;    // G: 已領第三次
  returnVisit: string;     // H: 回診日（手動填入，YYYY-MM-DD）
  completed: boolean;      // I: 已結案
  lineId: string;          // J: LINE_ID
}

// 計算出的日期欄位（前端計算，不存試算表）
export interface PatientWithDates extends Patient {
  secondStart: string;
  secondEnd: string;
  thirdStart: string;
  thirdEnd: string;
  status: string;
  age: number;
}

// ===== 用藥安全評估 =====
export type ManualEntryType = '中藥' | '保健食品' | '一般食品' | '西藥';

export interface ManualEntry {
  type: ManualEntryType;
  name: string;
  dosage?: string;
  frequency?: string;
}

export interface ParsedMedication {
  name: string;
  genericName?: string;
  brandName?: string;
  type: '西藥' | '中藥' | '保健食品' | '一般食品';
  dosage?: string;
  form?: string;
  route?: string;
  frequency?: string;
  indication?: string;
  source: 'parsed' | 'manual';
}

export interface DrugInteraction {
  item1: string;
  item2: string;
  severity: 'minor' | 'moderate' | 'major' | 'contraindicated';
  severityLabel: string;
  description: string;
  mechanism?: string;
  management?: string;
}

export interface RiskContributor {
  name: string;
  score: number;
  reason: string;
}

export interface RiskScore {
  total: number;
  level: 'low' | 'moderate' | 'high';
  levelLabel: string;
  contributors: RiskContributor[];
  interpretation: string;
}

export interface DrugCheckResult {
  parsedMedications: ParsedMedication[];
  drugInteractions: DrugInteraction[];
  foodInteractions: DrugInteraction[];
  fallRisk: RiskScore;
  anticholinergicBurden: RiskScore;
  sedationRisk: RiskScore;
  summary: string;
  recommendations: string[];
  disclaimer: string;
}

// ===== API 回應格式 =====
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
