'use client';

import { useEffect, useState } from 'react';
import { Noto_Sans, Noto_Sans_Thai } from 'next/font/google';
import QRCode from 'qrcode';
import type { DosageForm, HandoutLang } from '@/types';
import { HANDOUT_UI } from '@/lib/dosageForms/i18n';

// 越南文需要 vietnamese 子集、泰文需要專用字型；中文沿用全站 Noto Sans TC
const notoSans = Noto_Sans({ subsets: ['latin', 'latin-ext', 'vietnamese'], weight: ['400', '700'], display: 'swap' });
const notoThai = Noto_Sans_Thai({ subsets: ['thai'], weight: ['400', '700'], display: 'swap' });

export function handoutUrl(slug: string, lang: HandoutLang) {
  return `${window.location.origin}/handout/${slug}?lang=${lang}`;
}

function HandoutQR({ url, label }: { url: string; label: string }) {
  const [svg, setSvg] = useState('');
  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' }).then(setSvg).catch(() => setSvg(''));
  }, [url]);
  if (!svg) return null;
  return (
    <div className="handout-qr-row flex items-center gap-3 mt-4">
      {/* SVG 由本機 qrcode 套件依網址產生，不含外部內容 */}
      <div className="handout-qr w-24 h-24 shrink-0" dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="text-sm">
        <p className="font-bold">{label}</p>
        <p className="text-xs text-[#4e7397] break-all">{url}</p>
      </div>
    </div>
  );
}

export default function Handout({ form, lang, showQr = true }: { form: DosageForm; lang: HandoutLang; showQr?: boolean }) {
  const h = form.handout[lang] ?? form.handout.zh;
  const ui = HANDOUT_UI[form.handout[lang] ? lang : 'zh'];
  const [url, setUrl] = useState('');
  useEffect(() => setUrl(handoutUrl(form.slug, lang)), [form.slug, lang]);

  const fontClass = lang === 'th' ? notoThai.className : lang === 'zh' ? '' : notoSans.className;

  return (
    <div lang={ui.htmlLang} className={`handout handout-${lang} ${fontClass} bg-white border border-[#e7edf3] rounded-xl p-6 md:p-8 max-w-[800px]`}>
      <div className="flex items-start justify-between gap-4 mb-4">
        <h2 className="text-2xl font-bold text-[#0e141b]">{h.title}</h2>
        {form.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={form.image} alt="" className="handout-img w-24 h-24 object-contain shrink-0" />
        )}
      </div>
      <h3 className="text-lg font-bold mb-2">{ui.steps}</h3>
      <ol className="list-decimal pl-6 space-y-2 text-lg leading-relaxed mb-5">
        {h.steps.map((s, i) => <li key={i}>{s}</li>)}
      </ol>
      <h3 className="text-lg font-bold mb-2">{ui.tips}</h3>
      <ul className="list-disc pl-6 space-y-2 text-lg leading-relaxed mb-5">
        {h.tips.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
      <div className="border-2 border-amber-400 rounded-lg p-4">
        <h3 className="text-lg font-bold mb-2">{ui.ask}</h3>
        <ul className="list-disc pl-6 space-y-1 text-lg">
          {h.whenToAsk.map((s, i) => <li key={i}>{s}</li>)}
        </ul>
      </div>
      {showQr && url && <HandoutQR url={url} label={ui.scan} />}
      <p className="text-xs text-[#4e7397] mt-3">
        {ui.disclaimer} {ui.machineTranslation} {ui.version} {form.version}
      </p>
    </div>
  );
}
