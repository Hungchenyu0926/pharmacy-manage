import Link from 'next/link';
import { dosageCategories } from '@/lib/dosageForms';

const statusBadge = (s: 'draft' | 'reviewed') =>
  s === 'reviewed'
    ? <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800 shrink-0">藥師已審核</span>
    : <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 shrink-0">草稿</span>;

export default function DosageFormsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0e141b]">特殊劑型衛教</h1>
        <p className="text-sm text-[#4e7397] mt-1">藥師衛教重點、多語民眾衛教單（含 QR code）與台灣上市品牌</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {dosageCategories.map(c => (
          <div key={c.slug} className={`card ${c.forms.length ? '' : 'opacity-60'}`}>
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-bold text-[#0e141b]">{c.title}</h2>
              {!c.forms.length && <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">準備中</span>}
            </div>
            <p className="text-sm text-[#4e7397] mb-2">{c.desc}</p>
            {c.forms.length > 0 && (
              <Link href={`/dosage-forms/category/${c.slug}`} className="inline-block text-xs font-medium text-primary border border-primary rounded-full px-2.5 py-0.5 mb-2 hover:bg-primary-light">
                綜合藥品表（{c.forms.reduce((n, f) => n + f.brands.length, 0)} 項）
              </Link>
            )}
            {c.forms.length > 0 && (
              <ul className="space-y-1">
                {c.forms.map(f => (
                  <li key={f.slug}>
                    <Link href={`/dosage-forms/${f.slug}`} className="flex items-center justify-between gap-2 text-sm text-primary hover:underline">
                      <span className="flex items-center gap-2">
                        {f.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={f.image} alt="" className="w-8 h-8 object-contain shrink-0" />
                        )}
                        {f.title}
                      </span>
                      {statusBadge(f.status)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
