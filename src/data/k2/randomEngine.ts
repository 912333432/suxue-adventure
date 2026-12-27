import type {
  GradeId,
  JiangsuCityId,
  QuestionCore,
  QuestionItem,
  SubjectId,
} from '../../types';
import { K1_QUESTIONS } from './k1';
import { K3_QUESTIONS } from './k3';
import { G1_QUESTIONS } from './g1';
import { G2_QUESTIONS } from './g2';
import { enrichExistingK2Question, GENERATED_K2_QUESTIONS } from './generator';

export interface K2QuestionTypeMeta {
  id: string;
  grades: GradeId[];
  subject: SubjectId;
  label: string;
  comboTags: string[];
}

export const K2_QUESTION_TYPES: K2QuestionTypeMeta[] = [
  // Math
  { id: 'k1-count', grades: ['k1'], subject: 'math', label: '实物点数', comboTags: ['点数', '5以内'] },
  { id: 'k1-missing-add', grades: ['k1'], subject: 'math', label: '接着数填问号', comboTags: ['数感', '5以内加法'] },
  { id: 'k1-compare', grades: ['k1'], subject: 'math', label: '比多少', comboTags: ['比较大小', '数感'] },
  { id: 'k3-missing-add', grades: ['k3'], subject: 'math', label: '凑数填问号', comboTags: ['10以内分合', '未知数'] },
  { id: 'k3-sub10', grades: ['k3'], subject: 'math', label: '10以内减法', comboTags: ['减法', '倒数'] },
  { id: 'k3-balance10', grades: ['k3'], subject: 'math', label: '吊车凑十配重', comboTags: ['凑十法', '平衡配重'] },
  { id: 'g1-sub20', grades: ['g1'], subject: 'math', label: '20以内退位减', comboTags: ['破十法', '退位减'] },
  { id: 'g1-tens', grades: ['g1'], subject: 'math', label: '整十数加减', comboTags: ['整十数', '口算'] },
  { id: 'g1-missing20', grades: ['g1'], subject: 'math', label: '20以内填未知数', comboTags: ['想加算减', '未知数'] },
  { id: 'g2-mul', grades: ['g2'], subject: 'math', label: '表内乘法应用', comboTags: ['乘法口诀', '实际问题'] },
  { id: 'g2-div', grades: ['g2'], subject: 'math', label: '表内除法平均分', comboTags: ['口诀求商', '平均分'] },
  { id: 'g2-rem', grades: ['g2'], subject: 'math', label: '有余数除法', comboTags: ['余数', '进一/去尾'] },
  { id: 'g2-two-step', grades: ['g2'], subject: 'math', label: '两步加减应用', comboTags: ['两步计算', '线段图'] },
  // Chinese
  { id: 'k1-rhyme', grades: ['k1'], subject: 'chinese', label: '儿歌听音辨物', comboTags: ['儿歌', '生活认知'] },
  { id: 'k3-tone', grades: ['k3'], subject: 'chinese', label: '声韵母四声调', comboTags: ['汉语拼音', '声调'] },
  { id: 'k3-pinyin-blend', grades: ['k3'], subject: 'chinese', label: '两拼音节拼读', comboTags: ['汉语拼音', '声母+韵母'] },
  { id: 'k3-pinyin-read', grades: ['k3'], subject: 'chinese', label: '看拼音认汉字', comboTags: ['汉语拼音', '拼读认字'] },
  { id: 'k3-char-to-pinyin', grades: ['k3'], subject: 'chinese', label: '看汉字选拼音', comboTags: ['汉字', '拼音拼读'] },
  { id: 'g1-radical', grades: ['g1'], subject: 'chinese', label: '偏旁部首拼字', comboTags: ['形声字', '偏旁拼装'] },
  { id: 'g1-poem', grades: ['g1'], subject: 'chinese', label: '必背古诗接龙', comboTags: ['古诗词', '部编一年级'] },
  { id: 'g2-homophone', grades: ['g2'], subject: 'chinese', label: '形近字/同音字', comboTags: ['形近字', '偏旁表义'] },
  { id: 'g2-poem', grades: ['g2'], subject: 'chinese', label: '必背古诗赏析', comboTags: ['古诗词', '部编二年级'] },
  // English
  { id: 'k1-word', grades: ['k1'], subject: 'english', label: '听音认物启蒙', comboTags: ['听说', '核心词汇'] },
  { id: 'k3-phonics', grades: ['k3'], subject: 'english', label: '自然拼读首音', comboTags: ['Phonics', '首字母'] },
  { id: 'g1-cvc', grades: ['g1'], subject: 'english', label: 'CVC自然拼读拼词', comboTags: ['Phonics', '拼写'] },
  { id: 'g2-sentence', grades: ['g2'], subject: 'english', label: '译林句型拼装', comboTags: ['连词成句', '译林衔接'] },
  // Jiangsu
  { id: 'k1-js', grades: ['k1'], subject: 'jiangsu', label: '江苏生活启蒙', comboTags: ['江苏风物', '看图认知'] },
  { id: 'k3-js', grades: ['k3'], subject: 'jiangsu', label: '对称与自然常识', comboTags: ['江苏探索', '科学启蒙'] },
  { id: 'g1-js', grades: ['g1'], subject: 'jiangsu', label: '大桥与溶解磁铁', comboTags: ['江苏地标', '苏教科学'] },
  { id: 'g2-js', grades: ['g2'], subject: 'jiangsu', label: '船闸月相与四季', comboTags: ['大运河', '苏教科学'] },
];

const VEHICLES = ['excavator', 'crane', 'firetruck', 'mixer', 'dumptruck', 'roller', 'highspeed'] as const;
const CITIES: { id: JiangsuCityId; site: string }[] = [
  { id: 'nanjing', site: '南京长江大桥工地' },
  { id: 'wuxi', site: '无锡太湖隧道工地' },
  { id: 'xuzhou', site: '徐州工程机械基地' },
  { id: 'changzhou', site: '常州智能制造基地' },
  { id: 'suzhou', site: '苏州地铁金鸡湖站' },
  { id: 'nantong', site: '南通沪苏通大桥' },
  { id: 'lianyungang', site: '连云港集装箱港' },
  { id: 'huaian', site: '淮安运河水上立交' },
  { id: 'yancheng', site: '盐城黄海湿地观鸟塔' },
  { id: 'yangzhou', site: '扬州古运河邵伯船闸' },
  { id: 'zhenjiang', site: '镇江五峰山大桥' },
  { id: 'taizhou', site: '泰州凤城河古桥站' },
  { id: 'suqian', site: '宿迁骆马湖大桥' },
];
const ITEM_EMOJIS: { emoji: string; name: string; unit: string }[] = [
  { emoji: '🍎', name: '苹果', unit: '个' },
  { emoji: '🍊', name: '橘子', unit: '个' },
  { emoji: '🍓', name: '草莓', unit: '颗' },
  { emoji: '🧱', name: '积木', unit: '块' },
  { emoji: '⭐', name: '星星', unit: '颗' },
  { emoji: '🦆', name: '小鸭', unit: '只' },
  { emoji: '🎈', name: '气球', unit: '个' },
  { emoji: '🍪', name: '饼干', unit: '块' },
  { emoji: '🌸', name: '小花', unit: '朵' },
  { emoji: '🚗', name: '小车', unit: '辆' },
];

// Mulberry32 deterministic PRNG (when seed provided) or fresh runtime seed
function createRng(seed?: number) {
  let state = (typeof seed === 'number' && Number.isFinite(seed))
    ? (seed >>> 0) || 1
    : ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0) || 1;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle<T>(rng: () => number, arr: readonly T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function makeChoiceNumbers(rng: () => number, answer: number, min = 0, step = 1): number[] {
  const set = new Set<number>([answer]);
  const deltas = shuffle(rng, [1, -1, 2, -2, 3, -3, 4, 5, -4]);
  for (const d of deltas) {
    if (set.size >= 4) break;
    const cand = answer + d * step;
    if (cand >= min && cand !== answer) set.add(cand);
  }
  let extra = answer + step;
  while (set.size < 4) {
    if (extra >= min) set.add(extra);
    extra += step;
  }
  return Array.from(set).sort((a, b) => a - b);
}

let callSeq = 0;

function makeId(prefix: string, seedTag: string, idx: number, suffix = ''): string {
  return `${prefix}-${seedTag}-${idx}${suffix}`;
}

function genK1MathDynamic(rng: () => number, seedTag: string, idx: number): QuestionItem {
  const kind = idx % 2;
  const city = pick(rng, CITIES);
  const veh = pick(rng, VEHICLES);
  const item = pick(rng, ITEM_EMOJIS);
  const vItem = pick(rng, ITEM_EMOJIS.filter((x) => x.emoji !== item.emoji));

  if (kind === 0) {
    const count = randInt(rng, 1, 5);
    let vCount = randInt(rng, 1, 5);
    if (vCount === count) vCount = (count % 5) + 1;
    const opts = makeChoiceNumbers(rng, count, 1, 1);
    const vOpts = makeChoiceNumbers(rng, vCount, 1, 1);
    return {
      id: makeId('rk1m', seedTag, idx),
      grade: 'k1',
      subject: 'math',
      cityId: city.id,
      interaction: 'choice',
      sceneTitle: city.site,
      vehicleId: veh,
      typeTag: '实物点数',
      comboTags: ['点数', '5以内'],
      prompt: `${item.emoji} 数一数有几个？`,
      voiceText: `小队长，快伸出小手指点一点屏幕上的${item.name}，数一数一共有几个呀？听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'counting-items', leftCount: count, leftEmoji: item.emoji, caption: `数一数${item.name}！` },
      options: opts.map((n) => ({ id: `${makeId('o', seedTag, idx)}-${n}`, label: `${n}${item.unit}`, emoji: item.emoji, audioText: `${n}${item.unit}` })),
      correctAnswer: `${makeId('o', seedTag, idx)}-${count}`,
      scaffold: {
        title: '手指点点数一数',
        steps: [`从左往右指着每个${item.name}慢慢数，数一个点头一次。`, '最后停在数字几，就点几的卡片哦！'],
        visualType: 'number-bond',
        visualData: `${item.emoji.repeat(count)} → 挨个数到最后`,
        voicePrompt: `从左往右指着每个${item.name}慢慢数，数到最后是几就选几哦！`,
      },
      explanation: `数得真准！一共是 ${count} ${item.unit}${item.name}！`,
      variant: {
        id: makeId('rk1m', seedTag, idx, '-v'),
        grade: 'k1',
        subject: 'math',
        cityId: pick(rng, CITIES).id,
        interaction: 'choice',
        sceneTitle: city.site,
        vehicleId: pick(rng, VEHICLES),
        typeTag: '实物点数',
        comboTags: ['点数', '5以内'],
        prompt: `${vItem.emoji} 数一数有几个？`,
        voiceText: `再来数一数！屏幕上有几个${vItem.name}呀？`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'counting-items', leftCount: vCount, leftEmoji: vItem.emoji, caption: `数一数${vItem.name}！` },
        options: vOpts.map((n) => ({ id: `${makeId('ov', seedTag, idx)}-${n}`, label: `${n}${vItem.unit}`, emoji: vItem.emoji, audioText: `${n}${vItem.unit}` })),
        correctAnswer: `${makeId('ov', seedTag, idx)}-${vCount}`,
        scaffold: {
          title: '慢一点不漏数',
          steps: [`从左边开始一个一个指着${vItem.name}数。`, '数完看最后停在几！'],
          visualType: 'number-bond',
          visualData: `${vItem.emoji.repeat(vCount)}`,
          voicePrompt: `从左边开始一个一个指着${vItem.name}数，不要漏数哦！`,
        },
        explanation: `太棒啦！一共是 ${vCount} ${vItem.unit}${vItem.name}！`,
      },
    };
  }

  // Random unknown position for k1 missing addend (total <= 5)
  const buildEq = (isVar: boolean, eObj: { emoji: string; name: string; unit: string }) => {
    const total = randInt(rng, 2, 5);
    const known = randInt(rng, 1, total - 1);
    const ans = total - known;
    const pos = randInt(rng, 0, 2); // 0: known + ? = total, 1: ? + known = total, 2: known + ans = ?
    const eq = pos === 0 ? `${known} + ? = ${total}` : pos === 1 ? `? + ${known} = ${total}` : `${known} + ${ans} = ?`;
    const realAns = pos === 2 ? total : ans;
    const opts = makeChoiceNumbers(rng, realAns, 1, 1);
    const oid = makeId(isVar ? 'ekv' : 'ek', seedTag, idx);
    return {
      id: makeId('rk1e', seedTag, idx, isVar ? '-v' : ''),
      grade: 'k1' as GradeId,
      subject: 'math' as SubjectId,
      cityId: pick(rng, CITIES).id,
      interaction: 'choice' as const,
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: pick(rng, VEHICLES),
      typeTag: pos === 2 ? '5以内加法' : '接着数填问号',
      comboTags: ['数感', '5以内'],
      prompt: eq,
      voiceText: pos === 2
        ? `算式来啦！${known}加${ans}一共等于几呢？听完选项点大卡片吧！`
        : `魔法算式来啦！已经有${known}个，还要添几个才能变成${total}个呀？`,
      voiceLang: 'zh-CN' as const,
      visualScene: {
        kind: 'equation-blocks' as const,
        equation: eq,
        leftCount: known,
        leftEmoji: eObj.emoji,
        rightCount: pos === 2 ? ans : undefined,
        targetCount: pos === 2 ? undefined : total,
        caption: pos === 2 ? '合起来几个？' : '还要添几个？',
      },
      options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}`, emoji: eObj.emoji, audioText: `${n}` })),
      correctAnswer: `${oid}-${realAns}`,
      scaffold: {
        title: pos === 2 ? '数手指合起来' : '接着数到目标',
        steps: pos === 2
          ? [`先伸出 ${known} 根手指，再伸出 ${ans} 根手指。`, '从头到尾合起来数一数一共几根！']
          : [`把 ${known} 记在心里，往后接着数到 ${total}。`, '数了几个数，问号就是几！'],
        visualType: 'number-bond' as const,
        visualData: eq,
        voicePrompt: pos === 2 ? `先伸出${known}根手指，再伸出${ans}根，合起来数一数！` : `从${known}往后接着数到${total}，看看还要添几个！`,
      },
      explanation: `算对啦！${pos === 2 ? `${known} + ${ans} = ${total}` : `${known} + ${ans} = ${total}`}！`,
    };
  };

  const main = buildEq(false, item);
  let variant = buildEq(true, vItem);
  if (variant.prompt === main.prompt) variant = buildEq(true, pick(rng, ITEM_EMOJIS));
  return { ...main, variant };
}

function genK3MathDynamic(rng: () => number, seedTag: string, idx: number): QuestionItem {
  const mode = idx % 3;
  const item = pick(rng, ITEM_EMOJIS);
  const vItem = pick(rng, ITEM_EMOJIS.filter((x) => x.emoji !== item.emoji));

  if (mode === 0) {
    // Missing addend or addition within 10 with randomized unknown position
    const build = (isVar: boolean, eObj: { emoji: string; name: string }) => {
      const total = randInt(rng, 5, 10);
      const a = randInt(rng, 1, total - 1);
      const b = total - a;
      const pos = randInt(rng, 0, 2); // 0: a+? = t, 1: ?+b = t, 2: a+b = ?
      const eq = pos === 0 ? `${a} + ? = ${total}` : pos === 1 ? `? + ${b} = ${total}` : `${a} + ${b} = ?`;
      const ans = pos === 0 ? b : pos === 1 ? a : total;
      const opts = makeChoiceNumbers(rng, ans, 1, 1);
      const oid = makeId(isVar ? 'k3mv' : 'k3m', seedTag, idx);
      return {
        id: makeId('rk3m', seedTag, idx, isVar ? '-v' : ''),
        grade: 'k3' as GradeId,
        subject: 'math' as SubjectId,
        cityId: pick(rng, CITIES).id,
        interaction: 'choice' as const,
        sceneTitle: pick(rng, CITIES).site,
        vehicleId: pick(rng, VEHICLES),
        typeTag: pos === 2 ? '10以内加法' : '10以内填未知数',
        comboTags: ['10以内分合', '未知数'],
        prompt: eq,
        voiceText: pos === 2
          ? `小工程师，${a}加${b}，等于几呢？听完选项，点大卡片吧！`
          : pos === 1
            ? `小工程师，几加${b}，等于${total}呢？看图数一数，还差几个呀？`
            : `小工程师，${a}加几，等于${total}呢？看图数一数，还差几个呀？`,
        voiceLang: 'zh-CN' as const,
        visualScene: {
          kind: 'equation-blocks' as const,
          equation: eq,
          leftCount: pos === 1 ? b : a,
          leftEmoji: eObj.emoji,
          rightCount: pos === 2 ? b : undefined,
          targetCount: pos === 2 ? undefined : total,
          caption: pos === 2 ? '合起来是多少？' : '还差几个？',
        },
        options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}`, emoji: eObj.emoji, audioText: `${n}` })),
        correctAnswer: `${oid}-${ans}`,
        scaffold: {
          title: pos === 2 ? '接着数加法' : '凑数填问号',
          steps: pos === 2
            ? [`把大数 ${Math.max(a, b)} 记在心里，往后数 ${Math.min(a, b)} 步。`, '停在几就是合起来的总数！']
            : [`先把已知数记在心里，往后数到 ${total}。`, '伸出了几根手指，问号里就是几！'],
          visualType: 'number-bond' as const,
          visualData: `${eq}（用手指分合验证）`,
          voicePrompt: pos === 2 ? `把${Math.max(a, b)}记在心里，再往后数${Math.min(a, b)}步！` : `从已知数往后接着数到${total}，看看还差几个吧！`,
        },
        explanation: `算得太准啦！${a} + ${b} = ${total}！`,
      };
    };
    const main = build(false, item);
    const variant = build(true, vItem);
    return { ...main, variant };
  }

  if (mode === 1) {
    // Subtraction within 10
    const buildSub = (isVar: boolean, eObj: { emoji: string }) => {
      const a = randInt(rng, 5, 10);
      const b = randInt(rng, 1, a - 1);
      const ans = a - b;
      const eq = `${a} - ${b} = ?`;
      const opts = makeChoiceNumbers(rng, ans, 0, 1);
      const oid = makeId(isVar ? 'k3sv' : 'k3s', seedTag, idx);
      return {
        id: makeId('rk3s', seedTag, idx, isVar ? '-v' : ''),
        grade: 'k3' as GradeId,
        subject: 'math' as SubjectId,
        cityId: pick(rng, CITIES).id,
        interaction: 'choice' as const,
        sceneTitle: pick(rng, CITIES).site,
        vehicleId: pick(rng, VEHICLES),
        typeTag: '10以内减法',
        comboTags: ['减法', '倒数'],
        prompt: eq,
        voiceText: `原来有${a}个，拿走${b}个，还剩几个呢？算一算${a}减${b}等于几吧！`,
        voiceLang: 'zh-CN' as const,
        visualScene: {
          kind: 'equation-blocks' as const,
          equation: eq,
          leftCount: a,
          leftEmoji: eObj.emoji,
          rightCount: b,
          caption: `拿走 ${b} 个还剩？`,
        },
        options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}`, emoji: eObj.emoji, audioText: `${n}` })),
        correctAnswer: `${oid}-${ans}`,
        scaffold: {
          title: '分合想减法',
          steps: [`伸出 ${a} 根手指，弯下 ${b} 根。`, '数一数还立着几根手指！'],
          visualType: 'number-bond' as const,
          visualData: `${a} = ${b} + [ ? ]`,
          voicePrompt: `伸出${a}根手指收起${b}根，看看还剩几根吧！`,
        },
        explanation: `全对啦！${a} - ${b} = ${ans}！`,
      };
    };
    return { ...buildSub(false, item), variant: buildSub(true, vItem) };
  }

  // Dynamic zero-leak balance make-10 puzzle
  const buildBal = (isVar: boolean) => {
    const target = 10;
    const init = randInt(rng, 2, 8);
    const diff = target - init;
    const nums = makeChoiceNumbers(rng, diff, 1, 1);
    const oid = makeId(isVar ? 'k3bv' : 'k3b', seedTag, idx);
    return {
      id: makeId('rk3b', seedTag, idx, isVar ? '-v' : ''),
      grade: 'k3' as GradeId,
      subject: 'math' as SubjectId,
      cityId: pick(rng, CITIES).id,
      interaction: 'balance' as const,
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: 'crane',
      typeTag: '吊车凑十配重',
      comboTags: ['凑十法', '平衡配重'],
      prompt: `${init} + ? = ${target}`,
      voiceText: `擎天大吊车要凑满${target}吨，吊钩已有${init}吨，点选配重块凑满${target}吨再点绿色按钮起吊吧！`,
      voiceLang: 'zh-CN' as const,
      initialValue: init,
      targetValue: target,
      visualScene: {
        kind: 'equation-blocks' as const,
        equation: `${init} + ? = ${target}`,
        leftCount: init,
        leftEmoji: '🏗️',
        targetCount: target,
        caption: `凑满 ${target} 吨！`,
      },
      options: nums.map((n) => ({ id: `${oid}-${n}`, label: `${n}吨配重`, emoji: '🏗️', audioText: `${n}吨`, value: n })),
      scaffold: {
        title: '凑十好朋友',
        steps: [`把 ${init} 记在心里，往后数到 ${target}。`, '选出正好凑成 10 的配重块！'],
        visualType: 'number-bond' as const,
        visualData: `${init} + [ ? ] = 10`,
        voicePrompt: `从${init}往后数到十，看看还要挂几吨配重块吧！`,
      },
      explanation: `稳稳起吊！${init} + ${diff} = ${target}！`,
    };
  };
  return { ...buildBal(false), variant: buildBal(true) };
}

function genG1MathDynamic(rng: () => number, seedTag: string, idx: number): QuestionItem {
  const mode = idx % 2;
  const item = pick(rng, ITEM_EMOJIS);
  if (mode === 0) {
    // Subtraction within 20 (破十法)
    const build = (isVar: boolean) => {
      const a = randInt(rng, 11, 18);
      const minB = a - 10 + 1;
      const b = randInt(rng, minB, 9);
      const ans = a - b;
      const opts = makeChoiceNumbers(rng, ans, 1, 1);
      const oid = makeId(isVar ? 'g1sv' : 'g1s', seedTag, idx);
      return {
        id: makeId('rg1m', seedTag, idx, isVar ? '-v' : ''),
        grade: 'g1' as GradeId,
        subject: 'math' as SubjectId,
        cityId: pick(rng, CITIES).id,
        interaction: 'choice' as const,
        sceneTitle: pick(rng, CITIES).site,
        vehicleId: pick(rng, VEHICLES),
        typeTag: '20以内退位减',
        comboTags: ['破十法', '退位减'],
        prompt: `【破十法】工地有 ${a} ${item.unit}${item.name}，用去 ${b} ${item.unit}，还剩几${item.unit}？（${a} - ${b} = ?）`,
        voiceText: `工地有${a}${item.unit}${item.name}，用去${b}${item.unit}，还剩多少？用破十法算一算${a}减${b}吧！`,
        voiceLang: 'zh-CN' as const,
        visualScene: { kind: 'equation-blocks' as const, equation: `${a} - ${b} = ?`, caption: '破十法拆十算' },
        options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}${item.unit}`, emoji: item.emoji, audioText: `${n}${item.unit}` })),
        correctAnswer: `${oid}-${ans}`,
        scaffold: {
          title: '破十法两步算',
          steps: [`把 ${a} 分成 10 和 ${a - 10}，先算 10 - ${b} = ${10 - b}。`, `再把 ${10 - b} 加上个位的 ${a - 10}！`],
          visualType: 'number-bond' as const,
          visualData: `${a} → 10 和 ${a - 10} | 10 - ${b} = ${10 - b} | ${10 - b} + ${a - 10} = ?`,
          voicePrompt: `把${a}分成十和${a - 10}，先算十减${b}等于${10 - b}，再加上${a - 10}！`,
        },
        explanation: `破十法满分！${a} - ${b} = ${ans}！`,
      };
    };
    return { ...build(false), variant: build(true) };
  }

  // Tens addition/subtraction
  const buildTens = (isVar: boolean) => {
    const isAdd = rng() > 0.5;
    const x = randInt(rng, 1, 7) * 10;
    const y = isAdd ? randInt(rng, 1, 9 - x / 10) * 10 : randInt(rng, 1, Math.max(1, x / 10 - 1)) * 10;
    const big = isAdd ? x : Math.max(x, y);
    const small = isAdd ? y : Math.min(x, y);
    const safeBig = !isAdd && big === small ? big + 10 : big;
    const ans = isAdd ? x + y : safeBig - small;
    const op = isAdd ? '+' : '-';
    const eq = `${safeBig} ${op} ${small} = ?`;
    const opts = makeChoiceNumbers(rng, ans, 10, 10);
    const oid = makeId(isVar ? 'g1tv' : 'g1t', seedTag, idx);
    return {
      id: makeId('rg1t', seedTag, idx, isVar ? '-v' : ''),
      grade: 'g1' as GradeId,
      subject: 'math' as SubjectId,
      cityId: pick(rng, CITIES).id,
      interaction: 'choice' as const,
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: pick(rng, VEHICLES),
      typeTag: '整十数加减',
      comboTags: ['整十数', '口算'],
      prompt: `【整十数口算】${eq}`,
      voiceText: `算一算整十数口算：${safeBig}${isAdd ? '加' : '减'}${small}等于多少？`,
      voiceLang: 'zh-CN' as const,
      visualScene: { kind: 'equation-blocks' as const, equation: eq, caption: '看成几个十' },
      options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}`, emoji: '🧱', audioText: `${n}` })),
      correctAnswer: `${oid}-${ans}`,
      scaffold: {
        title: '十位相加减',
        steps: [`${safeBig} 是 ${safeBig / 10} 个十，${small} 是 ${small / 10} 个十。`, `先算 ${safeBig / 10} ${op} ${small / 10}，末尾再添 0！`],
        visualType: 'number-bond' as const,
        visualData: `${safeBig / 10}个十 ${op} ${small / 10}个十 = ?个十`,
        voicePrompt: `算十位上的数字${isAdd ? '相加' : '相减'}，再在后面添上零！`,
      },
      explanation: `口算准确！${safeBig} ${op} ${small} = ${ans}！`,
    };
  };
  return { ...buildTens(false), variant: buildTens(true) };
}

function genG2MathDynamic(rng: () => number, seedTag: string, idx: number): QuestionItem {
  const mode = idx % 3;
  if (mode === 0) {
    // Multiplication table 2~9
    const build = (isVar: boolean) => {
      const a = randInt(rng, 2, 9);
      const b = randInt(rng, 2, 9);
      const ans = a * b;
      const opts = makeChoiceNumbers(rng, ans, 4, a > 4 ? 2 : 1);
      const oid = makeId(isVar ? 'g2mv' : 'g2m', seedTag, idx);
      return {
        id: makeId('rg2m', seedTag, idx, isVar ? '-v' : ''),
        grade: 'g2' as GradeId,
        subject: 'math' as SubjectId,
        cityId: pick(rng, CITIES).id,
        interaction: 'choice' as const,
        sceneTitle: pick(rng, CITIES).site,
        vehicleId: pick(rng, VEHICLES),
        typeTag: '表内乘法应用',
        comboTags: ['乘法口诀', '实际问题'],
        prompt: `【表内乘法】每排装 ${a} 组部件，装 ${b} 排一共多少组？（${a} × ${b} = ?）`,
        voiceText: `每排装${a}组部件，装${b}排一共需要多少组？想乘法口诀算一算吧！`,
        voiceLang: 'zh-CN' as const,
        visualScene: { kind: 'equation-blocks' as const, equation: `${a} × ${b} = ?`, caption: '乘法口诀求积' },
        options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}组`, emoji: '⚙️', audioText: `${n}组` })),
        correctAnswer: `${oid}-${ans}`,
        scaffold: {
          title: '用乘法口诀求积',
          steps: [`求 ${b} 个 ${a} 相加，列式 ${a} × ${b}。`, `背诵 ${Math.min(a, b)} 的乘法口诀快速得出结果！`],
          visualType: 'line-diagram' as const,
          visualData: `${a} × ${b} = ?`,
          voicePrompt: `背诵${Math.min(a, b)}的乘法口诀，算出${a}乘${b}等于几吧！`,
        },
        explanation: `口诀真熟！${a} × ${b} = ${ans}（组）！`,
      };
    };
    return { ...build(false), variant: build(true) };
  }

  if (mode === 1) {
    // Division with remainder (进一法 / 去尾法)
    const buildRem = (isVar: boolean) => {
      const cap = randInt(rng, 3, 7);
      const full = randInt(rng, 2, 6);
      const rem = randInt(rng, 1, cap - 1);
      const total = cap * full + rem;
      const isCeiling = rng() > 0.5;
      const ans = isCeiling ? full + 1 : full;
      const opts = makeChoiceNumbers(rng, ans, 1, 1);
      const oid = makeId(isVar ? 'g2rv' : 'g2r', seedTag, idx);
      return {
        id: makeId('rg2r', seedTag, idx, isVar ? '-v' : ''),
        grade: 'g2' as GradeId,
        subject: 'math' as SubjectId,
        cityId: pick(rng, CITIES).id,
        interaction: 'choice' as const,
        sceneTitle: pick(rng, CITIES).site,
        vehicleId: 'dumptruck',
        typeTag: isCeiling ? '有余数除法 × 进一法' : '有余数除法 × 去尾法',
        comboTags: ['有余数除法', isCeiling ? '进一法' : '去尾法'],
        prompt: isCeiling
          ? `【有余数除法】有 ${total} 块石料，每车最多拉 ${cap} 块，全部运走至少派几辆车？`
          : `【有余数除法】有 ${total} 个轮胎，每车装满 ${cap} 个，最多装满几辆车？`,
        voiceText: isCeiling
          ? `工地有${total}块石料，每辆卡车最多拉${cap}块，要把石料全部运走至少要派几辆车？`
          : `仓库有${total}个轮胎，每辆车必须装满${cap}个轮胎，最多能装满几辆车？`,
        voiceLang: 'zh-CN' as const,
        visualScene: { kind: 'equation-blocks' as const, equation: `${total} ÷ ${cap} = ?`, caption: isCeiling ? '余下的也要运走！' : '不够装满一辆车' },
        options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}辆`, emoji: '🚛', audioText: `${n}辆` })),
        correctAnswer: `${oid}-${ans}`,
        scaffold: {
          title: isCeiling ? '进一法思考' : '去尾法思考',
          steps: [
            `先算除法：${total} ÷ ${cap} = ${full}（辆）……${rem}（个）。`,
            isCeiling ? `剩下的 ${rem} 块也要运走，还要再加 1 辆车！` : `剩下的 ${rem} 个不够装满 ${cap} 个，不能再算 1 辆！`,
          ],
          visualType: 'line-diagram' as const,
          visualData: `${cap} × ${full} + ${rem} = ${total}`,
          voicePrompt: `${total}除以${cap}商${full}余${rem}，想想剩下的${rem}个${isCeiling ? '需要再多派一辆车' : '不够装满下一辆车'}哦！`,
        },
        explanation: `完全正确！${total} ÷ ${cap} = ${full}……${rem}，答：${ans} 辆！`,
      };
    };
    return { ...buildRem(false), variant: buildRem(true) };
  }

  // Two-step add/subtract
  const buildTwo = (isVar: boolean) => {
    const start = randInt(rng, 25, 65);
    const inVal = randInt(rng, 12, 30);
    const outVal = randInt(rng, 10, start + inVal - 15);
    const ans = start + inVal - outVal;
    const opts = makeChoiceNumbers(rng, ans, 5, 5);
    const oid = makeId(isVar ? 'g2wv' : 'g2w', seedTag, idx);
    return {
      id: makeId('rg2w', seedTag, idx, isVar ? '-v' : ''),
      grade: 'g2' as GradeId,
      subject: 'math' as SubjectId,
      cityId: pick(rng, CITIES).id,
      interaction: 'choice' as const,
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: 'crane',
      typeTag: '两步加减应用',
      comboTags: ['两步计算', '线段图'],
      prompt: `【两步加减】料场原有 ${start} 吨钢材，运来 ${inVal} 吨，用去 ${outVal} 吨，还剩多少吨？`,
      voiceText: `料场原有${start}吨钢材，上午运来${inVal}吨，下午用去${outVal}吨，现在还剩多少吨？分两步算一算吧！`,
      voiceLang: 'zh-CN' as const,
      visualScene: { kind: 'equation-blocks' as const, equation: `${start} + ${inVal} - ${outVal} = ?`, caption: '先加运来，再减用去' },
      options: opts.map((n) => ({ id: `${oid}-${n}`, label: `${n}吨`, emoji: '🏗️', audioText: `${n}吨` })),
      correctAnswer: `${oid}-${ans}`,
      scaffold: {
        title: '两步计算顺序',
        steps: [`第一步：${start} + ${inVal} = ${start + inVal}（吨）。`, `第二步：${start + inVal} - ${outVal} = ？`],
        visualType: 'line-diagram' as const,
        visualData: `${start} + ${inVal} = ${start + inVal} → 减去 ${outVal}`,
        voicePrompt: `先算${start}加${inVal}等于${start + inVal}，再减去${outVal}等于几呢？`,
      },
      explanation: `两步应用题满分！${start} + ${inVal} - ${outVal} = ${ans}（吨）！`,
    };
  };
  return { ...buildTwo(false), variant: buildTwo(true) };
}

const PINYIN_VOWEL_TONES: { base: string; tones: [string, string, string, string] }[] = [
  { base: 'a', tones: ['ā', 'á', 'ǎ', 'à'] },
  { base: 'o', tones: ['ō', 'ó', 'ǒ', 'ò'] },
  { base: 'e', tones: ['ē', 'é', 'ě', 'è'] },
  { base: 'i', tones: ['ī', 'í', 'ǐ', 'ì'] },
  { base: 'u', tones: ['ū', 'ú', 'ǔ', 'ù'] },
  { base: 'ü', tones: ['ǖ', 'ǘ', 'ǚ', 'ǜ'] },
];

const PINYIN_BLENDS: {
  initial: string;
  final: string;
  syllable: string;
  distractors: [string, string, string];
  meaning: string;
}[] = [
  { initial: 'b', final: 'ā', syllable: 'bā', distractors: ['pá', 'bǎ', 'bà'], meaning: '八' },
  { initial: 'b', final: 'à', syllable: 'bà', distractors: ['bā', 'pà', 'dà'], meaning: '爸' },
  { initial: 'm', final: 'ā', syllable: 'mā', distractors: ['má', 'mǎ', 'mà'], meaning: '妈' },
  { initial: 'm', final: 'ǎ', syllable: 'mǎ', distractors: ['mā', 'má', 'mà'], meaning: '马' },
  { initial: 'm', final: 'ù', syllable: 'mù', distractors: ['mú', 'mǔ', 'bù'], meaning: '木' },
  { initial: 'f', final: 'ó', syllable: 'fó', distractors: ['fō', 'fǒ', 'pó'], meaning: '佛' },
  { initial: 'd', final: 'à', syllable: 'dà', distractors: ['dā', 'bà', 'tà'], meaning: '大' },
  { initial: 't', final: 'ǔ', syllable: 'tǔ', distractors: ['tū', 'tú', 'tù'], meaning: '土' },
  { initial: 'n', final: 'ǐ', syllable: 'nǐ', distractors: ['nī', 'ní', 'nì'], meaning: '你' },
  { initial: 'l', final: 'ì', syllable: 'lì', distractors: ['lī', 'lí', 'lǐ'], meaning: '立' },
  { initial: 'g', final: 'ē', syllable: 'gē', distractors: ['gé', 'gě', 'kē'], meaning: '歌' },
  { initial: 'h', final: 'é', syllable: 'hé', distractors: ['hē', 'hě', 'hè'], meaning: '禾' },
  { initial: 'p', final: 'ō', syllable: 'pō', distractors: ['pó', 'bō', 'pò'], meaning: '坡' },
  { initial: 'k', final: 'ù', syllable: 'kù', distractors: ['kū', 'gù', 'kǔ'], meaning: '裤' },
  { initial: 'd', final: 'ì', syllable: 'dì', distractors: ['dī', 'dí', 'bì'], meaning: '地' },
  { initial: 'f', final: 'ā', syllable: 'fā', distractors: ['fá', 'fǎ', 'bā'], meaning: '发' },
];

const PINYIN_CHAR_BANK: {
  char: string;
  pinyin: string;
  distractorPinyins: [string, string, string];
  wordHint: string;
  tip: string;
}[] = [
  { char: '火', pinyin: 'huǒ', distractorPinyins: ['huō', 'huó', 'huò'], wordHint: '火车的火', tip: '声母 h，韵母 uo，第三声' },
  { char: '山', pinyin: 'shān', distractorPinyins: ['sān', 'shǎn', 'shàn'], wordHint: '大山的山', tip: '翘舌音 sh，前鼻音 an，第一声' },
  { char: '水', pinyin: 'shuǐ', distractorPinyins: ['suǐ', 'shuī', 'shuì'], wordHint: '喝水的水', tip: '翘舌音 sh，韵母 ui，第三声' },
  { char: '日', pinyin: 'rì', distractorPinyins: ['rī', 'rí', 'rǐ'], wordHint: '日出的日', tip: '整体认读音节 ri，第四声' },
  { char: '月', pinyin: 'yuè', distractorPinyins: ['yuē', 'yué', 'yuě'], wordHint: '月亮的月', tip: '整体认读音节 yue，第四声' },
  { char: '口', pinyin: 'kǒu', distractorPinyins: ['kōu', 'kóu', 'kòu'], wordHint: '张口的口', tip: '声母 k，韵母 ou，第三声' },
  { char: '木', pinyin: 'mù', distractorPinyins: ['mū', 'mú', 'mǔ'], wordHint: '木头的木', tip: '声母 m，韵母 u，第四声' },
  { char: '土', pinyin: 'tǔ', distractorPinyins: ['tū', 'tú', 'tù'], wordHint: '泥土的土', tip: '声母 t，韵母 u，第三声' },
  { char: '天', pinyin: 'tiān', distractorPinyins: ['tián', 'tiǎn', 'tiàn'], wordHint: '天空的天', tip: '声母 t，三拼音节 i-an，第一声' },
  { char: '云', pinyin: 'yún', distractorPinyins: ['yūn', 'yǔn', 'yùn'], wordHint: '白云的云', tip: '整体认读音节 yun，第二声' },
  { char: '风', pinyin: 'fēng', distractorPinyins: ['fēn', 'féng', 'fèng'], wordHint: '大风的风', tip: '声母 f，后鼻音 eng，第一声' },
  { char: '鸟', pinyin: 'niǎo', distractorPinyins: ['niāo', 'niáo', 'niào'], wordHint: '小鸟的鸟', tip: '声母 n，三拼音节 i-ao，第三声' },
  { char: '鱼', pinyin: 'yú', distractorPinyins: ['yū', 'yǔ', 'yù'], wordHint: '小鱼的鱼', tip: '整体认读音节 yu，第二声' },
  { char: '车', pinyin: 'chē', distractorPinyins: ['cē', 'ché', 'chě'], wordHint: '汽车的车', tip: '翘舌音 ch，韵母 e，第一声' },
  { char: '手', pinyin: 'shǒu', distractorPinyins: ['sǒu', 'shōu', 'shòu'], wordHint: '小手的手', tip: '翘舌音 sh，韵母 ou，第三声' },
  { char: '人', pinyin: 'rén', distractorPinyins: ['rēn', 'rěn', 'rèn'], wordHint: '人口的人', tip: '翘舌音 r，前鼻音 en，第二声' },
  { char: '田', pinyin: 'tián', distractorPinyins: ['tiān', 'tiǎn', 'tiàn'], wordHint: '田地的田', tip: '声母 t，三拼音节 i-an，第二声' },
  { char: '石', pinyin: 'shí', distractorPinyins: ['sí', 'shī', 'shǐ'], wordHint: '石头的石', tip: '整体认读音节 shi，第二声' },
  { char: '大', pinyin: 'dà', distractorPinyins: ['dā', 'dá', 'dǎ'], wordHint: '大大的大', tip: '声母 d，韵母 a，第四声' },
  { char: '小', pinyin: 'xiǎo', distractorPinyins: ['xiāo', 'xiáo', 'xiào'], wordHint: '小小的小', tip: '声母 x，三拼音节 i-ao，第三声' },
];

const TONE_DESC = [
  '一声平，平平走',
  '二声扬，往上爬',
  '三声拐弯，先下再上',
  '四声降，往下滑',
] as const;

function genK3ChinesePinyinDynamic(
  rng: () => number,
  seedTag: string,
  idx: number,
): QuestionItem {
  const mode = idx % 4;

  const buildTone = (isVar: boolean): QuestionCore => {
    const v = pick(rng, PINYIN_VOWEL_TONES);
    const toneIdx = randInt(rng, 0, 3);
    const ans = v.tones[toneIdx];
    const oid = makeId(isVar ? 'k3ptv' : 'k3pt', seedTag, idx);
    return {
      id: makeId('rk3pt', seedTag, idx, isVar ? '-v' : ''),
      grade: 'k3',
      subject: 'chinese',
      cityId: pick(rng, CITIES).id,
      interaction: 'choice',
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: 'firetruck',
      typeTag: '声韵母四声调',
      comboTags: ['汉语拼音', '声调'],
      prompt: `找第 ${toneIdx + 1} 声：${v.base}`,
      voiceText: `汉语拼音声调课！${TONE_DESC[toneIdx]}！请找出单韵母 ${v.base} 的第${toneIdx + 1}声。`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'pinyin-tone',
        highlightSymbol: v.base,
        caption: `第 ${toneIdx + 1} 声 · ${TONE_DESC[toneIdx].split('，')[0]}`,
      },
      options: v.tones.map((t, oi) => ({
        id: `${oid}-${oi}`,
        label: `${t}`,
        emoji: ['➡️', '↗️', '〰️', '↘️'][oi],
        audioText: `第${oi + 1}声，${t}`,
      })),
      correctAnswer: `${oid}-${toneIdx}`,
      scaffold: {
        title: '四声调小口诀',
        steps: [
          '记住口诀：一声平，二声扬，三声拐弯，四声降！',
          `我们要找的是第 ${toneIdx + 1} 声：${TONE_DESC[toneIdx]}。`,
        ],
        visualType: 'phonics',
        visualData: '─ 一声  |  ／ 二声  |  ∨ 三声  |  ＼ 四声',
        voicePrompt: `记住儿歌，一声平，二声扬，三声拐弯，四声降。这道题要找第${toneIdx + 1}声，${TONE_DESC[toneIdx]}！`,
      },
      explanation: `找得真准！第 ${toneIdx + 1} 声是 ${ans}（${TONE_DESC[toneIdx]}）！`,
    };
  };

  const buildBlend = (isVar: boolean): QuestionCore => {
    const b = pick(rng, PINYIN_BLENDS);
    const all = shuffle(rng, [b.syllable, ...b.distractors]);
    const oid = makeId(isVar ? 'k3pbv' : 'k3pb', seedTag, idx);
    return {
      id: makeId('rk3pb', seedTag, idx, isVar ? '-v' : ''),
      grade: 'k3',
      subject: 'chinese',
      cityId: pick(rng, CITIES).id,
      interaction: 'choice',
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: 'highspeed',
      typeTag: '两拼音节拼读',
      comboTags: ['汉语拼音', '声母+韵母'],
      prompt: `${b.initial} + ${b.final} = ?`,
      voiceText: `拼音小火车拼一拼！声母 ${b.initial}，韵母 ${b.final}，拼起来是什么音节呢？`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'phonics-card',
        highlightSymbol: `${b.initial} + ${b.final}`,
        leftEmoji: '🚄',
        caption: '前音轻短，后音重',
      },
      options: all.map((syl, oi) => ({
        id: `${oid}-${oi}`,
        label: syl,
        emoji: '🔤',
        audioText: syl === b.syllable ? `${syl}，${b.meaning}` : syl,
      })),
      correctAnswer: `${oid}-${all.indexOf(b.syllable)}`,
      scaffold: {
        title: '两拼口诀小帮手',
        steps: [
          `记住口诀：前音轻短（${b.initial}），后音重（${b.final}），两音相连猛一碰！`,
          `注意看韵母头顶的声调小帽子要保持不变哦！`,
        ],
        visualType: 'phonics',
        visualData: `${b.initial}（轻短） + ${b.final}（重读） → 拼在一起`,
        voicePrompt: `前音轻短后音重，两音相连猛一碰！把 ${b.initial} 和 ${b.final} 连起来读，声调不变哦！`,
      },
      explanation: `拼读满分！${b.initial} + ${b.final} = ${b.syllable}（${b.meaning}）！`,
    };
  };

  const buildPinyinToChar = (isVar: boolean): QuestionCore => {
    const target = pick(rng, PINYIN_CHAR_BANK);
    const distractors = shuffle(
      rng,
      PINYIN_CHAR_BANK.filter((x) => x.char !== target.char),
    ).slice(0, 3);
    const all = shuffle(rng, [target, ...distractors]);
    const oid = makeId(isVar ? 'k3prv' : 'k3pr', seedTag, idx);
    return {
      id: makeId('rk3pr', seedTag, idx, isVar ? '-v' : ''),
      grade: 'k3',
      subject: 'chinese',
      cityId: pick(rng, CITIES).id,
      interaction: 'choice',
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: 'excavator',
      typeTag: '看拼音认汉字',
      comboTags: ['汉语拼音', '拼读认字'],
      prompt: `${target.pinyin}`,
      voiceText: `看拼音认汉字！拼音读作，${target.pinyin}，${target.wordHint}。请找出对应的汉字卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'phonics-card',
        highlightSymbol: target.pinyin,
        leftEmoji: '📖',
        caption: '看拼音，找汉字',
      },
      options: all.map((item, oi) => ({
        id: `${oid}-${oi}`,
        label: item.char,
        audioText: item.char,
      })),
      correctAnswer: `${oid}-${all.findIndex((x) => x.char === target.char)}`,
      scaffold: {
        title: '拼音认字小秘籍',
        steps: [
          `先拼读拼音：${target.tip}。`,
          `想一想平时词语：${target.wordHint}！`,
        ],
        visualType: 'phonics',
        visualData: `${target.pinyin} → ${target.tip}`,
        voicePrompt: `提示一下，这个字是 ${target.wordHint}，先慢点拼读再找汉字吧！`,
      },
      explanation: `识字小能手！拼音 ${target.pinyin} 对应的汉字就是“${target.char}”（${target.wordHint}）！`,
    };
  };

  const buildCharToPinyin = (isVar: boolean): QuestionCore => {
    const target = pick(rng, PINYIN_CHAR_BANK);
    const allP = shuffle(rng, [target.pinyin, ...target.distractorPinyins]);
    const oid = makeId(isVar ? 'k3cpv' : 'k3cp', seedTag, idx);
    return {
      id: makeId('rk3cp', seedTag, idx, isVar ? '-v' : ''),
      grade: 'k3',
      subject: 'chinese',
      cityId: pick(rng, CITIES).id,
      interaction: 'choice',
      sceneTitle: pick(rng, CITIES).site,
      vehicleId: 'crane',
      typeTag: '看汉字选拼音',
      comboTags: ['汉字', '拼音拼读'],
      prompt: `${target.char}`,
      voiceText: `看汉字选拼音！屏幕上这个汉字是 ${target.wordHint}，它的正确拼音是哪一个呢？`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'char-picture',
        highlightSymbol: target.char,
        caption: '给汉字找对拼音',
      },
      options: allP.map((py, oi) => ({
        id: `${oid}-${oi}`,
        label: py,
        audioText: py,
      })),
      correctAnswer: `${oid}-${allP.indexOf(target.pinyin)}`,
      scaffold: {
        title: '声母韵母声调三步查',
        steps: [
          `大声读一读：${target.wordHint}。`,
          `检查拼写要点：${target.tip}！`,
        ],
        visualType: 'phonics',
        visualData: `${target.char} → ${target.tip}`,
        voicePrompt: `大声读一读 ${target.wordHint}，仔细听声母、韵母和声调：${target.tip}！`,
      },
      explanation: `太棒啦！“${target.char}”的正确拼音是 ${target.pinyin}！`,
    };
  };

  const builder =
    mode === 0
      ? buildTone
      : mode === 1
        ? buildBlend
        : mode === 2
          ? buildPinyinToChar
          : buildCharToPinyin;

  const main = builder(false);
  let variant = builder(true);
  if (variant.prompt === main.prompt) {
    variant = (mode === 0 ? buildBlend : buildPinyinToChar)(true);
  }
  return { ...main, variant };
}

const ENRICHED_CORE: QuestionItem[] = [
  ...K1_QUESTIONS,
  ...K3_QUESTIONS,
  ...G1_QUESTIONS,
  ...G2_QUESTIONS,
].map(enrichExistingK2Question);

export const STATIC_K2_POOL: QuestionItem[] = [
  ...ENRICHED_CORE,
  ...GENERATED_K2_QUESTIONS,
];

const K1_K3_EN_BANK: { en: string; zh: string; emoji: string }[] = [
  { en: 'Duck', zh: '鸭子', emoji: '🦆' },
  { en: 'Cat', zh: '小猫', emoji: '🐱' },
  { en: 'Dog', zh: '小狗', emoji: '🐶' },
  { en: 'Pig', zh: '小猪', emoji: '🐷' },
  { en: 'Bird', zh: '小鸟', emoji: '🐦' },
  { en: 'Fish', zh: '小鱼', emoji: '🐟' },
  { en: 'Bear', zh: '小熊', emoji: '🐻' },
  { en: 'Panda', zh: '熊猫', emoji: '🐼' },
  { en: 'Rabbit', zh: '小兔', emoji: '🐰' },
  { en: 'Tiger', zh: '老虎', emoji: '🐯' },
  { en: 'Lion', zh: '狮子', emoji: '🦁' },
  { en: 'Monkey', zh: '猴子', emoji: '🐵' },
  { en: 'Frog', zh: '青蛙', emoji: '🐸' },
  { en: 'Apple', zh: '苹果', emoji: '🍎' },
  { en: 'Banana', zh: '香蕉', emoji: '🍌' },
  { en: 'Orange', zh: '橘子', emoji: '🍊' },
  { en: 'Grape', zh: '葡萄', emoji: '🍇' },
  { en: 'Pear', zh: '梨子', emoji: '🍐' },
  { en: 'Milk', zh: '牛奶', emoji: '🥛' },
  { en: 'Egg', zh: '鸡蛋', emoji: '🥚' },
  { en: 'Cake', zh: '蛋糕', emoji: '🎂' },
  { en: 'Bread', zh: '面包', emoji: '🍞' },
  { en: 'Water', zh: '水', emoji: '💧' },
  { en: 'Sun', zh: '太阳', emoji: '☀️' },
  { en: 'Moon', zh: '月亮', emoji: '🌙' },
  { en: 'Star', zh: '星星', emoji: '⭐' },
  { en: 'Cloud', zh: '云朵', emoji: '☁️' },
  { en: 'Tree', zh: '大树', emoji: '🌳' },
  { en: 'Flower', zh: '花朵', emoji: '🌸' },
  { en: 'Car', zh: '小汽车', emoji: '🚗' },
  { en: 'Bus', zh: '公交车', emoji: '🚌' },
  { en: 'Train', zh: '火车', emoji: '🚂' },
  { en: 'Ship', zh: '轮船', emoji: '🚢' },
  { en: 'Plane', zh: '飞机', emoji: '✈️' },
  { en: 'Book', zh: '书本', emoji: '📘' },
  { en: 'Red', zh: '红色', emoji: '🔴' },
  { en: 'Blue', zh: '蓝色', emoji: '🔵' },
  { en: 'Green', zh: '绿色', emoji: '🟢' },
  { en: 'Yellow', zh: '黄色', emoji: '🟡' },
];

function genK1K3EnglishDynamic(
  grade: GradeId,
  rng: () => number,
  seedTag: string,
  idx: number,
): QuestionItem {
  const build = (isVar: boolean, avoidWord?: string): QuestionCore => {
    const city = pick(rng, CITIES);
    const candidates = avoidWord
      ? K1_K3_EN_BANK.filter((w) => w.en !== avoidWord)
      : K1_K3_EN_BANK;
    const target = pick(rng, candidates);
    const distractors = shuffle(
      rng,
      K1_K3_EN_BANK.filter((w) => w.en !== target.en),
    ).slice(0, 3);
    const allOpts = shuffle(rng, [target, ...distractors]);
    const oid = makeId(isVar ? `${grade}env` : `${grade}en`, seedTag, idx);

    return {
      id: makeId(`r${grade}en`, seedTag, idx, isVar ? '-v' : ''),
      grade,
      subject: 'english',
      cityId: city.id,
      interaction: 'choice',
      sceneTitle: city.site,
      vehicleId: pick(rng, VEHICLES),
      typeTag: '看中文选英语',
      comboTags: ['英语听说', '核心词汇'],
      prompt: `${target.zh}的英语怎么说？`,
      voiceText: `小朋友，${target.zh}的英语怎么说？听完四个英文选项，点出对的那一个吧！`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'phonics-card',
        highlightSymbol: target.zh,
        leftEmoji: target.emoji,
        caption: '听完英文选项再点选',
      },
      // Strictly ENGLISH-ONLY options (no Chinese translation, no spoiler emoji!)
      options: allOpts.map((item, oi) => ({
        id: `${oid}-${oi}`,
        label: item.en,
        audioText: item.en,
      })),
      correctAnswer: `${oid}-${allOpts.findIndex((x) => x.en === target.en)}`,
      scaffold: {
        title: `英语小提示：${target.zh}`,
        steps: [
          `点每个选项旁边的小喇叭，仔细听英文读音！`,
          `“${target.zh}”的英文以字母 ${target.en[0]} 开头哦！`,
        ],
        visualType: 'phonics',
        visualData: `${target.zh} → [${target.en[0]}]___`,
        voicePrompt: `提示一下，${target.zh} 的英语是以字母 ${target.en[0]} 开头的，再点小喇叭听听看吧！`,
      },
      explanation: `太棒啦！${target.zh} 的英语就是 ${target.en} ${target.emoji}！`,
    };
  };

  const main = build(false);
  const variant = build(true, main.options.find((o) => o.id === main.correctAnswer)?.label);
  return { ...main, variant };
}

/**
 * Runtime random K2 question generator:
 * - Always produces fresh questions with unique IDs and randomized numbers/emojis/cities/options
 * - Ensures math grades generate real procedural random equations every single call
 * - For K3 Chinese, generates pure procedural 汉语拼音学习 + 汉语拼音认字 (no object guessing, zero answer leaks)
 * - For K1/K3 English, asks in Mandarin ("鸭子的英语怎么说？") with strictly English-only options (no bilingual answer leaks)
 * - For other language/Jiangsu grades, shuffles across the rich 18-item-per-cell bank with fresh IDs & shuffled option order
 */
export function generateK2Questions(
  grade: GradeId,
  subject: SubjectId,
  count = 6,
  seed?: number,
): QuestionItem[] {
  callSeq += 1;
  const rng = createRng(seed);
  const seedTag = `${typeof seed === 'number' ? seed : Date.now().toString(36)}_${callSeq}`;
  const out: QuestionItem[] = [];

  if (subject === 'math') {
    for (let i = 0; i < count; i++) {
      if (grade === 'k1') out.push(genK1MathDynamic(rng, seedTag, i));
      else if (grade === 'k3') out.push(genK3MathDynamic(rng, seedTag, i));
      else if (grade === 'g1') out.push(genG1MathDynamic(rng, seedTag, i));
      else out.push(genG2MathDynamic(rng, seedTag, i));
    }
    return out;
  }

  if (grade === 'k3' && subject === 'chinese') {
    for (let i = 0; i < count; i++) {
      out.push(genK3ChinesePinyinDynamic(rng, seedTag, i));
    }
    return out;
  }

  if ((grade === 'k1' || grade === 'k3') && subject === 'english') {
    for (let i = 0; i < count; i++) {
      out.push(genK1K3EnglishDynamic(grade, rng, seedTag, i));
    }
    return out;
  }

  const pool = STATIC_K2_POOL.filter((q) => q.grade === grade && q.subject === subject);
  const chosen = shuffle(rng, pool);
  for (let i = 0; i < count; i++) {
    const base = chosen[i % chosen.length];
    const city = pick(rng, CITIES);
    const veh = pick(rng, VEHICLES);
    const rewireCore = (c: QuestionCore, suffix: string): QuestionCore => ({
      ...c,
      id: `${c.id}-${seedTag}-${i}${suffix}`,
      cityId: c.subject === 'jiangsu' ? c.cityId : city.id,
      sceneTitle: c.subject === 'jiangsu' ? c.sceneTitle : city.site,
      vehicleId: veh,
      typeTag: c.typeTag ?? (
        c.grade === 'k1' && c.subject === 'chinese' ? '儿歌听音辨物'
          : c.grade === 'k3' && c.subject === 'chinese' ? (c.visualScene?.kind === 'pinyin-tone' ? '声韵母四声调' : '看拼音认字')
            : c.grade === 'g1' && c.subject === 'chinese' ? (c.interaction === 'assemble' ? '偏旁拼字' : '古诗接龙')
              : c.grade === 'g2' && c.subject === 'chinese' ? '形近字/古诗'
                : c.subject === 'english' ? (c.interaction === 'assemble' ? '自然拼读/句型拼装' : '英语听音辨物')
                  : '江苏十三城与科学'
      ),
      options: c.interaction === 'choice' ? shuffle(rng, c.options) : shuffle(rng, c.options),
    });
    out.push({
      ...rewireCore(base, ''),
      variant: rewireCore(base.variant, '-v'),
    });
  }
  return out;
}
