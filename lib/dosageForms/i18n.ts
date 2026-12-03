import type { HandoutLang } from '@/types';

export const HANDOUT_LANGS: HandoutLang[] = ['zh', 'en', 'vi', 'id', 'th', 'tl'];

// 衛教單介面文字（標題、免責、按鈕）。非中文為 AI 翻譯，待母語人士校對。
export const HANDOUT_UI: Record<HandoutLang, {
  name: string; htmlLang: string;
  steps: string; tips: string; ask: string;
  disclaimer: string; machineTranslation: string;
  scan: string; print: string; version: string;
}> = {
  zh: {
    name: '繁體中文', htmlLang: 'zh-TW',
    steps: '使用步驟', tips: '記得這些事', ask: '有這些狀況，請回來問藥師或醫師',
    disclaimer: '本衛教單僅供一般說明，實際用法以醫師處方與藥品仿單為準。',
    machineTranslation: '',
    scan: '掃描帶走這張衛教單', print: '列印／存成 PDF', version: '版本',
  },
  en: {
    name: 'English', htmlLang: 'en',
    steps: 'How to use', tips: 'Remember', ask: 'Come back and ask a pharmacist or doctor if',
    disclaimer: 'This handout is general information only. Follow your doctor’s prescription and the package insert.',
    machineTranslation: 'This is a machine translation. If anything is unclear, please ask your pharmacist.',
    scan: 'Scan to keep this handout on your phone', print: 'Print / Save as PDF', version: 'Version',
  },
  vi: {
    name: 'Tiếng Việt', htmlLang: 'vi',
    steps: 'Cách sử dụng', tips: 'Những điều cần nhớ', ask: 'Hãy hỏi lại dược sĩ hoặc bác sĩ nếu',
    disclaimer: 'Tờ hướng dẫn này chỉ là thông tin chung. Hãy làm theo đơn của bác sĩ và tờ hướng dẫn sử dụng thuốc.',
    machineTranslation: 'Đây là bản dịch máy. Nếu có điều gì chưa rõ, vui lòng hỏi dược sĩ.',
    scan: 'Quét mã để lưu tờ hướng dẫn này trên điện thoại', print: 'In / Lưu thành PDF', version: 'Phiên bản',
  },
  id: {
    name: 'Bahasa Indonesia', htmlLang: 'id',
    steps: 'Cara menggunakan', tips: 'Hal yang perlu diingat', ask: 'Kembali dan tanyakan ke apoteker atau dokter jika',
    disclaimer: 'Lembar edukasi ini hanya informasi umum. Ikuti resep dokter dan brosur obat.',
    machineTranslation: 'Ini adalah terjemahan mesin. Jika ada yang kurang jelas, tanyakan kepada apoteker.',
    scan: 'Pindai untuk menyimpan lembar ini di ponsel', print: 'Cetak / Simpan sebagai PDF', version: 'Versi',
  },
  th: {
    name: 'ภาษาไทย', htmlLang: 'th',
    steps: 'วิธีใช้', tips: 'สิ่งที่ควรจำ', ask: 'กลับมาปรึกษาเภสัชกรหรือแพทย์ หากมีอาการต่อไปนี้',
    disclaimer: 'เอกสารนี้เป็นข้อมูลทั่วไปเท่านั้น โปรดใช้ยาตามที่แพทย์สั่งและเอกสารกำกับยา',
    machineTranslation: 'เอกสารนี้แปลด้วยเครื่อง หากไม่แน่ใจ โปรดสอบถามเภสัชกร',
    scan: 'สแกนเพื่อเก็บเอกสารนี้ไว้ในโทรศัพท์', print: 'พิมพ์ / บันทึกเป็น PDF', version: 'ฉบับ',
  },
  tl: {
    name: 'Filipino', htmlLang: 'fil',
    steps: 'Paano gamitin', tips: 'Tandaan', ask: 'Bumalik at magtanong sa parmasyutiko o doktor kung',
    disclaimer: 'Pangkalahatang impormasyon lamang ang handout na ito. Sundin ang reseta ng doktor at ang leaflet ng gamot.',
    machineTranslation: 'Ito ay pagsasalin ng makina. Kung may hindi malinaw, magtanong sa inyong parmasyutiko.',
    scan: 'I-scan para itago ang handout na ito sa inyong telepono', print: 'I-print / I-save bilang PDF', version: 'Bersyon',
  },
};

export function availableLangs(handout: Partial<Record<HandoutLang, unknown>>): HandoutLang[] {
  return HANDOUT_LANGS.filter(l => handout[l]);
}
