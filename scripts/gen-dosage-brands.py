"""從食藥署「全部藥品許可證」開放資料（InfoId 36，36_3.json）產生通用劑型的品牌清單。

用法：python scripts/gen-dosage-brands.py <36_3.json 路徑> [查證日期 YYYY-MM-DD]
輸出：lib/dosageForms/generated/<slug>.json（只收「未註銷且有效日期未過」的許可證，依許可證去重）

資料下載：https://data.fda.gov.tw/opendata/exportDataList.do?method=ExportData&InfoId=36&logType=3
"""
import datetime
import json
import os
import re
import sys

OUT = os.path.join(os.path.dirname(__file__), '..', 'lib', 'dosageForms', 'generated')

EYE_DROPS = {'點眼液劑', '點眼懸液劑', '點眼乳劑', '眼用液劑', '無菌眼用液劑', '眼用懸浮液', '無菌眼耳鼻用液劑'}
EYE_OINT = {'點眼膏劑', '眼用軟膏劑', '眼用凝膠劑'}
NASAL = {'鼻用噴液劑', '鼻用懸液劑', '鼻用噴液懸浮劑', '鼻用氣化噴霧劑', '點鼻液劑'}
EAR = {'點耳液劑', '耳用滴劑'}
SYSTEMIC_PATCH_IN_PATCH = re.compile(r'NITROGLYCERIN|NICOTINE', re.I)
VAGINAL = {'陰道錠', '陰道栓劑', '陰道用凝膠劑', '陰道用乳膏劑', '陰道用軟膠囊劑', '陰道避孕環', '陰道釋放系統'}
# 2026-12-02 全面盤點後補上：酏劑、口服滴劑、內服乳劑、各種「懸浮液」寫法
ORAL_LIQUID = {'內服液劑', '糖漿劑', '口服液劑', '懸液劑', '酏劑', '內服乳劑', '口服懸液劑', '內服懸液劑', '口服溶液劑', '懸浮液'}
RECONSTITUTE = {'懸液用粉劑', '懸液用顆粒劑', '口服懸液用粉劑', '糖漿用顆粒劑', '糖漿用粉劑', '懸浮液用顆粒劑', '懸浮劑'}
NOT_ORAL_LIQUID = re.compile(r'疫苗|VACCINE|I-131', re.I)
FASTING_TAB = re.compile(r'SEMAGLUTIDE|ALENDRON|RISEDRON|IBANDRON', re.I)


def classify(form: str, ingredient: str, name: str = ''):
    if '注射' in form:
        return None
    # 第三批：特殊口服與其他
    # 栓劑名稱沒寫「陰道」但成分是陰道抗黴菌／滴蟲用藥的，也歸陰道劑型
    if form in VAGINAL or (form == '栓劑' and (re.search(r'陰道|VAGINAL', name, re.I)
                                              or re.search(r'ECONAZOLE|METRONIDAZOLE|CLOTRIMAZOLE|MICONAZOLE|NYSTATIN', ingredient, re.I))):
        return 'vaginal'
    if form == '栓劑':
        return 'suppository'
    # 劑型只寫「滴劑」的：名稱有「耳」是點耳劑，其餘是口服滴劑
    if form == '滴劑':
        return 'ear-drops' if re.search(r'耳|\bOTIC\b', name, re.I) else 'oral-liquid'
    # 劑型只寫「溶液劑」的：只收名稱標明口服的（排除外用、喉噴、口頰黏膜吸收）
    if form == '溶液劑' and re.search(r'口服|SYRUP|ORAL SOLUTION', name, re.I) and not NOT_ORAL_LIQUID.search(name):
        return 'oral-liquid'
    if form in ORAL_LIQUID and not NOT_ORAL_LIQUID.search(name):
        return 'oral-liquid'
    if form in RECONSTITUTE:
        return 'reconstitute'
    # 口頰錠、口頰溶片（如 fentanyl 口頰劑型）放在口溶錠頁
    if re.search(r'口溶|崩散|口頰錠|口頰溶片', form):
        return 'odt'
    if re.search(r'持續|緩釋|控釋|延長|腸溶|長效', form) and re.search(r'錠|膠囊|顆粒', form):
        return 'modified-release'
    if form == '口內膏':
        return 'oral-paste'
    if re.search(r'錠', form) and FASTING_TAB.search(ingredient):
        return 'fasting-tablet'
    if form in EYE_DROPS:
        return 'eye-drops'
    if form in EYE_OINT:
        return 'eye-ointment'
    if form in NASAL:
        return 'nasal-spray'
    if form in EAR:
        return 'ear-drops'
    if form == '穿皮貼片劑' or (form == '貼片劑' and SYSTEMIC_PATCH_IN_PATCH.search(ingredient)):
        return 'transdermal-patch'
    if form in ('貼片劑', '貼布劑'):
        return 'topical-patch'
    if form == '舌下錠' or (form == '錠劑' and re.search(r'NITROGLYCERIN', ingredient, re.I)):
        return 'sublingual'
    return None


KIND = {
    '須由醫師處方使用': '處方藥',
    '醫師藥師藥劑生指示藥品': '指示藥',
    '成藥': '成藥',
    '乙類成藥': '乙類成藥',
    '甲類成藥': '甲類成藥',
    '限由醫師使用': '限醫師使用',
}


def main():
    src = sys.argv[1]
    checked = sys.argv[2] if len(sys.argv) > 2 else datetime.date.today().isoformat()
    today = checked.replace('-', '/')
    data = json.load(open(src, encoding='utf-8'))
    rows = [{k: (v or '') for x in r for k, v in x.items()} for r in data]
    keys = list(rows[0].keys())
    lic, cancelled, valid_to, zh, en, form, kind, ing = (keys[i] for i in (0, 1, 4, 9, 10, 12, 14, 16))

    out, seen = {}, set()
    for r in rows:
        if r[cancelled] or r[valid_to] < today or r[lic] in seen:
            continue
        clean = lambda s: re.sub(r'\s+', ' ', s).strip()
        ingredient = '＋'.join(clean(p) for p in r[ing].split(';;') if clean(p))
        slug = classify(r[form], ingredient, f'{r[zh]} {r[en]}')
        if not slug:
            continue
        seen.add(r[lic])
        out.setdefault(slug, []).append({
            'brand': clean(f'{r[zh]} {r[en]}'),
            'ingredient': ingredient.lower(),
            'device': f"{r[form]}｜{KIND.get(r[kind], r[kind] or '—')}",
            'licenseNo': r[lic],
        })

    os.makedirs(OUT, exist_ok=True)
    for slug, brands in sorted(out.items()):
        brands.sort(key=lambda b: (b['ingredient'], b['brand']))
        with open(os.path.join(OUT, f'{slug}.json'), 'w', encoding='utf-8') as f:
            json.dump({'checkedAt': checked, 'brands': brands}, f, ensure_ascii=False, indent=1)
        print(f'{slug}: {len(brands)}')


if __name__ == '__main__':
    main()
