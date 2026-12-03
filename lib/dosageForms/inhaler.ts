import type { DosageForm } from '@/types';
import { inhalerMedia } from './inhalerMedia';
import { mdiT, turbuhalerT, elliptaT, accuhalerT, capsuleT, respimatT, nebulizerT } from './inhalerI18n';

// 吸入劑：一種裝置一頁，因為操作差異大。試噴次數、閉氣秒數、清潔方式依各品牌仿單 → 寫「依仿單」。
// 品牌依食藥署藥品許可證開放資料（InfoId 36）篩選：未註銷且有效日期未過，查證日 2026-11-30。
// 已註銷而未列：Pulmicort（都保／懸浮吸入液）、Spiriva HandiHaler（膠囊）、Bricanyl、Seebri Breezhaler、
// Symbicort Turbuhaler 80/4.5、Serevent、Oxis、Airomir、Atrovent 定量噴霧。
// 2026-12-02 全面盤點後補上：Foster NEXThaler 列在易利達頁（同為「開蓋即上藥」），Bufomix Easyhaler 列在都保頁（同成分；操作不同，
// 品牌表已註明），Ventavis 與 mesna 吸入液列在噴霧器頁。這三種裝置仍無專屬操作步驟，衛教時依仿單。

const inhalerSources = [
  { label: 'GINA（Global Initiative for Asthma）年度報告', url: 'https://ginasthma.org/reports/' },
  { label: 'GOLD 2026 Report（慢性阻塞性肺病）', url: 'https://goldcopd.org/2026-gold-report-and-pocket-guide/' },
  { label: '食藥署 西藥許可證及仿單查詢', url: 'https://lmspiq.fda.gov.tw/web/' },
  { label: '食藥署 藥品許可證開放資料（品牌查證來源）', url: 'https://data.fda.gov.tw/' },
];

const VERSION = '2026-11-30';

const commonRedFlags = [
  '急救型（緩解型）吸入劑用量比平常多，或夜間因喘醒來 → 控制不佳，轉介醫師。',
  '喘到說不出完整句子、嘴唇發紫、吸完急救藥仍沒改善 → 立即就醫或撥 119。',
  '口腔出現白斑（念珠菌）、聲音沙啞持續 → 確認吸完有漱口，必要時轉介。',
  '心悸、手抖明顯 → 回報醫師評估。',
];

const commonStorage = [
  '室溫保存、避免高溫與陽光直射，不要放在車內。',
  '注意劑量計數器，快用完前提早回診或領藥。',
];

const rinseTip = '含類固醇的吸入劑用完要漱口、吐掉，也可以刷牙。';

export const inhalerMdi: DosageForm = {
  slug: 'inhaler-mdi',
  image: '/dosage-forms/inhaler-mdi.webp',
  ...inhalerMedia['inhaler-mdi'],
  title: '定量噴霧吸入器（MDI）＋吸藥輔助艙',
  summary: '按壓罐子噴出藥霧的吸入器，以及搭配吸藥輔助艙（spacer）的用法。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '拿掉吸嘴蓋，檢查吸嘴內無異物、看劑量計數器。',
      '懸浮型需先搖勻（依仿單；部分溶液型不需搖）。',
      '新的吸入器或久未使用時，依仿單朝空中試噴。',
      '頭微仰，先把氣吐乾淨（不要對著吸嘴吐）。',
      '嘴唇包緊吸嘴，開始「慢慢、深深」吸氣的同時按壓一次，繼續慢吸到底。',
      '閉氣約 10 秒（或能忍受的最長時間），再慢慢吐氣。',
      '需要第二噴時，依仿單間隔後重複；用完蓋回吸嘴蓋，含類固醇者漱口。',
      '協調困難（長者、兒童、急性發作）建議加吸藥輔助艙：一次只噴一下進艙，再慢慢深吸或平靜呼吸數次。',
    ],
    mistakes: [
      '吸氣和按壓沒有同時，藥噴在嘴巴裡。',
      '吸太快太用力（MDI 要慢吸）。',
      '沒有先吐氣、沒有閉氣。',
      '懸浮型沒搖勻，或一次連按好幾下噴進輔助艙。',
      '吸入器空了還在用（沒看計數器）。',
      '含類固醇的沒漱口。',
    ],
    storage: [...commonStorage, '吸嘴與輔助艙的清潔方式依仿單；罐子本身不可泡水。'],
    disposal: ['用完的罐子不可刺破或丟入火中，依一般垃圾或回收規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '說得出哪一支是每天保養用、哪一支是喘的時候用。',
      '示範搖勻（懸浮型）與先吐氣。',
      '示範慢吸同時按壓、閉氣約 10 秒。',
      '使用輔助艙時一次只噴一下。',
      '含類固醇者會漱口。',
      '會看劑量計數器。',
    ],
  },
  handout: {
    ...mdiT,
    zh: {
      title: '噴霧型吸入器，這樣吸',
      steps: [
        '拿掉蓋子，看一下計數器還有多少。',
        '照藥師說的需要搖的就上下搖幾下。',
        '先把氣吐乾淨（不要對著吸嘴吐）。',
        '嘴巴包緊吸嘴，開始慢慢吸氣的同時按壓一下，繼續慢慢吸到底。',
        '閉氣約 10 秒，再慢慢吐氣。',
        '醫師說要吸兩下的，照藥師說的等一下再吸第二下。',
        '有輔助艙的：一次噴一下進艙，再慢慢深吸。',
      ],
      tips: [
        '要慢慢吸，不要用力猛吸。',
        rinseTip,
        '看計數器，快用完前就要回診或領藥。',
        '保養用的藥，不喘也要每天照時間吸。',
      ],
      whenToAsk: [
        '喘的藥用得比平常多，或晚上喘醒',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '嘴巴有白白的斑點、聲音一直沙啞',
        '不確定哪一支是保養、哪一支是急救',
      ],
    },
  },
  brands: [
    { brand: '泛得林定量噴霧劑 Ventolin Inhaler', ingredient: 'salbutamol', device: 'MDI｜緩解型', licenseNo: '衛署藥輸字第017528號' },
    { brand: '欣泛定量噴霧劑 Synvent HFA 100', ingredient: 'salbutamol', device: 'MDI｜緩解型', licenseNo: '衛署藥製字第057808號' },
    { brand: '備勞喘定量噴霧液 Berotec N 100', ingredient: 'fenoterol', device: 'MDI｜緩解型', licenseNo: '衛署藥輸字第023074號' },
    { brand: '備喘全定量噴霧液 Berodual N', ingredient: 'ipratropium＋fenoterol', device: 'MDI', licenseNo: '衛署藥輸字第023473號' },
    { brand: '帝舒滿定量噴霧劑 Duasma HFA 200', ingredient: 'budesonide', device: 'MDI｜含類固醇', licenseNo: '衛署藥製字第057770號' },
    { brand: '治喘樂吸入劑 Alvesco 80', ingredient: 'ciclesonide', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第024787號' },
    { brand: '治喘樂吸入劑 Alvesco 160', ingredient: 'ciclesonide', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第024786號' },
    { brand: '輔舒酮優氟吸入劑 Flixotide Evohaler 50', ingredient: 'fluticasone propionate', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第023755號' },
    { brand: '使肺泰優氟吸入劑 Seretide Evohaler 50', ingredient: 'salmeterol＋fluticasone propionate', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第023480號' },
    { brand: '使肺泰優氟吸入劑 Seretide Evohaler 125', ingredient: 'salmeterol＋fluticasone propionate', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第023482號' },
    { brand: '使肺泰優氟吸入劑 Seretide Evohaler 250', ingredient: 'salmeterol＋fluticasone propionate', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第023481號' },
    { brand: '吸洛復 250 定量噴霧吸入劑 Seroflo 250', ingredient: 'salmeterol＋fluticasone propionate', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第027767號' },
    { brand: '肺舒坦定量吸入劑 Foster 100/6', ingredient: 'beclometasone＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛署藥輸字第025092號' },
    { brand: '肺舒坦定量吸入劑 Foster 200/6', ingredient: 'beclometasone＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第027945號' },
    { brand: '吸必擴氣化噴霧劑 Symbicort Rapihaler 80/4.5', ingredient: 'budesonide＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第026760號' },
    { brand: '吸必擴氣化噴霧劑 Symbicort Rapihaler 160/4.5', ingredient: 'budesonide＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第026657號' },
    { brand: '欣必復氣化噴霧劑 Synbufo 160/4.5', ingredient: 'budesonide＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛部藥製字第061164號' },
    { brand: '必肺宜氣化噴霧劑 Bevespi Aerosphere', ingredient: 'glycopyrronium＋formoterol', device: 'MDI', licenseNo: '衛部藥輸字第027524號' },
    { brand: '必肺暢氣化噴霧劑 Breztri Aerosphere 160/7.2/5.0', ingredient: 'budesonide＋glycopyrronium＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第028183號' },
    { brand: '必肺暢氣化噴霧劑 Breztri Aerosphere 160/14.4/5.0', ingredient: 'budesonide＋glycopyrronium＋formoterol', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第029222號' },
    { brand: '喘寶定量吸入劑 Trimbow 100/6/12.5', ingredient: 'beclometasone＋formoterol＋glycopyrronium', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第027672號' },
    { brand: '喘寶定量吸入劑 Trimbow 200/6/12.5', ingredient: 'beclometasone＋formoterol＋glycopyrronium', device: 'MDI｜含類固醇', licenseNo: '衛部藥輸字第028490號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerTurbuhaler: DosageForm = {
  slug: 'inhaler-turbuhaler',
  image: '/dosage-forms/inhaler-turbuhaler.webp',
  ...inhalerMedia['inhaler-turbuhaler'],
  title: '都保（Turbuhaler）乾粉吸入器',
  summary: '旋轉底座裝藥、用力快吸的多劑量乾粉吸入器。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '轉開蓋子，吸入器直立拿好（吸嘴朝上）。',
      '底座往一個方向轉到底，再轉回來，聽到「喀」一聲＝裝好一劑。不要搖。',
      '頭轉開，先把氣吐乾淨（不可對著吸嘴吐氣）。',
      '嘴唇包緊吸嘴，「用力、快速、深深」吸一口。',
      '閉氣約 10 秒（或能忍受的最長時間），再吐氣。',
      '需要第二劑時重新轉一次底座；用完蓋回，漱口。',
    ],
    mistakes: [
      '吸入器沒直立就轉底座，劑量不足。',
      '吸太慢太小力（乾粉需要用力快吸）。',
      '對著吸嘴吐氣，粉末受潮結塊。',
      '轉了好幾次才吸，以為劑量會累加。',
      '吸不到味道就以為沒吸到而多吸。',
      '沒漱口。',
    ],
    storage: [...commonStorage, '保持乾燥，吸嘴用乾布擦，不可用水洗。'],
    disposal: ['計數器顯示用完即可丟棄，依一般垃圾規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '示範直立拿、轉到底再轉回、聽到喀聲。',
      '示範先吐氣、用力快吸、閉氣。',
      '知道不能對吸嘴吐氣、不能用水洗。',
      '知道吸不到味道是正常的。',
      '會漱口、會看計數器。',
    ],
  },
  handout: {
    ...turbuhalerT,
    zh: {
      title: '都保吸入器，這樣吸',
      steps: [
        '轉開蓋子，吸入器直直拿好，吸嘴朝上。',
        '底座往一邊轉到底，再轉回來，聽到「喀」一聲就裝好一次的藥。',
        '頭轉開，先把氣吐乾淨。',
        '嘴巴包緊吸嘴，用力、快速、深深吸一口。',
        '閉氣約 10 秒，再慢慢吐氣。',
        '要吸第二下，重新轉一次底座。',
        '蓋回蓋子，漱口吐掉。',
      ],
      tips: [
        '不要對著吸嘴吐氣，也不要用水洗。',
        '吸不到味道是正常的，不要因此多吸。',
        rinseTip,
        '看計數器，快用完前就要回診或領藥。',
      ],
      whenToAsk: [
        '喘的藥用得比平常多，或晚上喘醒',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '嘴巴有白白的斑點、聲音一直沙啞',
        '不確定自己有沒有吸對',
      ],
    },
  },
  brands: [
    { brand: '吸必擴都保定量粉狀吸入劑 Symbicort Turbuhaler 160/4.5', ingredient: 'budesonide＋formoterol', device: '都保｜含類固醇', licenseNo: '衛署藥輸字第023265號' },
    { brand: '吸必擴都保定量粉狀吸入劑 Symbicort Turbuhaler 320/9', ingredient: 'budesonide＋formoterol', device: '都保｜含類固醇', licenseNo: '衛署藥輸字第023980號' },
    { brand: '布芬司粉狀吸入劑 320/9 微克/劑量 Bufomix Easyhaler', ingredient: 'budesonide＋formoterol', device: '易吸樂 Easyhaler｜含類固醇｜操作與都保不同：先搖、按壓一下上藥再吸，依仿單', licenseNo: '衛部藥輸字第028118號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerEllipta: DosageForm = {
  slug: 'inhaler-ellipta',
  image: '/dosage-forms/inhaler-ellipta.webp',
  ...inhalerMedia['inhaler-ellipta'],
  title: '易利達（Ellipta）乾粉吸入器',
  summary: '打開蓋子就裝好一劑、每天一次的乾粉吸入器。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '準備要吸時才把蓋子往下滑開到底，聽到「喀」一聲＝裝好一劑（計數器減一）。不要搖。',
      '頭轉開，先把氣吐乾淨（不可對著吸嘴吐氣）。',
      '嘴唇包緊吸嘴，手指不要擋住通氣孔。',
      '長長、穩穩、深深吸一口。',
      '閉氣（依仿單，或能忍受的最長時間），再慢慢吐氣。',
      '關上蓋子；含類固醇者漱口。',
    ],
    mistakes: [
      '打開蓋子沒吸又關上，該劑已浪費（不可再開一次補吸）。',
      '手指擋住通氣孔。',
      '對著吸嘴吐氣。',
      '一天吸兩次（多數品牌為每日一次，依處方）。',
      '沒漱口（含類固醇者）。',
    ],
    storage: [...commonStorage, '依仿單在拆封後的可使用期限內用完，可在盒上寫拆封日。'],
    disposal: ['計數器歸零即可丟棄，依一般垃圾規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '知道開蓋就是裝藥，不要開了不吸。',
      '示範先吐氣、包緊、不擋通氣孔、長長深吸。',
      '說得出每天固定時間吸一次。',
      '含類固醇者會漱口。',
    ],
  },
  handout: {
    ...elliptaT,
    zh: {
      title: '易利達吸入器，這樣吸',
      steps: [
        '要吸的時候才把蓋子往下滑開，聽到「喀」一聲就裝好藥了。',
        '頭轉開，先把氣吐乾淨。',
        '嘴巴包緊吸嘴，手指不要擋住旁邊的小孔。',
        '長長、穩穩、深深吸一口。',
        '閉氣一下，再慢慢吐氣。',
        '關上蓋子。',
      ],
      tips: [
        '蓋子打開就要吸，打開沒吸那一次的藥就浪費了，不要再開一次補。',
        '照醫師說的時間吸，通常一天一次。',
        rinseTip,
        '看計數器，快用完前就要回診或領藥。',
      ],
      whenToAsk: [
        '喘的藥用得比平常多，或晚上喘醒',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '嘴巴有白白的斑點、聲音一直沙啞',
        '不確定自己有沒有吸對',
      ],
    },
  },
  brands: [
    { brand: '安肺樂易利達 Anoro Ellipta 55/22', ingredient: 'umeclidinium＋vilanterol', device: '易利達', licenseNo: '衛部藥輸字第026315號' },
    { brand: '英克賜易利達 Incruse Ellipta 55', ingredient: 'umeclidinium', device: '易利達', licenseNo: '衛部藥輸字第026500號' },
    { brand: '潤娃易利達 Relvar Ellipta 92/22', ingredient: 'fluticasone furoate＋vilanterol', device: '易利達｜含類固醇', licenseNo: '衛部藥輸字第026318號' },
    { brand: '潤娃易利達 Relvar Ellipta 184/22', ingredient: 'fluticasone furoate＋vilanterol', device: '易利達｜含類固醇', licenseNo: '衛部藥輸字第027034號' },
    { brand: '肺樂喜易利達 Trelegy Ellipta 92/55/22', ingredient: 'fluticasone furoate＋umeclidinium＋vilanterol', device: '易利達｜含類固醇', licenseNo: '衛部藥輸字第027395號' },
    { brand: '肺樂喜易利達 Trelegy Ellipta 184/55/22', ingredient: 'fluticasone furoate＋umeclidinium＋vilanterol', device: '易利達｜含類固醇', licenseNo: '衛部藥輸字第028240號' },
    { brand: '肺舒坦耐舒樂乾粉吸入劑 100/6 Foster NEXThaler', ingredient: 'beclomethasone＋formoterol', device: '耐舒樂 NEXThaler｜含類固醇｜同樣開蓋即上藥、吸完關蓋，細節依仿單', licenseNo: '衛部藥輸字第026816號' },
    { brand: '肺舒坦耐舒樂乾粉吸入劑 200/6 Foster NEXThaler', ingredient: 'beclomethasone＋formoterol', device: '耐舒樂 NEXThaler｜含類固醇｜同樣開蓋即上藥、吸完關蓋，細節依仿單', licenseNo: '衛部藥輸字第027946號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerAccuhaler: DosageForm = {
  slug: 'inhaler-accuhaler',
  image: '/dosage-forms/inhaler-accuhaler.webp',
  ...inhalerMedia['inhaler-accuhaler'],
  title: '胖胖魚（Accuhaler）乾粉吸入器',
  summary: '推開外殼、推桿裝藥的碟型乾粉吸入器。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '一手拿外殼，拇指推開把手到底，露出吸嘴。',
      '吸嘴朝向自己，把推桿推到底，聽到「喀」一聲＝裝好一劑。不要搖、保持水平。',
      '頭轉開，先把氣吐乾淨（不可對著吸嘴吐氣）。',
      '嘴唇包緊吸嘴，「快速、深深」吸一口。',
      '閉氣約 10 秒（或能忍受的最長時間），再吐氣。',
      '拇指把把手推回關上（推桿自動歸位）；含類固醇者漱口。',
    ],
    mistakes: [
      '推桿推了又沒吸、或來回推好幾次，浪費劑量。',
      '吸入器傾斜或倒過來，藥粉掉出。',
      '對著吸嘴吐氣。',
      '吸太慢太小力。',
      '沒漱口。',
    ],
    storage: [...commonStorage, '保持乾燥，不可用水洗。'],
    disposal: ['計數器歸零即可丟棄，依一般垃圾規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '示範推開、推桿推到底聽到喀聲。',
      '示範保持水平、先吐氣、快速深吸、閉氣。',
      '知道推桿只推一次。',
      '會漱口、會看計數器。',
    ],
  },
  handout: {
    ...accuhalerT,
    zh: {
      title: '胖胖魚吸入器，這樣吸',
      steps: [
        '拇指推開把手，露出吸嘴。',
        '吸嘴朝向自己，把推桿推到底，聽到「喀」一聲就裝好藥了。',
        '拿平，頭轉開，先把氣吐乾淨。',
        '嘴巴包緊吸嘴，快速、深深吸一口。',
        '閉氣約 10 秒，再慢慢吐氣。',
        '把把手推回關上。',
      ],
      tips: [
        '推桿只推一次，推了就要吸。',
        '不要對著吸嘴吐氣，也不要用水洗。',
        rinseTip,
        '看計數器，快用完前就要回診或領藥。',
      ],
      whenToAsk: [
        '喘的藥用得比平常多，或晚上喘醒',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '嘴巴有白白的斑點、聲音一直沙啞',
        '不確定自己有沒有吸對',
      ],
    },
  },
  brands: [
    { brand: '使肺泰 100 準納乾粉吸入劑 Seretide 100 Accuhaler', ingredient: 'salmeterol＋fluticasone propionate', device: '胖胖魚（準納）｜含類固醇', licenseNo: '衛署藥輸字第023202號' },
    { brand: '使肺泰 250 準納乾粉吸入劑 Seretide 250 Accuhaler', ingredient: 'salmeterol＋fluticasone propionate', device: '胖胖魚（準納）｜含類固醇', licenseNo: '衛署藥輸字第023203號' },
    { brand: '使肺泰 50/500 準納乾粉吸入劑 Seretide 50/500 Accuhaler', ingredient: 'salmeterol＋fluticasone propionate', device: '胖胖魚（準納）｜含類固醇', licenseNo: '衛署藥輸字第024849號' },
    { brand: '輔舒酮準納乾粉吸入劑 Flixotide Accuhaler 250', ingredient: 'fluticasone propionate', device: '胖胖魚（準納）｜含類固醇', licenseNo: '衛署藥輸字第021921號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerCapsule: DosageForm = {
  slug: 'inhaler-capsule',
  image: '/dosage-forms/inhaler-capsule.webp',
  ...inhalerMedia['inhaler-capsule'],
  title: '膠囊型乾粉吸入器（如 Breezhaler）',
  summary: '把膠囊放進吸入器、刺破後吸入粉末的裝置。膠囊不可吞服。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '只用該藥盒內附的吸入器。拔開吸嘴蓋、打開吸嘴。',
      '手要乾，要用時才從鋁箔取出一顆膠囊（膠囊不可吞）。',
      '膠囊放進膠囊槽，關上吸嘴到「喀」一聲。',
      '吸入器直立，兩側按鈕同時按到底一次刺破膠囊，放開。',
      '頭轉開，先把氣吐乾淨（不可對著吸嘴吐氣）。',
      '嘴唇包緊吸嘴，快速、深深吸一口，應聽到膠囊震動的嗡嗡聲。',
      '閉氣（依仿單），再吐氣；打開看膠囊內是否還有粉，有就再吸一次。',
      '倒掉空膠囊、關好吸入器；含類固醇者漱口。',
    ],
    mistakes: [
      '把膠囊吞下去。',
      '提早取出膠囊放著，受潮。',
      '按鈕刺破好幾次，膠囊碎裂。',
      '沒聽到嗡嗡聲（吸太小力或膠囊卡住）。',
      '用別種藥的吸入器。',
    ],
    storage: [...commonStorage, '膠囊保存在鋁箔內，要用時才取出。', '吸入器保持乾燥，依仿單更換新吸入器。'],
    disposal: ['空膠囊與用完的吸入器依一般垃圾規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '說得出膠囊是用吸的、不能吞。',
      '示範裝膠囊、刺破一次。',
      '示範快速深吸並聽到嗡嗡聲。',
      '會檢查膠囊是否吸乾淨。',
    ],
  },
  handout: {
    ...capsuleT,
    zh: {
      title: '膠囊型吸入器，這樣吸',
      steps: [
        '手擦乾，要用時才從鋁箔拿出一顆膠囊。膠囊是用吸的，不能吞！',
        '打開吸嘴，把膠囊放進去，關上到聽見「喀」。',
        '兩邊按鈕同時按到底一次，再放開。',
        '頭轉開，先把氣吐乾淨。',
        '嘴巴包緊吸嘴，快速、深深吸一口，會聽到膠囊嗡嗡響。',
        '閉氣一下再吐氣，打開看膠囊裡還有粉就再吸一次。',
        '把空膠囊倒掉，關好吸入器。',
      ],
      tips: [
        '只能用這盒藥附的吸入器。',
        '按鈕只按一次，按太多次膠囊會碎。',
        rinseTip,
        '吸入器保持乾燥，不要用水洗。',
      ],
      whenToAsk: [
        '喘的藥用得比平常多，或晚上喘醒',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '不小心把膠囊吞下去',
        '吸的時候一直聽不到嗡嗡聲',
      ],
    },
  },
  brands: [
    { brand: '昂舒吸入膠囊 Onbrez Breezhaler 150', ingredient: 'indacaterol', device: '膠囊型（附吸入器）', licenseNo: '衛署藥輸字第025282號' },
    { brand: '昂帝博吸入膠囊 Ultibro Breezhaler 110/50', ingredient: 'indacaterol＋glycopyrronium', device: '膠囊型（附吸入器）', licenseNo: '衛部藥輸字第026301號' },
    { brand: '艾能舒吸入膠囊 Enerzair Breezhaler 150/50/80', ingredient: 'indacaterol＋glycopyrronium＋mometasone', device: '膠囊型（附吸入器）｜含類固醇', licenseNo: '衛部藥輸字第028048號' },
    { brand: '艾能舒吸入膠囊 Enerzair Breezhaler 150/50/160', ingredient: 'indacaterol＋glycopyrronium＋mometasone', device: '膠囊型（附吸入器）｜含類固醇', licenseNo: '衛部藥輸字第028049號' },
    { brand: '艾威舒霈吸入劑 Alvospiva 18', ingredient: 'tiotropium', device: '膠囊型（附吸入器）', licenseNo: '衛部藥輸字第028354號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerRespimat: DosageForm = {
  slug: 'inhaler-respimat',
  image: '/dosage-forms/inhaler-respimat.webp',
  ...inhalerMedia['inhaler-respimat'],
  title: '舒沛噴（Respimat）軟霧吸入器',
  summary: '轉動底座上膛、按壓噴出慢速軟霧的吸入器。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '第一次使用：依仿單裝入藥罐並完成試噴（朝地面噴到出霧，再依仿單次數試噴）。',
      '蓋子關著，吸入器直立，透明底座依箭頭轉半圈到「喀」一聲。',
      '打開蓋子；頭轉開，先把氣吐乾淨。',
      '嘴唇包緊吸嘴，不要擋住通氣孔。',
      '開始「慢慢、深深」吸氣的同時按下按鈕，繼續慢吸到底。',
      '閉氣約 10 秒（或能忍受的最長時間）。',
      '依處方噴數重複（每噴都要重新轉底座）；用完關蓋。',
    ],
    mistakes: [
      '沒轉底座就按，或轉不到「喀」。',
      '吸太快（軟霧要慢吸）。',
      '新藥罐沒完成首次試噴。',
      '只噴一下就以為一次的劑量完成（應依處方噴數）。',
      '藥罐用完仍繼續轉（依仿單，用完會鎖住）。',
    ],
    storage: [...commonStorage, '依仿單在裝入藥罐後的期限內使用完畢；吸嘴可用濕布擦拭。'],
    disposal: ['用完的吸入器與藥罐依一般垃圾規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '示範關蓋轉半圈到喀聲。',
      '示範先吐氣、慢慢吸同時按壓、閉氣。',
      '說得出一次要噴幾下、每下都要重新轉。',
      '知道新藥罐首次使用要試噴。',
    ],
  },
  handout: {
    ...respimatT,
    zh: {
      title: '舒沛噴吸入器，這樣吸',
      steps: [
        '蓋子關著，吸入器直直拿好，透明底座照箭頭轉半圈，聽到「喀」。',
        '打開蓋子，頭轉開，先把氣吐乾淨。',
        '嘴巴包緊吸嘴，不要擋住旁邊的小孔。',
        '開始慢慢吸氣的同時按一下按鈕，繼續慢慢吸到底。',
        '閉氣約 10 秒，再慢慢吐氣。',
        '醫師說要噴幾下就做幾次，每一下都要重新轉底座。',
        '關上蓋子。',
      ],
      tips: [
        '要慢慢吸，不要用力猛吸。',
        '新拿到的藥要先請藥師教你裝藥罐和試噴。',
        '每天固定時間使用。',
        '用完會鎖住，就要換新的。',
      ],
      whenToAsk: [
        '喘的藥用得比平常多，或晚上喘醒',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '底座轉不動或按了沒有噴霧',
        '不確定自己有沒有吸對',
      ],
    },
  },
  brands: [
    { brand: '適喘樂舒沛噴吸入劑 Spiriva Respimat 2.5', ingredient: 'tiotropium', device: '舒沛噴（軟霧）', licenseNo: '衛署藥輸字第025033號' },
    { brand: '適維樂舒沛噴吸入劑 Striverdi Respimat 2.5', ingredient: 'olodaterol', device: '舒沛噴（軟霧）', licenseNo: '衛部藥輸字第026292號' },
    { brand: '適倍樂舒沛噴吸入劑 Spiolto Respimat', ingredient: 'tiotropium＋olodaterol', device: '舒沛噴（軟霧）', licenseNo: '衛部藥輸字第026735號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerNebulizer: DosageForm = {
  slug: 'inhaler-nebulizer',
  image: '/dosage-forms/inhaler-nebulizer.webp',
  ...inhalerMedia['inhaler-nebulizer'],
  title: '噴霧器（吸入用液劑）',
  summary: '把吸入液放進噴霧器，用口含器或面罩吸入霧氣。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '洗手；核對藥名、劑量，單一劑量包裝檢查未過期、無混濁。',
      '把處方劑量的藥液倒入藥杯；需要稀釋時只用醫囑指定的稀釋液與量。',
      '組裝口含器或面罩，接上管路與機器。',
      '坐直，用嘴巴平靜呼吸，直到不再出霧。',
      '使用面罩者結束後洗臉；含類固醇者漱口。',
      '每次用完拆開藥杯與口含器清洗、晾乾；依說明書定期更換配件。',
    ],
    mistakes: [
      '自行把不同藥液混在同一杯（除非醫囑）。',
      '用自來水或未指定的液體稀釋。',
      '躺著吸、或面罩沒貼緊。',
      '藥杯沒清洗晾乾，滋生細菌。',
      '多人共用口含器或面罩。',
    ],
    storage: ['依仿單保存藥液，開封的單一劑量包裝不可留到下次使用。', '機器與配件放在乾淨乾燥處。'],
    disposal: ['用過的單一劑量空瓶依一般垃圾規定處理。'],
    redFlags: commonRedFlags,
    teachBack: [
      '說得出每次倒多少藥、要不要稀釋。',
      '示範組裝與坐直平靜呼吸到不出霧。',
      '說得出每次用完怎麼清洗晾乾。',
      '使用類固醇者會漱口、洗臉。',
    ],
  },
  handout: {
    ...nebulizerT,
    zh: {
      title: '噴霧器，這樣用',
      steps: [
        '洗手，確認藥名和要用的量。',
        '把藥水倒進藥杯；只有醫師說要稀釋才加，照指定的量。',
        '裝好口含器或面罩，接上機器。',
        '坐直，用嘴巴平常呼吸，直到不再有霧出來。',
        '用面罩的人做完要洗臉；有類固醇的藥要漱口。',
        '每次用完拆開藥杯洗乾淨，晾乾。',
      ],
      tips: [
        '不要自己把不同的藥水倒在一起。',
        '打開的單支藥水用不完要丟掉，不要留到下次。',
        '口含器和面罩不要跟別人共用。',
        '照說明書定期換管子和配件。',
      ],
      whenToAsk: [
        '用了噴霧還是很喘，或用得比平常多',
        '喘到說不出話、嘴唇發紫，請馬上就醫',
        '機器不出霧或霧變很少',
        '心跳很快、手一直抖',
      ],
    },
  },
  brands: [
    { brand: '定喘樂單一劑量吸入液 Atrovent Nebuliser Solution 0.5 mg/2 mL', ingredient: 'ipratropium', device: '吸入用液劑（單一劑量）', licenseNo: '衛署藥輸字第018863號' },
    { brand: '菲塔敏思 Ventavis Nebuliser Solution', ingredient: 'iloprost', device: '吸入用液劑｜肺動脈高血壓｜需原廠指定霧化器', licenseNo: '衛署罕藥輸字第000011號' },
    { brand: '菲塔敏思 20 微克/毫升 Ventavis Nebuliser Solution', ingredient: 'iloprost', device: '吸入用液劑｜肺動脈高血壓｜需原廠指定霧化器', licenseNo: '衛部罕藥輸字第000053號' },
    { brand: '"南光"美喜吸入用液劑 200 毫克/毫升 Mesa', ingredient: 'mesna', device: '吸入用液劑｜化痰', licenseNo: '衛署藥製字第043835號' },
    { brand: '息汝痰吸入液 200 公絲/公撮 "信東" Siruta', ingredient: 'mesna', device: '吸入用液劑｜化痰', licenseNo: '衛署藥製字第044060號' },
    { brand: '冠喘衛單一劑量吸入液 Combivent UDV', ingredient: 'ipratropium＋salbutamol', device: '吸入用液劑（單一劑量）', licenseNo: '衛署藥輸字第023357號' },
    { brand: '倍舒美吸入液 Besmate', ingredient: 'ipratropium＋salbutamol', device: '吸入用液劑', licenseNo: '衛署藥製字第049369號' },
    { brand: '適氣寧吸入液 Ipratramol', ingredient: 'ipratropium＋salbutamol', device: '吸入用液劑', licenseNo: '衛署藥製字第055577號' },
    { brand: '舒德林吸入液 Saldolin 2 mg/mL', ingredient: 'salbutamol', device: '吸入用液劑', licenseNo: '衛署藥製字第043572號' },
    { brand: '尚得舒吸入液 Centesol 2 mg/mL', ingredient: 'salbutamol', device: '吸入用液劑', licenseNo: '衛署藥製字第047633號' },
    { brand: '利平喘呼吸溶液劑 Nopant', ingredient: 'salbutamol', device: '吸入用液劑', licenseNo: '衛署藥製字第049211號' },
    { brand: '必坦寧吸入液 Butanyl 2.5 mg/mL', ingredient: 'terbutaline', device: '吸入用液劑', licenseNo: '衛署藥製字第043735號' },
    { brand: '特剋寧吸入液 Tercanyl 2.5 mg/mL', ingredient: 'terbutaline', device: '吸入用液劑', licenseNo: '衛署藥製字第046487號' },
    { brand: '泰坦尼吸入液 Titanyl 2.5 mg/mL', ingredient: 'terbutaline', device: '吸入用液劑', licenseNo: '衛署藥製字第048385號' },
    { brand: '抑安喘吸入液 Terbute 2.5 mg/mL', ingredient: 'terbutaline', device: '吸入用液劑', licenseNo: '衛署藥製字第049183號' },
    { brand: '益撲喘吸入液 Ipratran 0.25 mg/mL', ingredient: 'ipratropium', device: '吸入用液劑', licenseNo: '衛署藥製字第043943號' },
    { brand: '益喘平吸入液 Itrapin 0.25 mg/mL', ingredient: 'ipratropium', device: '吸入用液劑', licenseNo: '衛署藥製字第048701號' },
    { brand: '輔安喘吸入液 Ipium 0.25 mg/mL', ingredient: 'ipratropium', device: '吸入用液劑', licenseNo: '衛署藥製字第049595號' },
    { brand: '霏諾喘吸入液 Fenoterol Inhalation Solution', ingredient: 'fenoterol', device: '吸入用液劑', licenseNo: '衛署藥製字第051521號' },
  ],
  brandsCheckedAt: VERSION,
  sources: inhalerSources,
};

export const inhalerForms = [
  inhalerMdi, inhalerTurbuhaler, inhalerEllipta, inhalerAccuhaler, inhalerCapsule, inhalerRespimat, inhalerNebulizer,
];
