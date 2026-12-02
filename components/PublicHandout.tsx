'use client';

import { useEffect, useState } from 'react';
import type { DosageForm, HandoutLang } from '@/types';
import Handout from '@/components/Handout';
import LangSwitch from '@/components/LangSwitch';
import { VideoList } from '@/components/MediaPanel';
import { HANDOUT_LANGS, HANDOUT_UI, availableLangs } from '@/lib/dosageForms/i18n';

export default function PublicHandout({ form }: { form: DosageForm }) {
  const [lang, setLang] = useState<HandoutLang>('zh');

  useEffect(() => {
    const l = new URLSearchParams(window.location.search).get('lang') as HandoutLang | null;
    if (l && HANDOUT_LANGS.includes(l) && form.handout[l]) setLang(l);
  }, [form.handout]);

  // 切換語言時同步更新網址，民眾分享出去的連結會保留語言
  const change = (l: HandoutLang) => {
    setLang(l);
    window.history.replaceState(null, '', `?lang=${l}`);
  };

  return (
    <main className="min-h-screen bg-[#f6f7f8] p-4 md:p-8 print:min-h-0 print:p-0 print:bg-white">
      <div className="max-w-[800px] mx-auto space-y-3">
        <LangSwitch langs={availableLangs(form.handout)} value={lang} onChange={change} />
        <Handout form={form} lang={lang} showQr={false} />
        <div className="no-print">
          <VideoList videos={form.videos ?? []} title="看影片學操作 ▶" />
        </div>
        <button onClick={() => window.print()} className="btn-secondary no-print">{HANDOUT_UI[lang].print}</button>
      </div>
    </main>
  );
}
