import type { DosageBrand, DosageForm } from '@/types';

// 品牌表只需要的欄位（避免把整個劑型內容塞進頁面）。放在 lib，伺服器頁面與客戶端元件都能用。
export interface BrandRow { brand: DosageBrand; formSlug: string; formTitle: string; checkedAt: string }

export const toRows = (f: DosageForm): BrandRow[] =>
  f.brands.map(brand => ({ brand, formSlug: f.slug, formTitle: f.title, checkedAt: f.brandsCheckedAt }));
