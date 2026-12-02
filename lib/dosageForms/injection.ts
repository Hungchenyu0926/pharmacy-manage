import type { DosageBrand, DosageForm } from '@/types';
import { biologicAutoinjectorT, biologicPrefilledSyringeT, anticoagulantSyringeT, epinephrineAutoinjectorT } from './injectionI18n';

// 其他注射筆（第四批之一）：生物製劑自動注射筆／預充填針筒、抗凝預充填針、腎上腺素自動注射筆。
// 品牌依食藥署藥品許可證開放資料（InfoId 36）篩選：未註銷且有效日期未過，查證日 2026-12-01。
// 許可證資料只寫「注射劑」，不分筆或針筒；同一張許可證常同時有兩種包裝。裝置欄依品名與原廠包裝整理，
// 無法確定的寫「筆或針筒（依包裝）」，以實際調劑的包裝為準。
// 2026-12-01 再依許可證「包裝」欄位（如「注射筆」「預充填注射針筒裝」）核對裝置；包裝欄只寫「盒裝」的仍依品名與原廠包裝判斷。
// 未列入：只供靜脈點滴的品項（Stelara／Steqeyma／Skyrizi／Tremfya／Actemra／Avtozma 靜脈劑型、Orencia 凍晶）、
// 需醫療人員泡製的凍晶粉（Enbrel 凍晶、Nucala 凍晶、Xolair 凍晶）、癌症與眼內注射、血友病及罕病用藥、
// 小瓶裝肝素（Heparin、Innohep、Fragmin 2,500 IU/mL、Conpac）、一般腎上腺素安瓿。
// Methotrexate：台灣只有一般注射液（無自打筆），不另立頁面。

const VERSION = '2026-12-01';
const CHECKED = '2026-12-01';

const tfda = [
  { label: '食藥署 西藥許可證及仿單查詢', url: 'https://lmspiq.fda.gov.tw/web/' },
  { label: '食藥署 藥品許可證開放資料（品牌查證來源）', url: 'https://data.fda.gov.tw/' },
];

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const TPE = 'https://www-ws.gov.taipei/001/Upload/446/relfile/22055/9101903/';
const TPECH = '臺北市立聯合醫院藥劑科';
const SKH = '新光醫院藥劑部';
type Refs = NonNullable<DosageForm['references']>;
type Videos = NonNullable<DosageForm['videos']>;

// 單張都已下載核對內容；影片以 YouTube 搜尋結果標題與頻道確認
const refEnbrel = { label: '恩博針筒裝注射劑（預充注射筆）50 毫克用藥指導單張', org: TPECH, file: `${TPE}639f63b5-8a5a-4ee7-90b3-faed6a894833.pdf` };
const autoRefs: Refs = [
  { label: '復邁／安捷達／修邁（adalimumab）用藥指導單張', org: TPECH, file: `${TPE}b886d71f-2be7-4f93-97eb-24a7da91ea33.pdf` },
  { label: '復邁／友福邁／修邁（adalimumab）用藥指導單張（另一版，含友福邁）', org: TPECH, file: 'https://www-ws.gov.taipei/001/Upload/446/relfile/22055/9550099/00172d78-010b-426d-953d-8b6b4597016f.pdf' },
  { label: '可善挺注射液劑（Cosentyx）用藥指導單張', org: TPECH, file: `${TPE}98d6b6c3-808d-4462-98de-1c1a68ffa50c.pdf` },
  refEnbrel,
  { label: 'Dupixent 300 毫克預充填筆 中文使用說明', org: '原廠（Regeneron）', file: 'https://regeneron.com/downloads/dupixent_300mg_pfp_ifu-chinese.pdf' },
];
const autoVideos: Videos = [
  { label: '杜避炎完美操作全紀錄', url: yt('0A5zzfc57yA'), lang: '中文', source: '亞東醫院藥劑部（PHARMASISTER）' },
  { label: 'Repatha 瑞百安操作衛教影片', url: yt('q-OxREOA6aQ'), lang: '中文', source: '臺北醫學大學附設醫院' },
  { label: 'Praluent 保脂通注射劑衛教影片', url: yt('G6K6lQOOG9U'), lang: '中文', source: '臺北醫學大學附設醫院' },
  { label: 'Evolocumab 自動注射筆使用方法', url: yt('y6WKiXs_GTA'), lang: '中文', source: '藥物教育資源中心 DERC' },
  { label: '達癬治注射劑（Taltz）', url: yt('JQjHwuO_o5M'), lang: '中文', source: SKH },
  { label: '特諾雅注射液（Tremfya）', url: yt('9EM2uP2ykv4'), lang: '中文', source: SKH },
  { label: 'HUMIRA 復邁針劑使用教學', url: yt('QECTTeNzqd8'), lang: '中文', source: '送子鳥生殖中心' },
];
const pfsRefs: Refs = [
  { label: '恩瑞舒針筒裝皮下注射劑（Orencia）用藥指導單張', org: TPECH, file: `${TPE}eed0d58b-7642-4a45-98f6-e1578c899b1a.pdf` },
  refEnbrel,
  { label: '杜避炎注射劑 300 毫克（預填注射器）藥品使用指導單張', org: '臺北醫學大學附設醫院藥劑部', file: 'https://www.tmuh.org.tw/UploadFile/files/%E8%97%A5%E5%8A%91%E9%83%A8/%E7%94%A8%E8%97%A5%E8%AB%AE%E8%A9%A2%E4%B8%AD%E5%BF%83-%E8%A1%9B%E6%95%99%E5%96%AE%E5%BC%B5/202211/%E5%A4%96%E7%94%A8%E9%87%9D%E5%8A%91/9042-Dupixent%20300mg%20%E6%9D%9C%E9%81%BF%E7%82%8E%E6%B3%A8%E5%B0%84%E5%8A%91(Dupilumab).pdf' },
];
const pfsVideos: Videos = [
  { label: '恩博針筒裝注射劑（Enbrel）', url: yt('-9u4YaNmvZg'), lang: '中文', source: '衛生福利部雙和醫院藥劑部' },
  { label: '恩博注射劑（Enbrel）', url: yt('kHs0EP8-NN8'), lang: '中文', source: SKH },
  { label: 'Actemra 注射衛教影片', url: yt('hOc3uL4alwI'), lang: '中文', source: '萬芳醫院藥劑部' },
  { label: 'CIMZIA 欣膝亞針劑使用教學', url: yt('JnZ7039JjNc'), lang: '中文', source: '送子鳥生殖中心' },
];

const PEN = '自動注射筆';
const PFS = '預充填針筒';
const EITHER = '筆或針筒（依包裝）';
const b = (brand: string, ingredient: string, device: string, licenseNo: string, use: string): DosageBrand =>
  ({ brand, ingredient, device: `${device}｜${use}`, licenseNo });

// 生物製劑（皮下自打）：兩頁共用同一份清單，依裝置篩選；「依包裝」的兩頁都列
const biologics: DosageBrand[] = [
  b('復邁注射劑 Humira 40 mg', 'adalimumab', EITHER, '衛部菌疫輸字第001039號', '類風濕、僵直、乾癬、腸炎等'),
  b('復邁注射劑 80 mg Humira', 'adalimumab', PEN, '衛部菌疫輸字第001114號', '類風濕、僵直、乾癬、腸炎等'),
  b('復邁注射劑 20 mg Humira', 'adalimumab', PFS, '衛部菌疫輸字第001112號', '兒童適應症'),
  b('安捷達注射液 Amgevita', 'adalimumab', EITHER, '衛部菌疫輸字第001098號', 'Humira 生物相似藥'),
  b('復優注射劑 Hulio', 'adalimumab', EITHER, '衛部菌疫輸字第001149號', 'Humira 生物相似藥'),
  b('"卡比" 修邁注射劑 Idacio', 'adalimumab', EITHER, '衛部菌疫輸字第001154號', 'Humira 生物相似藥'),
  b('友福邁 40 毫克預充填注射液 Yuflyma', 'adalimumab', EITHER, '衛部菌疫輸字第001205號', 'Humira 生物相似藥'),
  b('艾瑞姆注射液 Hyrimoz', 'adalimumab', EITHER, '衛部菌疫輸字第001315號', 'Humira 生物相似藥'),
  b('恩博針筒裝注射劑 50 毫克 Enbrel', 'etanercept', EITHER, '衛署菌疫輸字第000846號', '類風濕、僵直、乾癬'),
  b('恩博針筒裝注射劑 25 毫克 Enbrel', 'etanercept', PFS, '衛署菌疫輸字第000851號', '類風濕、僵直、乾癬'),
  b('爾瑞易注射液 Erelzi', 'etanercept', EITHER, '衛部菌疫輸字第001139號', 'Enbrel 生物相似藥'),
  b('能奔注射劑 Nepexto', 'etanercept', EITHER, '衛部菌疫輸字第001180號', 'Enbrel 生物相似藥'),
  b('欣普尼注射液 Simponi', 'golimumab', EITHER, '衛署菌疫輸字第000911號', '類風濕、僵直、乾癬性關節炎'),
  b('欣膝亞 200 毫克/毫升注射液 Cimzia', 'certolizumab pegol', PFS, '衛部菌疫輸字第001024號', '類風濕、僵直、乾癬'),
  b('恩瑞舒針筒裝皮下注射劑 125 毫克 Orencia', 'abatacept', EITHER, '衛部菌疫輸字第000945號', '類風濕性關節炎'),
  b('安挺樂皮下注射劑 162 毫克 Actemra', 'tocilizumab', EITHER, '衛部菌疫輸字第000977號', '類風濕、巨細胞動脈炎'),
  b('安妥邁皮下注射劑 162 毫克 Avtozma', 'tocilizumab', EITHER, '衛部菌疫輸字第001306號', 'Actemra 生物相似藥'),
  b('類希瑪 皮下注射液 Remsima SC', 'infliximab', PFS, '衛部菌疫輸字第001155號', '類風濕、腸炎（皮下劑型）'),
  b('可善挺注射液劑 150 毫克/毫升 Cosentyx', 'secukinumab', EITHER, '衛部菌疫輸字第000991號', '乾癬、乾癬性關節炎、僵直'),
  b('達癬治注射劑 Taltz', 'ixekizumab', EITHER, '衛部菌疫輸字第001063號', '乾癬、乾癬性關節炎、僵直'),
  b('本能適注射液 160 毫克/毫升 Bimzelx', 'bimekizumab', PFS, '衛部菌疫輸字第001289號', '乾癬、乾癬性關節炎、僵直'),
  b('立美西膚皮下注射劑 210 毫克 Lumicef', 'brodalumab', PFS, '衛部菌疫輸字第001076號', '乾癬'),
  b('喜達諾注射液 Stelara', 'ustekinumab', EITHER, '衛署菌疫輸字第000920號', '乾癬、克隆氏症、潰瘍性結腸炎'),
  b('"瑞士" 喜達諾注射液 Stelara', 'ustekinumab', EITHER, '衛部菌疫輸字第000957號', '乾癬、克隆氏症、潰瘍性結腸炎'),
  b('始達邁注射液 Steqeyma', 'ustekinumab', PFS, '衛部菌疫輸字第001305號', 'Stelara 生物相似藥'),
  b('特諾雅注射液 Tremfya', 'guselkumab', EITHER, '衛部菌疫輸字第001077號', '乾癬、乾癬性關節炎、腸炎'),
  b('喜開悅 150 mg/ml 注射劑 Skyrizi', 'risankizumab', EITHER, '衛部菌疫輸字第001166號', '乾癬、乾癬性關節炎、克隆氏症'),
  b('益路取注射液 Ilumetri', 'tildrakizumab', PFS, '衛部菌疫輸字第001332號', '乾癬'),
  b('隆保注射劑 100 毫克/毫升 Omvoh', 'mirikizumab', PEN, '衛部菌疫輸字第001246號', '潰瘍性結腸炎、克隆氏症（皮下維持劑量）'),
  b('安潰悠皮下注射劑 108 毫克 Entyvio SC', 'vedolizumab', EITHER, '衛部菌疫輸字第001186號', '潰瘍性結腸炎、克隆氏症（皮下劑型）'),
  b('杜避炎注射劑 300 毫克 Dupixent', 'dupilumab', EITHER, '衛部菌疫輸字第001082號', '異位性皮膚炎、氣喘、鼻息肉等'),
  b('杜避炎注射劑 200 毫克 Dupixent', 'dupilumab', PFS, '衛部菌疫輸字第001133號', '異位性皮膚炎、氣喘、鼻息肉等'),
  b('異可適注射劑 Ebglyss', 'lebrikizumab', PEN, '衛部菌疫輸字第001265號', '異位性皮膚炎'),
  b('喜瑞樂注射液劑 150 毫克/毫升 Xolair', 'omalizumab', EITHER, '衛部菌疫輸字第001062號', '過敏性氣喘、慢性蕁麻疹、鼻息肉'),
  b('休敏樂注射液劑 150 毫克/毫升 Omlyclo', 'omalizumab', PFS, '衛部菌疫輸字第001316號', 'Xolair 生物相似藥'),
  b('舒肺樂注射劑 100 毫克/毫升 Nucala', 'mepolizumab', EITHER, '衛部菌疫輸字第001144號', '嚴重嗜酸性氣喘等'),
  b('肺昇朗注射液劑 30 毫克 Fasenra', 'benralizumab', EITHER, '衛部菌疫輸字第001101號', '嚴重嗜酸性氣喘'),
  b('泰莎樂注射液劑 210 毫克 Tezspire', 'tezepelumab', EITHER, '衛部菌疫輸字第001215號', '嚴重氣喘'),
  b('瑞百安注射液 Repatha', 'evolocumab', EITHER, '衛部菌疫輸字第001033號', '降血脂（LDL）'),
  b('"安進" 瑞百安注射液 Repatha', 'evolocumab', EITHER, '衛部罕菌疫輸字第000018號', '家族性高膽固醇血症'),
  b('保脂通注射劑 75 毫克 Praluent', 'alirocumab', EITHER, '衛部菌疫輸字第001037號', '降血脂（LDL）'),
  b('保脂通注射劑 150 毫克/毫升 Praluent', 'alirocumab', EITHER, '衛部菌疫輸字第001038號', '降血脂（LDL）'),
  b('樂脂益注射劑 Leqvio', 'inclisiran', PFS, '衛部藥輸字第028761號', '降血脂（由醫療人員施打）'),
  b('恩疼停注射劑 Emgality', 'galcanezumab', PEN, '衛部菌疫輸字第001113號', '預防偏頭痛'),
  b('恩疼停注射劑 100 毫克/毫升 Emgality', 'galcanezumab', PEN, '衛部菌疫輸字第001141號', '預防叢發性頭痛'),
  b('艾久維注射液 Ajovy', 'fremanezumab', EITHER, '衛部菌疫輸字第001138號', '預防偏頭痛'),
  b('可喜達注射液 20 毫克/0.4 毫升 Kesimpta', 'ofatumumab', PEN, '衛部罕菌疫輸字第000035號', '多發性硬化症'),
  b('柯珮鬆注射液 40 毫克 Copaxone', 'glatiramer acetate', PFS, '衛部罕藥輸字第000035號', '多發性硬化症'),
  b('柯珮鬆注射液 20 毫克 Copaxone', 'glatiramer acetate', PFS, '衛部罕藥輸字第000033號', '多發性硬化症'),
];

const biologicSources = [
  { label: '中華民國風濕病醫學會（生物製劑衛教資訊）', url: 'https://www.rheum.org.tw/' },
  { label: '台灣皮膚科醫學會', url: 'https://www.dermatology.org.tw/' },
  { label: '疾管署 結核病防治（使用生物製劑前的潛伏結核篩檢）', url: 'https://www.cdc.gov.tw/Category/Page/oz11rf5rsFKxEdvQ2OqQGA' },
  ...tfda,
];

const biologicRedFlags = [
  '發燒、畏寒、喉嚨痛、咳嗽、排尿疼痛、傷口紅腫化膿等感染徵象 → 先暫停下一次注射並聯絡醫師（不要自己決定恢復）。',
  '咳嗽超過 2 週、夜間盜汗、體重減輕 → 轉介評估結核病。',
  '注射後出現全身蕁麻疹、嘴唇或眼皮腫、呼吸困難 → 立即就醫（嚴重過敏）。',
  '注射部位紅腫持續擴大超過數天、發熱疼痛 → 轉介。',
  '使用 dupilumab 等藥物後眼睛紅、癢、分泌物增加 → 轉介眼科或皮膚科評估結膜炎。',
  '計畫懷孕、已懷孕、要開刀、要打疫苗（尤其活性減毒疫苗）→ 提醒先告知開藥醫師。',
];

const biologicStorage = [
  '冷藏 2–8°C，放原包裝避光，不可冷凍；結凍過不可使用。',
  '部分品牌可在室溫放一段時間（天數與最高溫度依各品牌仿單）；拿出冰箱後在盒子寫日期，超過天數就丟。',
  '外出或旅行：放保冷袋隨身攜帶，不要託運，也不要直接貼著冰塊。',
  '藥液混濁、變色或有顆粒，或筆／針筒摔過、外觀破損 → 不要用，聯絡藥局。',
];

const biologicDisposal = [
  '自動注射筆與預充填針筒都是單次使用：用完整支放進有蓋硬質容器（例如洗衣精瓶），約 8 分滿封好，帶回醫療院所或有回收服務的藥局。',
  '不要把針蓋套回、不要拆解筆身。',
];

export const biologicAutoinjector: DosageForm = {
  slug: 'biologic-autoinjector',
  image: '/dosage-forms/biologic-autoinjector.webp',
  references: autoRefs,
  videos: autoVideos,
  title: '生物製劑自動注射筆',
  summary: '一支打一次、按住就自動注射的生物製劑筆（風濕、乾癬、異位性皮膚炎、氣喘、降血脂、偏頭痛等）。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '核對品名、劑量與注射間隔（每 1、2、4 週或每月不同）；確認在有效期限內，觀察窗藥液清澈、無顆粒。',
      '注射前依仿單從冰箱取出回溫（常見 15–45 分鐘，依品牌而定）；不可用熱水、微波或陽光加熱，回溫時不要拔蓋。',
      '洗手；選擇注射部位：腹部（避開肚臍周圍約 5 公分）或大腿前側；由照顧者注射時可用上臂外側。避開瘀青、紅腫、乾癬斑塊或疤痕處，每次輪替。',
      '酒精棉消毒，待乾。準備好要注射時才拔除針蓋，拔蓋後不要再蓋回去。',
      '筆身垂直 90 度緊壓皮膚（部分品牌需捏起皮膚，依仿單），按下按鈕或下壓筆身啟動，聽到第一聲「喀」開始注射。',
      '持續緊壓不動，直到觀察窗完全變色或聽到第二聲「喀」，再依仿單多停幾秒，然後垂直拿起。',
      '注射處如有一點血，用棉球輕壓，不要搓揉；整支筆丟進硬質容器。',
    ],
    mistakes: [
      '筆沒壓緊或太早拿起，藥液噴出、劑量不足（最常見）。',
      '把筆拿反，按鈕端對著皮膚；或按住按鈕時不小心用拇指蓋住針端。',
      '沒有回溫就注射，造成刺痛；或為了回溫用熱水泡、放太陽下。',
      '漏打後自行加倍，或記錯注射間隔；各藥漏打規則不同，應依仿單或詢問藥師。',
      '發燒感染時照常注射，沒有先問醫師。',
      '注射在乾癬斑塊、瘀青或疤痕上，影響吸收。',
    ],
    storage: biologicStorage,
    disposal: biologicDisposal,
    redFlags: biologicRedFlags,
    teachBack: [
      '說得出自己的藥名、多久打一次、下次注射日期。',
      '知道要從冰箱拿出來回溫，以及回溫多久。',
      '示範垂直緊壓、聽到兩聲或觀察窗變色才拿起。',
      '說得出可以打的部位，以及要避開肚臍周圍。',
      '知道發燒或感染時先問醫師，不要自己照打。',
      '知道用過的筆丟進硬質容器、帶回藥局或醫院。',
    ],
  },
  handout: {
    ...biologicAutoinjectorT,
    zh: {
      title: '生物製劑注射筆，這樣打',
      steps: [
        '確認藥名、劑量，和多久打一次。',
        '照說明書的時間，先把筆從冰箱拿出來放室溫回溫，不要拔蓋、不要加熱。',
        '洗手，選肚子（離肚臍遠一點）或大腿前側，每次換位置，避開瘀青和傷口。',
        '用酒精棉擦皮膚，等乾。要打的時候才拔掉針蓋。',
        '筆垂直緊壓在皮膚上，按下去開始打，會聽到「喀」一聲。',
        '一直壓著不要動，等到小窗戶完全變色或聽到第二聲「喀」，再停幾秒才拿起來。',
        '用過的筆整支丟進硬的塑膠瓶。',
      ],
      tips: [
        '在月曆上記下次要打的日期。',
        '藥放冰箱冷藏，不要放冷凍庫；出門放保冷袋隨身帶。',
        '忘記打的時候，不要自己多打一次，先問藥師。',
        '要打疫苗、開刀、看牙或準備懷孕，先告訴醫師你在打這個藥。',
      ],
      whenToAsk: [
        '發燒、咳嗽、尿尿會痛、傷口化膿等感染症狀（先問醫師再打下一針）',
        '咳嗽好幾週、晚上盜汗、體重變輕',
        '打完全身起疹子、嘴唇腫、呼吸困難（請馬上就醫）',
        '打針的地方越來越紅腫、好幾天都沒消',
      ],
    },
  },
  brands: biologics.filter(x => !x.device.startsWith(PFS)),
  brandsCheckedAt: CHECKED,
  sources: biologicSources,
};

export const biologicPrefilledSyringe: DosageForm = {
  slug: 'biologic-prefilled-syringe',
  image: '/dosage-forms/biologic-prefilled-syringe.webp',
  references: pfsRefs,
  videos: pfsVideos,
  title: '生物製劑預充填針筒',
  summary: '藥已經裝好在針筒裡、要自己推活塞的生物製劑（打完多半會自動縮針或套上護套）。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '核對品名、劑量與注射間隔；確認在有效期限內，藥液清澈、無顆粒。',
      '依仿單從冰箱取出回溫（常見 15–45 分鐘）；回溫時不要拔針蓋，不可加熱。',
      '洗手；注射部位：腹部（避開肚臍周圍約 5 公分）、大腿前側；照顧者注射可用上臂外側。每次輪替，避開瘀青、紅腫、乾癬斑塊或疤痕。',
      '酒精棉消毒待乾；拿著針筒身（不要拉活塞），直直拔下針蓋；預充填針筒裡的小氣泡不用排掉。',
      '一手輕捏起皮膚，以 45 度（或依仿單 45–90 度）把針完全刺入。',
      '慢慢把活塞推到底，讓藥全部打完；有安全裝置的針筒，推到底後放開活塞，針會自動縮回或被護套蓋住。',
      '拔針後如有出血用棉球輕壓，不要搓揉；針筒整支丟進硬質容器。',
    ],
    mistakes: [
      '把預充填針筒裡的氣泡推掉，連帶推掉部分藥液。',
      '活塞沒推到底就拔針，導致安全裝置沒啟動、劑量不足。',
      '握著活塞拔針蓋，把藥推出來。',
      '沒有回溫就注射，造成刺痛。',
      '漏打後自行加倍，或記錯注射間隔。',
      '發燒感染時照常注射，沒有先問醫師。',
    ],
    storage: biologicStorage,
    disposal: biologicDisposal,
    redFlags: biologicRedFlags,
    teachBack: [
      '說得出自己的藥名、多久打一次、下次注射日期。',
      '知道要回溫，以及不用排氣泡。',
      '示範捏皮、45 度進針、活塞推到底再放開。',
      '說得出可以打的部位，以及要避開肚臍周圍。',
      '知道發燒或感染時先問醫師，不要自己照打。',
      '知道用過的針筒丟進硬質容器、帶回藥局或醫院。',
    ],
  },
  handout: {
    ...biologicPrefilledSyringeT,
    zh: {
      title: '生物製劑針筒，這樣打',
      steps: [
        '確認藥名、劑量，和多久打一次。',
        '照說明書的時間，先把針筒從冰箱拿出來回溫，不要拔針蓋、不要加熱。',
        '洗手，選肚子（離肚臍遠一點）或大腿前側，每次換位置，避開瘀青和傷口。',
        '用酒精棉擦皮膚，等乾。拿著針筒身體，直直拔掉針蓋，裡面的小氣泡不用推掉。',
        '一手輕輕捏起皮膚，針斜斜整根插進去。',
        '慢慢把活塞推到底，把藥全部打完，再放開活塞。',
        '用過的針筒整支丟進硬的塑膠瓶。',
      ],
      tips: [
        '在月曆上記下次要打的日期。',
        '藥放冰箱冷藏，不要放冷凍庫；出門放保冷袋隨身帶。',
        '忘記打的時候，不要自己多打一次，先問藥師。',
        '要打疫苗、開刀、看牙或準備懷孕，先告訴醫師你在打這個藥。',
      ],
      whenToAsk: [
        '發燒、咳嗽、尿尿會痛、傷口化膿等感染症狀（先問醫師再打下一針）',
        '咳嗽好幾週、晚上盜汗、體重變輕',
        '打完全身起疹子、嘴唇腫、呼吸困難（請馬上就醫）',
        '打針的地方越來越紅腫、好幾天都沒消',
      ],
    },
  },
  brands: biologics.filter(x => !x.device.startsWith(PEN)),
  brandsCheckedAt: CHECKED,
  sources: biologicSources,
};

export const anticoagulantSyringe: DosageForm = {
  slug: 'anticoagulant-syringe',
  image: '/dosage-forms/anticoagulant-syringe.webp',
  references: [
    { label: '克立生注射劑仿單（含皮下注射技巧：捏起皮膚、整支針垂直刺入）', org: '臺北市政府網站公告仿單', file: 'https://www-ws.gov.taipei/001/Upload/446/relfile/40522/7414976/96deaa86-a18b-493a-a6f0-623874afe0bf.pdf' },
  ],
  videos: [
    { label: '克立生 Clexane（抗凝血針劑）針劑使用教學', url: yt('d_vsj3Q80gI'), lang: '中文', source: '茂盛醫院' },
    { label: '愛栓通 Arixtra（抗凝血針劑）針劑使用教學', url: yt('YGypCkdCO2c'), lang: '中文', source: '茂盛醫院' },
  ],
  title: '抗凝血預充填針（打肚皮）',
  summary: '低分子量肝素與 fondaparinux 預充填針，常用於術後或住院後預防血栓、治療深部靜脈栓塞。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '核對品名、劑量與每天打幾次（每 12 或 24 小時）；固定時間注射。',
      '洗手；採坐姿或半躺，注射在腹部，距離肚臍至少 5 公分，左右兩側輪流。',
      '酒精棉消毒待乾；直直拔下針蓋。針筒內的氣泡不要排掉（避免藥液流失、皮膚瘀青）。',
      '用拇指和食指捏起一團皮膚，整個注射過程都保持捏住。',
      '針垂直 90 度整根刺入捏起的皮膚中。',
      '慢慢把活塞推到底；有安全裝置的品牌，推到底後放開或依仿單用力推，護套會蓋住針頭。',
      '拔針後放開皮膚；不要搓揉注射處（會增加瘀青），可用棉球輕壓。',
    ],
    mistakes: [
      '排掉氣泡，或在針尖留下藥滴，造成皮膚瘀青。',
      '打完搓揉注射部位。',
      '捏起的皮膚在推藥過程中放掉，或斜斜淺打。',
      '總是打在同一側，或太靠近肚臍、疤痕。',
      '同時自行服用阿斯匹靈、止痛藥（NSAIDs）或某些保健品，增加出血風險。',
      '漏打時自行補兩針。',
    ],
    storage: [
      '室溫保存（25°C 以下），不需冷藏，不可冷凍。',
      '放在小孩拿不到的地方。',
    ],
    disposal: [
      '用過的針筒（含已啟動護套的）整支放入有蓋硬質容器，約 8 分滿封好，帶回醫療院所或有回收服務的藥局。',
    ],
    redFlags: [
      '黑便、血便、吐血、尿液變紅或茶色 → 立即就醫。',
      '流鼻血或牙齦出血很久止不住、身上出現大片不明瘀青 → 就醫。',
      '跌倒撞到頭（即使當下沒有不舒服）、劇烈頭痛、意識改變 → 立即就醫。',
      '單腳突然腫脹疼痛、突然胸痛或喘 → 立即就醫（可能是血栓）。',
      '要拔牙、做胃鏡或任何手術前 → 先告知醫師正在使用抗凝血針。',
      '腎功能不好、體重很輕、高齡者 → 確認醫師已依此調整劑量。',
    ],
    teachBack: [
      '說得出自己的藥名、劑量、每天打幾次與時間。',
      '示範在肚臍旁 5 公分外、捏起皮膚、垂直整根刺入。',
      '知道不排氣泡、打完不搓揉。',
      '說得出要立即就醫的出血徵象。',
      '知道不能自己加吃阿斯匹靈或止痛藥。',
    ],
  },
  handout: {
    ...anticoagulantSyringeT,
    zh: {
      title: '抗凝血針（打肚皮），這樣打',
      steps: [
        '確認藥名、劑量，以及每天打幾次、幾點打。',
        '洗手，坐著或半躺，選肚子，離肚臍至少五公分，左右兩邊輪流。',
        '用酒精棉擦皮膚，等乾。直直拔掉針蓋，裡面的氣泡不要推掉。',
        '用手指捏起一團肚皮，打針的時候都不要放開。',
        '針垂直整根插進捏起來的皮膚，慢慢把藥推到底。',
        '拔出針再放開皮膚，不要搓揉打針的地方。',
        '用過的針筒整支丟進硬的塑膠瓶。',
      ],
      tips: [
        '肚皮有一點小瘀青是常見的，不要搓揉會比較少。',
        '不要自己吃阿斯匹靈、止痛藥或保健品，先問藥師。',
        '看牙、拔牙、做胃鏡或開刀前，先告訴醫師你在打這個針。',
        '忘記打的時候，不要自己多打一針，先問藥師。',
      ],
      whenToAsk: [
        '大便黑色或有血、吐血、尿液變紅（請馬上就醫）',
        '流鼻血、牙齦出血一直止不住，或身上出現大片瘀青',
        '跌倒撞到頭、劇烈頭痛（請馬上就醫）',
        '一隻腳突然腫痛、突然胸痛或很喘（請馬上就醫）',
      ],
    },
  },
  brands: [
    b('克立生注射劑 Clexane', 'enoxaparin', PFS, '衛署藥輸字第022177號', '預防／治療血栓'),
    b('"麥森艾佛特" 克立生注射劑 Clexane', 'enoxaparin', PFS, '衛署藥輸字第022354號', '預防／治療血栓'),
    b('弗列明注射劑 5,000 國際單位/0.2 毫升 Fragmin', 'dalteparin', PFS, '衛署藥輸字第019376號', '預防／治療血栓'),
    b('愛栓通注射劑 2.5 毫克/0.5 毫升 Arixtra', 'fondaparinux', PFS, '衛署藥輸字第025126號', '預防血栓'),
  ],
  brandsCheckedAt: CHECKED,
  sources: [
    { label: '台灣血栓暨止血學會', url: 'https://www.tsth.org.tw/' },
    ...tfda,
  ],
};

export const epinephrineAutoinjector: DosageForm = {
  slug: 'epinephrine-autoinjector',
  image: '/dosage-forms/epinephrine-autoinjector.webp',
  references: [
    { label: 'EpiPen 與少兒版 EpiPen 腎上腺素自動注射器使用指示（繁體中文，2017）', org: '澳洲臨床免疫及過敏學會 ASCIA', file: 'https://www.allergy.org.au/images/stories/anaphylaxis/2017/give/Chinese_Trad_ASCIA_PCC_How_to_give_EpiPen_2017_UPDATED_FINAL.pdf' },
  ],
  videos: [
    { label: '艾筆腎上腺素注射劑', url: yt('djYwwJEEgjo'), lang: '中文', source: SKH },
    { label: '如何使用腎上腺素急救筆？兒科主治醫師示範', url: yt('xsWX9FBvfQc'), lang: '中文', source: '奇美醫學中心（健康台灣頻道）' },
    { label: 'EpiPen 注射型腎上腺素：緊急過敏緩解用藥', url: yt('FzA9SFK4fJg'), lang: '中文', source: 'PAARDCGMH 頻道' },
  ],
  title: '腎上腺素自動注射筆',
  summary: '嚴重過敏（全身性過敏反應）時，自己或家人立刻打在大腿外側的急救筆。',
  status: 'reviewed',
  version: VERSION,
  pharmacist: {
    steps: [
      '出現嚴重過敏症狀（呼吸困難、喉嚨緊、嘴唇或舌頭腫、全身蕁麻疹合併頭暈、血壓下降、反覆嘔吐）時，不要猶豫，立刻使用。',
      '口訣：「藍色朝天，橘色朝腿」。用拳頭握住筆身，拇指不要蓋住任何一端。',
      '直直拉掉藍色安全蓋。',
      '把橘色端垂直對準大腿外側中段（可隔著衣褲），用力下壓直到聽到「喀」一聲。',
      '保持壓住不動，依手上包裝說明的秒數（目前仿單為 3 秒；舊版為 10 秒），再拔出；按摩注射處約 10 秒。',
      '立刻撥 119，告知用了腎上腺素筆；即使症狀改善也要就醫（可能出現第二波反應）。',
      '平躺並抬高雙腳；若呼吸困難可坐起；不要突然站起走動。症狀未改善且醫師有開第二支時，可在 5–15 分鐘後於另一側大腿再打一支。',
    ],
    mistakes: [
      '猶豫不打、先吃抗組織胺或等待觀察，延誤急救（腎上腺素是第一線）。',
      '拿反，用拇指壓住橘色端，誤打進手指。',
      '打在臀部、手、腳或靜脈。',
      '壓的時間不夠就拿起來。',
      '打完症狀好轉就不去急診。',
      '過期、藥液變褐色或混濁仍然使用；或只帶一支、放在車上高溫處。',
    ],
    storage: [
      '室溫保存（20–25°C），不可冷藏或冷凍，避免陽光直射與車內高溫。',
      '放在原本的保護管中，隨身攜帶；建議隨時帶 2 支。',
      '每隔一段時間從觀察窗檢查：藥液應清澈無色；變色、混濁或有沉澱就要更換。',
      '記下有效期限，到期前回診換新；學校、托育機構或家人都要知道放在哪裡、怎麼用。',
    ],
    disposal: [
      '用過的筆放回保護管，帶去急診交給醫護人員或帶回醫療院所處理。',
    ],
    redFlags: [
      '用了腎上腺素筆 → 一律撥 119 或立即到急診，不論症狀是否改善。',
      '誤打進手指或手掌 → 立即就醫（可能造成局部缺血）。',
      '劑量選擇：體重約 15–30 公斤用 0.15 mg（EpiPen Jr），30 公斤以上用 0.3 mg；體重變化大的兒童回診確認劑量。',
      '同時有心臟病、高血壓、甲狀腺亢進或使用乙型阻斷劑者 → 仍應在需要時使用，但要讓醫師事先評估。',
      '筆快過期或已使用 → 盡快回診補開。',
    ],
    teachBack: [
      '說得出什麼症狀時要打。',
      '用練習筆示範：藍色朝天、橘色朝腿、拉安全蓋、壓到喀一聲並停留。',
      '說得出打在大腿外側，可以隔著褲子。',
      '說得出打完一定要撥 119。',
      '知道筆要室溫保存、隨身帶、注意有效期限。',
    ],
  },
  handout: {
    ...epinephrineAutoinjectorT,
    zh: {
      title: '腎上腺素筆（嚴重過敏急救），這樣打',
      steps: [
        '呼吸困難、喉嚨緊、嘴唇或舌頭腫、全身起疹子又頭暈時，馬上打，不要等。',
        '記住：「藍色朝天，橘色朝腿」，用拳頭握住筆。',
        '把藍色安全蓋直直拉掉。',
        '橘色那一端對準大腿外側，可以隔著褲子，用力壓下去，聽到「喀」一聲。',
        '壓住不動，照包裝上說的秒數再拿起來，揉一揉打針的地方。',
        '馬上撥 119，就算覺得好多了也要去急診。',
        '躺下把腳抬高；很喘的話可以坐著。',
      ],
      tips: [
        '筆要隨身帶，最好帶兩支；放室溫，不要放冰箱或車上。',
        '常看小窗戶，藥水要清清的；變色、混濁或過期就要換新。',
        '家人、老師都要知道筆放在哪裡、怎麼打。',
        '用過的筆放回盒子，帶去醫院。',
      ],
      whenToAsk: [
        '打過腎上腺素筆（一定要馬上就醫）',
        '不小心打到手指（請馬上就醫）',
        '筆快過期或已經用掉',
        '小孩體重變了，不確定劑量對不對',
      ],
    },
  },
  brands: [
    b('艾筆腎上腺素注射筆 0.3 毫克/次 EpiPen', 'epinephrine', PEN, '衛署藥輸字第025223號', '體重 30 公斤以上'),
    b('艾筆小兒腎上腺素注射筆 0.15 毫克/次 EpiPen Jr', 'epinephrine', PEN, '衛署藥輸字第025133號', '體重約 15–30 公斤'),
  ],
  brandsCheckedAt: CHECKED,
  sources: [
    { label: 'Shaker MS, et al. Anaphylaxis—a 2020 practice parameter update. J Allergy Clin Immunol 2020｜PMID 32001253', url: 'https://pubmed.ncbi.nlm.nih.gov/32001253/' },
    { label: '台灣氣喘衛教學會', url: 'https://www.asthma-edu.org.tw/' },
    ...tfda,
  ],
};

export const injectionForms: DosageForm[] = [biologicAutoinjector, biologicPrefilledSyringe, anticoagulantSyringe, epinephrineAutoinjector];
