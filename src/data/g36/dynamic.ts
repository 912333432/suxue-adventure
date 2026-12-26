import type {
  GradeId,
  JiangsuCityId,
  QuestionItem,
  QuestionOption,
  SubjectId,
} from '../../types';

// ============================================================
// 《苏学奇遇记》高年级（g3~g6）运行时动态随机出题引擎
// - 支持单知识点模板 + 4~6 年级复合组合题型（如 一元一次方程 × 分数、
//   一元一次方程 × 分数 × 百分数/折扣、圆与扇形 × 百分数 等）
// - 每次不传 seed（或传不同 seed）均实时掷骰子生成全新题目、全新数字、
//   全新干扰项、全新江苏城市情景与 1:1 同类型独立 variant 变式题
// - 绝不是固定数组洗牌！
// ============================================================

export interface G36QuestionTypeMeta {
  id: string;
  grades: GradeId[];
  subject: SubjectId;
  label: string;
  comboTags: string[];
  isCombo: boolean;
}

export const G36_QUESTION_TYPES: G36QuestionTypeMeta[] = [
  // G3~G4 数学
  { id: 'g3-ratio-segment', grades: ['g3'], subject: 'math', label: '倍比线段图', comboTags: ['倍比关系', '线段图'], isCombo: false },
  { id: 'g3-rect-area-peri', grades: ['g3'], subject: 'math', label: '长方形周长与面积', comboTags: ['周长', '面积'], isCombo: false },
  { id: 'g3-div-remainder', grades: ['g3'], subject: 'math', label: '有余数除法进一去尾', comboTags: ['除法', '生活策略'], isCombo: false },
  { id: 'g4-sum-diff-ratio', grades: ['g4'], subject: 'math', label: '和差 × 倍比线段图', comboTags: ['和差问题', '倍比关系'], isCombo: true },
  { id: 'g4-distributive-app', grades: ['g4'], subject: 'math', label: '运算律 × 两步应用', comboTags: ['运算律', '两步应用'], isCombo: true },
  { id: 'g4-area-table', grades: ['g4'], subject: 'math', label: '面积扩建 × 表格策略', comboTags: ['面积示意图', '列表整理'], isCombo: true },
  { id: 'g4-decimal-unit', grades: ['g4'], subject: 'math', label: '小数加减 × 单位换算', comboTags: ['小数加减', '单位换算'], isCombo: true },
  // G5 数学复合
  { id: 'g5-eq-fraction', grades: ['g5'], subject: 'math', label: '一元一次方程 × 分数', comboTags: ['一元一次方程', '分数'], isCombo: true },
  { id: 'g5-decimal-poly', grades: ['g5'], subject: 'math', label: '小数乘除 × 多边形面积', comboTags: ['小数乘除', '多边形面积'], isCombo: true },
  { id: 'g5-reverse-fraction', grades: ['g5'], subject: 'math', label: '倒推还原 × 分数', comboTags: ['倒推还原', '分数'], isCombo: true },
  // G6 数学复合
  { id: 'g6-eq-frac-pct', grades: ['g6'], subject: 'math', label: '一元一次方程 × 分数 × 百分数', comboTags: ['一元一次方程', '分数', '百分数折扣'], isCombo: true },
  { id: 'g6-frac-ratio-work', grades: ['g6'], subject: 'math', label: '分数 × 按比例分配', comboTags: ['分数', '按比例分配'], isCombo: true },
  { id: 'g6-replace-eq', grades: ['g6'], subject: 'math', label: '假设替换 × 方程思路', comboTags: ['假设替换', '方程思维'], isCombo: true },
  { id: 'g6-circle-pct', grades: ['g6'], subject: 'math', label: '圆与扇形 × 百分数', comboTags: ['圆与扇形', '百分数'], isCombo: true },
  // 语文 / 英语 / 江苏科学动态模板
  { id: 'g36-chinese-poem-asm', grades: ['g3', 'g4', 'g5', 'g6'], subject: 'chinese', label: '古诗词意象飞花拼句', comboTags: ['古诗词', '意象理解'], isCombo: false },
  { id: 'g36-chinese-prose', grades: ['g3', 'g4', 'g5', 'g6'], subject: 'chinese', label: '小古文词义 × 语境推理', comboTags: ['小古文', '语境推理'], isCombo: true },
  { id: 'g36-english-dialogue', grades: ['g3', 'g4', 'g5', 'g6'], subject: 'english', label: '译林情景对话拼装', comboTags: ['译林英语', '情景交际'], isCombo: false },
  { id: 'g36-english-grammar', grades: ['g3', 'g4', 'g5', 'g6'], subject: 'english', label: '语法辨析 × 场景应用', comboTags: ['语法规则', '语境应用'], isCombo: true },
  { id: 'g36-jiangsu-sci-heritage', grades: ['g3', 'g4', 'g5', 'g6'], subject: 'jiangsu', label: '江苏十三城 × 苏教科学', comboTags: ['江苏非遗', '苏教科学'], isCombo: true },
];

const ALL_CITIES: JiangsuCityId[] = [
  'nanjing', 'wuxi', 'xuzhou', 'changzhou', 'suzhou',
  'nantong', 'lianyungang', 'huaian', 'yancheng', 'yangzhou',
  'zhenjiang', 'taizhou', 'suqian',
];

const CITY_INFO: Record<JiangsuCityId, { name: string; spot: string; craft: string }> = {
  nanjing: { name: '南京', spot: '秦淮灯会', craft: '云锦书签' },
  wuxi: { name: '无锡', spot: '太湖鼋头渚', craft: '惠山泥人' },
  xuzhou: { name: '徐州', spot: '云龙湖', craft: '汉画拓片' },
  changzhou: { name: '常州', spot: '青果巷', craft: '常州梳篦' },
  suzhou: { name: '苏州', spot: '平江路', craft: '苏绣香囊' },
  nantong: { name: '南通', spot: '狼山脚下', craft: '蓝印花布' },
  lianyungang: { name: '连云港', spot: '花果山', craft: '水晶挂件' },
  huaian: { name: '淮安', spot: '漕运博物馆', craft: '运河帆船' },
  yancheng: { name: '盐城', spot: '丹顶鹤湿地', craft: '湿地徽章' },
  yangzhou: { name: '扬州', spot: '瘦西湖', craft: '雕版年画' },
  zhenjiang: { name: '镇江', spot: '西津渡', craft: '香醋礼盒' },
  taizhou: { name: '泰州', spot: '凤城河', craft: '戏曲折扇' },
  suqian: { name: '宿迁', spot: '骆马湖', craft: '水韵邮票' },
};

// Seeded PRNG (mulberry32) so optional seed makes tests deterministic while default is truly random
function createRng(seed?: number): () => number {
  let s =
    typeof seed === 'number'
      ? seed >>> 0
      : ((Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0);
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

let dynamicCounter = 0;
function makeUid(prefix: string, seed?: number): string {
  dynamicCounter += 1;
  const nonce = typeof seed === 'number' ? `s${seed}` : `${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
  return `${prefix}-${nonce}-${dynamicCounter}`;
}

function shuffleChoices(
  rng: () => number,
  correct: string,
  wrongs: string[],
  emojis: string[],
  audioTexts?: string[]
): { options: QuestionOption[]; correctAnswer: string } {
  const uniqueWrongs: string[] = [];
  for (const w of wrongs) {
    if (w !== correct && !uniqueWrongs.includes(w)) {
      uniqueWrongs.push(w);
      if (uniqueWrongs.length === 3) break;
    }
  }
  let guard = 1;
  while (uniqueWrongs.length < 3) {
    uniqueWrongs.push(`${correct}（干扰${guard++}）`);
  }
  const pool = [
    { label: correct, isRight: true, audio: audioTexts?.[0] },
    { label: uniqueWrongs[0], isRight: false, audio: audioTexts?.[1] },
    { label: uniqueWrongs[1], isRight: false, audio: audioTexts?.[2] },
    { label: uniqueWrongs[2], isRight: false, audio: audioTexts?.[3] },
  ];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const letters = ['a', 'b', 'c', 'd'];
  let correctAnswer = 'a';
  const options: QuestionOption[] = pool.map((p, idx) => {
    if (p.isRight) correctAnswer = letters[idx];
    return {
      id: letters[idx],
      label: p.label,
      emoji: emojis[idx % emojis.length],
      ...(p.audio ? { audioText: p.audio } : {}),
    };
  });
  return { options, correctAnswer };
}

function makeNumericWrongs(correct: number, deltas: number[], unit: string): string[] {
  const seen = new Set<number>([correct]);
  const res: string[] = [];
  for (const d of deltas) {
    const cand = Number((correct + d).toFixed(2));
    if (cand > 0 && !seen.has(cand)) {
      seen.add(cand);
      res.push(`${cand} ${unit}`.trim());
    }
  }
  let step = 2;
  while (res.length < 3) {
    const cand = Number((correct + step).toFixed(2));
    if (!seen.has(cand)) {
      seen.add(cand);
      res.push(`${cand} ${unit}`.trim());
    }
    step += 3;
  }
  return res.slice(0, 3);
}

// ============================================================
// Dynamic Math Generators (True randomized parameters every call)
// ============================================================

function genMathG3(rng: () => number, cityId: JiangsuCityId, idx: number, seed?: number): QuestionItem {
  const city = CITY_INFO[cityId];
  const mode = idx % 3;
  if (mode === 0) {
    const a = randInt(rng, 12, 45);
    const k = randInt(rng, 2, 5);
    const total = a * (k + 1);
    const va = randInt(rng, 14, 42);
    const vk = randInt(rng, 2, 4);
    const vDiff = va * (vk - 1);
    const ch = shuffleChoices(rng, `${total} 件`, makeNumericWrongs(total, [-a, a, -k, 6, 12], '件'), ['📐', '✨', '🌸', '🎯']);
    const vch = shuffleChoices(rng, `${vDiff} 件`, makeNumericWrongs(vDiff, [va, -va, va * 2, 5], '件'), ['🌟', '📏', '🍀', '🎯']);
    return {
      id: makeUid('dyn-g3-m', seed),
      grade: 'g3',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}${city.spot}·倍比线段图`,
      heroId: 'jinling-mecha',
      typeTag: '倍比关系 × 线段图',
      comboTags: ['倍比关系', '线段图'],
      prompt: `${city.name}${city.spot}展出了 ${a} 件${city.craft}，配套礼盒的数量是${city.craft}的 ${k} 倍。两者一共有多少件？`,
      voiceText: `${city.name}展出了${a}件${city.craft}，礼盒是它的${k}倍。两者一共有多少件？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: `${city.craft} (1份)`, valueText: `${a} 件`, ratio: 1 / (k + 1), color: '#3B82F6' },
          { label: `礼盒 (${k}份)`, valueText: `是${city.craft}的 ${k} 倍`, ratio: k / (k + 1), color: '#EC4899' },
          { label: '合计总数', valueText: `共 1 + ${k} = ${k + 1} 份`, ratio: 1, color: '#10B981' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的倍比求和线段锦囊',
        steps: [
          `第一步：把${city.craft} ${a} 件看作 1 份，礼盒是 ${k} 份。`,
          `第二步：合起来一共有 1 + ${k} = ${k + 1} 份。`,
          `第三步：用 ${a} × ${k + 1} 计算总数！`,
        ],
        visualType: 'line-diagram',
        visualData: `${a} × (1 + ${k})`,
        voicePrompt: `合起来一共是 ${k + 1} 份，用 ${a} 乘 ${k + 1} 试试看！`,
      },
      explanation: `总份数 = 1 + ${k} = ${k + 1}，总数 = ${a} × ${k + 1} = ${total}（件）。`,
      variant: {
        id: makeUid('dyn-g3-mv', seed),
        grade: 'g3',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}${city.spot}·倍比求差变式`,
        heroId: 'jinling-mecha',
        typeTag: '倍比关系 × 线段图',
        comboTags: ['倍比关系', '线段图'],
        prompt: `下午又补货了 ${va} 件${city.craft}，礼盒数量仍是它的 ${vk} 倍。礼盒比${city.craft}多多少件？`,
        voiceText: `下午补货${va}件，礼盒是它的${vk}倍。礼盒比它多多少件？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: '基准 (1份)', valueText: `${va} 件`, ratio: 1 / vk, color: '#3B82F6' },
            { label: `礼盒 (${vk}份)`, valueText: `多 ${vk - 1} 份`, ratio: 1, color: '#F59E0B' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的倍比求差锦囊',
          steps: [
            `第一步：礼盒 ${vk} 份比基准 1 份多出 ${vk - 1} 份。`,
            `第二步：用每份 ${va} 件乘多出的 ${vk - 1} 份即可！`,
          ],
          visualType: 'line-diagram',
          visualData: `${va} × (${vk} - 1)`,
          voicePrompt: `礼盒多出 ${vk - 1} 份，用 ${va} 乘 ${vk - 1} 算出差额！`,
        },
        explanation: `${va} × (${vk} - 1) = ${vDiff}（件）。`,
      },
    };
  }
  if (mode === 1) {
    const len = randInt(rng, 9, 24);
    const wid = randInt(rng, 5, Math.min(len - 2, 16));
    const area = len * wid;
    const peri = (len + wid) * 2;
    const vSide = randInt(rng, 6, 15);
    const vArea = vSide * vSide;
    const ch = shuffleChoices(rng, `周长 ${peri} 米，面积 ${area} ㎡`, [`周长 ${len + wid} 米，面积 ${area} ㎡`, `周长 ${peri} 米，面积 ${area + len} ㎡`, `周长 ${area} 米，面积 ${peri} ㎡`], ['🪟', '📏', '📐', '✨']);
    const vch = shuffleChoices(rng, `${vArea} ㎡`, makeNumericWrongs(vArea, [vSide * 4 - vArea, vSide * 2 - vArea, vSide, -vSide], '㎡'), ['🟦', '📏', '⭐', '🧩']);
    return {
      id: makeUid('dyn-g3-m', seed),
      grade: 'g3',
      subject: 'math',
      cityId,
      interaction: 'choice',
      sceneTitle: `${city.name}${city.spot}·周长与面积`,
      heroId: 'jinling-mecha',
      typeTag: '长方形周长与面积',
      comboTags: ['周长', '面积'],
      prompt: `${city.name}${city.spot}一块长方形展示牌长 ${len} 米、宽 ${wid} 米。它的周长和面积分别是多少？`,
      voiceText: `长方形展示牌长${len}米，宽${wid}米，它的周长和面积分别是多少？`,
      voiceLang: 'zh-CN',
      ...ch,
      scaffold: {
        title: '星辰的周长面积双公式锦囊',
        steps: [
          `第一步：周长 = (长 + 宽) × 2 = (${len} + ${wid}) × 2。`,
          `第二步：面积 = 长 × 宽 = ${len} × ${wid}。`,
        ],
        visualType: 'line-diagram',
        visualData: `C=(${len}+${wid})×2 | S=${len}×${wid}`,
        voicePrompt: `四周一圈是周长要用长加宽乘2，整块表面是面积用长乘宽！`,
      },
      explanation: `周长 = (${len} + ${wid}) × 2 = ${peri}（米），面积 = ${len} × ${wid} = ${area}（㎡）。`,
      variant: {
        id: makeUid('dyn-g3-mv', seed),
        grade: 'g3',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city.name}绣坊·正方形面积变式`,
        heroId: 'jinling-mecha',
        typeTag: '正方形面积',
        comboTags: ['周长', '面积'],
        prompt: `一根长 ${vSide * 4} 米的彩带刚好围成一个正方形展区一圈。这个正方形展区的面积是多少平方米？`,
        voiceText: `长${vSide * 4}米的彩带刚好围正方形一圈，正方形面积是多少平方米？`,
        voiceLang: 'zh-CN',
        ...vch,
        scaffold: {
          title: '星辰的先求边长再求面积锦囊',
          steps: [
            `第一步：先用周长 ${vSide * 4} ÷ 4 求出正方形边长。`,
            '第二步：再用 边长 × 边长 算出面积！',
          ],
          visualType: 'line-diagram',
          visualData: `边长=${vSide * 4}÷4 ➔ 面积=边长×边长`,
          voicePrompt: `先用周长除以4算出边长，再用边长乘边长求面积！`,
        },
        explanation: `边长 = ${vSide}（米），面积 = ${vSide} × ${vSide} = ${vArea}（㎡）。`,
      },
    };
  }
  const d = randInt(rng, 4, 9);
  const q = randInt(rng, 18, 52);
  const r = randInt(rng, 1, d - 1);
  const total = d * q + r;
  const ans = q + 1;
  const vd = randInt(rng, 4, 8);
  const vq = randInt(rng, 15, 45);
  const vr = randInt(rng, 1, vd - 1);
  const vTotal = vd * vq + vr;
  const ch = shuffleChoices(rng, `${ans} 辆`, makeNumericWrongs(ans, [-1, -2, 1, 2], '辆'), ['🚐', '🚌', '📦', '✨']);
  const vch = shuffleChoices(rng, `${vq} 盒`, makeNumericWrongs(vq, [1, -1, 2, -2], '盒'), ['🎁', '📦', '⭐', '🔢']);
  return {
    id: makeUid('dyn-g3-m', seed),
    grade: 'g3',
    subject: 'math',
    cityId,
    interaction: 'choice',
    sceneTitle: `${city.name}${city.spot}·除法进一法`,
    heroId: 'jinling-mecha',
    typeTag: '有余数除法进一去尾',
    comboTags: ['有余数除法', '生活策略'],
    prompt: `${city.name}${city.spot}研学团有 ${total} 人，每辆接驳车限乘 ${d} 人。至少需要几辆车才能让大家都上车？`,
    voiceText: `研学团有${total}人，每辆车限乘${d}人，至少需要几辆车？`,
    voiceLang: 'zh-CN',
    ...ch,
    scaffold: {
      title: '星辰的进一法锦囊',
      steps: [
        `第一步：先计算 ${total} ÷ ${d} = ${q} …… ${r}。`,
        `第二步：余下的 ${r} 人也需要 1 辆车，所以要加 1 辆！`,
      ],
      visualType: 'number-bond',
      visualData: `${total} ÷ ${d} = ${q}……${r} ➔ +1辆`,
      voicePrompt: `算出来商${q}余${r}，剩下的同学也要坐车，记得进一法加1辆！`,
    },
    explanation: `${total} ÷ ${d} = ${q}……${r}，至少需要 ${ans} 辆车。`,
    variant: {
      id: makeUid('dyn-g3-mv', seed),
      grade: 'g3',
      subject: 'math',
      cityId,
      interaction: 'choice',
      sceneTitle: `${city.name}·装盒去尾法变式`,
      heroId: 'jinling-mecha',
      typeTag: '有余数除法进一去尾',
      comboTags: ['有余数除法', '生活策略'],
      prompt: `铺子有 ${vTotal} 件${city.craft}，每 ${vd} 件装满 1 盒。最多能装满几盒？`,
      voiceText: `有${vTotal}件纪念品，每${vd}件装满1盒，最多装满几盒？`,
      voiceLang: 'zh-CN',
      ...vch,
      scaffold: {
        title: '星辰的去尾法锦囊',
        steps: [
          `第一步：先算 ${vTotal} ÷ ${vd} = ${vq} …… ${vr}。`,
          `第二步：剩下的 ${vr} 件不够装满 1 盒，直接舍去余数！`,
        ],
        visualType: 'number-bond',
        visualData: `${vTotal} ÷ ${vd} = ${vq}……${vr} ➔ 去尾取商`,
        voicePrompt: `剩下的不够装满一盒，去尾法只取商哦！`,
      },
      explanation: `${vTotal} ÷ ${vd} = ${vq}……${vr}，最多装满 ${vq} 盒。`,
    },
  };
}

function genMathG4(rng: () => number, cityId: JiangsuCityId, idx: number, seed?: number): QuestionItem {
  const city = CITY_INFO[cityId];
  const mode = idx % 4;

  // Combo 1: 和差 × 倍比线段图
  if (mode === 0) {
    const small = randInt(rng, 16, 42);
    const diff = randInt(rng, 3, 12) * 2;
    const big = small + diff;
    const sum = small + big;
    const k = randInt(rng, 2, 3);
    const finalAns = big * k;
    const vSmall = randInt(rng, 14, 38);
    const vDiff = randInt(rng, 4, 10) * 2;
    const vSum = vSmall * 2 + vDiff;
    const ch = shuffleChoices(rng, `${finalAns} 枚`, makeNumericWrongs(finalAns, [small * k - finalAns, big - finalAns, 12, -12], '枚'), ['🏮', '✨', '📊', '🎯']);
    const vch = shuffleChoices(rng, `${vSmall} 枚`, makeNumericWrongs(vSmall, [vDiff, Math.floor(vSum / 2) - vSmall, 6, -4], '枚'), ['⭐', '📐', '🧩', '🎯']);
    return {
      id: makeUid('dyn-g4-m', seed),
      grade: 'g4',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}${city.spot}·和差×倍比复合阵`,
      heroId: 'jinling-mecha',
      typeTag: '和差 × 倍比线段图',
      comboTags: ['和差问题', '倍比关系'],
      prompt: `星辰和婉儿一共集齐 ${sum} 枚${city.craft}卡，星辰比婉儿多 ${diff} 枚；阿泽的卡片数是星辰的 ${k} 倍。阿泽有多少枚卡片？`,
      voiceText: `星辰和婉儿共集齐${sum}枚卡片，星辰比婉儿多${diff}枚；阿泽是星辰的${k}倍。阿泽有多少枚？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '第1步：和差求星辰', valueText: `(${sum} + ${diff}) ÷ 2`, ratio: 0.45, color: '#3B82F6' },
          { label: `第2步：倍比求阿泽`, valueText: `星辰 × ${k} 倍`, ratio: 1, color: '#F59E0B' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的双步组合策略锦囊',
        steps: [
          `第一步：先用和差公式求出星辰（较大数）：(${sum} + ${diff}) ÷ 2。`,
          `第二步：再用倍比关系，把星辰的枚数乘 ${k} 就是阿泽的枚数！`,
        ],
        visualType: 'line-diagram',
        visualData: `[(${sum}+${diff})÷2] × ${k}`,
        voicePrompt: `先用和加差除以2算出星辰有几枚，再乘${k}倍就是阿泽啦！`,
      },
      explanation: `星辰 = (${sum} + ${diff}) ÷ 2 = ${big}（枚），阿泽 = ${big} × ${k} = ${finalAns}（枚）。`,
      variant: {
        id: makeUid('dyn-g4-mv', seed),
        grade: 'g4',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}·和差求小数变式`,
        heroId: 'jinling-mecha',
        typeTag: '和差 × 线段图',
        comboTags: ['和差问题', '倍比关系'],
        prompt: `另一组队员共有 ${vSum} 枚徽章，队长比副队长多 ${vDiff} 枚。副队长有多少枚徽章？`,
        voiceText: `共有${vSum}枚徽章，队长比副队长多${vDiff}枚，副队长有多少枚？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: '副队长 (较少)', valueText: '求这段', ratio: 0.6, color: '#10B981' },
            { label: '队长 (较多)', valueText: `多 ${vDiff} 枚 (共 ${vSum} 枚)`, ratio: 1, color: '#3B82F6' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的去多求小锦囊',
          steps: [
            `第一步：副队长是较小数，先减去多出的 ${vDiff} 枚。`,
            `第二步：(${vSum} - ${vDiff}) ÷ 2 就是副队长的枚数。`,
          ],
          visualType: 'line-diagram',
          visualData: `(${vSum} - ${vDiff}) ÷ 2`,
          voicePrompt: `求较小的副队长，用总数减去多出的${vDiff}再除以2！`,
        },
        explanation: `(${vSum} - ${vDiff}) ÷ 2 = ${vSmall}（枚）。`,
      },
    };
  }

  // Combo 2: 运算律 × 两步应用
  if (mode === 1) {
    const pairA = pick(rng, [25, 125]);
    const pairB = pairA === 25 ? 4 : 8;
    const mid = randInt(rng, 6, 18);
    const total = pairA * pairB * mid;
    const vMid = randInt(rng, 5, 15);
    const vTotal = pairA * pairB * vMid;
    const ch = shuffleChoices(rng, `${total} 元`, makeNumericWrongs(total, [pairA * pairB, -pairA * pairB, 100, -100], '元'), ['⚡', '🧮', '💰', '✨']);
    const vch = shuffleChoices(rng, `${vTotal} 元`, makeNumericWrongs(vTotal, [pairA * pairB, -100, 200], '元'), ['🏆', '🧮', '⭐', '🎯']);
    return {
      id: makeUid('dyn-g4-m', seed),
      grade: 'g4',
      subject: 'math',
      cityId,
      interaction: 'choice',
      sceneTitle: `${city.name}·运算律凑整应用`,
      heroId: 'jinling-mecha',
      typeTag: '运算律 × 两步应用',
      comboTags: ['运算律', '两步应用'],
      prompt: `研学队买了 ${pairA} 箱${city.craft}，每箱 ${mid} 盒，每盒 ${pairB} 元。用乘法交换律与结合律巧算总价是多少元？`,
      voiceText: `买了${pairA}箱纪念品，每箱${mid}盒，每盒${pairB}元。巧算总价是多少元？`,
      voiceLang: 'zh-CN',
      ...ch,
      scaffold: {
        title: '星辰的黄金凑整搭档锦囊',
        steps: [
          `第一步：找凑整搭档：${pairA} × ${pairB} = ${pairA * pairB}！`,
          `第二步：算式变形为 (${pairA} × ${pairB}) × ${mid}，口算秒出结果！`,
        ],
        visualType: 'number-bond',
        visualData: `${pairA}×${mid}×${pairB} = (${pairA}×${pairB})×${mid}`,
        voicePrompt: `${pairA}和${pairB}是凑整好朋友，先乘起来再乘${mid}！`,
      },
      explanation: `(${pairA} × ${pairB}) × ${mid} = ${pairA * pairB} × ${mid} = ${total}（元）。`,
      variant: {
        id: makeUid('dyn-g4-mv', seed),
        grade: 'g4',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city.name}·拆因数凑整变式`,
        heroId: 'jinling-mecha',
        typeTag: '运算律 × 两步应用',
        comboTags: ['运算律', '两步应用'],
        prompt: `用简便方法计算 ${pairA} × ${pairB * vMid}，得数是多少？`,
        voiceText: `用简便方法计算${pairA}乘${pairB * vMid}，得数是多少？`,
        voiceLang: 'zh-CN',
        ...vch,
        scaffold: {
          title: '星辰的拆数结合锦囊',
          steps: [
            `第一步：把 ${pairB * vMid} 拆成 ${pairB} × ${vMid}。`,
            `第二步：先算 ${pairA} × ${pairB} = ${pairA * pairB}，再乘 ${vMid}。`,
          ],
          visualType: 'number-bond',
          visualData: `(${pairA} × ${pairB}) × ${vMid}`,
          voicePrompt: `把第二个因数拆出${pairB}来和${pairA}先凑整哦！`,
        },
        explanation: `${pairA} × (${pairB} × ${vMid}) = ${vTotal}。`,
      },
    };
  }

  // Combo 3: 面积扩建 × 表格策略
  if (mode === 2) {
    const origL = randInt(rng, 10, 22);
    const addL = randInt(rng, 3, 7);
    const wid = randInt(rng, 6, 14);
    const addA = addL * wid;
    const origA = origL * wid;
    const vOrigL = randInt(rng, 11, 20);
    const vAddL = randInt(rng, 2, 6);
    const vWid = randInt(rng, 5, 12);
    const vAddA = vAddL * vWid;
    const vTotalA = (vOrigL + vAddL) * vWid;
    const ch = shuffleChoices(rng, `${origA} ㎡`, makeNumericWrongs(origA, [addA, -wid, wid * 2], '㎡'), ['🌺', '📐', '🏞️', '✨']);
    const vch = shuffleChoices(rng, `${vTotalA} ㎡`, makeNumericWrongs(vTotalA, [-vAddA, vWid, -vWid], '㎡'), ['🌷', '📏', '⭐', '🎯']);
    return {
      id: makeUid('dyn-g4-m', seed),
      grade: 'g4',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}${city.spot}·面积扩建×表格`,
      heroId: 'jinling-mecha',
      typeTag: '面积扩建 × 表格策略',
      comboTags: ['面积示意图', '列表整理'],
      prompt: `${city.name}${city.spot}花圃原长 ${origL} 米，把长增加 ${addL} 米（宽不变），面积增加了 ${addA} ㎡。原花圃面积是多少平方米？`,
      voiceText: `花圃原长${origL}米，长增加${addL}米面积增加${addA}平方米。原面积是多少？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'table',
        lines: [
          { label: '新增部分', valueText: `长 ${addL}m × 原宽 = ${addA}㎡`, ratio: 0.35, color: '#EC4899' },
          { label: '先求原宽', valueText: `${addA} ÷ ${addL} = ？m`, ratio: 0.6, color: '#10B981' },
          { label: '原花圃面积', valueText: `${origL}m × 原宽`, ratio: 1, color: '#3B82F6' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的表格反求原宽锦囊',
        steps: [
          `第一步：先由新增区反求原宽：${addA} ÷ ${addL} = ${wid}（米）。`,
          `第二步：再用原长 ${origL} 米 × 原宽 ${wid} 米算出原面积！`,
        ],
        visualType: 'line-diagram',
        visualData: `${origL} × (${addA} ÷ ${addL})`,
        voicePrompt: `先用新增面积除以新增的长算出宽，再乘原长！`,
      },
      explanation: `原宽 = ${wid} 米，原面积 = ${origL} × ${wid} = ${origA}（㎡）。`,
      variant: {
        id: makeUid('dyn-g4-mv', seed),
        grade: 'g4',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}·扩建后总面积变式`,
        heroId: 'jinling-mecha',
        typeTag: '面积扩建 × 表格策略',
        comboTags: ['面积示意图', '列表整理'],
        prompt: `草坪原长 ${vOrigL} 米，扩建增加 ${vAddL} 米后面积多出 ${vAddA} ㎡。扩建后的总面积是多少平方米？`,
        voiceText: `草坪原长${vOrigL}米，增加${vAddL}米后面积多出${vAddA}平方米，总面积是多少？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'table',
          lines: [
            { label: '原宽', valueText: `${vAddA} ÷ ${vAddL}`, ratio: 0.45, color: '#10B981' },
            { label: '新长', valueText: `${vOrigL} + ${vAddL} = ${vOrigL + vAddL}m`, ratio: 1, color: '#3B82F6' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的扩建总面积锦囊',
          steps: [
            `第一步：原宽 = ${vAddA} ÷ ${vAddL}。`,
            `第二步：新长是 ${vOrigL} + ${vAddL} = ${vOrigL + vAddL} 米，相乘得出总面积！`,
          ],
          visualType: 'line-diagram',
          visualData: `(${vOrigL}+${vAddL}) × (${vAddA}÷${vAddL})`,
          voicePrompt: `注意问的是扩建后的总面积，要用新长乘原宽！`,
        },
        explanation: `扩建后总面积 = ${vOrigL + vAddL} × ${vWid} = ${vTotalA}（㎡）。`,
      },
    };
  }

  // Combo 4: 小数加减 × 单位换算
  const m1 = randInt(rng, 2, 7);
  const cm1 = randInt(rng, 15, 85);
  const dec1 = Number((m1 + cm1 / 100).toFixed(2));
  const cm2 = randInt(rng, 110, 290);
  const dec2 = Number((cm2 / 100).toFixed(2));
  const totalM = Number((dec1 + dec2).toFixed(2));
  const vM = randInt(rng, 3, 8);
  const vG = randInt(rng, 200, 800);
  const vSub = randInt(rng, 50, 150) / 100;
  const vAns = Number((vM + vG / 1000 - vSub).toFixed(2));
  const ch = shuffleChoices(rng, `${totalM} 米`, makeNumericWrongs(totalM, [1, -0.5, 0.9, -1], '米'), ['📏', '🔢', '✨', '🎯']);
  const vch = shuffleChoices(rng, `${vAns} 千克`, makeNumericWrongs(vAns, [0.5, -0.5, 1, -0.2], '千克'), ['⚖️', '📦', '⭐', '🎯']);
  return {
    id: makeUid('dyn-g4-m', seed),
    grade: 'g4',
    subject: 'math',
    cityId,
    interaction: 'choice',
    sceneTitle: `${city.name}·小数加减×单位换算`,
    heroId: 'jinling-mecha',
    typeTag: '小数加减 × 单位换算',
    comboTags: ['小数加减', '单位换算'],
    prompt: `制作${city.craft}用了 ${dec1} 米红丝带和 ${cm2} 厘米金丝带，一共用了多少米丝带？`,
    voiceText: `用了${dec1}米红丝带和${cm2}厘米金丝带，一共用了多少米？`,
    voiceLang: 'zh-CN',
    ...ch,
    scaffold: {
      title: '星辰的统一单位小数加法锦囊',
      steps: [
        `第一步：单位不同不能直接加！1 米 = 100 厘米，把 ${cm2} 厘米换成 ${dec2} 米。`,
        `第二步：小数点对齐计算 ${dec1} + ${dec2}。`,
      ],
      visualType: 'number-bond',
      visualData: `${cm2} cm = ${dec2} m ➔ ${dec1} + ${dec2}`,
      voicePrompt: `先把厘米除以100换成米，对齐小数点再相加！`,
    },
    explanation: `${cm2} 厘米 = ${dec2} 米，${dec1} + ${dec2} = ${totalM}（米）。`,
    variant: {
      id: makeUid('dyn-g4-mv', seed),
      grade: 'g4',
      subject: 'math',
      cityId,
      interaction: 'choice',
      sceneTitle: `${city.name}·质量换算小数减法`,
      heroId: 'jinling-mecha',
      typeTag: '小数加减 × 单位换算',
      comboTags: ['小数加减', '单位换算'],
      prompt: `一箱材料原有 ${vM} 千克 ${vG} 克，用去 ${vSub} 千克后，还剩多少千克？`,
      voiceText: `原有${vM}千克${vG}克，用去${vSub}千克，还剩多少千克？`,
      voiceLang: 'zh-CN',
      ...vch,
      scaffold: {
        title: '星辰的千克克换算锦囊',
        steps: [
          `第一步：1 千克 = 1000 克，${vG} 克 = ${vG / 1000} 千克。`,
          `第二步：合起来是 ${vM + vG / 1000} 千克，再减去 ${vSub} 千克。`,
        ],
        visualType: 'number-bond',
        visualData: `${vM + vG / 1000} - ${vSub}`,
        voicePrompt: `把克除以1000换成千克，再用减法算出剩余！`,
      },
      explanation: `${vM + vG / 1000} - ${vSub} = ${vAns}（千克）。`,
    },
  };
}

function genMathG5(rng: () => number, cityId: JiangsuCityId, idx: number, seed?: number): QuestionItem {
  const city = CITY_INFO[cityId];
  const mode = idx % 3;

  // ⭐ User explicitly requested: 一元一次方程 × 分数
  if (mode === 0) {
    const den = pick(rng, [3, 4, 5]);
    const num = randInt(rng, 1, den - 1);
    const k = randInt(rng, 4, 15);
    const xVal = den * k;
    const total = xVal + num * k;
    const vDen = pick(rng, [2, 3, 4, 5]);
    const vNum = randInt(rng, 1, vDen - 1);
    const vK = randInt(rng, 5, 14);
    const vX = vDen * vK;
    const vExtra = randInt(rng, 4, 12);
    const vRhs = vNum * vK - vExtra;
    const ch = shuffleChoices(
      rng,
      `x + (${num}/${den})x = ${total}，x = ${xVal}`,
      [
        `x + (${num}/${den})x = ${total}，x = ${num * k}`,
        `(${num}/${den})x = ${total}，x = ${xVal + den}`,
        `x - (${num}/${den})x = ${total}，x = ${total}`,
      ],
      ['⚡', '📐', '🧮', '✨']
    );
    const vch = shuffleChoices(
      rng,
      `${vX} 件`,
      makeNumericWrongs(vX, [vNum * vK - vX, vDen, -vDen, vExtra], '件'),
      ['🏅', '🧮', '⭐', '🎯']
    );
    return {
      id: makeUid('dyn-g5-m', seed),
      grade: 'g5',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}${city.spot}·方程×分数复合阵`,
      heroId: 'jinling-mecha',
      typeTag: '一元一次方程 × 分数',
      comboTags: ['一元一次方程', '分数'],
      prompt: `${city.name}${city.spot}准备了甲、乙两批${city.craft}共 ${total} 件，其中乙批的数量是甲批的 ${num}/${den}。设甲批有 x 件，正确的方程与解是？`,
      voiceText: `甲乙两批共${total}件，乙批是甲批的${den}分之${num}。设甲批有x件，正确的方程和解是什么？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '甲批 (单位1: x)', valueText: `共 ${den} 份中的 ${den} 份`, ratio: den / (den + num), color: '#3B82F6' },
          { label: `乙批 (${num}/${den}x)`, valueText: `是甲批的 ${num}/${den}`, ratio: num / (den + num), color: '#EC4899' },
          { label: '两批合计', valueText: `(1 + ${num}/${den})x = ${total}`, ratio: 1, color: '#10B981' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的一元一次方程×分数锦囊',
        steps: [
          `第一步：甲批是 x，乙批是 (${num}/${den})x，合并同类项得 (${den + num}/${den})x = ${total}。`,
          `第二步：等式两边同时乘 ${den}/${den + num}（即除以总分数系数）就能求出 x！`,
          `第三步：验算 x + (${num}/${den})x 是否正好等于 ${total}！`,
        ],
        visualType: 'line-diagram',
        visualData: `x + (${num}/${den})x = (${den + num}/${den})x = ${total}`,
        voicePrompt: `合并 x 和 ${den}分之${num}x，再用总量除以合起来的分数系数！`,
      },
      explanation: `(${den + num}/${den})x = ${total}，解得 x = ${total} × ${den}/${den + num} = ${xVal}（件）。`,
      variant: {
        id: makeUid('dyn-g5-mv', seed),
        grade: 'g5',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}·分数方程逆推变式`,
        heroId: 'jinling-mecha',
        typeTag: '一元一次方程 × 分数',
        comboTags: ['一元一次方程', '分数'],
        prompt: `一批${city.craft}共 x 件，取走这批的 ${vNum}/${vDen} 后再分出 ${vExtra} 件作为展品，此时取出的部分还剩 ${vRhs} 件（即 (${vNum}/${vDen})x - ${vExtra} = ${vRhs}）。这批原有 x 多少件？`,
        voiceText: `解一元一次方程，${vDen}分之${vNum}x减${vExtra}等于${vRhs}，x是多少？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'reverse',
          lines: [
            { label: '设总量 x', valueText: '取它的 ' + vNum + '/' + vDen, ratio: 1, color: '#F59E0B' },
            { label: `再减 ${vExtra}`, valueText: `逆推时先 + ${vExtra}`, ratio: 0.65, color: '#3B82F6' },
            { label: `结果 ${vRhs}`, valueText: `再 ÷ (${vNum}/${vDen}) 得 x`, ratio: 0.45, color: '#10B981' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的移项解分数方程锦囊',
          steps: [
            `第一步：两边同时加上 ${vExtra}，得 (${vNum}/${vDen})x = ${vRhs + vExtra}。`,
            `第二步：两边同时除以 ${vNum}/${vDen}（即乘 ${vDen}/${vNum}）求出 x！`,
          ],
          visualType: 'reverse-flow',
          visualData: `x = (${vRhs} + ${vExtra}) × (${vDen}/${vNum})`,
          voicePrompt: `先加${vExtra}求出${vDen}分之${vNum}x，再乘倒数求出x！`,
        },
        explanation: `(${vNum}/${vDen})x = ${vRhs + vExtra}，解得 x = ${vX}（件）。`,
      },
    };
  }

  // Combo 2: 小数乘除 × 多边形面积
  if (mode === 1) {
    const top = Number((randInt(rng, 12, 30) / 10).toFixed(1));
    const bot = Number((top + randInt(rng, 10, 26) / 10).toFixed(1));
    const h = randInt(rng, 2, 6) * 1;
    const area = Number((((top + bot) * h) / 2).toFixed(2));
    const vB = Number((randInt(rng, 20, 48) / 10).toFixed(1));
    const vH = randInt(rng, 2, 6);
    const vA = Number(((vB * vH) / 2).toFixed(2));
    const ch = shuffleChoices(rng, `${area} ㎡`, makeNumericWrongs(area, [area, -1, 1.5, 2], '㎡'), ['⏢', '📐', '🌿', '✨']);
    const vch = shuffleChoices(rng, `${vA} ㎡`, makeNumericWrongs(vA, [vA, -1, 1.2, 2], '㎡'), ['🔺', '📏', '⭐', '🎯']);
    return {
      id: makeUid('dyn-g5-m', seed),
      grade: 'g5',
      subject: 'math',
      cityId,
      interaction: 'choice',
      sceneTitle: `${city.name}·小数×梯形面积`,
      heroId: 'jinling-mecha',
      typeTag: '小数乘除 × 多边形面积',
      comboTags: ['小数乘除', '多边形面积'],
      prompt: `${city.name}${city.spot}一块梯形绿地，上底 ${top} 米，下底 ${bot} 米，高 ${h} 米。面积是多少平方米？`,
      voiceText: `梯形绿地上底${top}米，下底${bot}米，高${h}米，面积是多少？`,
      voiceLang: 'zh-CN',
      ...ch,
      scaffold: {
        title: '星辰的梯形小数计算锦囊',
        steps: [
          `第一步：先算上底 + 下底 = ${top} + ${bot} = ${Number((top + bot).toFixed(1))} 米。`,
          `第二步：乘高 ${h} 后，千万别忘了除以 2！`,
        ],
        visualType: 'line-diagram',
        visualData: `(${top} + ${bot}) × ${h} ÷ 2`,
        voicePrompt: `梯形面积是上底加下底的和乘高再除以2！`,
      },
      explanation: `(${top} + ${bot}) × ${h} ÷ 2 = ${area}（㎡）。`,
      variant: {
        id: makeUid('dyn-g5-mv', seed),
        grade: 'g5',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city.name}·小数×三角形面积`,
        heroId: 'jinling-mecha',
        typeTag: '小数乘除 × 多边形面积',
        comboTags: ['小数乘除', '多边形面积'],
        prompt: `一个三角形花坛底边长 ${vB} 米，高 ${vH} 米，它的面积是多少平方米？`,
        voiceText: `三角形花坛底${vB}米，高${vH}米，面积是多少？`,
        voiceLang: 'zh-CN',
        ...vch,
        scaffold: {
          title: '星辰的三角形面积防漏除2锦囊',
          steps: [
            `第一步：底 × 高 = ${vB} × ${vH}。`,
            '第二步：再除以 2 才是三角形面积！',
          ],
          visualType: 'line-diagram',
          visualData: `${vB} × ${vH} ÷ 2`,
          voicePrompt: `底乘高后记得除以2哦！`,
        },
        explanation: `${vB} × ${vH} ÷ 2 = ${vA}（㎡）。`,
      },
    };
  }

  // Combo 3: 倒推还原 × 分数
  const den = pick(rng, [3, 4, 5]);
  const num = 1;
  const remDen = den - num;
  const k = randInt(rng, 4, 12);
  const afterAdd = remDen * k;
  const orig = den * k;
  const addVal = randInt(rng, 6, 18);
  const finalVal = afterAdd + addVal;
  const vDen = pick(rng, [3, 4]);
  const vK = randInt(rng, 5, 14);
  const vOrig = vDen * vK;
  const vAdd = randInt(rng, 5, 15);
  const vFinal = (vDen - 1) * vK + vAdd;
  const ch = shuffleChoices(rng, `${orig} 枚`, makeNumericWrongs(orig, [finalVal - orig, den, -den, addVal], '枚'), ['⛵', '🏅', '🧭', '✨']);
  const vch = shuffleChoices(rng, `${vOrig} 本`, makeNumericWrongs(vOrig, [vAdd, -vDen, vDen * 2], '本'), ['📘', '⭐', '🧩', '🎯']);
  return {
    id: makeUid('dyn-g5-m', seed),
    grade: 'g5',
    subject: 'math',
    cityId,
    interaction: 'strategy',
    sceneTitle: `${city.name}·倒推还原×分数`,
    heroId: 'jinling-mecha',
    typeTag: '倒推还原 × 分数',
    comboTags: ['倒推还原', '分数'],
    prompt: `一批${city.craft}纪念章，先送出总数的 ${num}/${den}，又新补进 ${addVal} 枚，现在共有 ${finalVal} 枚。原来有多少枚？`,
    voiceText: `先送出总数的${den}分之${num}，又补进${addVal}枚，现有${finalVal}枚。原有多少枚？`,
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'reverse',
      lines: [
        { label: '原有总数', valueText: '未知 ？ 枚', ratio: 1, color: '#F59E0B' },
        { label: `送出 ${num}/${den}`, valueText: `剩总数的 ${remDen}/${den}`, ratio: remDen / den, color: '#3B82F6' },
        { label: `补进 +${addVal}`, valueText: `现有 ${finalVal} 枚（逆推先 -${addVal}）`, ratio: 0.85, color: '#10B981' },
      ],
    },
    ...ch,
    scaffold: {
      title: '星辰的分数倒推还原锦囊',
      steps: [
        `第一步：先减去后补进的 ${addVal} 枚，得 ${finalVal} - ${addVal} = ${afterAdd} 枚。`,
        `第二步：这 ${afterAdd} 枚占原总数的 1 - ${num}/${den} = ${remDen}/${den}。`,
        `第三步：用 ${afterAdd} ÷ (${remDen}/${den}) 还原原来的总数！`,
      ],
      visualType: 'reverse-flow',
      visualData: `(${finalVal} - ${addVal}) ÷ (${remDen}/${den})`,
      voicePrompt: `先减${addVal}，再除以剩下的分数${den}分之${remDen}就能还原总数！`,
    },
    explanation: `(${finalVal} - ${addVal}) ÷ (${remDen}/${den}) = ${orig}（枚）。`,
    variant: {
      id: makeUid('dyn-g5-mv', seed),
      grade: 'g5',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}·图书分数倒推变式`,
      heroId: 'jinling-mecha',
      typeTag: '倒推还原 × 分数',
      comboTags: ['倒推还原', '分数'],
      prompt: `书架原有若干本绘本，借出总数的 1/${vDen} 后，又新放回 ${vAdd} 本，现在书架上有 ${vFinal} 本。原有绘本多少本？`,
      voiceText: `借出${vDen}分之1后又放回${vAdd}本，现有${vFinal}本。原有多少本？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'reverse',
        lines: [
          { label: '原有', valueText: '？ 本', ratio: 1, color: '#F59E0B' },
          { label: `借出 1/${vDen}`, valueText: `剩 ${vDen - 1}/${vDen}`, ratio: (vDen - 1) / vDen, color: '#3B82F6' },
          { label: `放回 +${vAdd}`, valueText: `现有 ${vFinal} 本`, ratio: 0.86, color: '#10B981' },
        ],
      },
      ...vch,
      scaffold: {
        title: '星辰的逆推两步锦囊',
        steps: [
          `第一步：先退回新放回的 ${vAdd} 本：${vFinal} - ${vAdd}。`,
          `第二步：再除以 ${vDen - 1}/${vDen} 算出原有本数！`,
        ],
        visualType: 'reverse-flow',
        visualData: `(${vFinal} - ${vAdd}) ÷ (${vDen - 1}/${vDen})`,
        voicePrompt: `先减${vAdd}，再除以${vDen}分之${vDen - 1}！`,
      },
      explanation: `原有 ${vOrig} 本。`,
    },
  };
}

function genMathG6(rng: () => number, cityId: JiangsuCityId, idx: number, seed?: number): QuestionItem {
  const city = CITY_INFO[cityId];
  const mode = idx % 4;

  // ⭐ Combo 1: 一元一次方程 × 分数 × 百分数折扣
  if (mode === 0) {
    const discPct = pick(rng, [80, 75, 90, 60]);
    const discLabel = discPct === 80 ? '八折' : discPct === 75 ? '七五折' : discPct === 90 ? '九折' : '六折';
    const xOrig = randInt(rng, 4, 15) * 20; // divisible by 20 so 75%/80%/90%/60% are integers
    const cut = randInt(rng, 10, 30);
    const sale = Math.round((xOrig * discPct) / 100) - cut;
    const vPct = pick(rng, [20, 25, 40]);
    const vFrac = vPct === 20 ? { n: 1, d: 4 } : vPct === 25 ? { n: 1, d: 4 } : { n: 1, d: 5 };
    const vTotal = randInt(rng, 5, 14) * 20;
    const usedFrac = Math.round((vTotal * vFrac.n) / vFrac.d);
    const usedPct = Math.round((vTotal * vPct) / 100);
    const rem = vTotal - usedFrac - usedPct;
    const ch = shuffleChoices(rng, `${xOrig} 元`, makeNumericWrongs(xOrig, [sale - xOrig, 20, -20, cut], '元'), ['🏷️', '⚡', '💰', '✨']);
    const vch = shuffleChoices(rng, `${vTotal} 千克`, makeNumericWrongs(vTotal, [20, -20, 40, -rem], '千克'), ['🧮', '📦', '⭐', '🎯']);
    return {
      id: makeUid('dyn-g6-m', seed),
      grade: 'g6',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}${city.spot}·方程×折扣百分数`,
      heroId: 'jinling-mecha',
      typeTag: '一元一次方程 × 分数 × 百分数',
      comboTags: ['一元一次方程', '百分数折扣', '逆向求解'],
      prompt: `一件${city.craft}礼盒原价 x 元，先按${discLabel}（${discPct}%）优惠，再立减 ${cut} 元后售价为 ${sale} 元。它的原价 x 是多少元？`,
      voiceText: `礼盒原价x元，打${discLabel}后再减${cut}元售价${sale}元，原价是多少元？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'reverse',
        lines: [
          { label: '设原价 x', valueText: `乘 ${discPct}%`, ratio: 1, color: '#F59E0B' },
          { label: `再立减 ${cut} 元`, valueText: `${discPct}%x - ${cut}`, ratio: 0.72, color: '#3B82F6' },
          { label: `现售价 ${sale} 元`, valueText: `逆推：(${sale} + ${cut}) ÷ ${discPct}%`, ratio: 0.56, color: '#10B981' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的方程×折扣三步锦囊',
        steps: [
          `第一步：列出方程：${discPct / 100}x - ${cut} = ${sale}。`,
          `第二步：两边同时加 ${cut}，得 ${discPct / 100}x = ${sale + cut}。`,
          `第三步：两边同时除以 ${discPct / 100} 算出原价 x！`,
        ],
        visualType: 'reverse-flow',
        visualData: `x = (${sale} + ${cut}) ÷ ${discPct}%`,
        voicePrompt: `先加回立减的${cut}元，再除以百分之${discPct}求出原价！`,
      },
      explanation: `${discPct / 100}x = ${sale + cut}，解得原价 x = ${xOrig}（元）。`,
      variant: {
        id: makeUid('dyn-g6-mv', seed),
        grade: 'g6',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}·方程×分数×百分数变式`,
        heroId: 'jinling-mecha',
        typeTag: '一元一次方程 × 分数 × 百分数',
        comboTags: ['一元一次方程', '分数', '百分数'],
        prompt: `仓库有一批材料共 x 千克，先用去总数的 ${vFrac.n}/${vFrac.d}，又用去总数的 ${vPct}%，还剩 ${rem} 千克。这批材料原有 x 多少千克？`,
        voiceText: `用去${vFrac.d}分之${vFrac.n}，又用去百分之${vPct}，还剩${rem}千克，原有多少千克？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: `用去 ${vFrac.n}/${vFrac.d} + ${vPct}%`, valueText: '先把分数统一成百分数', ratio: (usedFrac + usedPct) / vTotal, color: '#3B82F6' },
            { label: `剩余 ${rem} 千克`, valueText: '对应剩余的百分率', ratio: rem / vTotal, color: '#10B981' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的分数百分数统一锦囊',
          steps: [
            `第一步：把 ${vFrac.n}/${vFrac.d} 化成百分数（${Math.round((vFrac.n / vFrac.d) * 100)}%）。`,
            `第二步：剩下占比 = 100% - ${Math.round((vFrac.n / vFrac.d) * 100)}% - ${vPct}% = ${Math.round((rem / vTotal) * 100)}%。`,
            `第三步：总量 x = 剩余量 ÷ 剩余占比！`,
          ],
          visualType: 'line-diagram',
          visualData: `x = ${rem} ÷ ${Math.round((rem / vTotal) * 100)}%`,
          voicePrompt: `先把分数化成百分数，算出剩下的百分比，再用剩余量除以它！`,
        },
        explanation: `剩余占比 = ${Math.round((rem / vTotal) * 100)}%，x = ${rem} ÷ ${rem / vTotal} = ${vTotal}（千克）。`,
      },
    };
  }

  // Combo 2: 分数 × 按比例分配
  if (mode === 1) {
    const unit = randInt(rng, 10, 30);
    const total = unit * 9;
    const yellow = unit * 3;
    const vGroup = randInt(rng, 6, 18) * 2;
    const vWire = vGroup * 4;
    const vLen = vGroup / 2;
    const ch = shuffleChoices(rng, `${yellow} 克`, makeNumericWrongs(yellow, [-unit, unit, unit * 2, 10], '克'), ['🎨', '🏺', '✨', '🎯']);
    const vch = shuffleChoices(rng, `${vLen} 厘米`, makeNumericWrongs(vLen, [vLen * 3, Math.round(vLen * 0.5), 4, -2], '厘米'), ['🏮', '📏', '⭐', '📐']);
    return {
      id: makeUid('dyn-g6-m', seed),
      grade: 'g6',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}·分数×按比例分配`,
      heroId: 'jinling-mecha',
      typeTag: '分数 × 按比例分配',
      comboTags: ['分数', '按比例分配'],
      prompt: `${city.name}工艺坊把红、黄、蓝三种色浆按 2 : 3 : 4 调配成 ${total} 克颜料，黄色浆占总数的 3/9，共用了多少克？`,
      voiceText: `按2比3比4调配${total}克颜料，黄色浆用了多少克？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '总份数 2+3+4', valueText: `9 份 = ${total} 克`, ratio: 1, color: '#3B82F6' },
          { label: '黄色浆 (3份)', valueText: `${total} × 3/9`, ratio: 0.33, color: '#F59E0B' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的按比例分配锦囊',
        steps: [
          '第一步：总份数 = 2 + 3 + 4 = 9。',
          `第二步：黄色浆 = ${total} × 3/9（或 ${total} ÷ 9 × 3）。`,
        ],
        visualType: 'line-diagram',
        visualData: `${total} × (3 / 9)`,
        voicePrompt: `先算出总份数是9份，再求黄色占的3份是多少克！`,
      },
      explanation: `黄色浆 = ${total} × 3/9 = ${yellow}（克）。`,
      variant: {
        id: makeUid('dyn-g6-mv', seed),
        grade: 'g6',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}·棱长按比分配变式`,
        heroId: 'jinling-mecha',
        typeTag: '分数 × 按比例分配',
        comboTags: ['立体几何', '按比例分配'],
        prompt: `一根长 ${vWire} 厘米的铜条焊接成长方体灯架，长宽高比是 3 : 2 : 1。这个灯架的长是多少厘米？`,
        voiceText: `${vWire}厘米铜条焊长方体灯架，长宽高比3比2比1，长是多少厘米？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: '先÷4求一组', valueText: `${vWire} ÷ 4 = ${vGroup} cm`, ratio: 0.5, color: '#10B981' },
            { label: '长占 3/6', valueText: `${vGroup} × 3/6`, ratio: 1, color: '#8B5CF6' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的棱长先除4锦囊',
          steps: [
            `第一步：先用 ${vWire} ÷ 4 = ${vGroup}（厘米）求一组长+宽+高。`,
            `第二步：长占 3/(3+2+1) = 3/6，即 ${vGroup} 的一半！`,
          ],
          visualType: 'line-diagram',
          visualData: `(${vWire} ÷ 4) × 3/6`,
          voicePrompt: `记住长方体长宽高各有4条，先除以4再分配！`,
        },
        explanation: `长 = ${vGroup} × 3/6 = ${vLen}（厘米）。`,
      },
    };
  }

  // Combo 3: 假设替换 × 方程思路
  if (mode === 2) {
    const sCount = randInt(rng, 3, 9);
    const bCount = randInt(rng, 2, 8);
    const totalBoats = sCount + bCount;
    const people = bCount * 6 + sCount * 4;
    const vSmall = randInt(rng, 5, 12) * 10;
    const vBig = vSmall * 3;
    const vTotal = vSmall * 6 + vBig;
    const ch = shuffleChoices(
      rng,
      `大船 ${bCount} 艘，小船 ${sCount} 艘`,
      [
        `大船 ${sCount} 艘，小船 ${bCount} 艘`,
        `大船 ${bCount + 1} 艘，小船 ${Math.max(1, sCount - 1)} 艘`,
        `大船 ${Math.max(1, bCount - 1)} 艘，小船 ${sCount + 1} 艘`,
      ],
      ['⛴️', '🚤', '⛵', '🛶']
    );
    const vch = shuffleChoices(
      rng,
      `小杯 ${vSmall} mL，大杯 ${vBig} mL`,
      [
        `小杯 ${vSmall + 10} mL，大杯 ${vBig - 30} mL`,
        `小杯 ${Math.max(10, vSmall - 10)} mL，大杯 ${vBig + 30} mL`,
        `小杯 ${vSmall + 20} mL，大杯 ${Math.max(30, vBig - 60)} mL`,
      ],
      ['🍵', '🫖', '🍶', '✨']
    );
    return {
      id: makeUid('dyn-g6-m', seed),
      grade: 'g6',
      subject: 'math',
      cityId,
      interaction: 'strategy',
      sceneTitle: `${city.name}${city.spot}·假设替换×方程`,
      heroId: 'jinling-mecha',
      typeTag: '假设替换 × 方程思路',
      comboTags: ['假设替换', '方程思维'],
      prompt: `${people} 名师生租 ${totalBoats} 艘游船正好坐满（大船坐 6 人，小船坐 4 人）。大船和小船各租几艘？`,
      voiceText: `${people}人租${totalBoats}艘船坐满，大船6人小船4人，大船和小船各几艘？`,
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'table',
        lines: [
          { label: '设大船 x 艘', valueText: `6x + 4(${totalBoats} - x) = ${people}`, ratio: 1, color: '#3B82F6' },
          { label: '或假设全大船', valueText: `小船 = (${totalBoats * 6} - ${people}) ÷ 2`, ratio: 0.65, color: '#10B981' },
        ],
      },
      ...ch,
      scaffold: {
        title: '星辰的假设法与方程双解锦囊',
        steps: [
          `第一步：假设 ${totalBoats} 艘全是大船，多算 ${totalBoats * 6 - people} 人。`,
          `第二步：小船 = (${totalBoats * 6 - people}) ÷ (6 - 4) = ${sCount} 艘，大船 = ${totalBoats} - ${sCount}。`,
        ],
        visualType: 'line-diagram',
        visualData: `6x + 4(${totalBoats}-x) = ${people}`,
        voicePrompt: `假设全是大船多算的人数除以每船相差的2人，算出的是小船艘数！`,
      },
      explanation: `小船 ${sCount} 艘，大船 ${bCount} 艘。`,
      variant: {
        id: makeUid('dyn-g6-mv', seed),
        grade: 'g6',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city.name}·等量替换变式`,
        heroId: 'jinling-mecha',
        typeTag: '假设替换 × 方程思路',
        comboTags: ['假设替换', '方程思维'],
        prompt: `${vTotal} 毫升茶汤倒满 6 个小杯和 1 个大杯，1 个大杯等于 3 个小杯。大小杯容量各多少？`,
        voiceText: `${vTotal}毫升倒满6小杯和1大杯，1大杯等于3小杯，各是多少毫升？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: '等量替换', valueText: `6小 + 3小 = 9小 = ${vTotal}mL`, ratio: 1, color: '#10B981' },
          ],
        },
        ...vch,
        scaffold: {
          title: '星辰的替换化一锦囊',
          steps: [
            `第一步：把 1 个大杯换成 3 个小杯，合计 9 个小杯。`,
            `第二步：小杯 = ${vTotal} ÷ 9，大杯 = 小杯 × 3。`,
          ],
          visualType: 'line-diagram',
          visualData: `${vTotal} ÷ (6 + 3)`,
          voicePrompt: `把大杯换成3个小杯，9个小杯一共装${vTotal}毫升！`,
        },
        explanation: `小杯 ${vSmall} mL，大杯 ${vBig} mL。`,
      },
    };
  }

  // Combo 4: 圆与扇形 × 百分数
  const r = pick(rng, [2, 4, 6, 8, 10]);
  const pct = pick(rng, [25, 50, 75]);
  const circleArea = Number((3.14 * r * r).toFixed(2));
  const sectorArea = Number(((circleArea * pct) / 100).toFixed(2));
  const vr = pick(rng, [4, 6, 8]);
  const vDeg = pick(rng, [90, 180]);
  const vSector = Number(((3.14 * vr * vr * vDeg) / 360).toFixed(2));
  const ch = shuffleChoices(rng, `${sectorArea} ㎡`, makeNumericWrongs(sectorArea, [circleArea - sectorArea, 3.14, -3.14, 6.28], '㎡'), ['⭕', '🎨', '✨', '🎯']);
  const vch = shuffleChoices(rng, `${vSector} ㎡`, makeNumericWrongs(vSector, [vSector, 3.14, -3.14, 6.28], '㎡'), ['🌕', '📐', '⭐', '🎯']);
  return {
    id: makeUid('dyn-g6-m', seed),
    grade: 'g6',
    subject: 'math',
    cityId,
    interaction: 'choice',
    sceneTitle: `${city.name}·圆与扇形×百分数`,
    heroId: 'jinling-mecha',
    typeTag: '圆与扇形 × 百分数',
    comboTags: ['圆与扇形', '百分数'],
    prompt: `${city.name}${city.spot}一座半径 ${r} 米的圆形花坛，其中 ${pct}% 的面积用来种牡丹（π 取 3.14）。种牡丹的面积是多少平方米？`,
    voiceText: `半径${r}米的圆形花坛，百分之${pct}种牡丹，牡丹面积是多少平方米？`,
    voiceLang: 'zh-CN',
    ...ch,
    scaffold: {
      title: '星辰的圆面积×百分数锦囊',
      steps: [
        `第一步：整圆面积 = 3.14 × r² = 3.14 × ${r} × ${r} = ${circleArea}（㎡）。`,
        `第二步：再乘百分数 ${pct}%（即 ${pct / 100}）算出扇形面积！`,
      ],
      visualType: 'number-bond',
      visualData: `3.14 × ${r}² × ${pct}%`,
      voicePrompt: `先算整圆面积3.14乘${r}的平方，再乘百分之${pct}！`,
    },
    explanation: `3.14 × ${r}² × ${pct}% = ${sectorArea}（㎡）。`,
    variant: {
      id: makeUid('dyn-g6-mv', seed),
      grade: 'g6',
      subject: 'math',
      cityId,
      interaction: 'choice',
      sceneTitle: `${city.name}·扇形圆心角变式`,
      heroId: 'jinling-mecha',
      typeTag: '圆与扇形 × 百分数',
      comboTags: ['圆与扇形', '百分数'],
      prompt: `一块圆心角 ${vDeg}°、半径 ${vr} 米的扇形展台（π 取 3.14），面积是多少平方米？`,
      voiceText: `圆心角${vDeg}度、半径${vr}米的扇形面积是多少？`,
      voiceLang: 'zh-CN',
      ...vch,
      scaffold: {
        title: '星辰的扇形占比锦囊',
        steps: [
          `第一步：圆心角 ${vDeg}° 占整圆 360° 的 ${vDeg === 90 ? '1/4 (25%)' : '1/2 (50%)'}。`,
          `第二步：用 3.14 × ${vr}² 乘这个比例即可！`,
        ],
        visualType: 'number-bond',
        visualData: `3.14 × ${vr}² × (${vDeg}/360)`,
        voicePrompt: `先看圆心角占整个圆的几分之几，再乘整圆面积！`,
      },
      explanation: `扇形面积 = ${vSector}（㎡）。`,
    },
  };
}

// ============================================================
// Dynamic Chinese / English / Jiangsu Generators (using template pools + RNG)
// ============================================================

import { G3_QUESTIONS } from './g3';
import { G4_QUESTIONS } from './g4';
import { G5_QUESTIONS } from './g5';
import { G6_QUESTIONS } from './g6';
import { generateG36ExpandedQuestions } from './generator';

const STATIC_BASE: QuestionItem[] = [
  ...G3_QUESTIONS,
  ...G4_QUESTIONS,
  ...G5_QUESTIONS,
  ...G6_QUESTIONS,
  ...generateG36ExpandedQuestions(),
];

function cloneWithFreshShuffle(
  rng: () => number,
  base: QuestionItem,
  cityId: JiangsuCityId,
  seed?: number
): QuestionItem {
  const remapChoice = (q: QuestionItem | QuestionItem['variant']) => {
    if (q.interaction === 'choice' || q.interaction === 'strategy') {
      const rightOpt = q.options.find((o) => o.id === q.correctAnswer) ?? q.options[0];
      const pool = [...q.options];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const letters = ['a', 'b', 'c', 'd'];
      let newRight = 'a';
      const newOpts = pool.map((o, idx) => {
        if (o.id === rightOpt.id) newRight = letters[idx];
        return { ...o, id: letters[idx] };
      });
      return { options: newOpts, correctAnswer: newRight };
    }
    if (q.interaction === 'assemble') {
      const pool = [...q.options];
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      // Avoid accidental solved order
      if (q.correctOrder && pool.map((o) => o.id).join(',') === q.correctOrder.join(',') && pool.length >= 2) {
        [pool[0], pool[1]] = [pool[1], pool[0]];
      }
      return { options: pool, correctOrder: q.correctOrder };
    }
    return { options: q.options };
  };

  const mainMapped = remapChoice(base);
  const varMapped = remapChoice(base.variant);
  const tagBySubject: Record<SubjectId, { typeTag: string; comboTags: string[] }> = {
    math: { typeTag: base.typeTag ?? '苏教数学策略', comboTags: base.comboTags ?? ['数学思维'] },
    chinese: {
      typeTag: base.interaction === 'assemble' ? '古诗词意象飞花拼句' : '小古文词义 × 语境推理',
      comboTags: base.interaction === 'assemble' ? ['古诗词', '意象理解'] : ['小古文', '语境推理'],
    },
    english: {
      typeTag: base.interaction === 'assemble' ? '译林情景对话拼装' : '语法辨析 × 场景应用',
      comboTags: base.interaction === 'assemble' ? ['译林英语', '情景交际'] : ['语法规则', '语境应用'],
    },
    jiangsu: {
      typeTag: '江苏十三城 × 苏教科学',
      comboTags: ['江苏非遗', '苏教科学'],
    },
  };
  const tags = tagBySubject[base.subject];

  return {
    ...base,
    id: makeUid(`dyn-${base.grade}-${base.subject}`, seed),
    cityId,
    typeTag: tags.typeTag,
    comboTags: tags.comboTags,
    ...mainMapped,
    variant: {
      ...base.variant,
      id: makeUid(`dyn-${base.grade}-${base.subject}-v`, seed),
      cityId,
      typeTag: tags.typeTag,
      comboTags: tags.comboTags,
      ...varMapped,
    },
  };
}

export function generateG36Questions(
  grade: GradeId,
  subject: SubjectId,
  count = 6,
  cityId?: JiangsuCityId,
  seed?: number
): QuestionItem[] {
  const safeGrade: GradeId =
    grade === 'g3' || grade === 'g4' || grade === 'g5' || grade === 'g6' ? grade : 'g4';
  const rng = createRng(seed);
  const results: QuestionItem[] = [];

  if (subject === 'math') {
    for (let i = 0; i < count; i++) {
      const targetCity = cityId ?? pick(rng, ALL_CITIES);
      if (safeGrade === 'g3') results.push(genMathG3(rng, targetCity, i, seed));
      else if (safeGrade === 'g4') results.push(genMathG4(rng, targetCity, i, seed));
      else if (safeGrade === 'g5') results.push(genMathG5(rng, targetCity, i, seed));
      else results.push(genMathG6(rng, targetCity, i, seed));
    }
    return results;
  }

  // Non-math subjects: sample randomly from the rich expanded bank with fresh city framing & shuffled options/ids
  const pool = STATIC_BASE.filter((q) => q.grade === safeGrade && q.subject === subject);
  const fallbackPool = pool.length > 0 ? pool : STATIC_BASE.filter((q) => q.subject === subject);
  const used = new Set<string>();
  for (let i = 0; i < count; i++) {
    const candidates = fallbackPool.filter((q) => !used.has(q.id));
    const chosen = candidates.length > 0 ? pick(rng, candidates) : pick(rng, fallbackPool);
    used.add(chosen.id);
    const targetCity = cityId ?? chosen.cityId ?? pick(rng, ALL_CITIES);
    results.push(cloneWithFreshShuffle(rng, chosen, targetCity, seed));
  }
  return results;
}
