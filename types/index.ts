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

// ===== 特殊劑型衛教 =====
export interface DosageBrand {
  brand: string;          // 中英文品名（依許可證）
  ingredient: string;     // 成分
  device: string;         // 裝置／劑型類型
  licenseNo: string;      // 許可證字號
}

export interface DosageForm {
  slug: string;
  title: string;
  summary: string;
  status: 'draft' | 'reviewed';   // 草稿／藥師已審核
  version: string;                 // 內容版本日期 YYYY-MM-DD
  image?: string;                  // 裝置插圖（public 底下路徑，AI 生成原創圖）
  references?: { label: string; org: string; file: string }[];             // 醫院衛教單張 PDF（藥師參考）
  videos?: { label: string; url: string; lang: string; source: string }[]; // 操作衛教影片
  pharmacist: {
    steps: string[];
    mistakes: string[];
    storage: string[];
    disposal: string[];
    redFlags: string[];
    teachBack: string[];
  };
  // 民眾衛教單：zh 必填；其他語言可缺（缺的語言不顯示在切換選單）
  handout: { zh: HandoutText } & Partial<Record<Exclude<HandoutLang, 'zh'>, HandoutText>>;
  brands: DosageBrand[];
  brandsCheckedAt: string;         // TFDA 查證日期，空字串＝尚未查證
  sources: { label: string; url: string }[];
}

export type HandoutLang = 'zh' | 'en' | 'vi' | 'id' | 'th' | 'tl';

export interface HandoutText {
  title: string;
  steps: string[];
  tips: string[];
  whenToAsk: string[];
  translation?: 'ai' | 'reviewed';  // 非中文：AI 翻譯／母語人士已校對
}

export interface DosageCategory {
  slug: string;
  title: string;
  desc: string;
  forms: DosageForm[];             // 空陣列＝準備中
}

// ===== API 回應格式 =====
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
