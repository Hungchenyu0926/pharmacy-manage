import type { DosageForm } from '@/types';

// 操作影片清單：藥師頁與民眾頁共用
export function VideoList({ videos, title = '操作衛教影片' }: { videos: NonNullable<DosageForm['videos']>; title?: string }) {
  if (!videos.length) return null;
  return (
    <section className="card">
      <h2 className="font-bold text-[#0e141b] mb-3">{title}</h2>
      <ul className="space-y-2">
        {videos.map(v => (
          <li key={v.url} className="flex items-start gap-2 text-sm">
            <span className="text-xs px-1.5 py-0.5 rounded bg-primary-light text-primary shrink-0 mt-0.5">{v.lang}</span>
            <span>
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">{v.label} ↗</a>
              <span className="text-xs text-[#4e7397]">　{v.source}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// 藥師頁「影片與單張」分頁：醫院衛教單張（PDF）＋影片
export default function MediaPanel({ form }: { form: DosageForm }) {
  const refs = form.references ?? [];
  return (
    <div className="space-y-4">
      <section className="card">
        <h2 className="font-bold text-[#0e141b] mb-3">醫院衛教單張（PDF）</h2>
        {refs.length ? (
          <ul className="space-y-2">
            {refs.map(r => (
              <li key={r.file} className="text-sm">
                <a href={r.file} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">{r.label} ↗</a>
                <span className="text-xs text-[#4e7397]">　{r.org}{r.file.startsWith('http') ? '（院方網站）' : ''}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-[#4e7397]">目前沒有對應的醫院衛教單張。</p>
        )}
        <p className="text-xs text-[#4e7397] mt-3">各院單張供藥師衛教參考，內容與版本以原單位為準；交給民眾請使用本站「民眾衛教單」。</p>
      </section>
      <VideoList videos={form.videos ?? []} />
    </div>
  );
}
