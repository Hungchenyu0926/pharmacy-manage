import type { DosageForm } from '@/types';

// 第三批（特殊口服與其他）的醫院公開衛教單張與影片，加上幾支也適用於前面劑型的影片。
// 單張直接連到醫院原網址（不轉存），每份都已下載核對內容與劑型相符；影片都以 YouTube 標題確認。
// 已排除（連結失效 404）：臺大栓劑 FAQ No177、香港聖保祿陰道塞劑、新加坡樟宜醫院藥粉泡製、中國醫附醫福善美保骨錠。

type Refs = NonNullable<DosageForm['references']>;
type Videos = NonNullable<DosageForm['videos']>;

const TPE = 'https://www-ws.gov.taipei/001/Upload/446/relfile/22055/';
const TPECH = '臺北市立聯合醫院藥劑科';
const HA = '香港醫院管理局';
const KCG = '高雄市立民生醫院藥劑科';
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const VGH = '臺北榮民總醫院';

export const moreRefs: Record<string, Refs> = {
  suppository: [
    { label: '肛門栓劑用藥指導單張（非炎、無秘、宜痔平等）', org: TPECH, file: `${TPE}7671512/5cfaf586-8699-4dcb-b04a-dffdb3492276.pdf` },
    { label: '宜痔平／痔克妥栓劑用藥指導單張', org: TPECH, file: `${TPE}9101903/27f1c2ed-597a-4004-b652-89d3bcbe14db.pdf` },
    { label: '肛門栓劑病人資訊單張', org: HA, file: 'https://www.ha.org.hk/hadf/Portals/0/Docs/Leaflets/TC/Rectal_Suppositories.pdf' },
  ],
  vaginal: [
    { label: '陰道錠用藥指導單張（愛膚健、寧司泰定等）', org: TPECH, file: `${TPE}7671512/9b5291ed-7f70-49ae-bc4d-7943dbef7479.pdf` },
    { label: '達來陰道錠用藥指導單張', org: TPECH, file: `${TPE}9101903/baf5edc2-43f9-4e10-8fcd-2a410c7ebe68.pdf` },
    { label: '寧司泰定／速淨陰道錠用藥指導單張', org: TPECH, file: `${TPE}9101903/ace7c154-000f-417d-8508-fe3b07df824a.pdf` },
    { label: '保理寧／安可治陰道栓劑用藥指導單張', org: TPECH, file: `${TPE}9101903/c2e0fce0-ef67-4235-84fe-f068163d8158.pdf` },
    { label: '陰道栓劑（陰道錠）病人資訊單張', org: HA, file: 'https://www.ha.org.hk/hadf/Portals/0/Docs/Leaflets/TC/Pessaries_(Vaginal_tablets).pdf' },
  ],
  'oral-liquid': [
    { label: '口服餵藥器病人資訊單張', org: HA, file: 'https://www.ha.org.hk/hadf/Portals/0/Docs/Leaflets/TC/Oral_Syringes.pdf' },
    { label: '兒童用藥宣導（藥水量取、勿把藥粉直接量取餵食）', org: '長庚醫訊', file: 'https://www.cgmh.org.tw/cgmn/cgmn_file/1203002.pdf' },
  ],
  reconstitute: [
    { label: '安滅菌糖漿用粉劑（Augmentin）配製與用藥指導', org: TPECH, file: `${TPE}9101903/5438e7ae-8c7c-4dbf-9632-ec2594b4abb2.pdf` },
    { label: '諾快寧口服懸液用粉劑（Curam）配製與用藥指導', org: TPECH, file: `${TPE}9101903/2f5f5c7b-795e-4c52-9a82-66addaed7ba9.pdf` },
    { label: '萬博黴素懸液用粉（Amolin）配製與用藥指導', org: TPECH, file: `${TPE}9101903/163648a3-0551-4d30-b57e-8446f1584697.pdf` },
    { label: '開羅理黴素懸液劑（Klaricid，室溫保存的例外）', org: TPECH, file: `${TPE}7671490/587c495a-58de-4ec9-a592-7c9dc07a5923.pdf` },
    { label: '雙合黴素糖漿用粉劑（Soonmelt）泡製步驟', org: KCG, file: 'https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/321/relfile/0/73478/0e72d522-7b08-49fd-bd7a-b5ad88260c62.pdf' },
  ],
  'modified-release': [
    { label: '管餵藥品注意事項（緩釋、腸溶不可磨粉）', org: '臺大醫院健康電子報', file: 'https://epaper.ntuh.gov.tw/health/201810/pdf/%E7%AE%A1%E9%A4%B5%E8%97%A5%E5%93%81%E6%B3%A8%E6%84%8F%E4%BA%8B%E9%A0%85.pdf' },
    { label: '磨粉替代方法：簡易懸濁法', org: '台北慈濟醫院', file: 'https://taipei.tzuchi.com.tw/wp-content/uploads/2020/07/E8R0022637-%e8%a1%9b%e6%95%99%e5%96%ae%e5%bc%b5_%e7%a3%a8%e7%b2%89%e6%9b%bf%e4%bb%a3%e6%96%b9%e6%b3%95%e7%b0%a1%e6%98%93%e6%87%b8%e6%bf%81%e6%b3%95.pdf' },
  ],
  odt: [
    { label: '平舒疼口頰溶片（Painkyl，口溶膜）用藥指導單張', org: TPECH, file: `${TPE}9101903/24e03c95-4f16-43a6-b335-8e4fa463a3eb.pdf` },
  ],
  'oral-paste': [
    { label: '微笑／親平口內膏用藥指導單張', org: TPECH, file: `${TPE}9101903/0a882f9a-d8e4-455b-99f3-6ce491190755.pdf` },
    { label: '瑞安口潰舒口內膏／寧康口內膠用藥指導單張', org: TPECH, file: `${TPE}9101903/1cac835e-3098-4382-b067-cc88d89b8bd1.pdf` },
    { label: '護汝免痛口內膏（局部麻醉）用藥指導單張', org: TPECH, file: `${TPE}9101903/c5bf7103-3430-48f1-a336-b8b74c4033d3.pdf` },
    { label: '口腔潰瘍之藥物治療簡介', org: '臺大醫院健康電子報', file: 'https://epaper.ntuh.gov.tw/health/201905/PDF/%E5%8F%A3%E8%85%94%E6%BD%B0%E7%98%8D%E4%B9%8B%E8%97%A5%E7%89%A9%E6%B2%BB%E7%99%82%E7%B0%A1%E4%BB%8B.pdf' },
  ],
  'fasting-tablet': [
    { label: '瑞倍適錠（Rybelsus）用藥指導單張', org: TPECH, file: `${TPE}9101903/ad52048e-f65b-426d-9405-b4341771e47e.pdf` },
    { label: '福善美保骨錠（Fosamax Plus）用藥指導單張', org: TPECH, file: `${TPE}7650104/3e710090-dc3d-4d83-b5e2-4fce3a525a92.pdf` },
    { label: '福善美保骨錠／杏節挺錠用藥指導單張', org: TPECH, file: `${TPE}9101903/a8fdbf40-3a1c-425b-b6a2-b331143a0775.pdf` },
    { label: '福善美（Fosamax）用藥指導單', org: KCG, file: 'https://orgws.kcg.gov.tw/001/KcgOrgUploadFiles/321/relfile/0/73478/7b764772-83e5-4022-a701-e8d77a76591c.pdf' },
  ],
};

export const moreVideos: Record<string, Videos> = {
  suppository: [
    { label: '肛門栓劑衛教', url: yt('ZLshz50VYmw'), lang: '中文', source: '奇美醫院藥劑部' },
    { label: '特殊劑型藥品使用指導 5：其他特殊外用藥品', url: yt('_ikRocLdMsE'), lang: '中文', source: VGH },
  ],
  vaginal: [
    { label: '普力馬林 Premarin 陰道乳膏', url: yt('0APqgl5wIQY'), lang: '中文', source: '亞東醫院藥劑部（PHARMASISTER）' },
    { label: 'Crinone 快孕隆陰道凝膠使用教學', url: yt('tWf9a5MiNhY'), lang: '中文', source: '送子鳥生殖中心' },
    { label: '特殊劑型藥品使用指導 5：其他特殊外用藥品', url: yt('_ikRocLdMsE'), lang: '中文', source: VGH },
  ],
  'oral-liquid': [
    { label: '幼兒餵藥器', url: yt('lDXlhEnoQhI'), lang: '中文', source: '新光醫院藥劑部' },
  ],
  reconstitute: [
    { label: 'Azithromycin 日舒懸液配製教學', url: yt('vwVm4zC9yGo'), lang: '中文', source: '大林慈濟醫院' },
    { label: 'Augmentin 安滅菌糖漿配製教學', url: yt('XvxWPv65JUU'), lang: '中文', source: '大林慈濟醫院' },
    { label: '抗生素糖漿日舒懸浮液使用說明及注意事項', url: yt('XcdmX2hSGTY'), lang: '中文', source: '中國醫藥大學附設醫院' },
  ],
  'modified-release': [
    { label: '藥品磨粉／兒童用藥小技巧（不建議磨粉的原因）', url: yt('h1ywr3STAsI'), lang: '中文', source: '振興醫院藥學部' },
  ],
  odt: [
    { label: '平舒疼口頰溶片衛教影片（國語）', url: yt('VtzNGfPhFe0'), lang: '中文', source: '彰化基督教醫院藥學部' },
  ],
  'oral-paste': [
    { label: '特殊劑型藥品使用指導 3：眼耳鼻及口腔藥品', url: yt('dQD5WDwNi4w'), lang: '中文', source: VGH },
  ],
  'fasting-tablet': [
    { label: '瑞倍適（Rybelsus）衛教影片', url: yt('Z8QaCtmJKr4'), lang: '中文', source: '臺北醫學大學附設醫院' },
    { label: '瑞倍適 Rybelsus 藥物使用介紹', url: yt('OBgYz2Tw8Xo'), lang: '中文', source: '嘉義基督教醫院減重中心' },
    { label: 'Fosamax Plus 福善美保骨錠', url: yt('Iu8nJKg11dk'), lang: '中文', source: '新光醫院藥劑部' },
    { label: '福善美衛教（語音）', url: yt('3Ydf-smX6pk'), lang: '中文', source: '奇美醫院藥劑部' },
  ],
  // 也適用於前面已完成劑型的影片
  'eye-drops': [{ label: '特殊劑型藥品使用指導 3：眼耳鼻及口腔藥品', url: yt('dQD5WDwNi4w'), lang: '中文', source: VGH }],
  'eye-ointment': [{ label: '特殊劑型藥品使用指導 3：眼耳鼻及口腔藥品', url: yt('dQD5WDwNi4w'), lang: '中文', source: VGH }],
  'nasal-spray': [{ label: '特殊劑型藥品使用指導 3：眼耳鼻及口腔藥品', url: yt('dQD5WDwNi4w'), lang: '中文', source: VGH }],
  'ear-drops': [{ label: '特殊劑型藥品使用指導 3：眼耳鼻及口腔藥品', url: yt('dQD5WDwNi4w'), lang: '中文', source: VGH }],
  'transdermal-patch': [
    { label: '特殊劑型藥品使用指導 4：皮膚貼片', url: yt('__mAlSa7gGE'), lang: '中文', source: VGH },
    { label: '吩坦尼穿皮貼片衛教影片', url: yt('tZmY4Pm4gMM'), lang: '中文', source: '成大醫院藥劑部' },
  ],
  'topical-patch': [{ label: '特殊劑型藥品使用指導 4：皮膚貼片', url: yt('__mAlSa7gGE'), lang: '中文', source: VGH }],
  sublingual: [{ label: '耐絞寧衛教（語音）', url: yt('WDirgPTPQvk'), lang: '中文', source: '奇美醫院藥劑部' }],
};
