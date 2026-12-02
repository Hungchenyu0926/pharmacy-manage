'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { BrandRow } from '@/lib/dosageForms/brandRows';
import { brandExtra, ATLAS_CREDIT, CLASS_LEGEND } from '@/lib/dosageForms/inhalerAtlas';

const SEARCH_FROM = 30; // 超過這個筆數才顯示搜尋框

// 品牌表：劑型頁與類別綜合大表共用。吸入劑多出「簡寫」「照片」「圖鑑用法」。
export default function BrandTable({ rows, showForm = false, notes = true }: { rows: BrandRow[]; showForm?: boolean; notes?: boolean }) {
  const [q, setQ] = useState('');
  const data = useMemo(
    () => rows.map(r => ({ ...r, x: brandExtra(r.brand, r.formSlug.startsWith('inhaler-')) })),
    [rows],
  );
  const shown = useMemo(() => {
    const k = q.trim().toLowerCase();
    if (!k) return data;
    return data.filter(r => `${r.brand.brand} ${r.brand.ingredient} ${r.brand.device} ${r.brand.licenseNo}`.toLowerCase().includes(k));
  }, [data, q]);

  const hasCls = data.some(r => r.x.cls);
  const hasPhoto = data.some(r => r.x.photo);
  const hasUsage = data.some(r => r.x.usage);
  const checked = Array.from(new Set(rows.map(r => r.checkedAt).filter(Boolean)));

  return (
    <section className="card overflow-x-auto">
      {rows.length > SEARCH_FROM && (
        <div className="flex items-center gap-3 mb-3 no-print">
          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="搜尋品名、成分、許可證字號…"
            className="w-full max-w-sm border border-[#e7edf3] rounded-lg px-3 py-1.5 text-sm"
          />
          <span className="text-xs text-[#4e7397] whitespace-nowrap">{shown.length} / {rows.length} 項</span>
        </div>
      )}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-[#4e7397] border-b border-[#e7edf3]">
            {hasPhoto && <th className="py-2 pr-3">照片</th>}
            <th className="py-2 pr-3">品名</th>
            {hasCls && <th className="py-2 pr-3">簡寫</th>}
            <th className="py-2 pr-3">成分</th>
            <th className="py-2 pr-3">裝置</th>
            {showForm && <th className="py-2 pr-3">劑型頁</th>}
            {hasUsage && <th className="py-2 pr-3">圖鑑用法</th>}
            <th className="py-2">許可證字號</th>
          </tr>
        </thead>
        <tbody>
          {shown.map(({ brand: b, formSlug, formTitle, x }) => (
            <tr key={b.licenseNo} className="border-b border-[#e7edf3] last:border-0 align-top">
              {hasPhoto && (
                <td className="py-2 pr-3">
                  {x.photo && (
                    <a href={x.photo} target="_blank" rel="noopener noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={x.photo} alt={b.brand} loading="lazy" className="w-16 h-12 object-contain rounded bg-[#f6f7f8]" />
                    </a>
                  )}
                </td>
              )}
              <td className="py-2 pr-3 font-medium min-w-[11rem]">{b.brand}</td>
              {hasCls && (
                <td className="py-2 pr-3 whitespace-nowrap">
                  {x.cls && <span className="text-xs px-1.5 py-0.5 rounded bg-primary-light text-primary font-medium">{x.cls}</span>}
                </td>
              )}
              <td className="py-2 pr-3">{b.ingredient}</td>
              <td className="py-2 pr-3 min-w-[7rem]">{b.device}</td>
              {showForm && (
                <td className="py-2 pr-3 text-xs min-w-[8rem]">
                  <Link href={`/dosage-forms/${formSlug}`} className="text-primary hover:underline">{formTitle}</Link>
                </td>
              )}
              {hasUsage && <td className="py-2 pr-3 min-w-[8rem]">{x.usage ?? ''}</td>}
              <td className="py-2 whitespace-nowrap">{b.licenseNo}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {shown.length === 0 && <p className="text-sm text-[#4e7397] py-4 text-center">找不到符合的品項</p>}
      {notes && <BrandNotes checked={checked} cls={hasCls} atlas={hasPhoto || hasUsage} />}
    </section>
  );
}

// 表格下方說明（簡寫、許可證來源、圖鑑出處）；分組大表只在最下方顯示一次
export function BrandNotes({ checked, cls, atlas }: { checked: string[]; cls: boolean; atlas: boolean }) {
  return (
    <div className="text-xs text-[#4e7397] mt-3 space-y-1">
      {cls && <p>簡寫：{CLASS_LEGEND.map(([k, v]) => `${k}＝${v}`).join('；')}。</p>}
      <p>
        許可證資料來源：食藥署藥品許可證開放資料，查證日期 {checked.join('、') || '—'}；僅列有效許可證。有許可證不代表健保給付或目前有貨，請以藥局進貨為準。
      </p>
      {atlas && <p>{ATLAS_CREDIT}</p>}
    </div>
  );
}
