'use client';

import type { HandoutLang } from '@/types';
import { HANDOUT_UI } from '@/lib/dosageForms/i18n';

export default function LangSwitch({ langs, value, onChange }: { langs: HandoutLang[]; value: HandoutLang; onChange: (l: HandoutLang) => void }) {
  return (
    <div className="no-print flex flex-wrap gap-1.5">
      {langs.map(l => (
        <button
          key={l}
          onClick={() => onChange(l)}
          className={`px-3 py-1 rounded-full text-sm border ${value === l ? 'bg-primary text-white border-primary' : 'bg-white text-[#4e7397] border-[#e7edf3] hover:text-[#0e141b]'}`}
        >
          {HANDOUT_UI[l].name}
        </button>
      ))}
    </div>
  );
}
