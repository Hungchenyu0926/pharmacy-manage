import type { DosageForm } from '@/types';

// 吸入器的醫院衛教單張（使用者提供的 PDF，放在 public/dosage-forms/handouts/）與操作影片。
// 影片排序：台灣醫院中文（新北市立聯合醫院藥劑科、衛福部胸腔病院）→ 新加坡藥學會中文 → 英國英文備用。
// 每支影片都以 YouTube 標題確認過內容與語言。
// 綜合手冊（22 頁，醫院藥劑部 2019）依裝置拆成各自的頁數，完整版另放在吸入劑綜合藥品表。

const H = '/dosage-forms/handouts/';
const COMBINED = '綜合吸入劑用藥指導衛教手冊（醫院藥劑部，2019）';
export const NTCH = '新北市立聯合醫院藥劑科';
const CHEST = '衛福部胸腔病院';
const PSS = '新加坡藥學會（PSS）';
const UK = 'Asthma + Lung UK';
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const TMUH = '臺北醫學大學附設醫院藥劑部';
const TPECH = '臺北市立聯合醫院藥劑科';

type Media = Pick<DosageForm, 'references' | 'videos'>;

export const inhalerMedia: Record<string, Media> = {
  'inhaler-mdi': {
    references: [
      { label: '定量噴霧吸入劑（MDI）正確使用須知', org: '臺北榮民總醫院新竹分院藥劑科', file: `${H}vhct-mdi.pdf` },
      { label: `Evohaler／Rapihaler 章節（${COMBINED}）`, org: '綜合手冊', file: `${H}combined-mdi.pdf` },
    ],
    videos: [
      { label: '定量噴霧吸入劑：使肺泰 Seretide Evohaler', url: yt('lvDjNVyNx_Q'), lang: '中文', source: NTCH },
      { label: '定量噴霧吸入劑：備勞喘 Berotec N、備喘全 Berodual N', url: yt('3oVJMaGRABI'), lang: '中文', source: NTCH },
      { label: '肺舒坦 Foster MDI 使用方式', url: yt('i5N63IqILGI'), lang: '中文', source: NTCH },
      { label: '定量噴霧吸入劑：喘寶 Trimbow', url: yt('2Rz4-xQHDvY'), lang: '中文', source: NTCH },
      { label: '必肺暢 Breztri Aerosphere 操作簡介', url: yt('uchL8ia5K7Y'), lang: '中文', source: CHEST },
      { label: '如何使用定量吸入器', url: 'https://youtu.be/6sNTEO68HSs', lang: '中文', source: PSS },
      { label: '定量吸入器＋大容量吸藥輔助艙 7 步驟', url: 'https://www.ipcrg.org/resources/search-resources/7-steps-to-using-a-metered-dose-inhaler-and-large-volume-spacer-1-min-14', lang: '中文', source: 'IPCRG' },
    ],
  },
  'inhaler-turbuhaler': {
    references: [
      { label: 'Budesonide/Formoterol（吸必擴）都保吸入製劑衛教單張', org: '恩主公醫院', file: `${H}enchu-symbicort-turbuhaler.pdf` },
      { label: `Turbuhaler 章節（${COMBINED}）`, org: '綜合手冊', file: `${H}combined-turbuhaler.pdf` },
    ],
    videos: [
      { label: '吸必擴都保 Symbicort Turbuhaler 用藥指導', url: yt('U5lUashF3ZU'), lang: '中文', source: NTCH },
      { label: '如何使用 Turbuhaler', url: 'https://youtu.be/lpPqqRcDdTs', lang: '中文', source: PSS },
      { label: 'How to use a Turbohaler inhaler', url: 'https://www.asthmaandlung.org.uk/living-with/inhaler-videos/turbohaler', lang: '英文', source: UK },
    ],
  },
  'inhaler-ellipta': {
    references: [
      { label: '易利達乾粉吸入劑（潤娃 Relvar／肺樂喜 Trelegy）正確使用須知', org: '臺北榮民總醫院新竹分院藥劑科', file: `${H}vhct-ellipta-relvar-trelegy.pdf` },
      { label: `Ellipta 章節（${COMBINED}）`, org: '綜合手冊', file: `${H}combined-ellipta.pdf` },
    ],
    videos: [
      { label: 'Anoro Ellipta 吸入劑用藥指導', url: yt('ncVemyRyonA'), lang: '中文', source: NTCH },
      { label: '如何使用 Ellipta', url: 'https://youtu.be/cz2xh5LLv0A', lang: '中文', source: PSS },
      { label: 'How to use an Ellipta inhaler', url: 'https://www.asthmaandlung.org.uk/living-with/inhaler-videos/ellipta', lang: '英文', source: UK },
    ],
  },
  'inhaler-accuhaler': {
    references: [
      { label: 'Accuhaler 胖胖魚吸入器指導單張', org: '衛生福利部旗山醫院藥劑科', file: `${H}chishan-accuhaler.pdf` },
      { label: `Accuhaler 章節（${COMBINED}）`, org: '綜合手冊', file: `${H}combined-accuhaler.pdf` },
    ],
    videos: [
      { label: 'Seretide 250 Accuhaler 吸入劑用藥指導', url: yt('tuQPqGWyaA0'), lang: '中文', source: NTCH },
      { label: 'Seretide Accuhaler 胖胖魚吸入器使用步驟介紹', url: yt('aiHeL8dwzv4'), lang: '中文', source: CHEST },
      { label: '如何使用 Accuhaler', url: 'https://youtu.be/tforgsquZ1E', lang: '中文', source: PSS },
      { label: 'How to use an Accuhaler inhaler', url: 'https://www.asthmaandlung.org.uk/living-with/inhaler-videos/accuhaler', lang: '英文', source: UK },
    ],
  },
  'inhaler-capsule': {
    references: [
      { label: 'Breezhaler 吸入器指導單張', org: '衛生福利部旗山醫院藥劑科', file: `${H}chishan-breezhaler.pdf` },
      { label: `Breezhaler 章節（${COMBINED}）`, org: '綜合手冊', file: `${H}combined-breezhaler.pdf` },
    ],
    videos: [
      { label: 'Onbrez 昂舒吸入膠囊用藥指導', url: yt('i2l8eWl2kr8'), lang: '中文', source: NTCH },
      { label: '如何使用 Breezhaler', url: 'https://youtu.be/caE74BydJmM', lang: '中文', source: PSS },
      { label: 'How to use a Breezhaler inhaler', url: 'https://asthmaandlung.org.uk/living-with/inhaler-videos/breezhaler', lang: '英文', source: UK },
    ],
  },
  'inhaler-respimat': {
    references: [
      { label: 'Respimat 舒沛噴吸入器指導單張', org: '衛生福利部旗山醫院藥劑科', file: `${H}chishan-respimat.pdf` },
      { label: `Respimat 章節（${COMBINED}）`, org: '綜合手冊', file: `${H}combined-respimat.pdf` },
    ],
    videos: [
      { label: '舒沛噴 Respimat 使用方式與注意事項（適倍樂 Spiolto）', url: yt('geBZoKhsFxs'), lang: '中文', source: NTCH },
      { label: 'Spiriva 適喘樂 Respimat 吸入劑用藥指導', url: yt('Y5yT7jKVh7c'), lang: '中文', source: NTCH },
      { label: '如何使用 Respimat', url: 'https://youtu.be/SefxszKlLVM', lang: '中文', source: PSS },
      { label: 'How to use a Respimat inhaler', url: 'https://www.asthmaandlung.org.uk/living-with/inhaler-videos/respimat', lang: '英文', source: UK },
    ],
  },
  'inhaler-nebulizer': {
    // 使用者提供的單張與綜合手冊都沒有噴霧器章節 → 改連醫院公開單張（外部連結）
    references: [
      { label: '胸腔物理治療的居家照顧（含噴霧治療步驟）', org: TMUH, file: 'https://www.tmuh.org.tw/UploadFile/HE/O033.pdf' },
      { label: '支氣管擴張及化痰藥物噴霧治療護理指導', org: '臺大醫院健康電子報', file: 'https://epaper.ntuh.gov.tw/health/201709/pdf/%E6%94%AF%E6%B0%A3%E7%AE%A1%E6%93%B4%E5%BC%B5%E5%8F%8A%E5%8C%96%E7%97%B0%E8%97%A5%E7%89%A9%E5%99%B4%E9%9C%A7%E6%B2%BB%E7%99%82%E8%AD%B7%E7%90%86%E6%8C%87%E5%B0%8E.pdf' },
    ],
    videos: [
      { label: '接受噴霧治療病童之照護', url: 'https://ihealth.vghtpe.gov.tw/media/980', lang: '中文', source: '臺北榮民總醫院護理部' },
    ],
  },
};

// 非吸入劑的中文衛教影片（新北市立聯合醫院藥劑科頻道，逐支以 YouTube 標題確認）
export const otherFormVideos: Record<string, NonNullable<DosageForm['videos']>> = {
  'insulin-pen': [{ label: '胰島素筆針施打方式與注意事項', url: yt('WaYSEGQZdwQ'), lang: '中文', source: NTCH }],
  'glp1-multidose-pen': [{ label: '猛健樂 Mounjaro 注射筆針使用方式說明', url: yt('o21pZwKnhO8'), lang: '中文', source: NTCH }],
  'glp1-single-dose-pen': [{ label: 'Trulicity 易週糖注射劑用藥指導', url: yt('vyVIv2q_lXY'), lang: '中文', source: NTCH }],
  'eye-drops': [{ label: '眼藥水及眼藥膏正確使用方式', url: yt('qSRxX3BSyCQ'), lang: '中文', source: NTCH }],
  'eye-ointment': [{ label: '眼藥水及眼藥膏正確使用方式', url: yt('qSRxX3BSyCQ'), lang: '中文', source: NTCH }],
  'nasal-spray': [{ label: '艾敏釋、噴立停、適鼻能 鼻噴劑用藥指導', url: yt('yjva8KDDDQE'), lang: '中文', source: NTCH }],
  'ear-drops': [{ label: '各式耳滴劑使用方式', url: yt('WKhYJ_e5kEA'), lang: '中文', source: NTCH }],
  'sublingual': [{ label: 'Nitrostat 耐絞寧舌下錠（救心）用藥指導', url: yt('5GRkMAb8fGc'), lang: '中文', source: NTCH }],
  'reconstitute': [{ label: '日舒 Zithromax 懸液劑的泡製方式與注意事項', url: yt('FIphQHoGyFs'), lang: '中文', source: NTCH }],
  'oral-paste': [{ label: '口內膏的使用方式與注意事項', url: yt('KrhX99VBVYs'), lang: '中文', source: NTCH }],
  'transdermal-patch': [{ label: '戒菸藥品使用方式與注意事項', url: yt('Y5f0X_s4fw4'), lang: '中文', source: NTCH }],
};

// 非吸入劑的醫院公開衛教單張：直接連到醫院原網址（不轉存），每份都已下載核對內容與劑型相符。
// 找不到可驗證來源而未列：局部止痛貼片（國軍高雄總醫院 lidocaine 貼片單張網站擋自動讀取，無法核對）。
const TMUH_DIR = 'https://www.tmuh.org.tw/UploadFile/files/%E8%97%A5%E5%8A%91%E9%83%A8/%E7%94%A8%E8%97%A5%E8%AB%AE%E8%A9%A2%E4%B8%AD%E5%BF%83-%E8%A1%9B%E6%95%99%E5%96%AE%E5%BC%B5/';
const TPE = 'https://www-ws.gov.taipei/001/Upload/446/relfile/22055/';
export const otherFormRefs: Record<string, NonNullable<DosageForm['references']>> = {
  'insulin-pen': [
    { label: '胰島素注射筆（FlexPen／SoloStar／KwikPen）藥品使用指導單張', org: TMUH, file: `${TMUH_DIR}9030-%E8%83%B0%E5%B3%B6%E7%B4%A0%E6%B3%A8%E5%B0%84%E7%AD%86(Flexpen%2CSolostar%2CKwikpen).pdf` },
    { label: '胰島素注射筆 FlexTouch（諾胰保 Tresiba／諾胰德 Ryzodeg）', org: TMUH, file: `${TMUH_DIR}202211/%E5%A4%96%E7%94%A8%E9%87%9D%E5%8A%91/9029-Tresiba%E8%AB%BE%E8%83%B0%E4%BF%9D%2C%20Ryzodeg%E8%AB%BE%E8%83%B0%E5%BE%B7%E8%83%B0%E5%B3%B6%E7%B4%A0%E6%B3%A8%E5%B0%84%E7%AD%86(FlexTouch).pdf` },
    { label: '拋棄式筆型胰島素注射器使用方法', org: '台北慈濟醫院', file: 'https://taipei.tzuchi.com.tw/wp-content/uploads/2023/05/%E6%8B%8B%E6%A3%84%E5%BC%8F%E7%AD%86%E5%9E%8B%E8%83%B0%E5%B3%B6%E7%B4%A0%E6%B3%A8%E5%B0%84%E5%99%A8%E4%BD%BF%E7%94%A8%E6%96%B9%E6%B3%95.pdf' },
  ],
  'glp1-multidose-pen': [
    { label: '胰妥讚 Ozempic 藥品使用指導單張', org: TMUH, file: `${TMUH_DIR}2024-2025/9050-Ozempic%202mg%2C%204mg%20%E8%83%B0%E5%A6%A5%E8%AE%9A%E6%B3%A8%E5%B0%84%E5%8A%91(Semaglutide).pdf` },
    { label: '胰妥讚 Ozempic 用藥指導單張', org: TPECH, file: `${TPE}9101903/85d2c9bf-ec6b-46e8-a174-5c295a0611da.pdf` },
    { label: '胰妥善 Victoza 藥品使用指導單張', org: TMUH, file: `${TMUH_DIR}9031-Victoza(%E8%83%B0%E5%A6%A5%E5%96%84).pdf` },
    { label: '猛健樂 Mounjaro 藥品使用指導單張', org: TMUH, file: `${TMUH_DIR}2024-2025/9055-Mounjaro%205mg%2C%2010mg%20%E7%8C%9B%E5%81%A5%E6%A8%82%E6%B3%A8%E5%B0%84%E5%8A%91(Tirzepatide).pdf` },
    { label: '猛健樂筆 Mounjaro KwikPen 用藥指導單張', org: TPECH, file: `${TPE}9541956/16a551e3-783e-4c39-b6a6-d9758e1affa5.pdf` },
  ],
  'glp1-single-dose-pen': [
    { label: '易週糖 Trulicity 藥品使用指導單張', org: TMUH, file: `${TMUH_DIR}202211/%E5%A4%96%E7%94%A8%E9%87%9D%E5%8A%91/9035-Trulicity%20%E6%98%93%E9%80%B1%E7%B3%96%E6%B3%A8%E5%B0%84%E5%8A%91%20(Dulaglutide).pdf` },
    { label: '易週糖 Trulicity 用藥指導單張', org: TPECH, file: `${TPE}9101903/31575462-d995-4312-9447-29f718609c6f.pdf` },
  ],
  'eye-drops': [
    { label: '眼用藥使用通則（眼藥水／眼藥膏）', org: '花蓮慈濟醫院藥劑部', file: 'https://hlm.tzuchi.com.tw/drug/images/files/special/Ophthalmic.pdf' },
  ],
  'eye-ointment': [
    { label: '眼用藥使用通則（眼藥水／眼藥膏）', org: '花蓮慈濟醫院藥劑部', file: 'https://hlm.tzuchi.com.tw/drug/images/files/special/Ophthalmic.pdf' },
  ],
  'nasal-spray': [
    { label: '鼻噴劑病患用藥指導', org: '花蓮慈濟醫院藥劑部', file: 'https://drug.tzuchi.com.tw/drug/images/files/special/Nasal.pdf' },
    { label: '噴鼻劑病人資訊單張', org: '香港醫院管理局', file: 'https://www.ha.org.hk/hadf/Portals/0/Docs/Leaflets/TC/Nasal_Sprays.pdf' },
  ],
  'ear-drops': [
    { label: '耳滴劑使用方法', org: '高雄市立民生醫院藥劑科', file: 'https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/321/relfile/0/73478/ea7db940-a847-4b8e-b182-1a25433e2421.pdf' },
    { label: '耳復欣／耳普欣點耳液（ofloxacin）用藥指導單張', org: TPECH, file: `${TPE}9101903/66bed7b7-79c4-4551-aaae-542f377a08ce.pdf` },
    { label: '耳多贊邦／耳療舒點耳液用藥指導單張', org: TPECH, file: `${TPE}9101903/6a76193f-dedb-4e7b-838e-1ab01f7589d7.pdf` },
  ],
  'transdermal-patch': [
    { label: '吩坦尼／多瑞喜穿皮貼片（fentanyl）用藥指導單張', org: TPECH, file: `${TPE}9101903/2a83c8b7-37d9-4174-89f6-7cebff19f876.pdf` },
    { label: '憶思能穿皮貼片（rivastigmine）用藥指導單張', org: TPECH, file: `${TPE}9101903/7002ae0d-6975-49e7-b22c-89cbd8faf31a.pdf` },
    { label: '淨菸經皮吸收戒菸貼片（nicotine）用藥指導單張', org: TPECH, file: `${TPE}9101903/0865acc5-4198-46ce-b4f0-0e36ac7eac01.pdf` },
    { label: '紐普洛穿皮貼片（rotigotine）用藥指導單張', org: TPECH, file: `${TPE}9101903/b3f433e0-036f-44db-b8f6-06da016dc309.pdf` },
  ],
  'topical-patch': [
    { label: 'Lidocaine patch 利多卡因貼片 民眾用藥指導單', org: '國軍高雄總醫院藥劑科', file: `${H}kaohsiung-armed-forces-lidocaine-patch.pdf` },
    { label: '正確使用痠痛貼布 3 原則（非醫院單張，政府衛教文章）', org: '衛生福利部', file: 'https://www.mohw.gov.tw/fp-16-37786-1.html' },
  ],
  'sublingual': [
    { label: '耐絞寧舌下錠 Nitrostat（NTG）用藥指導單張', org: TPECH, file: `${TPE}9101903/305b6abf-eaae-4e28-9ba9-0aae9bcee402.pdf` },
  ],
};

export const COMBINED_MANUAL ={ label: COMBINED + '（完整 22 頁）', file: `${H}combined-inhaler-manual.pdf` };
