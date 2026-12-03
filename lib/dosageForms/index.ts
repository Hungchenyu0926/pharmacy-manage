import type { DosageCategory, DosageForm } from '@/types';
import { otherFormVideos, otherFormRefs } from './inhalerMedia';
import { moreVideos, moreRefs } from './oralMedia';
import { insulinPen } from './insulin';
import { glp1MultiDosePen, glp1SingleDosePen } from './glp1';
import { inhalerForms } from './inhaler';
import { mucosalForms } from './mucosal';
import { oralForms } from './oral';
import { injectionForms } from './injection';
import { injectionForms2 } from './injection2';

// 衛教影片與醫院單張集中在 inhalerMedia.ts（第一、二批）與 oralMedia.ts（第三批與補充），這裡併入各劑型；同網址去重
const uniq = <T extends { url?: string; file?: string }>(xs: T[]) =>
  xs.filter((x, i) => xs.findIndex(y => (y.url ?? y.file) === (x.url ?? x.file)) === i);
const withVideos = (f: DosageForm): DosageForm => ({
  ...f,
  videos: uniq([...(f.videos ?? []), ...(otherFormVideos[f.slug] ?? []), ...(moreVideos[f.slug] ?? [])]),
  references: uniq([...(f.references ?? []), ...(otherFormRefs[f.slug] ?? []), ...(moreRefs[f.slug] ?? [])]),
});

// 六大類；forms 為空的類別在總覽頁顯示「準備中」
const categories: DosageCategory[] = [
  { slug: 'insulin', title: '胰島素筆', desc: '速效、長效、預混、複方', forms: [insulinPen] },
  { slug: 'glp1', title: 'GLP-1／GIP 筆針', desc: '每日或每週一次的腸泌素類注射筆', forms: [glp1MultiDosePen, glp1SingleDosePen] },
  { slug: 'inhaler', title: '吸入劑', desc: 'MDI、DPI、SMI、噴霧器、吸藥輔助艙（NEXThaler、Easyhaler 尚無專頁）', forms: inhalerForms },
  { slug: 'other-injection', title: '其他注射筆', desc: '生物製劑、抗凝血針、腎上腺素筆、骨鬆針、生長激素、排卵針、昇糖素急救針', forms: [...injectionForms, ...injectionForms2] },
  { slug: 'mucosal-topical', title: '黏膜／外用', desc: '眼藥水、眼藥膏、鼻噴劑、點耳劑、經皮貼片、止痛貼布、舌下錠', forms: mucosalForms },
  { slug: 'special-oral', title: '特殊口服與其他', desc: '肛門栓劑、陰道劑型、藥水量取、藥粉泡製、緩釋／腸溶、口溶錠、口內膏、空腹服法', forms: oralForms },
];

export const dosageCategories: DosageCategory[] = categories.map(c => ({ ...c, forms: c.forms.map(withVideos) }));

export const allDosageForms = dosageCategories.flatMap(c => c.forms);

export function getDosageForm(slug: string) {
  return allDosageForms.find(f => f.slug === slug);
}
