import type { DosageBrand } from '@/types';

// 吸入劑藥理分類簡寫：依成分自動判斷（不手動逐筆填，避免漏改）。
const CLASS_RULES: [string, RegExp][] = [
  ['ICS', /budesonide|ciclesonide|fluticasone|beclometasone|beclomethasone|mometasone/i],
  ['LABA', /formoterol|salmeterol|vilanterol|indacaterol|olodaterol/i],
  ['LAMA', /tiotropium|umeclidinium|glycopyrronium/i],
  ['SABA', /salbutamol|fenoterol|terbutaline/i],
  ['SAMA', /ipratropium/i],
  ['PAH', /iloprost/i],
  ['MUC', /mesna/i],
];

export function inhalerClass(ingredient: string): string {
  return CLASS_RULES.filter(([, re]) => re.test(ingredient)).map(([c]) => c).join('+');
}

export const CLASS_LEGEND: [string, string][] = [
  ['SABA', '短效乙二型交感神經刺激劑（多為急救／緩解用）'],
  ['SAMA', '短效抗膽鹼藥物'],
  ['LABA', '長效乙二型交感神經刺激劑（indacaterol、olodaterol、vilanterol 為每日一次的超長效）'],
  ['LAMA', '長效抗膽鹼藥物'],
  ['ICS', '吸入型類固醇（用完需漱口）'],
  ['PAH', '肺動脈高血壓用藥（iloprost，需專用霧化器）'],
  ['MUC', '化痰劑（黏液溶解）'],
];

// 產品照片與一般用法：取自使用者提供並已授權的《台灣目前常用吸入藥物及吸入器圖鑑》。
// photo 依品牌系列對應；usage 只套用在圖鑑列出的那個劑量（usageRe）。
// 圖鑑中許可證已註銷或過期而未使用：Seebri Breezhaler、Pulmicort Turbuhaler、Flutiform。
const ATLAS: { re: RegExp; photo: string; usage?: string; usageRe?: RegExp }[] = [
  { re: /Ventolin/, photo: 'ventolin-mdi', usage: '需要時吸入一劑' },
  { re: /Berotec/, photo: 'berotec-mdi', usage: '需要時吸入一劑' },
  { re: /Berodual/, photo: 'berodual', usage: '需要時吸入一劑，或每 6–8 小時吸入一劑' },
  { re: /Onbrez/, photo: 'onbrez-breezhaler', usage: '每日吸入一劑' },
  { re: /Striverdi/, photo: 'striverdi-respimat', usage: '每日一次，每次 2 噴' },
  { re: /Incruse/, photo: 'incruse-ellipta', usage: '每日吸入一劑' },
  { re: /Spiriva Respimat/, photo: 'spiriva-respimat', usage: '每日一次，每次 2 噴' },
  { re: /Foster \d/, photo: 'foster-mdi', usage: '每 12 小時吸入 1–2 劑', usageRe: /100\/6/ },
  { re: /Relvar/, photo: 'relvar-ellipta', usage: '每日吸入一劑', usageRe: /92\/22/ },
  { re: /Seretide .*Accuhaler/, photo: 'seretide-accuhaler', usage: '每 12 小時吸入 1 劑' },
  { re: /Seretide Evohaler/, photo: 'seretide-evohaler-mdi', usage: '每 12 小時吸入 1–2 劑' },
  { re: /Symbicort Turbuhaler/, photo: 'symbicort-turbuhaler', usage: '每 12 小時吸入 1–2 劑', usageRe: /160\/4\.5/ },
  { re: /Symbicort Rapihaler/, photo: 'symbicort-rapihaler-mdi', usage: '每 12 小時吸入 1–2 劑', usageRe: /160\/4\.5/ },
  { re: /Anoro/, photo: 'anoro-ellipta', usage: '每日吸入一劑' },
  { re: /Spiolto/, photo: 'spiolto-respimat', usage: '每日一次，每次 2 噴' },
  { re: /Ultibro/, photo: 'ultibro-breezhaler', usage: '每日吸入一劑' },
  { re: /Alvesco/, photo: 'alvesco-mdi', usage: '每日吸入 1 劑', usageRe: /160/ },
  { re: /Duasma/, photo: 'duasma-mdi', usage: '每 12 小時吸入 1–2 劑' },
  { re: /Flixotide Evohaler/, photo: 'flixotide-evohaler-mdi', usage: '每 12 小時吸入 1–2 劑' },
];

export const ATLAS_CREDIT =
  '產品照片與「圖鑑用法」取自《台灣目前常用吸入藥物及吸入器圖鑑》（氣喘與慢性阻塞性肺病吸入治療：第一次使用吸入器就上手），已取得授權。照片可能為舊版包裝；實際用法以仿單與醫囑為準。';

export interface BrandExtra { photo?: string; usage?: string; cls?: string }

export function brandExtra(b: DosageBrand, isInhaler: boolean): BrandExtra {
  if (!isInhaler) return {};
  const a = ATLAS.find(x => x.re.test(b.brand));
  return {
    cls: inhalerClass(b.ingredient),
    photo: a ? `/dosage-forms/products/${a.photo}.webp` : undefined,
    usage: a?.usage && (!a.usageRe || a.usageRe.test(b.brand)) ? a.usage : undefined,
  };
}
