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
  { id: 'k3-tone', grades: ['k3'], subject: 'chinese', label: '单韵母四声调', comboTags: ['拼音', '声调'] },
  { id: 'k3-picto', grades: ['k3'], subject: 'chinese', label: '象形识字', comboTags: ['汉字演变', '象形'] },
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
          ? `小工程师，${a}加${b}等于几呢？听完选项点大卡片吧！`
          : `小工程师，${eq.replace('?', '几')}呢？看动画数一数还差几个吧！`,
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

/**
 * Runtime random K2 question generator:
 * - Always produces fresh questions with unique IDs and randomized numbers/emojis/cities/options
 * - Ensures math grades generate real procedural random equations every single call
 * - For language/Jiangsu grades, shuffles across the rich 18-item-per-cell bank with fresh IDs & shuffled option order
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
      vehicleId: veh,
      typeTag: c.typeTag ?? (
        c.grade === 'k1' && c.subject === 'chinese' ? '儿歌听音辨物'
          : c.grade === 'k3' && c.subject === 'chinese' ? (c.visualScene?.kind === 'pinyin-tone' ? '单韵母声调' : '象形识字')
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
