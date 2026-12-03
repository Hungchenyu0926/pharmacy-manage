// 翻譯檢查：每個語言的條目數要和中文一樣，且每條的數字（10、15、2…）要和中文同一條完全相同。
// 數字漏掉或改掉是翻譯最危險的錯誤。執行：npm run check:handouts
import { allDosageForms } from './index';

const nums = (s: string) => (s.match(/\d+(?:\.\d+)?/g) ?? []).sort().join(',');

const problems: string[] = [];
for (const form of allDosageForms) {
  const zh = form.handout.zh;
  for (const [lang, t] of Object.entries(form.handout)) {
    if (lang === 'zh' || !t) continue;
    for (const key of ['steps', 'tips', 'whenToAsk'] as const) {
      if (t[key].length !== zh[key].length) {
        problems.push(`${form.slug}/${lang}/${key}: 條目數 ${t[key].length}，中文 ${zh[key].length}`);
        continue;
      }
      t[key].forEach((s, i) => {
        if (nums(s) !== nums(zh[key][i])) {
          problems.push(`${form.slug}/${lang}/${key}[${i + 1}]: 數字 [${nums(s)}]，中文 [${nums(zh[key][i])}]`);
        }
      });
    }
  }
}

if (problems.length) {
  console.error(`翻譯檢查失敗（${problems.length} 項）：\n` + problems.join('\n'));
  process.exit(1);
}
console.log(`翻譯檢查通過：${allDosageForms.length} 個劑型`);

// 吸入劑每個品牌都要判斷得出藥理簡寫（成分字串改了或新增成分時會抓到）
import { inhalerClass } from './inhalerAtlas';
const noClass = allDosageForms
  .filter(f => f.slug.startsWith('inhaler-'))
  .flatMap(f => f.brands.filter(b => !inhalerClass(b.ingredient)).map(b => `${f.slug}: ${b.brand}`));
if (noClass.length) {
  console.error('吸入劑缺藥理簡寫：\n' + noClass.join('\n'));
  process.exit(1);
}
console.log('吸入劑簡寫檢查通過');
