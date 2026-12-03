import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dosageCategories } from '@/lib/dosageForms';
import { inhalerClass } from '@/lib/dosageForms/inhalerAtlas';
import { COMBINED_MANUAL } from '@/lib/dosageForms/inhalerMedia';
import BrandTable, { BrandNotes } from '@/components/BrandTable';
import { toRows } from '@/lib/dosageForms/brandRows';

// 吸入劑依成分組合分組的順序與說明（未列在這裡的組合會排在最後）
const INHALER_GROUPS: [string, string][] = [
  ['SABA', '短效乙二型交感神經刺激劑（緩解）'],
  ['SAMA', '短效抗膽鹼藥物'],
  ['SABA+SAMA', '短效雙支氣管擴張劑'],
  ['ICS', '吸入型類固醇'],
  ['LABA', '長效乙二型交感神經刺激劑'],
  ['LAMA', '長效抗膽鹼藥物'],
  ['ICS+LABA', '吸入型類固醇＋長效乙二型交感神經刺激劑'],
  ['LABA+LAMA', '雙長效支氣管擴張劑'],
  ['ICS+LABA+LAMA', '三合一（類固醇＋雙長效支氣管擴張劑）'],
];

// 類別綜合藥品大表：把該類別所有劑型頁的品牌合成一張表；吸入劑依成分組合分組
export function generateStaticParams() {
  return dosageCategories.filter(c => c.forms.length).map(c => ({ cat: c.slug }));
}

export default function CategoryTablePage({ params }: { params: { cat: string } }) {
  const c = dosageCategories.find(x => x.slug === params.cat);
  if (!c || !c.forms.length) notFound();
  const rows = c.forms.flatMap(toRows);
  const checked = Array.from(new Set(c.forms.map(f => f.brandsCheckedAt).filter(Boolean)));
  const isInhaler = c.slug === 'inhaler';

  const groups = isInhaler
    ? (() => {
        const by = new Map<string, typeof rows>();
        for (const r of rows) {
          const k = inhalerClass(r.brand.ingredient);
          by.set(k, [...(by.get(k) ?? []), r]);
        }
        const order = INHALER_GROUPS.map(([k]) => k);
        return Array.from(by.entries())
          .sort(([a], [b]) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99))
          .map(([k, rs]) => ({ key: k, label: INHALER_GROUPS.find(([g]) => g === k)?.[1] ?? '', rows: rs }));
      })()
    : [];

  return (
    <div className="space-y-5">
      <div>
        <Link href="/dosage-forms" className="text-xs text-primary hover:underline">← 特殊劑型衛教</Link>
        <h1 className="text-2xl font-bold text-[#0e141b] mt-1">{c.title}｜綜合藥品表</h1>
        <p className="text-sm text-[#4e7397] mt-1">共 {rows.length} 項、{c.forms.length} 種裝置；點「劑型頁」看操作衛教與民眾衛教單。</p>
      </div>

      {isInhaler ? (
        <>
          <p className="text-sm">
            醫院衛教手冊：
            <a href={COMBINED_MANUAL.file} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{COMBINED_MANUAL.label} ↗</a>
            <span className="text-xs text-[#4e7397]">　各裝置的單張與影片在各劑型頁「影片與單張」</span>
          </p>
          <nav className="flex flex-wrap gap-1.5">
            {groups.map(g => (
              <a key={g.key} href={`#${g.key}`} className="text-xs px-2.5 py-1 rounded-full border border-[#e7edf3] bg-white text-[#4e7397] hover:text-primary hover:border-primary">
                {g.key}（{g.rows.length}）
              </a>
            ))}
          </nav>
          {groups.map(g => (
            <section key={g.key} id={g.key} className="space-y-2 scroll-mt-20">
              <h2 className="font-bold text-[#0e141b]">
                <span className="text-primary">{g.key}</span>　{g.label}
                <span className="text-sm font-normal text-[#4e7397]">（{g.rows.length} 項）</span>
              </h2>
              <BrandTable rows={g.rows} showForm notes={false} />
            </section>
          ))}
          <BrandNotes checked={checked} cls atlas />
        </>
      ) : (
        <BrandTable rows={rows} showForm />
      )}
    </div>
  );
}
