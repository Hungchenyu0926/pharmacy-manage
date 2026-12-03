'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { DosageForm, HandoutLang } from '@/types';
import Handout from '@/components/Handout';
import LangSwitch from '@/components/LangSwitch';
import BrandTable from '@/components/BrandTable';
import MediaPanel from '@/components/MediaPanel';
import { toRows } from '@/lib/dosageForms/brandRows';
import { HANDOUT_LANGS, availableLangs } from '@/lib/dosageForms/i18n';

const TABS = [
  { key: 'pharmacist', label: '藥師重點' },
  { key: 'handout', label: '民眾衛教單' },
  { key: 'brands', label: '台灣上市品牌' },
  { key: 'media', label: '影片與單張' },
] as const;
type TabKey = (typeof TABS)[number]['key'];

function List({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <section className="card">
      <h2 className="font-bold text-[#0e141b] mb-3">{title}</h2>
      <Tag className={`${ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1.5 text-sm text-[#0e141b] leading-relaxed`}>
        {items.map((s, i) => <li key={i}>{s}</li>)}
      </Tag>
    </section>
  );
}

function TeachBack({ items }: { items: string[] }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  return (
    <section className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-[#0e141b]">Teach-back 檢核（民眾回示範時勾選）</h2>
        <span className="text-xs text-[#4e7397]">{done.filter(Boolean).length} / {items.length}</span>
      </div>
      <div className="space-y-2">
        {items.map((s, i) => (
          <label key={i} className="flex items-start gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              className="mt-1"
              checked={done[i]}
              onChange={() => setDone(d => d.map((v, j) => (j === i ? !v : v)))}
            />
            <span>{s}</span>
          </label>
        ))}
      </div>
    </section>
  );
}

function HandoutPanel({ form, lang, setLang }: { form: DosageForm; lang: HandoutLang; setLang: (l: HandoutLang) => void }) {
  const langs = availableLangs(form.handout);
  const t = form.handout[lang];
  return (
    <div className="space-y-3">
      <div className="no-print flex flex-wrap items-center gap-3">
        <button onClick={() => window.print()} className="btn-primary">列印／存成 PDF</button>
        <a href={`/handout/${form.slug}?lang=${lang}`} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline">
          開啟民眾版頁面 ↗
        </a>
      </div>
      <LangSwitch langs={langs} value={lang} onChange={setLang} />
      {lang !== 'zh' && t && (
        <p className="no-print text-xs text-amber-700">
          {t.translation === 'reviewed' ? '此語言已由母語人士校對。' : '此語言為 AI 翻譯，尚待母語人士校對；交給民眾前請留意。'}
        </p>
      )}
      <Handout form={form} lang={lang} />
    </div>
  );
}

function Brands({ form }: { form: DosageForm }) {
  if (!form.brandsCheckedAt) {
    return <div className="card text-sm text-[#4e7397]">品牌清單核對中，完成 TFDA 許可證查證後才會顯示。</div>;
  }
  return <BrandTable rows={toRows(form)} />;
}

export default function DosageFormView({ form }: { form: DosageForm }) {
  const [tab, setTab] = useState<TabKey>('pharmacist');
  const [lang, setLang] = useState<HandoutLang>('zh');
  const p = form.pharmacist;

  // 支援 ?tab=handout&lang=en 直接開啟指定語言的衛教單（方便分享連結與列印）
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get('tab');
    if (TABS.some(x => x.key === t)) setTab(t as TabKey);
    const l = q.get('lang') as HandoutLang | null;
    if (l && HANDOUT_LANGS.includes(l) && form.handout[l]) setLang(l);
  }, [form.handout]);

  return (
    <div className="space-y-5">
      <div className="no-print">
        <Link href="/dosage-forms" className="text-xs text-primary hover:underline">← 特殊劑型衛教</Link>
        <div className="flex items-center gap-2 mt-1">
          {form.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={form.image} alt={form.title} className="w-14 h-14 object-contain rounded-lg bg-white border border-[#e7edf3]" />
          )}
          <h1 className="text-2xl font-bold text-[#0e141b]">{form.title}</h1>
          <span className={`text-xs px-2 py-0.5 rounded-full ${form.status === 'reviewed' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
            {form.status === 'reviewed' ? '藥師已審核' : '草稿'}
          </span>
        </div>
        <p className="text-sm text-[#4e7397] mt-1">{form.summary}</p>
      </div>

      <div className="no-print flex gap-1 border-b border-[#e7edf3]">
        {TABS.filter(t => t.key !== 'media' || form.videos?.length || form.references?.length).map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${tab === t.key ? 'border-primary text-primary' : 'border-transparent text-[#4e7397] hover:text-[#0e141b]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'pharmacist' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <List title="使用步驟" items={p.steps} ordered />
          <List title="常見錯誤" items={p.mistakes} />
          <List title="保存與攜帶" items={p.storage} />
          <List title="針頭與廢棄物" items={p.disposal} />
          <List title="紅旗與轉介" items={p.redFlags} />
          <TeachBack items={p.teachBack} />
        </div>
      )}

      {tab === 'handout' && <HandoutPanel form={form} lang={lang} setLang={setLang} />}

      {tab === 'brands' && <Brands form={form} />}

      {tab === 'media' && <MediaPanel form={form} />}

      <footer className="no-print text-xs text-[#4e7397] border-t border-[#e7edf3] pt-4 space-y-1">
        <p className="font-medium">出處</p>
        <ul className="space-y-0.5">
          {form.sources.map(s => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{s.label} ↗</a>
            </li>
          ))}
        </ul>
        <p>內容版本 {form.version}｜狀態：{form.status === 'reviewed' ? '藥師已審核' : '草稿（尚待藥師審核）'}</p>
      </footer>
    </div>
  );
}
