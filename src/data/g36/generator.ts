import type {
  GradeId,
  JiangsuCityId,
  QuestionItem,
  QuestionOption,
  StrategyDiagram,
} from '../../types';

// ============================================================
// 《苏学奇遇记》高年级（g3~g6）江苏教材精准同步扩容构建器
// 严格遵循：
// - 每年级 × 每科 13~14 道扩容题 + 现有 3~4 道精选主关卡 = 16~18 主关卡/格
// - 每道主关卡配套 1 道同考点不同数字/情境的独立变式题 variant
// - 全库总计 ~272 主关卡 + ~272 变式题 = ~544 道题
// - 所有 ID 全局唯一、所有选项 ID 唯一、零答案剧透脚手架、零 Markdown 符号
// ============================================================

const ALL_CITIES: JiangsuCityId[] = [
  'nanjing',
  'wuxi',
  'xuzhou',
  'changzhou',
  'suzhou',
  'nantong',
  'lianyungang',
  'huaian',
  'yancheng',
  'yangzhou',
  'zhenjiang',
  'taizhou',
  'suqian',
];

const CITY_NAME: Record<JiangsuCityId, string> = {
  nanjing: '南京',
  wuxi: '无锡',
  xuzhou: '徐州',
  changzhou: '常州',
  suzhou: '苏州',
  nantong: '南通',
  lianyungang: '连云港',
  huaian: '淮安',
  yancheng: '盐城',
  yangzhou: '扬州',
  zhenjiang: '镇江',
  taizhou: '泰州',
  suqian: '宿迁',
};

const CITY_SPOT: Record<JiangsuCityId, string> = {
  nanjing: '玄武湖',
  wuxi: '鼋头渚',
  xuzhou: '云龙湖',
  changzhou: '青果巷',
  suzhou: '拙政园',
  nantong: '狼山',
  lianyungang: '花果山',
  huaian: '河下古镇',
  yancheng: '丹顶鹤湿地',
  yangzhou: '瘦西湖',
  zhenjiang: '西津渡',
  taizhou: '凤城河',
  suqian: '骆马湖',
};

function makeChoiceOptions(
  correctLabel: string,
  wrongs: [string, string, string],
  emojis: [string, string, string, string],
  seed: number,
  audioTexts?: [string, string, string, string]
): { options: QuestionOption[]; correctAnswer: string } {
  const letters = ['a', 'b', 'c', 'd'];
  const correctIdx = seed % 4;
  const options: QuestionOption[] = [];
  let wIdx = 0;
  for (let i = 0; i < 4; i++) {
    const isCorrect = i === correctIdx;
    const label = isCorrect ? correctLabel : wrongs[wIdx++];
    const opt: QuestionOption = {
      id: letters[i],
      label,
      emoji: emojis[i],
    };
    if (audioTexts) {
      opt.audioText = isCorrect ? audioTexts[0] : audioTexts[wIdx];
    }
    options.push(opt);
  }
  return { options, correctAnswer: letters[correctIdx] };
}

function makeAssembleOptions(
  parts: [string, string, string, string],
  seed: number,
  prefix: string,
  withAudio = false
): { options: QuestionOption[]; correctOrder: string[] } {
  const ids = [`${prefix}1`, `${prefix}2`, `${prefix}3`, `${prefix}4`];
  const base = parts.map((label, i) => ({
    id: ids[i],
    label,
    ...(withAudio ? { audioText: label.replace(/[.?！。，？]+$/g, '') } : {}),
  }));
  // Deterministic non-identity permutation
  const perms: [number, number, number, number][] = [
    [1, 3, 0, 2],
    [2, 0, 3, 1],
    [3, 1, 2, 0],
    [1, 2, 3, 0],
    [2, 3, 0, 1],
  ];
  const p = perms[seed % perms.length];
  return {
    options: p.map((idx) => base[idx]),
    correctOrder: ids,
  };
}

function uniqueNumberWrongs(
  correct: number,
  candidates: number[],
  unit: string
): [string, string, string] {
  const seen = new Set<number>([correct]);
  const res: string[] = [];
  for (const c of candidates) {
    if (c > 0 && !seen.has(c)) {
      seen.add(c);
      res.push(`${c} ${unit}`);
      if (res.length === 3) break;
    }
  }
  let step = 1;
  while (res.length < 3) {
    const v = correct + step * 3;
    if (!seen.has(v)) {
      seen.add(v);
      res.push(`${v} ${unit}`);
    }
    step++;
  }
  return res as [string, string, string];
}

// ============================================================
// 1. 苏教版数学扩容（g3~g6，每年级新增 13 道主关卡 + 13 道变式）
// ============================================================

function buildMathG3(): QuestionItem[] {
  const items: QuestionItem[] = [];
  const data = [
    { a: 18, k: 3, obj: '银杏树', unit: '棵', item2: '桂花树', vA: 24, vK: 3 },
    { a: 22, k: 4, obj: '灯笼', unit: '盏', item2: '宫灯', vA: 15, vK: 4 },
    { a: 16, k: 3, obj: '书签', unit: '枚', item2: '明信片', vA: 28, vK: 2 },
    { a: 32, k: 2, obj: '紫砂杯', unit: '个', item2: '青瓷盘', vA: 19, vK: 3 },
    { a: 14, k: 5, obj: '标本', unit: '份', item2: '图鉴', vA: 12, vK: 4 },
    { a: 25, k: 3, obj: '彩带', unit: '米', item2: '丝带', vA: 21, vK: 3 },
    { a: 17, k: 4, obj: '画册', unit: '本', item2: '诗集', vA: 23, vK: 2 },
    { a: 36, k: 2, obj: '水蜜桃', unit: '个', item2: '脆梨', vA: 26, vK: 3 },
    { a: 13, k: 4, obj: '石灯', unit: '座', item2: '石栏', vA: 18, vK: 4 },
    { a: 29, k: 2, obj: '团扇', unit: '把', item2: '折扇', vA: 16, vK: 5 },
    { a: 20, k: 4, obj: '风筝', unit: '只', item2: '纸鸢', vA: 27, vK: 2 },
    { a: 15, k: 3, obj: '茶罐', unit: '罐', item2: '礼盒', vA: 34, vK: 2 },
    { a: 26, k: 3, obj: '树苗', unit: '株', item2: '花苗', vA: 30, vK: 3 },
  ];

  data.forEach((d, idx) => {
    const cityId = ALL_CITIES[idx % ALL_CITIES.length];
    const city = CITY_NAME[cityId];
    const spot = CITY_SPOT[cityId];
    const isStrategy = idx % 2 === 0;

    // Main question: two-step total (a + a*k) or perimeter/area
    if (idx % 3 === 0) {
      const total = d.a * (d.k + 1);
      const wrongs = uniqueNumberWrongs(
        total,
        [d.a * d.k, d.a * (d.k - 1), total + d.a, d.a + d.k],
        d.unit
      );
      const { options, correctAnswer } = makeChoiceOptions(
        `${total} ${d.unit}`,
        wrongs,
        ['📐', '✨', '🌸', '🎯'],
        idx
      );
      const vDiff = d.vA * (d.vK - 1);
      const vWrongs = uniqueNumberWrongs(
        vDiff,
        [d.vA * d.vK, d.vA * (d.vK + 1), vDiff + d.vA],
        d.unit
      );
      const vOpt = makeChoiceOptions(
        `${vDiff} ${d.unit}`,
        vWrongs,
        ['🌟', '📏', '🍀', '🎯'],
        idx + 1
      );
      const diagram: StrategyDiagram = {
        kind: 'segment',
        lines: [
          { label: `${d.obj} (1份)`, valueText: `${d.a} ${d.unit}`, ratio: 1 / (d.k + 1), color: '#3B82F6' },
          { label: `${d.item2} (${d.k}份)`, valueText: `是${d.obj}的 ${d.k} 倍`, ratio: d.k / (d.k + 1), color: '#EC4899' },
          { label: '两种合计', valueText: `共 1 + ${d.k} = ${d.k + 1} 份`, ratio: 1, color: '#10B981' },
        ],
      };
      items.push({
        id: `g3-math-x${idx + 1}`,
        grade: 'g3',
        subject: 'math',
        cityId,
        interaction: isStrategy ? 'strategy' : 'choice',
        sceneTitle: `${city}${spot}·倍比线段图第${idx + 1}关`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}准备了 ${d.a} ${d.unit}${d.obj}，${d.item2}的数量是${d.obj}的 ${d.k} 倍。${d.obj}和${d.item2}一共有多少${d.unit}？`,
        voiceText: `${city}${spot}准备了${d.a}${d.unit}${d.obj}，${d.item2}是${d.obj}的${d.k}倍。一共有多少${d.unit}？`,
        voiceLang: 'zh-CN',
        ...(isStrategy ? { strategyDiagram: diagram } : {}),
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的倍比求和线段锦囊',
          steps: [
            `第一步：把较少的${d.obj}看作 1 份，即 ${d.a} ${d.unit}。`,
            `第二步：${d.item2}是 ${d.k} 份，求一共多少${d.unit}，合起来是 1 + ${d.k} = ${d.k + 1} 份！`,
            `第三步：用每份数量 ${d.a} 乘总份数 ${d.k + 1} 即可算出总数。`,
          ],
          visualType: 'line-diagram',
          visualData: `1份(${d.a}) + ${d.k}份 = ${d.k + 1}份 ➔ ${d.a} × ${d.k + 1}`,
          voicePrompt: `先别只算${d.item2}哦！合起来一共有 ${d.k + 1} 份，用 ${d.a} 乘 ${d.k + 1} 算一算！`,
        },
        explanation: `苏教版三上“从条件想起”策略：总份数 = 1 + ${d.k} = ${d.k + 1}（份），总数 = ${d.a} × ${d.k + 1} = ${total}（${d.unit}）。`,
        variant: {
          id: `g3-math-x${idx + 1}-v`,
          grade: 'g3',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·倍比求差变式`,
          heroId: 'jinling-mecha',
          prompt: `${city}${spot}展区有 ${d.vA} ${d.unit}${d.obj}，${d.item2}的数量是${d.obj}的 ${d.vK} 倍。${d.item2}比${d.obj}多多少${d.unit}？`,
          voiceText: `展区有${d.vA}${d.unit}${d.obj}，${d.item2}是${d.obj}的${d.vK}倍。${d.item2}比${d.obj}多多少${d.unit}？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'segment',
            lines: [
              { label: `${d.obj} (1份)`, valueText: `${d.vA} ${d.unit}`, ratio: 1 / d.vK, color: '#3B82F6' },
              { label: `${d.item2} (${d.vK}份)`, valueText: `比${d.obj}多 ${d.vK - 1} 份`, ratio: 1, color: '#F59E0B' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的倍比求差锦囊',
            steps: [
              `第一步：这次题目问的是“${d.item2}比${d.obj}多多少”，不是求总和。`,
              `第二步：${d.vK} 份比 1 份多出 ${d.vK} - 1 = ${d.vK - 1} 份。`,
              `第三步：用 ${d.vA} 乘多出来的 ${d.vK - 1} 份即可算出相差数量。`,
            ],
            visualType: 'line-diagram',
            visualData: `相差份数 = ${d.vK} - 1 = ${d.vK - 1}份 ➔ ${d.vA} × ${d.vK - 1}`,
            voicePrompt: `注意问的是多多少！${d.vK}份比1份多${d.vK - 1}份，算算${d.vA}乘${d.vK - 1}吧！`,
          },
          explanation: `相差份数 = ${d.vK} - 1 = ${d.vK - 1}（份），${d.vA} × ${d.vK - 1} = ${vDiff}（${d.unit}）。`,
        },
      });
    } else if (idx % 3 === 1) {
      // Rectangle perimeter & area
      const len = 8 + idx;
      const wid = 5 + (idx % 5);
      const peri = (len + wid) * 2;
      const area = len * wid;
      const askArea = idx % 2 === 1;
      const ans = askArea ? area : peri;
      const unit = askArea ? '平方分米' : '分米';
      const wrongs = uniqueNumberWrongs(
        ans,
        askArea ? [peri, len + wid, area + len] : [area, len + wid, peri + wid],
        unit
      );
      const { options, correctAnswer } = makeChoiceOptions(
        `${ans} ${unit}`,
        wrongs,
        ['🪟', '📏', '📐', '✨'],
        idx
      );
      const side = 6 + (idx % 6);
      const vAns = askArea ? side * side : side * 4;
      const vUnit = askArea ? '平方厘米' : '厘米';
      const vWrongs = uniqueNumberWrongs(
        vAns,
        askArea ? [side * 4, side * 2, side * side + side] : [side * side, side * 2, side * 4 + side],
        vUnit
      );
      const vOpt = makeChoiceOptions(
        `${vAns} ${vUnit}`,
        vWrongs,
        ['🟦', '📏', '⭐', '🧩'],
        idx + 2
      );
      items.push({
        id: `g3-math-x${idx + 1}`,
        grade: 'g3',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city}${spot}·花窗${askArea ? '面积' : '周长'}测绘`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}一块长方形文化展板长 ${len} 分米、宽 ${wid} 分米。${
          askArea ? '这块展板的面积是多少平方分米？' : '给展板四周镶一圈装饰木条需要多少分米？'
        }`,
        voiceText: `一块长方形展板长${len}分米，宽${wid}分米。${
          askArea ? '它的面积是多少平方分米？' : '四周镶一圈木条需要多少分米？'
        }`,
        voiceLang: 'zh-CN',
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的长方形周长面积辨析锦囊',
          steps: [
            `第一步：分清题意——“四周一圈”是求周长，“整个面板大小”是求面积。`,
            askArea
              ? `第二步：长方形面积 = 长 × 宽，把 ${len} 和 ${wid} 相乘。`
              : `第二步：长方形周长 =（长 + 宽）× 2，先算 ${len} + ${wid}，再乘 2。`,
            '第三步：计算完成后检查单位是否分别是“分米”或“平方分米”。',
          ],
          visualType: 'line-diagram',
          visualData: askArea ? `面积 = ${len} × ${wid}` : `周长 = (${len} + ${wid}) × 2`,
          voicePrompt: askArea
            ? `求面积用长乘宽，算算 ${len} 乘 ${wid} 是多少！`
            : `求周长要把长和宽先加起来再乘2哦！`,
        },
        explanation: askArea
          ? `长方形面积 = ${len} × ${wid} = ${area}（平方分米）。`
          : `长方形周长 = (${len} + ${wid}) × 2 = ${peri}（分米）。`,
        variant: {
          id: `g3-math-x${idx + 1}-v`,
          grade: 'g3',
          subject: 'math',
          cityId,
          interaction: 'choice',
          sceneTitle: `${city}绣坊·正方形${askArea ? '面积' : '周长'}重练`,
          heroId: 'jinling-mecha',
          prompt: `一块正方形非遗画布的边长是 ${side} 厘米。${
            askArea ? '它的面积是多少平方厘米？' : '沿画布四边缝一圈花边需要多长？'
          }`,
          voiceText: `正方形画布边长${side}厘米，${
            askArea ? '面积是多少平方厘米？' : '沿四边缝一圈花边需要多少厘米？'
          }`,
          voiceLang: 'zh-CN',
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的正方形公式锦囊',
            steps: [
              '第一步：正方形的四条边长度完全相等。',
              askArea
                ? `第二步：正方形面积 = 边长 × 边长，即 ${side} × ${side}。`
                : `第二步：正方形周长 = 边长 × 4，即 ${side} × 4。`,
              '第三步：核对得数，避免把面积和周长公式用反。',
            ],
            visualType: 'line-diagram',
            visualData: askArea ? `S = ${side} × ${side}` : `C = ${side} × 4`,
            voicePrompt: askArea
              ? `正方形面积等于边长乘边长，算算 ${side} 乘 ${side}！`
              : `正方形四条边一样长，周长等于边长乘4！`,
          },
          explanation: askArea
            ? `正方形面积 = ${side} × ${side} = ${vAns}（平方厘米）。`
            : `正方形周长 = ${side} × 4 = ${vAns}（厘米）。`,
        },
      });
    } else {
      // Three-digit division with remainder (quotient only or full boxes)
      const divisor = 4 + (idx % 5);
      const quotient = 23 + idx * 3;
      const rem = 1 + (idx % (divisor - 1));
      const total = divisor * quotient + rem;
      const needCeil = idx % 2 === 0;
      const ans = needCeil ? quotient + 1 : quotient;
      const unit = needCeil ? '辆' : '盒';
      const wrongs = uniqueNumberWrongs(
        ans,
        needCeil ? [quotient, quotient - 1, quotient + 2] : [quotient + 1, quotient - 1, quotient + 2],
        unit
      );
      const { options, correctAnswer } = makeChoiceOptions(
        `${ans} ${unit}`,
        wrongs,
        ['📦', '🚐', '🎁', '🔢'],
        idx
      );
      const vDiv = 5 + (idx % 4);
      const vQ = 19 + idx * 2;
      const vR = 2 + (idx % (vDiv - 2));
      const vTotal = vDiv * vQ + vR;
      const vAns = needCeil ? vQ + 1 : vQ;
      const vWrongs = uniqueNumberWrongs(
        vAns,
        needCeil ? [vQ, vQ + 2, vQ - 1] : [vQ + 1, vQ - 1, vQ + 2],
        unit
      );
      const vOpt = makeChoiceOptions(
        `${vAns} ${unit}`,
        vWrongs,
        ['✅', '🚌', '📦', '✨'],
        idx + 1
      );
      items.push({
        id: `g3-math-x${idx + 1}`,
        grade: 'g3',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city}${spot}·${needCeil ? '乘车进一法' : '装盒去尾法'}`,
        heroId: 'jinling-mecha',
        prompt: needCeil
          ? `${city}${spot}有 ${total} 名同学去研学，每辆观光车限乘 ${divisor} 人。至少需要几辆观光车才能全部坐下？`
          : `${city}${spot}文创店有 ${total} 块桂花糕，每 ${divisor} 块装满一盒。最多能装满几盒？`,
        voiceText: needCeil
          ? `有${total}名同学去研学，每辆车限乘${divisor}人，至少需要几辆车？`
          : `有${total}块桂花糕，每${divisor}块装满一盒，最多能装满几盒？`,
        voiceLang: 'zh-CN',
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的有余数除法生活策略锦囊',
          steps: [
            `第一步：先列除法算式 ${total} ÷ ${divisor}，算出商是 ${quotient}、余数是 ${rem}。`,
            needCeil
              ? `第二步：余下的 ${rem} 名同学也要坐车出发，所以需要“进一法”加 1 辆车！`
              : `第二步：余下的 ${rem} 块糕不够装满 1 盒，所以要用“去尾法”舍去余数！`,
            '第三步：用“商 × 除数 + 余数”验算一遍是否等于总数。',
          ],
          visualType: 'number-bond',
          visualData: `${total} ÷ ${divisor} = ${quotient}……${rem} ➔ ${needCeil ? '进一法 (+1)' : '去尾法 (舍余)'}`,
          voicePrompt: needCeil
            ? `商是${quotient}余${rem}，剩下的同学也要坐车，记得用进一法加1哦！`
            : `商是${quotient}余${rem}，剩下的不够装满一盒，用去尾法只取商！`,
        },
        explanation: `${total} ÷ ${divisor} = ${quotient}……${rem}，${
          needCeil ? `余下 ${rem} 人还需 1 辆车，至少 ${ans} 辆` : `余下 ${rem} 块不够一盒，最多装满 ${ans} 盒`
        }。`,
        variant: {
          id: `g3-math-x${idx + 1}-v`,
          grade: 'g3',
          subject: 'math',
          cityId,
          interaction: 'choice',
          sceneTitle: `${city}${spot}·${needCeil ? '租车进一重练' : '分装去尾重练'}`,
          heroId: 'jinling-mecha',
          prompt: needCeil
            ? `另一支研学队有 ${vTotal} 人，每辆接驳车限坐 ${vDiv} 人。至少需要几辆车？`
            : `工作人员准备了 ${vTotal} 枚徽章，每 ${vDiv} 枚装满一盒。最多装满几盒？`,
          voiceText: needCeil
            ? `另一队有${vTotal}人，每辆车坐${vDiv}人，至少需要几辆车？`
            : `有${vTotal}枚徽章，每${vDiv}枚装满一盒，最多装满几盒？`,
          voiceLang: 'zh-CN',
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的除法验算锦囊',
            steps: [
              `第一步：计算 ${vTotal} ÷ ${vDiv}，商是 ${vQ}，余数是 ${vR}。`,
              needCeil
                ? '第二步：所有人都要上车，余数再小也要再加 1 辆。'
                : '第二步：问“装满几盒”，余下的不够一盒不能算作满盒。',
              '第三步：用乘法验算确认商与余数正确。',
            ],
            visualType: 'number-bond',
            visualData: `${vTotal} ÷ ${vDiv} = ${vQ}……${vR}`,
            voicePrompt: `先算出商${vQ}余${vR}，再想想生活里该进一还是去尾！`,
          },
          explanation: `${vTotal} ÷ ${vDiv} = ${vQ}……${vR}，答案为 ${vAns} ${unit}。`,
        },
      });
    }
  });
  return items;
}

function buildMathG4(): QuestionItem[] {
  const items: QuestionItem[] = [];
  for (let idx = 0; idx < 13; idx++) {
    const cityId = ALL_CITIES[(idx + 2) % ALL_CITIES.length];
    const city = CITY_NAME[cityId];
    const spot = CITY_SPOT[cityId];

    if (idx % 3 === 0) {
      // 和差问题 (线段图)
      const small = 18 + idx * 3;
      const diff = 8 + (idx % 4) * 2;
      const big = small + diff;
      const sum = small + big;
      const askBig = idx % 2 === 1;
      const ans = askBig ? big : small;
      const wrongs = uniqueNumberWrongs(
        ans,
        [askBig ? small : big, Math.floor(sum / 2), ans + 4],
        '张'
      );
      const { options, correctAnswer } = makeChoiceOptions(
        `${ans} 张`,
        wrongs,
        ['🏮', '✨', '📊', '🎯'],
        idx
      );
      const vSmall = 21 + idx * 2;
      const vDiff = 10 + (idx % 3) * 4;
      const vBig = vSmall + vDiff;
      const vSum = vSmall + vBig;
      const vAns = askBig ? vSmall : vBig;
      const vOpt = makeChoiceOptions(
        `${vAns} 张`,
        uniqueNumberWrongs(vAns, [askBig ? vBig : vSmall, Math.floor(vSum / 2), vAns + 6], '张'),
        ['🎯', '📜', '⭐', '🧩'],
        idx + 1
      );
      items.push({
        id: `g4-math-x${idx + 1}`,
        grade: 'g4',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·和差画图第${idx + 1}关`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}义卖活动一共卖出 ${sum} 张手绘明信片，上午比下午多卖出 ${diff} 张。${
          askBig ? '上午' : '下午'
        }卖出了多少张明信片？`,
        voiceText: `一共卖出${sum}张明信片，上午比下午多卖出${diff}张。${
          askBig ? '上午' : '下午'
        }卖出了多少张？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: '下午 (较小数)', valueText: '基准段', ratio: 0.62, color: '#10B981' },
            { label: '上午 (较大数)', valueText: `多出 ${diff} 张 (合共 ${sum} 张)`, ratio: 0.9, color: '#3B82F6' },
            { label: askBig ? '补少求大' : '去多求小', valueText: askBig ? `(${sum} + ${diff}) ÷ 2` : `(${sum} - ${diff}) ÷ 2`, ratio: 1, color: '#F59E0B' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的和差画线段图锦囊',
          steps: [
            `第一步：两数之和是 ${sum}，两数之差是 ${diff}。`,
            askBig
              ? `第二步：求较大的上午，先给下午补上 ${diff} 张，总数变为 ${sum} + ${diff} = ${sum + diff}，正好是上午的 2 倍。`
              : `第二步：求较小的下午，先减去上午多出的 ${diff} 张，总数变为 ${sum} - ${diff} = ${sum - diff}，正好是下午的 2 倍。`,
            '第三步：除以 2 得出结果，再用两数相加等于总数来验算！',
          ],
          visualType: 'line-diagram',
          visualData: askBig ? `大数 = (${sum} + ${diff}) ÷ 2` : `小数 = (${sum} - ${diff}) ÷ 2`,
          voicePrompt: askBig
            ? `求较大的上午，用和加差再除以2试试看！`
            : `求较小的下午，用和减差再除以2试试看！`,
        },
        explanation: `苏教版四下和差策略：${askBig ? `(${sum} + ${diff}) ÷ 2 = ${big}` : `(${sum} - ${diff}) ÷ 2 = ${small}`}（张）。`,
        variant: {
          id: `g4-math-x${idx + 1}-v`,
          grade: 'g4',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·和差互换重练`,
          heroId: 'jinling-mecha',
          prompt: `集章册两页一共贴了 ${vSum} 张贴纸，第一页比第二页多 ${vDiff} 张。${
            askBig ? '第二页' : '第一页'
          }有多少张贴纸？`,
          voiceText: `两页共贴了${vSum}张贴纸，第一页比第二页多${vDiff}张。${
            askBig ? '第二页' : '第一页'
          }有多少张？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'segment',
            lines: [
              { label: '第二页 (较少)', valueText: '较少段', ratio: 0.58, color: '#10B981' },
              { label: '第一页 (较多)', valueText: `多 ${vDiff} 张 (共 ${vSum} 张)`, ratio: 0.92, color: '#3B82F6' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的和差快速验算锦囊',
            steps: [
              `第一步：认准这次求的是较${askBig ? '小' : '大'}的那一页。`,
              askBig
                ? `第二步：小数 =（和 − 差）÷ 2 = (${vSum} - ${vDiff}) ÷ 2。`
                : `第二步：大数 =（和 + 差）÷ 2 = (${vSum} + ${vDiff}) ÷ 2。`,
              '第三步：验算两页之和是否等于总贴纸数。',
            ],
            visualType: 'line-diagram',
            visualData: askBig ? `(${vSum} - ${vDiff}) ÷ 2` : `(${vSum} + ${vDiff}) ÷ 2`,
            voicePrompt: `先看清问的是较多还是较少的那一页，再用和差公式算一算！`,
          },
          explanation: `和差公式得出 ${askBig ? '第二页' : '第一页'}有 ${vAns} 张。`,
        },
      });
    } else if (idx % 3 === 1) {
      // 扩建面积示意图
      const origLen = 12 + idx;
      const addLen = 3 + (idx % 4);
      const origWid = 8 + (idx % 5);
      const addArea = addLen * origWid;
      const origArea = origLen * origWid;
      const wrongs = uniqueNumberWrongs(
        origArea,
        [(origLen + addLen) * origWid, addArea * 2, origArea + addLen * 2],
        '平方米'
      );
      const { options, correctAnswer } = makeChoiceOptions(
        `${origArea} 平方米`,
        wrongs,
        ['🌺', '📐', '🏞️', '✨'],
        idx
      );
      const vLen = 10 + idx;
      const vAdd = 2 + (idx % 3);
      const vWid = 7 + (idx % 4);
      const vAddArea = vAdd * vWid;
      const vNewArea = (vLen + vAdd) * vWid;
      const vOpt = makeChoiceOptions(
        `${vNewArea} 平方米`,
        uniqueNumberWrongs(vNewArea, [vLen * vWid, vAddArea * 3, vNewArea - vWid], '平方米'),
        ['🌷', '📏', '⭐', '🎯'],
        idx + 1
      );
      items.push({
        id: `g4-math-x${idx + 1}`,
        grade: 'g4',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·花圃扩建示意图`,
        heroId: 'jinling-mecha',
        prompt: `一块长方形花圃原长 ${origLen} 米，扩建时把长增加 ${addLen} 米（宽不变），面积增加了 ${addArea} 平方米。原来花圃的面积是多少平方米？`,
        voiceText: `长方形花圃原长${origLen}米，长增加${addLen}米后面积增加${addArea}平方米。原来花圃的面积是多少平方米？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: `原长 ${origLen} 米`, valueText: '原面积 = 原长 × 原宽', ratio: 0.78, color: '#3B82F6' },
            { label: `新增 ${addLen} 米`, valueText: `新增 ${addArea}㎡ = ${addLen} × 原宽`, ratio: 0.22, color: '#EC4899' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的画示意图求原宽锦囊',
          steps: [
            `第一步：新增的 ${addArea} 平方米是一块长 ${addLen} 米的小长方形，它的另一条边就是原花圃的宽。`,
            `第二步：先用 ${addArea} ÷ ${addLen} 求出原来的宽。`,
            `第三步：题目问“原来”的面积，用原长 ${origLen} 乘原宽即可。`,
          ],
          visualType: 'line-diagram',
          visualData: `原宽 = ${addArea} ÷ ${addLen} ➔ 原面积 = ${origLen} × 原宽`,
          voicePrompt: `先用增加的面积除以增加的长求出原来的宽，再乘原来的长！`,
        },
        explanation: `原宽 = ${addArea} ÷ ${addLen} = ${origWid}（米），原面积 = ${origLen} × ${origWid} = ${origArea}（平方米）。`,
        variant: {
          id: `g4-math-x${idx + 1}-v`,
          grade: 'g4',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·扩建后总面积重练`,
          heroId: 'jinling-mecha',
          prompt: `一块长方形草坪原长 ${vLen} 米，把长再增加 ${vAdd} 米（宽不变），面积增加了 ${vAddArea} 平方米。扩建后草坪的总面积是多少平方米？`,
          voiceText: `草坪原长${vLen}米，长增加${vAdd}米后面积增加${vAddArea}平方米。扩建后的总面积是多少？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'segment',
            lines: [
              { label: `原长 ${vLen} 米`, valueText: '先求原宽', ratio: 0.75, color: '#3B82F6' },
              { label: `增加 ${vAdd} 米`, valueText: `新增 ${vAddArea}㎡`, ratio: 0.25, color: '#10B981' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的扩建总面积锦囊',
            steps: [
              `第一步：原宽 = ${vAddArea} ÷ ${vAdd}。`,
              `第二步：注意问的是“扩建后”的总面积，新长是 ${vLen} + ${vAdd} = ${vLen + vAdd} 米。`,
              '第三步：用新长乘宽（或原面积加新增面积）即可。',
            ],
            visualType: 'line-diagram',
            visualData: `新长 = ${vLen}+${vAdd} ➔ 总面积 = 新长 × 原宽`,
            voicePrompt: `先算出宽，注意这次问的是扩建后的总面积哦！`,
          },
          explanation: `原宽 = ${vAddArea} ÷ ${vAdd} = ${vWid}（米），扩建后总面积 = (${vLen} + ${vAdd}) × ${vWid} = ${vNewArea}（平方米）。`,
        },
      });
    } else {
      // 列表整理归一问题
      const n1 = 3 + (idx % 3);
      const unitPrice = 14 + idx * 2;
      const total1 = n1 * unitPrice;
      const n2 = n1 + 3 + (idx % 3);
      const total2 = n2 * unitPrice;
      const { options, correctAnswer } = makeChoiceOptions(
        `${total2} 元`,
        uniqueNumberWrongs(total2, [total2 - unitPrice, total2 + unitPrice, total1 * 2], '元'),
        ['💰', '🛒', '📦', '✨'],
        idx
      );
      const vN1 = 4;
      const vP = 12 + idx;
      const vT1 = vN1 * vP;
      const vN2 = 7 + (idx % 4);
      const vT2 = vN2 * vP;
      const vOpt = makeChoiceOptions(
        `${vT2} 元`,
        uniqueNumberWrongs(vT2, [vT2 - vP, vT2 + vP, vT1 + vP], '元'),
        ['🎁', '💳', '⭐', '📐'],
        idx + 2
      );
      items.push({
        id: `g4-math-x${idx + 1}`,
        grade: 'g4',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·列表整理归一算价`,
        heroId: 'jinling-mecha',
        prompt: `在${city}${spot}买 ${n1} 盒特色茶点共花去 ${total1} 元。照这样计算，买 ${n2} 盒同样的茶点需要多少元？`,
        voiceText: `买${n1}盒茶点共${total1}元。照这样计算，买${n2}盒需要多少元？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'table',
          lines: [
            { label: '已知条件', valueText: `${n1} 盒 ➔ ${total1} 元`, ratio: 0.45, color: '#3B82F6' },
            { label: '单一量(单价)', valueText: `1 盒 ➔ ${total1} ÷ ${n1}`, ratio: 0.25, color: '#10B981' },
            { label: '目标问题', valueText: `${n2} 盒 ➔ ？ 元`, ratio: 1, color: '#8B5CF6' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的列表先求单价锦囊',
          steps: [
            `第一步：抓“照这样计算”，说明每盒单价相同。`,
            `第二步：先求 1 盒单价：${total1} ÷ ${n1} = ${unitPrice}（元）。`,
            `第三步：再用单价乘 ${n2} 盒算出总价。`,
          ],
          visualType: 'line-diagram',
          visualData: `单价 = ${total1} ÷ ${n1} ➔ 总价 = 单价 × ${n2}`,
          voicePrompt: `先用${total1}除以${n1}算出1盒单价，再乘${n2}盒就能求出总价啦！`,
        },
        explanation: `每盒单价 = ${total1} ÷ ${n1} = ${unitPrice}（元），${n2} 盒总价 = ${unitPrice} × ${n2} = ${total2}（元）。`,
        variant: {
          id: `g4-math-x${idx + 1}-v`,
          grade: 'g4',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·文创列表重练`,
          heroId: 'jinling-mecha',
          prompt: `买 ${vN1} 套${city}书签一共用去 ${vT1} 元。照这样计算，买 ${vN2} 套需要多少元？`,
          voiceText: `买${vN1}套书签共${vT1}元，买${vN2}套需要多少元？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'table',
            lines: [
              { label: '已知', valueText: `${vN1} 套 ➔ ${vT1} 元`, ratio: 0.5, color: '#3B82F6' },
              { label: '目标', valueText: `${vN2} 套 ➔ ？ 元`, ratio: 1, color: '#F59E0B' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的归一法重练锦囊',
            steps: [
              `第一步：1 套书签价格 = ${vT1} ÷ ${vN1}。`,
              `第二步：${vN2} 套书签总价 = 单价 × ${vN2}。`,
              '第三步：计算完毕再核对乘除法口诀。',
            ],
            visualType: 'line-diagram',
            visualData: `(${vT1} ÷ ${vN1}) × ${vN2}`,
            voicePrompt: `先求一套书签的单价，再乘${vN2}套！`,
          },
          explanation: `单价 ${vP} 元/套，${vN2} 套共 ${vT2} 元。`,
        },
      });
    }
  }
  return items;
}

function buildMathG5(): QuestionItem[] {
  const items: QuestionItem[] = [];
  for (let idx = 0; idx < 13; idx++) {
    const cityId = ALL_CITIES[(idx + 4) % ALL_CITIES.length];
    const city = CITY_NAME[cityId];
    const spot = CITY_SPOT[cityId];

    if (idx % 3 === 0) {
      // 倒推还原法
      const finalEach = 10 + idx * 2;
      const divBy = 2;
      const minusVal = 4 + (idx % 5);
      const plusVal = 6 + (idx % 6);
      const orig = finalEach * divBy + minusVal - plusVal;
      const { options, correctAnswer } = makeChoiceOptions(
        `${orig} 枚`,
        uniqueNumberWrongs(orig, [orig + 4, orig - 4, finalEach * divBy - minusVal + plusVal], '枚'),
        ['🏅', '⛵', '🧭', '✨'],
        idx
      );
      const vOrig = (8 + idx) * 2;
      const vAdd = 5 + (idx % 6);
      const vFinal = vOrig / 2 + vAdd;
      const vOpt = makeChoiceOptions(
        `${vOrig} 篓`,
        uniqueNumberWrongs(vOrig, [vFinal * 2, vOrig + 6, vOrig - 4], '篓'),
        ['🦀', '🧺', '⭐', '🎯'],
        idx + 1
      );
      items.push({
        id: `g5-math-x${idx + 1}`,
        grade: 'g5',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·倒推还原第${idx + 1}关`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}集章活动中，小队原有若干枚纪念章。先新得 ${plusVal} 枚，再送出 ${minusVal} 枚，最后平分给 ${divBy} 名队员，每人正好 ${finalEach} 枚。小队原有纪念章多少枚？`,
        voiceText: `小队原有若干枚纪念章，先新得${plusVal}枚，再送出${minusVal}枚，平分给${divBy}人每人${finalEach}枚。原有多少枚？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'reverse',
          lines: [
            { label: '初始状态', valueText: '小队原有 ？ 枚', ratio: 0.72, color: '#F59E0B' },
            { label: `新得 (+${plusVal})`, valueText: `逆推时减去 ${plusVal}`, ratio: 1, color: '#8B5CF6' },
            { label: `送出 (-${minusVal})`, valueText: `逆推时加回 ${minusVal}`, ratio: 0.8, color: '#3B82F6' },
            { label: `平分 (÷${divBy})`, valueText: `每人 ${finalEach} 枚（逆推先 ×${divBy}）`, ratio: 0.42, color: '#10B981' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的逆向倒推三步锦囊',
          steps: [
            `第一步：从结果倒推，分给 ${divBy} 人每人 ${finalEach} 枚，分之前有 ${finalEach} × ${divBy} = ${finalEach * divBy} 枚。`,
            `第二步：送出 ${minusVal} 枚之前，要加回 ${minusVal} 枚。`,
            `第三步：新得 ${plusVal} 枚之前，要减去 ${plusVal} 枚，再正向验算！`,
          ],
          visualType: 'reverse-flow',
          visualData: `${finalEach} × ${divBy} + ${minusVal} - ${plusVal}`,
          voicePrompt: `像倒放电影一样从最后的${finalEach}枚往回做逆运算，先乘${divBy}，再加${minusVal}，最后减${plusVal}！`,
        },
        explanation: `倒推还原：${finalEach} × ${divBy} + ${minusVal} - ${plusVal} = ${orig}（枚）。`,
        variant: {
          id: `g5-math-x${idx + 1}-v`,
          grade: 'g5',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·半数倒推重练`,
          heroId: 'jinling-mecha',
          prompt: `码头早市有一批水产，先卖出一半，又新运来 ${vAdd} 篓，这时正好有 ${vFinal} 篓。早市刚开始时有多少篓？`,
          voiceText: `先卖出一半，又新运来${vAdd}篓，这时有${vFinal}篓。原有多少篓？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'reverse',
            lines: [
              { label: '初始状态', valueText: '原有 ？ 篓', ratio: 1, color: '#F59E0B' },
              { label: '卖出一半 (÷2)', valueText: '逆推时 ×2', ratio: 0.5, color: '#3B82F6' },
              { label: `新运来 (+${vAdd})`, valueText: `现有 ${vFinal} 篓（逆推先 -${vAdd}）`, ratio: 0.78, color: '#10B981' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的倒推防反锦囊',
            steps: [
              `第一步：先退回最后一步“新运来 ${vAdd} 篓”：${vFinal} - ${vAdd} = ${vOrig / 2}。`,
              '第二步：这正好是卖出一半后剩下的一半，再乘 2 还原总量！',
              '第三步：正向验证：总量 ÷ 2 + 新运来是否等于现有数。',
            ],
            visualType: 'reverse-flow',
            visualData: `(${vFinal} - ${vAdd}) × 2`,
            voicePrompt: `先用${vFinal}减去后运来的${vAdd}，再乘2就能算出原来的篓数！`,
          },
          explanation: `(${vFinal} - ${vAdd}) × 2 = ${vOrig}（篓）。`,
        },
      });
    } else if (idx % 3 === 1) {
      // 多边形面积（平行四边形/三角形/梯形）
      const base = 10 + idx * 2;
      const h = 6 + (idx % 5);
      const triArea = (base * h) / 2;
      const { options, correctAnswer } = makeChoiceOptions(
        `${triArea} 平方米`,
        uniqueNumberWrongs(triArea, [base * h, base + h, triArea + base], '平方米'),
        ['🔺', '📐', '🌿', '✨'],
        idx
      );
      const tTop = 2 + (idx % 4);
      const tBot = 6 + (idx % 4);
      const tH = 4 + (idx % 3) * 2;
      const tArea = ((tTop + tBot) * tH) / 2;
      const vOpt = makeChoiceOptions(
        `${tArea} 平方米`,
        uniqueNumberWrongs(tArea, [(tTop + tBot) * tH, tTop * tBot, tArea + tH], '平方米'),
        ['⏢', '📏', '⭐', '🎯'],
        idx + 2
      );
      items.push({
        id: `g5-math-x${idx + 1}`,
        grade: 'g5',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city}${spot}·三角形面积割补`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}草坪上有一块三角形花坛，底边长 ${base} 米，对应的高是 ${h} 米。这块三角形花坛的面积是多少平方米？`,
        voiceText: `三角形花坛底边长${base}米，高${h}米，它的面积是多少平方米？`,
        voiceLang: 'zh-CN',
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的三角形面积转化锦囊',
          steps: [
            '第一步：两个完全相同的三角形能拼成一个平行四边形。',
            `第二步：所以三角形面积 = 底 × 高 ÷ 2，千万别漏掉“除以 2”！`,
            `第三步：先算 ${base} × ${h}，再除以 2。`,
          ],
          visualType: 'line-diagram',
          visualData: `S = ${base} × ${h} ÷ 2`,
          voicePrompt: `三角形面积等于底乘高除以2，千万别忘了最后除以2哦！`,
        },
        explanation: `三角形面积 = ${base} × ${h} ÷ 2 = ${triArea}（平方米）。`,
        variant: {
          id: `g5-math-x${idx + 1}-v`,
          grade: 'g5',
          subject: 'math',
          cityId,
          interaction: 'choice',
          sceneTitle: `${city}${spot}·梯形草场面积重练`,
          heroId: 'jinling-mecha',
          prompt: `一块梯形观景平台，上底 ${tTop} 米，下底 ${tBot} 米，高 ${tH} 米。它的面积是多少平方米？`,
          voiceText: `梯形平台上底${tTop}米，下底${tBot}米，高${tH}米，面积是多少平方米？`,
          voiceLang: 'zh-CN',
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的梯形公式锦囊',
            steps: [
              '第一步：梯形面积 =（上底 + 下底）× 高 ÷ 2。',
              `第二步：先算上底 + 下底 = ${tTop} + ${tBot} = ${tTop + tBot}。`,
              `第三步：乘高 ${tH} 后再除以 2。`,
            ],
            visualType: 'line-diagram',
            visualData: `S = (${tTop} + ${tBot}) × ${tH} ÷ 2`,
            voicePrompt: `梯形面积等于上底加下底的和乘高再除以2！`,
          },
          explanation: `梯形面积 = (${tTop} + ${tBot}) × ${tH} ÷ 2 = ${tArea}（平方米）。`,
        },
      });
    } else {
      // 一一列举围长方形（最大面积）
      const halfP = 7 + (idx % 6);
      const peri = halfP * 2;
      const numWays = Math.floor(halfP / 2);
      const maxL = Math.ceil(halfP / 2);
      const maxW = Math.floor(halfP / 2);
      const maxA = maxL * maxW;
      const { options, correctAnswer } = makeChoiceOptions(
        `${numWays} 种，最大 ${maxA} ㎡`,
        [
          `${Math.max(1, numWays - 1)} 种，最大 ${maxA} ㎡`,
          `${numWays} 种，最大 ${(maxL + 1) * Math.max(1, maxW - 1)} ㎡`,
          `${numWays + 1} 种，最大 ${maxA + 2} ㎡`,
        ],
        ['🌿', '📐', '✨', '🎯'],
        idx
      );
      const vN1 = 2 + (idx % 3);
      const vN2 = 3 + (idx % 4);
      const vAns = vN1 * vN2;
      const vOpt = makeChoiceOptions(
        `${vAns} 种`,
        uniqueNumberWrongs(vAns, [vN1 + vN2, vAns + vN1, Math.max(1, vAns - 2)], '种'),
        ['🍱', '🥢', '⭐', '🎯'],
        idx + 1
      );
      items.push({
        id: `g5-math-x${idx + 1}`,
        grade: 'g5',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·有序一一列举围园`,
        heroId: 'jinling-mecha',
        prompt: `用 ${peri} 根 1 米长的栅栏围成一个整米数长方形花坛（全部用完），一共有多少种不同围法？最大面积是多少平方米？`,
        voiceText: `用${peri}根1米栅栏围成长方形花坛，一共有多少种围法？最大面积是多少？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'table',
          lines: [
            { label: '长+宽之和', valueText: `${peri} ÷ 2 = ${halfP} 米`, ratio: 1, color: '#3B82F6' },
            { label: '有序配对', valueText: `从宽 1 米排到宽 ${maxW} 米 (长≥宽)`, ratio: 0.72, color: '#8B5CF6' },
            { label: '面积规律', valueText: '长与宽越接近，面积越大', ratio: 0.88, color: '#10B981' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的一一列举不重不漏锦囊',
          steps: [
            `第一步：先算长 + 宽 = ${peri} ÷ 2 = ${halfP} 米。`,
            `第二步：按宽 = 1、2……${maxW} 有序列举，保证长 ≥ 宽不重复。`,
            `第三步：当长=${maxL} 米、宽=${maxW} 米（最接近）时面积最大！`,
          ],
          visualType: 'line-diagram',
          visualData: `长+宽=${halfP} ➔ 宽取 1..${maxW} 共 ${numWays} 种`,
          voicePrompt: `先用周长除以2算出长加宽等于${halfP}，再从宽1米按顺序往下列举！`,
        },
        explanation: `共 ${numWays} 种围法，最大面积 = ${maxL} × ${maxW} = ${maxA}（平方米）。`,
        variant: {
          id: `g5-math-x${idx + 1}-v`,
          grade: 'g5',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·早餐搭配列举重练`,
          heroId: 'jinling-mecha',
          prompt: `研学早餐有 ${vN1} 种主食和 ${vN2} 种饮品，每人各选 1 种主食和 1 种饮品，共有多少种不同搭配？`,
          voiceText: `有${vN1}种主食和${vN2}种饮品，各选1种共有多少种搭配？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'table',
            lines: [
              { label: '主食选择', valueText: `${vN1} 种`, ratio: 0.5, color: '#3B82F6' },
              { label: '饮品搭配', valueText: `每种主食配 ${vN2} 种饮品`, ratio: 1, color: '#F59E0B' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的搭配乘法锦囊',
            steps: [
              `第一步：第 1 种主食可以配 ${vN2} 种饮品。`,
              `第二步：有 ${vN1} 种主食，就有 ${vN1} 个 ${vN2} 种搭配。`,
              '第三步：记得用乘法而不是加法哦！',
            ],
            visualType: 'line-diagram',
            visualData: `${vN1} × ${vN2}`,
            voicePrompt: `每种主食都能配${vN2}种饮品，用乘法计算总搭配数！`,
          },
          explanation: `共有 ${vN1} × ${vN2} = ${vAns}（种）不同搭配。`,
        },
      });
    }
  }
  return items;
}

function buildMathG6(): QuestionItem[] {
  const items: QuestionItem[] = [];
  for (let idx = 0; idx < 13; idx++) {
    const cityId = ALL_CITIES[(idx + 6) % ALL_CITIES.length];
    const city = CITY_NAME[cityId];
    const spot = CITY_SPOT[cityId];

    if (idx % 3 === 0) {
      // 假设法（鸡兔同笼/大小船）
      const smallCount = 3 + (idx % 5);
      const bigCount = 2 + ((idx + 1) % 5);
      const boats = smallCount + bigCount;
      const people = bigCount * 6 + smallCount * 4;
      const { options, correctAnswer } = makeChoiceOptions(
        `大船 ${bigCount} 艘，小船 ${smallCount} 艘`,
        [
          `大船 ${smallCount} 艘，小船 ${bigCount} 艘`,
          `大船 ${bigCount + 1} 艘，小船 ${Math.max(1, smallCount - 1)} 艘`,
          `大船 ${Math.max(1, bigCount - 1)} 艘，小船 ${smallCount + 1} 艘`,
        ],
        ['⛴️', '🚤', '⛵', '🛶'],
        idx
      );
      const vSmallCap = 60 + idx * 10;
      const vBigCap = vSmallCap * 3;
      const vTotal = vSmallCap * 6 + vBigCap;
      const vOpt = makeChoiceOptions(
        `小杯 ${vSmallCap} mL，大杯 ${vBigCap} mL`,
        [
          `小杯 ${vSmallCap + 10} mL，大杯 ${vBigCap - 30} mL`,
          `小杯 ${vSmallCap - 10} mL，大杯 ${vBigCap + 30} mL`,
          `小杯 ${vSmallCap + 20} mL，大杯 ${vBigCap - 60} mL`,
        ],
        ['🍵', '🫖', '🍶', '✨'],
        idx + 1
      );
      items.push({
        id: `g6-math-x${idx + 1}`,
        grade: 'g6',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·假设法大小船第${idx + 1}关`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}研学队共 ${people} 人租乘 ${boats} 艘游船正好坐满。大船每艘坐 6 人，小船每艘坐 4 人。大船和小船各租了多少艘？`,
        voiceText: `${people}人租乘${boats}艘船正好坐满，大船坐6人，小船坐4人。大船和小船各多少艘？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'table',
          lines: [
            { label: '假设全是大船', valueText: `${boats} × 6 = ${boats * 6} 人`, ratio: 1, color: '#3B82F6' },
            { label: '总人数差额', valueText: `多算 ${boats * 6 - people} 人`, ratio: 0.68, color: '#EF4444' },
            { label: '替换单船差', valueText: '每换1艘小船减少 6-4 = 2 人', ratio: 0.35, color: '#10B981' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的假设法防反锦囊',
          steps: [
            `第一步：假设 ${boats} 艘全是大船，可坐 ${boats * 6} 人，比实际多出 ${boats * 6 - people} 人。`,
            `第二步：每把 1 艘小船当大船多算 6 - 4 = 2 人，所以小船 = (${boats * 6 - people}) ÷ 2。`,
            '第三步：再用总船数减去小船艘数求出大船，别把两者写反哦！',
          ],
          visualType: 'line-diagram',
          visualData: `小船 = (${boats * 6} - ${people}) ÷ (6 - 4)`,
          voicePrompt: `假设全是大船会多算${boats * 6 - people}人，除以每艘相差的2人，算出的是小船艘数！`,
        },
        explanation: `小船 = (${boats * 6} - ${people}) ÷ 2 = ${smallCount}（艘），大船 = ${boats} - ${smallCount} = ${bigCount}（艘）。`,
        variant: {
          id: `g6-math-x${idx + 1}-v`,
          grade: 'g6',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·等量替换重练`,
          heroId: 'jinling-mecha',
          prompt: `将 ${vTotal} 毫升花茶正好倒满 6 个小杯和 1 个大杯，1 个大杯容量等于 3 个小杯。大小杯容量各是多少毫升？`,
          voiceText: `${vTotal}毫升花茶倒满6个小杯和1个大杯，1个大杯等于3个小杯。各是多少毫升？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'segment',
            lines: [
              { label: '混合总量', valueText: `6小 + 1大 = ${vTotal} mL`, ratio: 1, color: '#10B981' },
              { label: '替换成小杯', valueText: '6 + 3 = 9 个小杯', ratio: 0.75, color: '#3B82F6' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的替换化一锦囊',
            steps: [
              '第一步：把 1 个大杯替换成 3 个小杯。',
              `第二步：合计 6 + 3 = 9 个小杯，小杯容量 = ${vTotal} ÷ 9。`,
              '第三步：大杯容量 = 小杯容量 × 3。',
            ],
            visualType: 'line-diagram',
            visualData: `小杯 = ${vTotal} ÷ (6 + 3) | 大杯 = 小杯 × 3`,
            voicePrompt: `把大杯换成3个小杯，合起来9个小杯一共装了${vTotal}毫升！`,
          },
          explanation: `小杯 = ${vTotal} ÷ 9 = ${vSmallCap}（mL），大杯 = ${vBigCap}（mL）。`,
        },
      });
    } else if (idx % 3 === 1) {
      // 按比例分配
      const unit = 12 + idx * 4;
      const total = unit * 9;
      const partY = unit * 3;
      const { options, correctAnswer } = makeChoiceOptions(
        `${partY} 克`,
        uniqueNumberWrongs(partY, [unit * 2, unit * 4, Math.floor(total / 2)], '克'),
        ['🎨', '🏺', '✨', '🎯'],
        idx
      );
      const groupSum = 6 + idx * 2;
      const wireLen = groupSum * 4;
      const lPart = (groupSum * 3) / 6;
      const vOpt = makeChoiceOptions(
        `${lPart} 厘米`,
        uniqueNumberWrongs(lPart, [lPart * 4, lPart * 2, Math.max(1, lPart - 2)], '厘米'),
        ['🏮', '📏', '⭐', '📐'],
        idx + 1
      );
      items.push({
        id: `g6-math-x${idx + 1}`,
        grade: 'g6',
        subject: 'math',
        cityId,
        interaction: 'strategy',
        sceneTitle: `${city}${spot}·按比例分配破阵`,
        heroId: 'jinling-mecha',
        prompt: `${city}非遗工坊将红、黄、蓝三种颜料按 2 : 3 : 4 调配成 ${total} 克复合色浆。其中黄色浆用了多少克？`,
        voiceText: `三种颜料按2比3比4调配成${total}克色浆，黄色浆用了多少克？`,
        voiceLang: 'zh-CN',
        strategyDiagram: {
          kind: 'segment',
          lines: [
            { label: '总份数 (2+3+4)', valueText: `9 份 = ${total} 克`, ratio: 1, color: '#3B82F6' },
            { label: '黄色浆 (3份)', valueText: '占总量的 3/9', ratio: 0.33, color: '#F59E0B' },
          ],
        },
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的按比分配锦囊',
          steps: [
            '第一步：先算总份数 2 + 3 + 4 = 9（份）。',
            `第二步：每份质量 = ${total} ÷ 9 = ${unit}（克）。`,
            '第三步：黄色占中间的 3 份，用每份乘 3！',
          ],
          visualType: 'line-diagram',
          visualData: `${total} ÷ (2+3+4) × 3`,
          voicePrompt: `先算2加3加4等于9份，求出1份质量后乘黄色占的3份！`,
        },
        explanation: `黄色浆 = ${total} × 3/9 = ${partY}（克）。`,
        variant: {
          id: `g6-math-x${idx + 1}-v`,
          grade: 'g6',
          subject: 'math',
          cityId,
          interaction: 'strategy',
          sceneTitle: `${city}${spot}·棱长按比分配重练`,
          heroId: 'jinling-mecha',
          prompt: `用一根长 ${wireLen} 厘米的铜丝焊成长方体灯架，长、宽、高的比是 3 : 2 : 1。这个灯架的长是多少厘米？`,
          voiceText: `用${wireLen}厘米铜丝焊成长方体灯架，长宽高比3比2比1，长是多少厘米？`,
          voiceLang: 'zh-CN',
          strategyDiagram: {
            kind: 'segment',
            lines: [
              { label: '12条棱总长', valueText: `${wireLen} cm (4组长宽高)`, ratio: 1, color: '#8B5CF6' },
              { label: '先除以4', valueText: `一组(长+宽+高) = ${groupSum} cm`, ratio: 0.4, color: '#10B981' },
            ],
          },
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的棱长总和防坑锦囊',
            steps: [
              `第一步：必须先用 ${wireLen} ÷ 4 = ${groupSum}（厘米），求出一组长+宽+高的和。`,
              '第二步：再按 3 : 2 : 1 共 6 份分配。',
              '第三步：长占 3 份，即一组之和的一半！',
            ],
            visualType: 'line-diagram',
            visualData: `长 = (${wireLen} ÷ 4) × 3/6`,
            voicePrompt: `长方体长宽高各有4条，先用总长除以4再按比例分配！`,
          },
          explanation: `一组长宽高之和为 ${groupSum} 厘米，长 = ${groupSum} × 3/6 = ${lPart}（厘米）。`,
        },
      });
    } else {
      // 百分数折扣与长方体体积
      const origPrice = (idx + 5) * 10;
      const discount = idx % 2 === 0 ? 80 : 75;
      const discountLabel = idx % 2 === 0 ? '八折' : '七五折';
      const nowPrice = Math.round((origPrice * discount) / 100);
      const saved = origPrice - nowPrice;
      const { options, correctAnswer } = makeChoiceOptions(
        `${nowPrice} 元`,
        uniqueNumberWrongs(nowPrice, [saved, nowPrice + 10, origPrice - 5], '元'),
        ['🏷️', '💰', '✨', '🎯'],
        idx
      );
      const edge = 3 + (idx % 4);
      const vol = edge * edge * edge;
      const vOpt = makeChoiceOptions(
        `${vol} 立方厘米`,
        uniqueNumberWrongs(vol, [edge * 6, edge * edge * 6, edge * 12], '立方厘米'),
        ['🧊', '📦', '⭐', '📐'],
        idx + 2
      );
      items.push({
        id: `g6-math-x${idx + 1}`,
        grade: 'g6',
        subject: 'math',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city}${spot}·百分数折扣精算`,
        heroId: 'jinling-mecha',
        prompt: `${city}${spot}文创馆将原价 ${origPrice} 元的纪念画册按${discountLabel}优惠出售，现价是多少元？`,
        voiceText: `原价${origPrice}元的纪念画册打${discountLabel}出售，现价是多少元？`,
        voiceLang: 'zh-CN',
        options,
        correctAnswer,
        scaffold: {
          title: '星辰的折扣百分数锦囊',
          steps: [
            `第一步：“${discountLabel}”表示现价是原价的 ${discount}%。`,
            `第二步：现价 = 原价 × ${discount}% = ${origPrice} × ${discount / 100}。`,
            '第三步：别把便宜的钱误当成现价哦！',
          ],
          visualType: 'number-bond',
          visualData: `现价 = ${origPrice} × ${discount}%`,
          voicePrompt: `打${discountLabel}就是原价的百分之${discount}，用${origPrice}乘${discount / 100}试试！`,
        },
        explanation: `${origPrice} × ${discount}% = ${nowPrice}（元）。`,
        variant: {
          id: `g6-math-x${idx + 1}-v`,
          grade: 'g6',
          subject: 'math',
          cityId,
          interaction: 'choice',
          sceneTitle: `${city}${spot}·正方体体积重练`,
          heroId: 'jinling-mecha',
          prompt: `一个棱长为 ${edge} 厘米的正方体印章礼盒，它的体积是多少立方厘米？`,
          voiceText: `棱长${edge}厘米的正方体礼盒，体积是多少立方厘米？`,
          voiceLang: 'zh-CN',
          options: vOpt.options,
          correctAnswer: vOpt.correctAnswer,
          scaffold: {
            title: '星辰的正方体体积锦囊',
            steps: [
              '第一步：正方体体积 = 棱长 × 棱长 × 棱长。',
              `第二步：先算 ${edge} × ${edge} = ${edge * edge}，再乘 ${edge}。`,
              '第三步：注意别和棱长总和（×12）或表面积（×6）混淆。',
            ],
            visualType: 'number-bond',
            visualData: `V = ${edge} × ${edge} × ${edge}`,
            voicePrompt: `正方体体积是棱长乘棱长再乘棱长，算算三个${edge}相乘！`,
          },
          explanation: `正方体体积 = ${edge}³ = ${vol}（立方厘米）。`,
        },
      });
    }
  }
  return items;
}

// ============================================================
// 2. 部编版大语文扩容（每年级新增 13 道主关卡 + 13 道变式）
// ============================================================

interface ChinesePoemSeed {
  title: string;
  author: string;
  hint: string;
  parts: [string, string, string, string];
  vTitle: string;
  vPrompt: string;
  vCorrect: string;
  vWrongs: [string, string, string];
  vExp: string;
  exp: string;
}

const G3_CHINESE_SEEDS: ChinesePoemSeed[] = [
  { title: '杜牧《山行》', author: '杜牧', hint: '停车坐爱枫林晚', parts: ['霜叶红于', '二月花。', '停车坐爱', '枫林晚，'], vTitle: '山行字义', vPrompt: '“停车坐爱枫林晚”中的“坐”意思是？', vCorrect: '因为', vWrongs: ['坐下来', '座位', '乘坐马车'], vExp: '“坐”在古诗中表示“因为”。', exp: '《山行》后两句赞美秋日枫叶红胜春花。' },
  { title: '叶绍翁《夜书所见》', author: '叶绍翁', hint: '知有儿童挑促织', parts: ['知有儿童', '挑促织，', '夜深篱落', '一灯明。'], vTitle: '促织词义', vPrompt: '“知有儿童挑促织”中的“促织”是指？', vCorrect: '蟋蟀（蛐蛐）', vWrongs: ['纺织机', '蝴蝶', '萤火虫'], vExp: '“促织”俗称蟋蟀、蛐蛐。', exp: '诗人由篱笆灯影联想到儿童捉蟋蟀。' },
  { title: '苏轼《饮湖上初晴后雨》', author: '苏轼', hint: '欲把西湖比西子', parts: ['欲把西湖', '比西子，', '淡妆浓抹', '总相宜。'], vTitle: '西湖名句', vPrompt: '苏轼把西湖比作哪位古代美人？', vCorrect: '西施（西子）', vWrongs: ['貂蝉', '王昭君', '花木兰'], vExp: '“西子”指春秋美女西施。', exp: '西湖晴雨皆美，如淡妆浓抹的西施。' },
  { title: '李白《望天门山》', author: '李白', hint: '两岸青山相对出', parts: ['两岸青山', '相对出，', '孤帆一片', '日边来。'], vTitle: '天门山方位', vPrompt: '“天门中断楚江开”中“楚江”指？', vCorrect: '长江', vWrongs: ['黄河', '淮河', '湘江'], vExp: '楚江即长江中下游流经古楚地一段。', exp: '雄浑壮丽的江山画卷跃然纸上。' },
  { title: '李白《早发白帝城》', author: '李白', hint: '两岸猿声啼不住', parts: ['两岸猿声', '啼不住，', '轻舟已过', '万重山。'], vTitle: '诗境感受', vPrompt: '“轻舟已过万重山”抒发了诗人怎样的心情？', vCorrect: '轻松喜悦、畅快飞扬', vWrongs: ['悲伤绝望', '后悔自责', '困倦想睡'], vExp: '轻快笔调尽显李白获赦后的欢欣。', exp: '全诗动感十足，读来畅快淋漓。' },
  { title: '杜甫《绝句》', author: '杜甫', hint: '迟日江山丽', parts: ['泥融飞', '燕子，', '沙暖睡', '鸳鸯。'], vTitle: '季节判断', vPrompt: '杜甫《绝句》“迟日江山丽”描写的是哪个季节？', vCorrect: '春季', vWrongs: ['盛夏', '深秋', '寒冬'], vExp: '迟日指春日，燕子衔泥正是春景。', exp: '一动一静，春意融融。' },
  { title: '苏轼《惠崇春江晚景》', author: '苏轼', hint: '竹外桃花三两枝', parts: ['竹外桃花', '三两枝，', '春江水暖', '鸭先知。'], vTitle: '题画诗常识', vPrompt: '“春江水暖鸭先知”是什么体裁？', vCorrect: '题画诗', vWrongs: ['边塞诗', '送别诗', '田园散文'], vExp: '此诗为苏轼为惠崇和尚的春江图所题。', exp: '生动点出早春生机与生活观察。' },
  { title: '曾几《三衢道中》', author: '曾几', hint: '绿阴不减来时路', parts: ['绿阴不减', '来时路，', '添得黄鹂', '四五声。'], vTitle: '季节与景物', vPrompt: '“梅子黄时日日晴”描写的时节是？', vCorrect: '初夏（黄梅时节）', vWrongs: ['早春正月', '寒冬腊月', '中秋九月'], vExp: '梅子黄熟正是初夏时节。', exp: '山行归途更添黄鹂清脆歌声。' },
  { title: '王维《九月九日忆山东兄弟》', author: '王维', hint: '独在异乡为异客', parts: ['遥知兄弟', '登高处，', '遍插茱萸', '少一人。'], vTitle: '传统节日', vPrompt: '诗中“九月九日”是指我国哪个传统节日？', vCorrect: '重阳节', vWrongs: ['端午节', '中秋节', '清明节'], vExp: '农历九月初九是重阳节，有登高插茱萸习俗。', exp: '千古思亲名句。' },
  { title: '王安石《元日》', author: '王安石', hint: '爆竹声中一岁除', parts: ['千门万户', '曈曈日，', '总把新桃', '换旧符。'], vTitle: '传统节日', vPrompt: '王安石《元日》描写的是哪个传统节日？', vCorrect: '春节', vWrongs: ['元宵节', '七夕节', '冬至'], vExp: '“元日”即农历正月初一春节。', exp: '喜庆热烈地迎新辞旧。' },
  { title: '杜牧《清明》', author: '杜牧', hint: '清明时节雨纷纷', parts: ['借问酒家', '何处有？', '牧童遥指', '杏花村。'], vTitle: '诗中情绪', vPrompt: '“路上行人欲断魂”表现出行人怎样的心境？', vCorrect: '凄迷伤感、思念亲人', vWrongs: ['欣喜若狂', '得意洋洋', '愤怒争吵'], vExp: '清明细雨勾起游子哀思。', exp: '问答收束，余味悠长。' },
  { title: '白居易《大林寺桃花》', author: '白居易', hint: '人间四月芳菲尽', parts: ['长恨春归', '无觅处，', '不知转入', '此中来。'], vTitle: '科学联系', vPrompt: '为什么山寺桃花比山下开得晚？', vCorrect: '海拔越高气温越低，春花开得晚', vWrongs: ['寺庙里没有阳光', '花儿听错了季节', '山上土壤是铁做的'], vExp: '垂直地带性导致山上气温较低。', exp: '古诗里藏着有趣的地理科学！' },
  { title: '韦应物《滁州西涧》', author: '韦应物', hint: '独怜幽草涧边生', parts: ['春潮带雨', '晚来急，', '野渡无人', '舟自横。'], vTitle: '意境特点', vPrompt: '“野渡无人舟自横”展现了怎样的画面？', vCorrect: '幽静清雅、自在悠闲', vWrongs: ['热闹喧哗的集市', '惊天动地的战场', '繁华都市夜景'], vExp: '荒野渡口小舟随波横斜，幽静传神。', exp: '如一幅水墨淡彩画。' },
];

const G4_CHINESE_SEEDS: ChinesePoemSeed[] = [
  { title: '苏轼《题西林壁》', author: '苏轼', hint: '横看成岭侧成峰', parts: ['不识庐山', '真面目，', '只缘身在', '此山中。'], vTitle: '哲理理解', vPrompt: '《题西林壁》告诉我们看待问题应该？', vCorrect: '多角度全面观察', vWrongs: ['只看自己喜欢的一面', '闭着眼睛猜', '听别人怎么说就全信'], vExp: '当局者迷，换角度才能看清真相。', exp: '借景说理的名篇。' },
  { title: '卢钺《雪梅》', author: '卢钺', hint: '梅须逊雪三分白', parts: ['梅须逊雪', '三分白，', '雪却输梅', '一段香。'], vTitle: '哲理启示', vPrompt: '《雪梅》后两句蕴含了什么道理？', vCorrect: '人各有所长，也各有所短', vWrongs: ['雪比梅花香得多', '梅花永远不如雪', '冬天不会下雪'], vExp: '雪白梅香，各有优点。', exp: '学会欣赏他人的长处。' },
  { title: '王昌龄《出塞》', author: '王昌龄', hint: '秦时明月汉时关', parts: ['但使龙城', '飞将在，', '不教胡马', '度阴山。'], vTitle: '典故人物', vPrompt: '诗中的“飞将”通常指哪位汉代名将？', vCorrect: '李广', vWrongs: ['诸葛亮', '岳飞', '林则徐'], vExp: '汉代名将李广被誉为“飞将军”。', exp: '抒发保家卫国的豪情。' },
  { title: '高适《别董大》', author: '高适', hint: '千里黄云白日曛', parts: ['莫愁前路', '无知己，', '天下谁人', '不识君。'], vTitle: '情感基调', vPrompt: '《别董大》是一首怎样的送别诗？', vCorrect: '乐观旷达、鼓舞人心', vWrongs: ['低沉绝望', '怨天尤人', '冷漠无情'], vExp: '安慰好友前途必有知己。', exp: '豪情满怀的盛唐送别绝唱。' },
  { title: '李清照《夏日绝句》', author: '李清照', hint: '生当作人杰', parts: ['生当作', '人杰，', '死亦为', '鬼雄。'], vTitle: '江苏人物典故', vPrompt: '诗中“至今思项羽”的项羽故里在江苏哪座城市？', vCorrect: '宿迁', vWrongs: ['苏州', '盐城', '南通'], vExp: '项王故里位于江苏宿迁。', exp: '铿锵有力、浩气凛然。' },
  { title: '杨万里《宿新市徐公店》', author: '杨万里', hint: '儿童急走追黄蝶', parts: ['儿童急走', '追黄蝶，', '飞入菜花', '无处寻。'], vTitle: '古今异义', vPrompt: '“儿童急走追黄蝶”的“走”是什么意思？', vCorrect: '跑', vWrongs: ['慢慢散步', '飞起来', '蹲下来'], vExp: '古汉语中“走”指跑。', exp: '充满童真童趣的春日田园画。' },
  { title: '范成大《四时田园杂兴》', author: '范成大', hint: '梅子金黄杏子肥', parts: ['日长篱落', '无人过，', '惟有蜻蜓', '蛱蝶飞。'], vTitle: '江苏名家', vPrompt: '南宋田园诗人范成大是江苏哪座城市人？', vCorrect: '苏州', vWrongs: ['徐州', '连云港', '宿迁'], vExp: '范成大为苏州吴郡人，著有石湖诗集。', exp: '静谧优美的江南初夏午后。' },
  { title: '辛弃疾《清平乐·村居》', author: '辛弃疾', hint: '大儿锄豆溪东', parts: ['最喜小儿', '亡赖，', '溪头卧剥', '莲蓬。'], vTitle: '词义辨析', vPrompt: '“最喜小儿亡赖”中的“亡赖”意思是？', vCorrect: '顽皮淘气（同“无赖”）', vWrongs: ['没有钱', '懒得起床', '生病发烧'], vExp: '此处“亡”通“无”，含喜爱赞叹之意。', exp: '温馨和睦的乡村家庭画面。' },
  { title: '毛泽东《卜算子·咏梅》', author: '毛泽东', hint: '俏也不争春', parts: ['俏也不', '争春，', '只把春来', '报。'], vTitle: '梅花品格', vPrompt: '词句赞美了梅花怎样的品格？', vCorrect: '谦逊无私、傲霜报春', vWrongs: ['骄傲自大', '嫉妒百花', '害怕寒冷'], vExp: '“待到山花烂漫时，她在丛中笑。”', exp: '清雅昂扬的咏梅名篇。' },
  { title: '罗隐《蜂》', author: '罗隐', hint: '不论平地与山尖', parts: ['采得百花', '成蜜后，', '为谁辛苦', '为谁甜？'], vTitle: '赞美对象', vPrompt: '《蜂》借蜜蜂辛勤采蜜歌颂了哪类人？', vCorrect: '辛勤无私的劳动者', vWrongs: ['贪睡的懒汉', '炫耀服装的演员', '不劳而获的人'], vExp: '向默默奉献的劳动者致敬。', exp: '语言朴实却发人深省。' },
  { title: '王冕《墨梅》', author: '王冕', hint: '我家洗砚池头树', parts: ['不要人夸', '好颜色，', '只留清气', '满乾坤。'], vTitle: '表现手法', vPrompt: '《墨梅》采用的经典表现手法是？', vCorrect: '托物言志', vWrongs: ['夸张讽刺', '童话拟声', '说明文列数字'], vExp: '借墨梅表达淡泊名利、洁身自好的志向。', exp: '诗画结合的佳作。' },
  { title: '白居易《暮江吟》', author: '白居易', hint: '一道残阳铺水中', parts: ['可怜九月', '初三夜，', '露似真珠', '月似弓。'], vTitle: '古今异义', vPrompt: '“可怜九月初三夜”的“可怜”是指？', vCorrect: '可爱', vWrongs: ['让人同情', '特别可怕', '很冷清'], vExp: '古诗中“可怜”常指“可爱”。', exp: '两个精妙比喻绘出秋夜美景。' },
  { title: '白居易《白鹭》散文诗关联', author: '郭沫若', hint: '白鹭是一首精巧的诗', parts: ['白鹭实在', '是一首诗，', '一首韵在', '骨子里的散文诗。'], vTitle: '修辞辨析', vPrompt: '把白鹭比作“精巧的诗”运用了什么修辞？', vCorrect: '比喻', vWrongs: ['反问', '夸张', '排比'], vExp: '用“诗”形象写出了白鹭的优雅匀称。', exp: '色素与身段的配合皆恰到好处。' },
];

const G5_CHINESE_SEEDS: ChinesePoemSeed[] = [
  { title: '陆游《示儿》', author: '陆游', hint: '死去元知万事空', parts: ['王师北定', '中原日，', '家祭无忘', '告乃翁。'], vTitle: '字义理解', vPrompt: '“家祭无忘告乃翁”中的“乃翁”是指？', vCorrect: '你们的父亲（诗人自己）', vWrongs: ['老邻居', '大将军', '船夫'], vExp: '“乃翁”是陆游对儿子的自称。', exp: '临终仍心系国家统一的赤子情怀。' },
  { title: '林升《题临安邸》', author: '林升', hint: '山外青山楼外楼', parts: ['暖风熏得', '游人醉，', '直把杭州', '作汴州。'], vTitle: '情感表达', vPrompt: '诗人写“直把杭州作汴州”是想表达？', vCorrect: '对统治者沉溺享乐、忘却收复失地的愤慨', vWrongs: ['夸奖杭州饭菜香', '说明两座城市名字一样', '想在西湖边买房'], vExp: '辛辣讽刺南宋权贵苟安忘忧。', exp: '忧国忧民的警世名篇。' },
  { title: '龚自珍《己亥杂诗》', author: '龚自珍', hint: '九州生气恃风雷', parts: ['我劝天公', '重抖擞，', '不拘一格', '降人材。'], vTitle: '词语理解', vPrompt: '“不拘一格降人材”中的“不拘一格”指？', vCorrect: '不局限在一种标准或格局里', vWrongs: ['随便乱选', '只按年龄选', '不许读书'], vExp: '呼吁广纳各类杰出人才。', exp: '振聋发聩的改革呼声。' },
  { title: '王维《山居秋暝》', author: '王维', hint: '空山新雨后', parts: ['明月松间', '照，', '清泉石上', '流。'], vTitle: '动静结合', vPrompt: '“明月松间照，清泉石上流”用了什么手法？', vCorrect: '动静结合', vWrongs: ['首尾呼应', '夸张讽刺', '倒装句'], vExp: '月照为静，泉流为动，诗中有画。', exp: '秋夜山居清幽绝尘。' },
  { title: '纳兰性德《长相思》', author: '纳兰性德', hint: '山一程，水一程', parts: ['风一更，', '雪一更，', '聒碎乡心', '梦不成。'], vTitle: '字义理解', vPrompt: '“聒碎乡心梦不成”的“聒”是什么意思？', vCorrect: '声音嘈杂，惊扰人', vWrongs: ['刮起微风', '温柔安抚', '开心大笑'], vExp: '“聒”指风雪交加的嘈杂声响。', exp: '真挚动人的边塞思乡词。' },
  { title: '朱熹《观书有感》', author: '朱熹', hint: '半亩方塘一鉴开', parts: ['问渠那得', '清如许？', '为有源头', '活水来。'], vTitle: '读书启示', vPrompt: '“源头活水”比喻读书要？', vCorrect: '不断学习新知识，保持思想鲜活', vWrongs: ['只背一本书', '每天去河边洗书', '不再看书'], vExp: '持续阅读才能让思维清澈长新。', exp: '宋代理学名家哲理诗。' },
  { title: '孟郊《游子吟》', author: '孟郊', hint: '慈母手中线', parts: ['谁言寸草', '心，', '报得三春', '晖。'], vTitle: '情感主题', vPrompt: '《游子吟》歌颂的是哪种伟大情感？', vCorrect: '深沉无私的母爱', vWrongs: ['朋友借钱', '师生比赛', '游山玩水'], vExp: '以小草比喻儿女，春晖比喻母爱。', exp: '千古传诵的感恩诗篇。' },
  { title: '范成大《四时田园杂兴（其三十一）》', author: '范成大', hint: '昼出耘田夜绩麻', parts: ['童孙未解', '供耕织，', '也傍桑阴', '学种瓜。'], vTitle: '儿童形象', vPrompt: '诗中的乡村孩子给你留下什么印象？', vCorrect: '天真勤劳、热爱劳动', vWrongs: ['娇气怕苦', '整天打架', '不喜欢户外'], vExp: '从小耳濡目染学着劳动。', exp: '充满生活气息的田园小品。' },
  { title: '王昌龄《从军行》', author: '王昌龄', hint: '青海长云暗雪山', parts: ['黄沙百战', '穿金甲，', '不破楼兰', '终不还。'], vTitle: '精神品质', vPrompt: '“不破楼兰终不还”表现了将士们怎样的决心？', vCorrect: '不战胜敌人绝不退缩的豪迈气概', vWrongs: ['想早点逃跑', '嫌天气太热', '爱穿新衣服'], vExp: '铿锵誓言展现保家卫国意志。', exp: '盛唐边塞诗巅峰之作。' },
  { title: '杜甫《闻官军收河南河北》', author: '杜甫', hint: '剑外忽传收蓟北', parts: ['白日放歌', '须纵酒，', '青春作伴', '好还乡。'], vTitle: '词语辨析', vPrompt: '诗中“青春”一词的准确意思是？', vCorrect: '明媚的春天', vWrongs: ['二十岁的少年', '绿色衣服', '青草颜色'], vExp: '古诗中“青春”常指春季。', exp: '杜甫“生平第一快诗”。' },
  { title: '陆游《秋夜将晓出篱门迎凉有感》', author: '陆游', hint: '三万里河东入海', parts: ['遗民泪尽', '胡尘里，', '南望王师', '又一年。'], vTitle: '诗题情感', vPrompt: '“南望王师又一年”表达了诗人怎样的心情？', vCorrect: '深切的忧愤与期盼收复失地', vWrongs: ['庆祝丰收', '夸赞风景美', '想搬家去北方'], vExp: '“又一年”道尽漫长等待的辛酸。', exp: '沉郁悲壮的爱国诗篇。' },
  { title: '杨万里《稚子弄冰》', author: '杨万里', hint: '稚子金盆脱晓冰', parts: ['敲成玉磬', '穿林响，', '忽作玻璃', '碎地声。'], vTitle: '季节判断', vPrompt: '《稚子弄冰》描写的是什么季节的童趣？', vCorrect: '寒冬早晨', vWrongs: ['炎热盛夏', '阳春三月', '金秋九月'], vExp: '晨起从金盆脱出冰块穿绳嬉戏。', exp: '声色俱佳，童心跃然纸上。' },
  { title: '雷震《村晚》', author: '雷震', hint: '草满池塘水满陂', parts: ['牧童归去', '横牛背，', '短笛无腔', '信口吹。'], vTitle: '词语理解', vPrompt: '“短笛无腔信口吹”中“信口”的意思是？', vCorrect: '随口、随意', vWrongs: ['写信放在嘴里', '非常认真按曲谱', '不肯吹笛子'], vExp: '牧童吹着不成曲调的短笛，自在悠闲。', exp: '好一幅清丽乡村晚归图。' },
];

const G6_CHINESE_SEEDS: ChinesePoemSeed[] = [
  { title: '孟浩然《宿建德江》', author: '孟浩然', hint: '移舟泊烟渚', parts: ['野旷天低', '树，', '江清月近', '人。'], vTitle: '写景特色', vPrompt: '“江清月近人”突出了江水怎样的特点？', vCorrect: '清澈明净，映照出明亮月影', vWrongs: ['浑浊发黄', '结满厚冰', '涛声震天'], vExp: '江清才能映月清晰，宛如靠近人身边。', exp: '寥寥十字蕴含清冷羁旅愁思。' },
  { title: '苏轼《六月二十七日望湖楼醉书》', author: '苏轼', hint: '黑云翻墨未遮山', parts: ['卷地风来', '忽吹散，', '望湖楼下', '水如天。'], vTitle: '天气特点', vPrompt: '这首诗描绘了西湖夏季暴雨的什么特点？', vCorrect: '来得急、去得也快', vWrongs: ['连续下了一个月', '一点雨都没下', '变成了鹅毛大雪'], vExp: '黑云白雨转瞬吹散，天水一色。', exp: '动态变化极富画面感。' },
  { title: '辛弃疾《西江月·夜行黄沙道中》', author: '辛弃疾', hint: '明月别枝惊鹊', parts: ['稻花香里', '说丰年，', '听取蛙声', '一片。'], vTitle: '感官描写', vPrompt: '“稻花香里说丰年”调动了哪种感官？', vCorrect: '嗅觉与听觉', vWrongs: ['只用了触觉', '只用了味觉', '没用任何感官'], vExp: '稻花香是嗅觉，说丰年与蛙声是听觉。', exp: '夜行乡间的丰收喜悦。' },
  { title: '刘禹锡《浪淘沙》', author: '刘禹锡', hint: '九曲黄河万里沙', parts: ['如今直上', '银河去，', '同到牵牛', '织女家。'], vTitle: '修辞与想象', vPrompt: '诗句借黄河联想牵牛织女，运用了什么手法？', vCorrect: '浪漫的想象与神话典故', vWrongs: ['严谨的数据统计', '比喻讽刺', '排比质疑'], vExp: '由黄河奔腾奇景生出飞上银河的遐想。', exp: '气魄宏伟，浪漫洒脱。' },
  { title: '杜牧《江南春》', author: '杜牧', hint: '千里莺啼绿映红', parts: ['南朝四百', '八十寺，', '多少楼台', '烟雨中。'], vTitle: '江南意境', vPrompt: '“水村山郭酒旗风”写出了江南春天的？', vCorrect: '水乡山城生机勃勃', vWrongs: ['荒漠戈壁无烟火', '冰封雪飘严寒', '漆黑寂静无声'], vExp: '莺啼绿红、烟雨楼台构成经典江南图。', exp: '既明丽又含朦胧诗意。' },
  { title: '王安石《书湖阴先生壁》', author: '王安石', hint: '茅檐长扫净无苔', parts: ['一水护田', '将绿绕，', '两山排闼', '送青来。'], vTitle: '修辞辨析', vPrompt: '“一水护田”“两山排闼”把山水写得像人一样，运用了？', vCorrect: '拟人（兼对偶）', vWrongs: ['反问', '设问', '夸张'], vExp: '仿佛流水护卫农田，青山推门送绿。', exp: '灵动精致的对仗佳句。' },
  { title: '韩翃《寒食》', author: '韩翃', hint: '春城无处不飞花', parts: ['日暮汉宫', '传蜡烛，', '轻烟散入', '五侯家。'], vTitle: '节日常识', vPrompt: '寒食节的传统习俗通常是？', vCorrect: '禁火吃冷食', vWrongs: ['划龙舟吃粽子', '赏满月吃月饼', '堆雪人放烟花'], vExp: '寒食节在清明前，传统禁烟火吃冷食。', exp: '借汉宫传烛暗示朝廷宠信权贵。' },
  { title: '《十五夜望月》', author: '王建', hint: '中庭地白树栖鸦', parts: ['今夜月明', '人尽望，', '不知秋思', '落谁家。'], vTitle: '传统节日', vPrompt: '诗题“十五夜”是指农历八月十五的什么节日？', vCorrect: '中秋节', vWrongs: ['重阳节', '端午节', '除夕'], vExp: '秋夜望月寄托思乡情思。', exp: '“落谁家”含蓄深情。' },
  { title: '李贺《马诗》', author: '李贺', hint: '大漠沙如雪', parts: ['何当金络', '脑，', '快走踏清', '秋。'], vTitle: '写作手法', vPrompt: '李贺借骏马渴望戴上金络脑驰骋，是运用了？', vCorrect: '托物言志', vWrongs: ['单纯记录动物园', '讽刺骑兵', '说明文下定义'], vExp: '表达诗人渴望建功立业、报效国家的志向。', exp: '短促刚健，豪情逼人。' },
  { title: '《迢迢牵牛星》', author: '古诗十九首', hint: '盈盈一水间', parts: ['盈盈一水', '间，', '脉脉不得', '语。'], vTitle: '叠词作用', vPrompt: '“盈盈一水间”的叠词“盈盈”描写了什么？', vCorrect: '银河之水清澈丰盈的样子', vWrongs: ['水干涸见底', '洪水滔天', '大笑的声音'], vExp: '叠词增加音韵美与画面感。', exp: '含蓄哀婉的牛郎织女传说诗。' },
  { title: '《长歌行》关联', author: '汉乐府', hint: '百川东到海', parts: ['少壮不', '努力，', '老大徒', '伤悲。'], vTitle: '劝学哲理', vPrompt: '这句汉乐府名言提醒我们？', vCorrect: '珍惜少年时光，发奋努力学习', vWrongs: ['长大后再学习也来得及', '只管玩耍不管明天', '河水会倒流回去'], vExp: '光阴一去不复返。', exp: '最经典的惜时勉学名句。' },
  { title: '苏轼《浣溪沙》', author: '苏轼', hint: '谁道人生无再少', parts: ['门前流水', '尚能西！', '休将白发', '唱黄鸡。'], vTitle: '人生态度', vPrompt: '苏轼这首词展现了怎样的人生态度？', vCorrect: '乐观豁达、老当益壮', vWrongs: ['消极悲观', '自怨自艾', '畏惧困难'], vExp: '虽鬓角花白仍保持昂扬斗志。', exp: '豁达豪放，极具感染力。' },
  { title: '叶绍翁《游园不值》', author: '叶绍翁', hint: '春色满园关不住', parts: ['春色满园', '关不住，', '一枝红杏', '出墙来。'], vTitle: '哲理引申', vPrompt: '如今常用“春色满园关不住”形容？', vCorrect: '生机勃勃的新事物是阻挡不住的', vWrongs: ['花园围墙修得太矮', '夏天太热花儿枯萎', '门锁坏了需要修理'], vExp: '充满生命力的春天无法被关住。', exp: '家喻户晓的千古名句。' },
];

function buildChineseFromSeeds(grade: GradeId, seeds: ChinesePoemSeed[]): QuestionItem[] {
  return seeds.map((s, idx) => {
    const cityId = ALL_CITIES[(idx + (grade === 'g4' ? 3 : grade === 'g5' ? 5 : grade === 'g6' ? 7 : 1)) % ALL_CITIES.length];
    const city = CITY_NAME[cityId];
    const asm = makeAssembleOptions(s.parts, idx + grade.charCodeAt(1), `${grade}cx${idx}`);
    const vOpt = makeChoiceOptions(
      s.vCorrect,
      s.vWrongs,
      ['📜', '🌸', '✨', '🎯'],
      idx + 1
    );
    return {
      id: `${grade}-chinese-x${idx + 1}`,
      grade,
      subject: 'chinese',
      cityId,
      interaction: 'assemble',
      sceneTitle: `${city}诗社·${s.title}`,
      heroId: 'gusu-poet',
      prompt: `在${city}诗社诵读${s.title}（${s.hint}……），请按正确顺序拼出名句！`,
      voiceText: `请按顺序拼出${s.title}中的经典名句。上句提示：${s.hint}。`,
      voiceLang: 'zh-CN',
      options: asm.options,
      correctOrder: asm.correctOrder,
      scaffold: {
        title: '婉儿的诗句音韵意象锦囊',
        steps: [
          `第一步：先回想${s.author}这首诗的画面与上句“${s.hint}”的衔接。`,
          '第二步：先找不带句末标点的前半句词块，再配对带逗号或句号的韵脚词块。',
          '第三步：拼好后轻声连读一遍，感受平仄韵律是否顺畅！',
        ],
        visualType: 'poem-scene',
        visualData: `上句提示：${s.hint} ➔ 依意象与标点顺序拼出下句`,
        voicePrompt: `跟着韵律读一读，带逗号的在中间，带句号或问号的放最后！`,
      },
      explanation: s.exp,
      variant: {
        id: `${grade}-chinese-x${idx + 1}-v`,
        grade,
        subject: 'chinese',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city}诗社·${s.vTitle}赏析`,
        heroId: 'gusu-poet',
        prompt: `【${s.title}赏析】${s.vPrompt}`,
        voiceText: `${s.title}赏析：${s.vPrompt}`,
        voiceLang: 'zh-CN',
        options: vOpt.options,
        correctAnswer: vOpt.correctAnswer,
        scaffold: {
          title: '婉儿的词句语境理解锦囊',
          steps: [
            `第一步：把选项放回${s.title}的完整语境里读一读。`,
            '第二步：注意古诗词里的古今异义与修辞手法。',
            '第三步：排除明显不符合诗意感情色彩的选项！',
          ],
          visualType: 'poem-scene',
          visualData: `回扣原诗：《${s.title}》语境代入法`,
          voicePrompt: `把选项的意思放回原诗里读一遍，看看哪一个最贴合画面与情感！`,
        },
        explanation: s.vExp,
      },
    };
  });
}

// ============================================================
// 3. 译林版小学英语扩容（每年级新增 13 道主关卡 + 13 道变式）
// ============================================================

interface EnglishSeed {
  scene: string;
  zh: string;
  parts: [string, string, string, string];
  vPrompt: string;
  vVoice: string;
  vCorrect: string;
  vWrongs: [string, string, string];
  grammarTip: string;
  exp: string;
}

const G3_ENGLISH_SEEDS: EnglishSeed[] = [
  { scene: '问候新同学', zh: '早上好，苏海。', parts: ['Good', 'morning,', 'Su', 'Hai.'], vPrompt: '下午遇到王兵，应该怎么礼貌问好？', vVoice: 'Good afternoon, Wang Bing.', vCorrect: 'Good afternoon, Wang Bing.', vWrongs: ['Goodbye, Wang Bing.', 'Thank you, Wang Bing.', 'No, I am not.'], grammarTip: '早上 Good morning，下午 Good afternoon。', exp: '译林三上 Unit 1 核心日常问候语。' },
  { scene: '介绍家人', zh: '这是我的妹妹。', parts: ['This', 'is', 'my', 'sister.'], vPrompt: '想把好朋友 Mike 介绍给爸爸，怎么说？', vVoice: 'This is my friend Mike.', vCorrect: 'This is my friend Mike.', vWrongs: ['What is your name?', 'Are you Mike?', 'It is a ruler.'], grammarTip: '介绍身边人用句型 This is ...', exp: '译林三上 Unit 3 介绍朋友与家人句型。' },
  { scene: '询问颜色', zh: '它是什么颜色？', parts: ['What', 'colour', 'is', 'it?'], vPrompt: '回答“它是橙色的”，哪一句正确？', vVoice: 'It is orange.', vCorrect: "It's orange.", vWrongs: ["Yes, it's a cap.", "It's nine.", "She's my mum."], grammarTip: '译林版采用英式拼写 colour。', exp: '询问物品颜色用 What colour is it?' },
  { scene: '图书馆规则', zh: '不要在图书馆里跑。', parts: ["Don't", 'run', 'in the', 'library.'], vPrompt: '在图书馆看到同学喝水，礼貌劝阻说？', vVoice: "Don't drink here.", vCorrect: "Don't drink here.", vWrongs: ['Drink some milk!', 'Yes, please.', 'Open the window.'], grammarTip: "Don't + 动词原形 构成否定祈使句。", exp: '译林三下 Unit 2 核心祈使句。' },
  { scene: '询问位置', zh: '我的橡皮在哪里？', parts: ['Where', 'is', 'my', 'rubber?'], vPrompt: '回答“它在课桌下面”，哪句正确？', vVoice: "It's under the desk.", vCorrect: "It's under the desk.", vWrongs: ["They're green.", "Yes, I do.", "I'm eight."], grammarTip: '单数物品提问 Where is，回答用 It is。', exp: '译林三下 Unit 4 方位介词 in/on/under/behind。' },
  { scene: '邀请吃点心', zh: '你想要一块蛋糕吗？', parts: ['Would', 'you like', 'a', 'cake?'], vPrompt: '婉拒别人递来的糖果，礼貌地说？', vVoice: 'No, thank you.', vCorrect: 'No, thank you.', vWrongs: ["No, I'm not.", "It's a sweet.", 'Close the door.'], grammarTip: '接受说 Yes, please.；婉拒说 No, thank you.', exp: '译林三上 Unit 7 客气招待交际语。' },
  { scene: '礼貌开关门', zh: '请关上窗户。', parts: ['Please', 'close', 'the', 'window.'], vPrompt: '天气很热，老师请你打开门，会怎么说？', vVoice: 'Please open the door.', vCorrect: 'Please open the door.', vWrongs: ['Please close the book.', "Don't stand up.", 'How old are you?'], grammarTip: 'open 打开，close 关上。', exp: '译林三下 Unit 1 课堂指令句型。' },
  { scene: '询问年龄', zh: '你几岁了？', parts: ['How', 'old', 'are', 'you?'], vPrompt: '你今年 9 岁了，应该怎么回答？', vVoice: "I'm nine.", vCorrect: "I'm nine.", vWrongs: ["It's nine o'clock.", "I'm fine.", 'Here you are.'], grammarTip: 'How old 问年龄，直接回答 I am + 数字。', exp: '译林三下 Unit 5 数字与年龄表达。' },
  { scene: '认读文具', zh: '那是一支铅笔吗？', parts: ['Is', 'that', 'a', 'pencil?'], vPrompt: '对“Is this your ruler?”作肯定回答？', vVoice: 'Yes, it is.', vCorrect: 'Yes, it is.', vWrongs: ['Yes, I am.', 'Yes, they are.', 'No, thank you.'], grammarTip: 'Is this/that...? 肯定回答用 Yes, it is.', exp: '译林三下 Unit 3 文具确认句型。' },
  { scene: '农场复数', zh: '那些是苹果吗？', parts: ['Are', 'those', 'big', 'apples?'], vPrompt: '回答“它们是奶牛”，哪句正确？', vVoice: "They're cows.", vCorrect: "They're cows.", vWrongs: ["It's a cow.", 'This is cows.', 'Yes, it is.'], grammarTip: '复数提问用 Are these/those，回答用 They are。', exp: '译林三下 Unit 7 On the farm 核心语法。' },
  { scene: '询问时间', zh: '现在几点了？', parts: ['What', 'time', 'is', 'it?'], vPrompt: '现在七点整，应该怎么回答？', vVoice: "It's seven o'clock.", vCorrect: "It's seven o'clock.", vWrongs: ["I'm seven.", "It's a clock.", 'Yes, it is.'], grammarTip: '整点时间用数字 + o’clock。', exp: '译林三下 Unit 6 What time is it?' },
  { scene: '生日祝福', zh: '祝你生日快乐！', parts: ['Happy', 'Birthday', 'to', 'you!'], vPrompt: '别人送你礼物祝你生日快乐，先回答？', vVoice: 'Thank you!', vCorrect: 'Thank you very much!', vWrongs: ['Happy Birthday!', 'Goodbye!', 'How old?'], grammarTip: '收到祝福和礼物先表达感谢 Thank you。', exp: '译林三上/三下礼貌交际用语。' },
  { scene: '认识双胞胎', zh: '她是我的姑妈。', parts: ['She', 'is', 'my', 'aunt.'], vPrompt: '指着照片上的男同学问他是谁？', vVoice: 'Who is he?', vCorrect: 'Who is he?', vWrongs: ['Who is she?', 'What is it?', 'Where is she?'], grammarTip: '男孩/男人用 he，女孩/女人用 she。', exp: '译林三下 Unit 8 We’re twins!' },
];

const G4_ENGLISH_SEEDS: EnglishSeed[] = [
  { scene: '喜欢学科', zh: '你喜欢什么学科？', parts: ['What', 'subjects do', 'you', 'like?'], vPrompt: '回答“我喜欢音乐和美术”，哪句正确？', vVoice: 'I like Music and Art.', vCorrect: 'I like Music and Art.', vWrongs: ['I like panda.', 'It is Monday.', 'No, I am not.'], grammarTip: 'What subjects do you like? 中 subjects 用复数。', exp: '译林四下 Unit 1 核心句型。' },
  { scene: '每周课表', zh: '我们有一节美术课。', parts: ['We', 'have an', 'Art', 'lesson.'], vPrompt: '表达“今天是星期三”，哪句正确？', vVoice: "It's Wednesday today.", vCorrect: "It's Wednesday today.", vWrongs: ['I have Wednesday.', 'It is red.', 'At seven.'], grammarTip: 'Art 以元音音素开头，前用不定冠词 an。', exp: '译林四下 Unit 2 After school。' },
  { scene: '日常作息', zh: '我七点吃早饭。', parts: ['I have', 'breakfast', 'at', 'seven.'], vPrompt: '询问“你通常什么时候睡觉？”', vVoice: 'When do you go to bed?', vCorrect: 'When do you go to bed?', vWrongs: ['Where do you sleep?', 'What colour is bed?', 'How many beds?'], grammarTip: '具体钟点前用时间介词 at。', exp: '译林四下 Unit 3 My day。' },
  { scene: '野餐画画', zh: '你能看见一只小船吗？', parts: ['Can', 'you see', 'a', 'boat?'], vPrompt: '回答“我能看见一些花”，哪句正确？', vVoice: 'I can see some flowers.', vCorrect: 'I can see some flowers.', vWrongs: ['I can sees flower.', 'Yes, it can.', 'No, thanks.'], grammarTip: '情态动词 can 后必须接动词原形。', exp: '译林四下 Unit 4 Drawing in the park。' },
  { scene: '四季活动', zh: '在夏天我们去游泳。', parts: ['In summer,', 'we', 'go', 'swimming.'], vPrompt: '“我们在秋天去爬山”，英文是？', vVoice: 'We go climbing in autumn.', vCorrect: 'We go climbing in autumn.', vWrongs: ['We go climb in winter.', 'It is cold in summer.', 'I have a scarf.'], grammarTip: '季节前用介词 in；go + doing 表去从事某活动。', exp: '译林四下 Unit 5 Seasons。' },
  { scene: '询问价格', zh: '这双袜子多少钱？', parts: ['How much', 'are', 'these', 'socks?'], vPrompt: '回答复数商品价格“它们十五元”？', vVoice: "They're fifteen yuan.", vCorrect: "They're fifteen yuan.", vWrongs: ["It's fifteen yuans.", 'Yes, they are.', 'I have fifteen.'], grammarTip: 'yuan 无复数 s；复数商品用 They are。', exp: '译林四上 Unit 7 How much?' },
  { scene: '小吃店点餐', zh: '我想要一些米饭。', parts: ["I'd", 'like', 'some', 'rice.'], vPrompt: '想问对方“你要一杯果汁吗？”', vVoice: 'Would you like a glass of juice?', vCorrect: 'Would you like a glass of juice?', vWrongs: ['Do you like run?', 'How old is juice?', 'It is a cup.'], grammarTip: "I'd like = I would like。", exp: '译林四上 Unit 6 At the snack bar。' },
  { scene: '衣物归属', zh: '这是谁的连衣裙？', parts: ['Whose', 'dress', 'is', 'this?'], vPrompt: '回答“它是我姐姐的”？', vVoice: "It's my sister's.", vCorrect: "It's my sister's.", vWrongs: ["It's my sister.", "They're my sister's.", 'Yes, it is.'], grammarTip: "表达某人的必须加所有格 's。", exp: '译林四下 Unit 6 Whose dress is this?' },
  { scene: '关心同伴', zh: '你怎么了？', parts: ['What is', 'the', 'matter', 'with you?'], vPrompt: '同伴说口渴了“I am thirsty”，你递给他？', vVoice: 'Here is some water for you.', vCorrect: 'Here is some water for you.', vWrongs: ['Here is a coat.', 'Go to bed.', 'Play football.'], grammarTip: '关心别人身体状态用 What is the matter?', exp: '译林四下 Unit 7 What’s the matter?' },
  { scene: '体育运动', zh: '你会打篮球吗？', parts: ['Can', 'you', 'play', 'basketball?'], vPrompt: '表达“我也不会滑冰”，哪句正确？', vVoice: "I can't skate either.", vCorrect: "I can't skate either.", vWrongs: ["I can't skate too.", 'I can skates.', 'Yes, I do.'], grammarTip: '否定句末尾“也”用 either，不用 too。', exp: '译林四上 Unit 4 I can play basketball。' },
  { scene: '数量提问', zh: '你有多少张贴纸？', parts: ['How many', 'stickers', 'do you', 'have?'], vPrompt: '“我有一些芒果”，哪句语法正确？', vVoice: 'I have some mangoes.', vCorrect: 'I have some mangoes.', vWrongs: ['I have any mango.', 'I has some mangoes.', 'I have a mangoes.'], grammarTip: '肯定句用 some；mango 复数加 -es。', exp: '译林四上 Unit 3 How many?' },
  { scene: '家居方位', zh: '我的帽子在卧室里。', parts: ['My cap', 'is in', 'the', 'bedroom.'], vPrompt: '问“我的鞋子在沙发下吗？”', vVoice: 'Are my shoes under the sofa?', vCorrect: 'Are my shoes under the sofa?', vWrongs: ['Is my shoes under the sofa?', 'Where are sofa?', 'It is in kitchen.'], grammarTip: 'shoes 为复数，be 动词用 Are。', exp: '译林四上 Unit 5 Our new home。' },
  { scene: '喜欢动物', zh: '你喜欢大象吗？', parts: ['Do', 'you', 'like', 'elephants?'], vPrompt: '对“Do you like dogs?”作否定回答？', vVoice: "No, I don't.", vCorrect: "No, I don't.", vWrongs: ["No, I'm not.", "No, it isn't.", "No, I can't."], grammarTip: 'Do you 提问用 do/don’t 回答。', exp: '译林四上 Unit 1 I like dogs。' },
];

const G5_ENGLISH_SEEDS: EnglishSeed[] = [
  { scene: '问路指路', zh: '我怎样去书店？', parts: ['How', 'do I', 'get to', 'the bookshop?'], vPrompt: '表达“在交通灯处右转”，正确说法是？', vVoice: 'Turn right at the traffic lights.', vCorrect: 'Turn right at the traffic lights.', vWrongs: ['Turn right on metro.', 'Get off right.', 'Go to right.'], grammarTip: '左转 turn left，右转 turn right。', exp: '译林五下 Unit 3 Asking the way。' },
  { scene: '就近原则', zh: '桌上有一些热汤。', parts: ['There', 'is some', 'hot', 'soup.'], vPrompt: '“教室里有三十张桌子”，哪句正确？', vVoice: 'There are thirty desks in the classroom.', vCorrect: 'There are thirty desks in the classroom.', vWrongs: ['There is thirty desks.', 'There have thirty desks.', 'Are there thirty desk?'], grammarTip: 'soup 不可数用 is；desks 复数用 are。', exp: '译林五上 Unit 1 Goldilocks and the three bears。' },
  { scene: '业余爱好', zh: '她喜欢弹钢琴。', parts: ['She', 'likes', 'playing', 'the piano.'], vPrompt: '“他们擅长踢足球”，正确表达是？', vVoice: 'They are good at playing football.', vCorrect: 'They are good at playing football.', vWrongs: ['They good at play football.', 'They are good at play football.', 'They likes football.'], grammarTip: 'be good at + 动词-ing；乐器前加 the。', exp: '译林五上 Unit 4 Hobbies。' },
  { scene: '父母职业', zh: '你的妈妈是做什么工作的？', parts: ['What', 'does', 'your mother', 'do?'], vPrompt: '回答“她是一名教师，她教英语”？', vVoice: 'She is a teacher. She teaches English.', vCorrect: 'She is a teacher. She teaches English.', vWrongs: ['She teach English.', 'She is teacher. She teachs.', 'He teaches English.'], grammarTip: 'teach 的第三人称单数是 teaches。', exp: '译林五上 Unit 5 What do they do?' },
  { scene: '动物特征', zh: '它有一条长尾巴。', parts: ['It', 'has', 'a long', 'tail.'], vPrompt: '“它们没有翅膀”，正确表达是？', vVoice: 'They have no wings.', vCorrect: 'They have no wings.', vWrongs: ['They has no wings.', 'It have no wings.', 'They no have wing.'], grammarTip: '第三人称单数用 has，复数用 have。', exp: '译林五上 Unit 3 Our animal friends。' },
  { scene: '看病就医', zh: '你应该多喝温水。', parts: ['You', 'should drink', 'some warm', 'water.'], vPrompt: '“她不应该吃太多糖果”，正确表达是？', vVoice: "She shouldn't eat too many sweets.", vCorrect: "She shouldn't eat too many sweets.", vWrongs: ["She shouldn't eating sweets.", "She shouldn't eat too much sweets.", 'She should eat more sweets.'], grammarTip: 'should / shouldn’t 后接动词原形；sweets 可数用 too many。', exp: '译林五下 Unit 4 Seeing the doctor。' },
  { scene: '帮助家务', zh: '我在打扫客厅。', parts: ['I am', 'cleaning', 'the living', 'room.'], vPrompt: '“看！苏海正在洗碗”，用现在进行时是？', vVoice: 'Look! Su Hai is washing the dishes.', vCorrect: 'Look! Su Hai is washing the dishes.', vWrongs: ['Look! Su Hai washes the dishes.', 'Su Hai is wash dishes.', 'Su Hai washing dishes.'], grammarTip: 'now / Look! 提示现在进行时 be + doing。', exp: '译林五下 Unit 5 Helping our parents。' },
  { scene: '中国节日', zh: '人们在中秋节吃月饼。', parts: ['People eat', 'moon cakes', 'at the Mid-Autumn', 'Festival.'], vPrompt: '春节人们通常会？', vVoice: 'People get together with their families and eat jiaozi.', vCorrect: 'Get together with families and eat jiaozi.', vWrongs: ['Watch dragon boat races.', 'Trick or treat.', 'Climb mountains for Chongyang.'], grammarTip: '传统节日名词前通常加定冠词 the。', exp: '译林五下 Unit 7 Chinese festivals。' },
  { scene: '居住地点', zh: '我住在阳光街。', parts: ['I', 'live on', 'Sun', 'Street.'], vPrompt: '问别人“你怎么来上学的？”', vVoice: 'How do you come to school?', vCorrect: 'How do you come to school?', vWrongs: ['Where do you come school?', 'What do you go school?', 'By bus do you come?'], grammarTip: '街道前常用介词 on，问交通方式用 How。', exp: '译林五下 Unit 2 How do you come to school?' },
  { scene: '周末活动', zh: '我经常在周六放风筝。', parts: ['I often', 'fly kites', 'on', 'Saturdays.'], vPrompt: '问“他经常去看祖父母吗？”', vVoice: 'Does he often visit his grandparents?', vCorrect: 'Does he often visit his grandparents?', vWrongs: ['Do he often visits his grandparents?', 'Does he often visits?', 'Is he often visit?'], grammarTip: 'Does 后面的实义动词还原为原形。', exp: '译林五上 Unit 7 At weekends。' },
  { scene: '灰姑娘故事', zh: '为什么你如此难过？', parts: ['Why', 'are', 'you so', 'sad?'], vPrompt: '回答“因为我不能去参加派对”？', vVoice: "Because I can't go to the party.", vCorrect: "Because I can't go to the party.", vWrongs: ["So I can't go.", 'Yes, I am.', 'On Sunday.'], grammarTip: 'Why 提问必须用 Because 回答原因。', exp: '译林五下 Unit 1 Cinderella。' },
  { scene: '厨房烹饪', zh: '汤的味道真好闻！', parts: ['The soup', 'smells', 'really', 'nice!'], vPrompt: '“这菜吃起来很美味”，感官动词是？', vVoice: 'It tastes yummy!', vCorrect: 'It tastes yummy!', vWrongs: ['It taste yummy.', 'It smells big.', 'They tastes yummy.'], grammarTip: '主语 It 是三单，smells / tastes 加 s。', exp: '译林五下 Unit 6 In the kitchen。' },
  { scene: '圣诞节', zh: '我们先买一棵圣诞树。', parts: ['First,', 'we buy', 'a Christmas', 'tree.'], vPrompt: '表达动作先后顺序的四个标志词是？', vVoice: 'First, Next, Then, Finally.', vCorrect: 'First, Next, Then, Finally.', vWrongs: ['Yes, No, Maybe, Never.', 'One, Two, Red, Blue.', 'Big, Small, Long, Short.'], grammarTip: '用顺序副词能让英语作文条理清晰。', exp: '译林五上 Unit 8 At Christmas。' },
];

const G6_ENGLISH_SEEDS: EnglishSeed[] = [
  { scene: '过去时叙事', zh: '昨天我去了长城。', parts: ['I went', 'to the', 'Great Wall', 'yesterday.'], vPrompt: 'buy 的一般过去式是哪一个？', vVoice: 'bought', vCorrect: 'bought', vWrongs: ['buyed', 'buys', 'buying'], grammarTip: '不规则动词过去式：go→went, buy→bought。', exp: '译林六上 Unit 3 Holiday fun。' },
  { scene: '保护地球', zh: '我们应该节约用水。', parts: ['We', 'should', 'save', 'water.'], vPrompt: '“不要砍伐太多树木”，哪句正确？', vVoice: "We shouldn't cut down too many trees.", vCorrect: "We shouldn't cut down too many trees.", vWrongs: ["We shouldn't cut down too much trees.", 'We should cutting trees.', 'We should waste water.'], grammarTip: 'trees 可数复数用 too many，不可数用 too much。', exp: '译林六上 Unit 7 Protect the Earth。' },
  { scene: '保持城市整洁', zh: '是什么使空气变脏？', parts: ['What makes', 'the air', 'dirty?', ''], vPrompt: '“汽车尾气使空气变脏”，正确表达？', vVoice: 'Smoke from cars makes the air dirty.', vCorrect: 'Smoke from cars makes the air dirty.', vWrongs: ['Smoke make air clean.', 'We throw rubbish in river.', 'Cars makes air dirty.'], grammarTip: '不可数名词 smoke 作主语，谓语用 makes。', exp: '译林六上 Unit 6 Keep our city clean。' },
  { scene: '道路安全', zh: '我们必须在人行道上等待。', parts: ['We must', 'wait on', 'the', 'pavement.'], vPrompt: '“我们在马路上禁止踢球”，哪句正确？', vVoice: "We mustn't play football on the road.", vCorrect: "We mustn't play football on the road.", vWrongs: ['We must playing on road.', "We mustn't look at lights.", 'We can run on road.'], grammarTip: "must/mustn't 后接动词原形。", exp: '译林六下 Unit 4 Road safety。' },
  { scene: '将来计划', zh: '我打算参观苏州园林。', parts: ['I am', 'going to', 'visit', 'Suzhou gardens.'], vPrompt: '“下周你将去哪里？”哪句正确？', vVoice: 'Where will you go next week?', vCorrect: 'Where will you go next week?', vWrongs: ['Where will you goes next week?', 'Where did you go next week?', 'Where are you go tomorrow?'], grammarTip: 'will 后一律接动词原形。', exp: '译林六下 Unit 7 Summer holiday plans。' },
  { scene: '好习惯', zh: '他总是按时完成作业。', parts: ['He always', 'finishes his', 'homework', 'on time.'], vPrompt: '形容“跑得很快”应用副词？', vVoice: 'He runs very fast.', vCorrect: 'fast', vWrongs: ['fastly', 'slow', 'good'], grammarTip: 'fast 既是形容词也是副词，没有 fastly。', exp: '译林六下 Unit 2 Good habits。' },
  { scene: '健康饮食', zh: '她只喝一点点水。', parts: ['She only', 'drinks a', 'little', 'water.'], vPrompt: '“冰箱里有几个鸡蛋”，正确量词短语是？', vVoice: 'There are a few eggs in the fridge.', vCorrect: 'a few eggs', vWrongs: ['a little eggs', 'much eggs', 'a few water'], grammarTip: 'a few + 可数复数；a little + 不可数名词。', exp: '译林六下 Unit 3 A healthy diet。' },
  { scene: '公共标志', zh: '这个标志意思是请勿停车。', parts: ['This sign', 'means', '"No', 'parking".'], vPrompt: '看到“No littering”标志表示？', vVoice: 'You cannot throw rubbish here.', vCorrect: '不要乱扔垃圾', vWrongs: ['可以大声喧哗', '禁止拍照', '小心地滑'], grammarTip: 'mean 的三单形式 means；litter 乱扔垃圾。', exp: '译林六上 Unit 5 Signs。' },
  { scene: '过去与现在', zh: '六年前他不会骑车。', parts: ['He could', 'not ride a', 'bike six', 'years ago.'], vPrompt: 'can 的过去式是哪一个？', vVoice: 'could', vCorrect: 'could', vWrongs: ['caned', 'will', 'does'], grammarTip: 'can → could，后接动词原形。', exp: '译林六上 Unit 4 Then and now。' },
  { scene: '我的梦想', zh: '我想成为一名科学家。', parts: ['I want', 'to be', 'a great', 'scientist.'], vPrompt: '“音乐使人们快乐”，英文是？', vVoice: 'Music makes people happy.', vCorrect: 'Music makes people happy.', vWrongs: ['Music make people happily.', 'Music makes happy people.', 'I want be a doctor.'], grammarTip: 'want to be + 职业；make sb. + 形容词。', exp: '译林六下 Unit 8 Our dreams。' },
  { scene: '狮子和老鼠', zh: '老鼠轻轻地笑了起来。', parts: ['The mouse', 'laughed', 'quietly.', ''], vPrompt: '把形容词 happy 改成副词形式？', vVoice: 'happily', vCorrect: 'happily', vWrongs: ['happyly', 'happier', 'happly'], grammarTip: '辅音+y 结尾的形容词变副词，改 y 为 i 加 -ly。', exp: '译林六下 Unit 1 The lion and the mouse。' },
  { scene: '聚会准备', zh: '下周日是一个儿童节派对。', parts: ['We will', 'have a', 'party this', 'Sunday.'], vPrompt: '“你打算带些零食吗？”', vVoice: 'Are you going to bring some snacks?', vCorrect: 'Are you going to bring some snacks?', vWrongs: ['Is you going to bring snacks?', 'Do you going to bring?', 'Will you bringing snacks?'], grammarTip: 'Are you going to + 动词原形...?。', exp: '译林六下 Unit 5 A party。' },
  { scene: '澳大利亚文化', zh: '袋鼠是澳大利亚的动物。', parts: ['Kangaroos live', 'in', 'Australia.', ''], vPrompt: '下列哪项是澳大利亚著名的动物？', vVoice: 'Kangaroo and koala.', vCorrect: 'Kangaroo and koala', vWrongs: ['Panda and tiger', 'Polar bear and penguin', 'Giraffe and zebra'], grammarTip: 'Unit 6 An interesting country 文化拓展。', exp: '译林六下 Unit 6 国际视野积累。' },
];

function buildEnglishFromSeeds(grade: GradeId, seeds: EnglishSeed[]): QuestionItem[] {
  return seeds.map((s, idx) => {
    const cityId = ALL_CITIES[(idx + (grade === 'g4' ? 4 : grade === 'g5' ? 6 : grade === 'g6' ? 8 : 2)) % ALL_CITIES.length];
    const city = CITY_NAME[cityId];
    const cleanParts = s.parts.filter(Boolean);
    const hasFour = cleanParts.length === 4;
    const vOpt = makeChoiceOptions(
      s.vCorrect,
      s.vWrongs,
      ['🔤', '💬', '🎧', '✨'],
      idx + 1,
      [s.vCorrect, s.vWrongs[0], s.vWrongs[1], s.vWrongs[2]]
    );

    const mainAsChoice = !hasFour;
    const mainAsm = hasFour
      ? makeAssembleOptions(s.parts, idx + grade.charCodeAt(1), `${grade}ex${idx}`, true)
      : null;
    const mainFallback = makeChoiceOptions(
      cleanParts.join(' '),
      [
        [cleanParts[1], cleanParts[0], cleanParts[2]].filter(Boolean).join(' '),
        [cleanParts[2], cleanParts[0], cleanParts[1]].filter(Boolean).join(' '),
        `Not ${cleanParts.join(' ')}`,
      ],
      ['💬', '🌍', '📘', '✨'],
      idx
    );

    return {
      id: `${grade}-english-x${idx + 1}`,
      grade,
      subject: 'english',
      cityId,
      interaction: mainAsChoice ? 'choice' : 'assemble',
      sceneTitle: `${city}英语角·${s.scene}`,
      heroId: 'jianghai-scholar',
      prompt: `译林情景拼句：请用英语表达“${s.zh}”`,
      voiceText: cleanParts.join(' '),
      voiceLang: 'en-US',
      options: mainAsChoice ? mainFallback.options : mainAsm!.options,
      ...(mainAsChoice
        ? { correctAnswer: mainFallback.correctAnswer }
        : { correctOrder: mainAsm!.correctOrder }),
      scaffold: {
        title: '阿泽的译林语法结构锦囊',
        steps: [
          `第一步：先找句子主语或大写开头的词放在第一位。`,
          `第二步：${s.grammarTip}`,
          '第三步：带句号或问号的词块一定排在句末！',
        ],
        visualType: 'phonics',
        visualData: s.grammarTip,
        voicePrompt: s.grammarTip,
      },
      explanation: s.exp,
      variant: {
        id: `${grade}-english-x${idx + 1}-v`,
        grade,
        subject: 'english',
        cityId,
        interaction: 'choice',
        sceneTitle: `${city}英语角·交际变式`,
        heroId: 'jianghai-scholar',
        prompt: s.vPrompt,
        voiceText: s.vVoice,
        voiceLang: 'en-US',
        options: vOpt.options,
        correctAnswer: vOpt.correctAnswer,
        scaffold: {
          title: '阿泽的语法避坑锦囊',
          steps: [
            '第一步：先看人称、单复数和时态标志词。',
            `第二步：牢记核心规则：${s.grammarTip}`,
            '第三步：点击右侧小喇叭听一听每个选项读起来是否自然！',
          ],
          visualType: 'phonics',
          visualData: s.grammarTip,
          voicePrompt: s.grammarTip,
        },
        explanation: s.exp,
      },
    };
  });
}

// ============================================================
// 4. 江苏十三城人文非遗 + 苏教版科学扩容（每年级新增 13 道主关卡 + 13 道变式）
// ============================================================

const JIANGSU_SCIENCE_BANK: {
  grade: GradeId;
  cityId: JiangsuCityId;
  title: string;
  q: string;
  a: string;
  w: [string, string, string];
  vq: string;
  va: string;
  vw: [string, string, string];
  tip: string;
  exp: string;
}[] = [
  // G3 (13 items)
  { grade: 'g3', cityId: 'nanjing', title: '南京云锦与丝织', q: '人类非遗南京云锦被誉为？', a: '寸锦寸金', w: ['铁打铜铸', '水中仙子', '石上雕刻'], vq: '云锦织造需要上下二人默契配合的是哪种传统器械？', va: '大花楼木织机', vw: ['蒸汽火车头', '大型拖拉机', '电子烤箱'], tip: '南京云锦用金银线织造，极其珍贵。', exp: '南京云锦代表中国古代丝织工艺巅峰。' },
  { grade: 'g3', cityId: 'wuxi', title: '太湖与水的性质', q: '清澈的太湖水具有什么基本物理性质？', a: '没有固定形状，会流动且占据空间', w: ['坚硬有固定形状', '自己能发出强光', '永远不会蒸发'], vq: '水从湖里装进圆瓶子和方碗里，说明液体？', va: '形状随容器改变，但体积不变', vw: ['体积会变大十倍', '变成固体石头', '重量会消失'], tip: '水是液体，会流动、无固定形状。', exp: '苏教版三上《水》核心性质。' },
  { grade: 'g3', cityId: 'xuzhou', title: '汉代陶俑与土壤', q: '以下哪种土壤保水保肥能力最均衡、最适合种庄稼？', a: '壤土', w: ['纯沙砾', '干石块', '玻璃珠'], vq: '土壤中腐烂的落叶和动物残体会形成？', va: '腐殖质（使土壤肥沃）', vw: ['纯铁矿石', '塑料颗粒', '食盐晶体'], tip: '壤土兼顾透气与保水，肥力好。', exp: '苏教版三上《土壤》重点。' },
  { grade: 'g3', cityId: 'changzhou', title: '常州恐龙化石', q: '科学家研究远古恐龙的主要直接证据是？', a: '恐龙化石', w: ['童话故事书', '电视动画片', '手绘海报'], vq: '常州别称“龙城”，以下哪项是常州著名非遗？', va: '常州梳篦', vw: ['唐三彩', '兵马俑', '川剧变脸'], tip: '化石记录了古生物的形态与生活年代。', exp: '中华恐龙园是常州标志性科普文旅地标。' },
  { grade: 'g3', cityId: 'suzhou', title: '苏州园林与花窗', q: '苏州古典园林漏窗常运用哪种几何对称美？', a: '轴对称图形', w: ['完全无规则乱画', '只用三角形', '没有边框'], vq: '被列入世界文化遗产的苏州名园代表是？', va: '拙政园与留园', vw: ['云龙湖', '花果山', '溱潼湿地'], tip: '园林花窗常上下左右对称，精致雅观。', exp: '苏教科学数学与苏州非遗之美融合。' },
  { grade: 'g3', cityId: 'nantong', title: '南通空气实验', q: '证明空气有质量，最适合使用的实验工具是？', a: '简易天平（平衡尺）', w: ['放大镜', '手电筒', '秒表'], vq: '给气球打满气后，气球会鼓起来说明？', va: '空气占据空间', vw: ['空气能变成石头', '气球自己长肉了', '水钻进了气球'], tip: '天平倾斜可直观说明空气虽轻却有质量。', exp: '苏教版三上《认识空气》。' },
  { grade: 'g3', cityId: 'lianyungang', title: '花果山峰顶海拔', q: '江苏省最高峰花果山玉女峰位于哪座城市？', a: '连云港', w: ['宿迁', '泰州', '镇江'], vq: '我们测量气温应该使用的仪器是？', va: '气温计（温度计）', vw: ['直尺', '量筒', '磁铁'], tip: '玉女峰海拔约 624.4 米，是江苏第一高峰。', exp: '读气温计时视线要与液柱顶端齐平。' },
  { grade: 'g3', cityId: 'huaian', title: '植物器官分工', q: '淮安水田里的水稻，主要负责吸收水分和无机盐的器官是？', a: '根', w: ['花', '果实', '种子'], vq: '植物叶片进行光合作用制造养料需要？', va: '阳光、水和二氧化碳', vw: ['纯塑料', '食盐和沙子', '冰雪和钢铁'], tip: '根吸水固土，茎运输，叶制造养分。', exp: '苏教版三下《植物的一生》。' },
  { grade: 'g3', cityId: 'yancheng', title: '声音的音调高低', q: '弹拨古筝时，较细较紧的琴弦比粗松的琴弦发声？', a: '音调更高（声音更清脆）', w: ['音调更低沉', '完全不发声', '变成打雷声'], vq: '我们听到声音时，空气振动首先传进耳朵的哪个结构？', va: '耳廓收集后传至鼓膜', vw: ['眉毛', '头发', '鼻孔'], tip: '振动越快音调越高，振动幅度越大音量越强。', exp: '苏教版三下《声音的奥秘》。' },
  { grade: 'g3', cityId: 'yangzhou', title: '扬州雕版印刷', q: '扬州哪项传统技艺被列入人类非物质文化遗产代表作？', a: '雕版印刷技艺', w: ['火箭发射', '汽车焊接', '电脑编程'], vq: '下列哪种材料最适合作为制作古籍书页的原料？', va: '天然纤维宣纸（吸墨透气）', vw: ['铁皮', '玻璃片', '橡皮泥'], tip: '扬州是中国雕版印刷发源地之一。', exp: '传统纸张属于天然材料。' },
  { grade: 'g3', cityId: 'zhenjiang', title: '江河交汇与风向', q: '风吹来时红旗向南飘动，说明此时刮的是什么风？', a: '北风', w: ['南风', '东风', '西风'], vq: '测量风向的仪器叫？', va: '风向标', vw: ['雨量器', '温度计', '天平'], tip: '风从北方吹来叫北风，红旗会飘向南方。', exp: '苏教版三下《观测天气》。' },
  { grade: 'g3', cityId: 'taizhou', title: '泰州湿地与种子传播', q: '湿地旁蒲公英的种子靠什么传播到远方？', a: '风力', w: ['自己步行', '火车运输', '电磁铁吸走'], vq: '带倒刺的苍耳果实主要依靠什么传播？', va: '粘在动物皮毛上', vw: ['沉入河底', '在冰上滑行', '雷电劈飞'], tip: '蒲公英轻柔带绒毛，借助风力飞翔。', exp: '植物进化出多样的传播策略。' },
  { grade: 'g3', cityId: 'suqian', title: '宿迁气候与物候', q: '在天气预报中，符号一朵乌云下面有雨滴表示？', a: '下雨（雨天）', w: ['晴空万里', '大雪纷飞', '沙尘暴'], vq: '雨量器测得的降雨量通常用什么单位表示？', va: '毫米', vw: ['千克', '摄氏度', '小时'], tip: '天气要素包括气温、云量、降水、风向风力。', exp: '宿迁两湖两河水汽充沛，四季分明。' },
];

function buildJiangsuForGrade(grade: GradeId): QuestionItem[] {
  if (grade === 'g3') {
    return JIANGSU_SCIENCE_BANK.map((b, idx) => ({
      id: `g3-jiangsu-x${idx + 1}`,
      grade: 'g3',
      subject: 'jiangsu',
      cityId: b.cityId,
      interaction: 'choice',
      sceneTitle: `${CITY_NAME[b.cityId]}·${b.title}`,
      heroId: 'jianghai-scholar',
      prompt: b.q,
      voiceText: b.q,
      voiceLang: 'zh-CN',
      ...makeChoiceOptions(b.a, b.w, ['🏮', '🔬', '🌿', '✨'], idx),
      scaffold: {
        title: '阿泽的江苏科考小锦囊',
        steps: ['第一步：回忆江苏各地风物与课堂科学实验现象。', `第二步：关键线索：${b.tip}`, '第三步：排除明显违背常识的干扰项。'],
        visualType: 'poem-scene',
        visualData: b.tip,
        voicePrompt: b.tip,
      },
      explanation: b.exp,
      variant: {
        id: `g3-jiangsu-x${idx + 1}-v`,
        grade: 'g3',
        subject: 'jiangsu',
        cityId: b.cityId,
        interaction: 'choice',
        sceneTitle: `${CITY_NAME[b.cityId]}·拓展科考`,
        heroId: 'jianghai-scholar',
        prompt: b.vq,
        voiceText: b.vq,
        voiceLang: 'zh-CN',
        ...makeChoiceOptions(b.va, b.vw, ['✨', '🧪', '🗺️', '🎯'], idx + 1),
        scaffold: {
          title: '阿泽的实验推理锦囊',
          steps: ['第一步：结合日常生活观察去判断。', `第二步：提示：${b.tip}`, '第三步：选出最符合科学规律的一项。'],
          visualType: 'poem-scene',
          visualData: b.tip,
          voicePrompt: b.tip,
        },
        explanation: b.exp,
      },
    }));
  }

  // Grade-specific Jiangsu heritage + Sujiao science banks for g4/g5/g6
  const topicSets: Record<'g4' | 'g5' | 'g6', { title: string; q: string; a: string; w: [string, string, string]; tip?: string; vq: string; va: string; vw: [string, string, string] }[]> = {
    g4: [
      { title: '电路闭合回路', q: '用电池、导线和小灯泡连接时，要让小灯泡亮起来必须形成？', a: '闭合回路', w: ['断开的缝隙', '把塑料垫在接触点', '把导线全剪断'], tip: '电流从正极出发经用电器回到负极。', vq: '开关在电路中的作用是？', va: '控制电路的通与断', vw: ['产生电流', '变成电池', '让电线变粗'] },
      { title: '力的单位牛顿', q: '苏教版四年级科学中，力（如重力、拉力）的国际单位是？', a: '牛顿（N）', w: ['摄氏度', '毫升', '厘米'], tip: '测量力的工具是弹簧测力计。', vq: '测量拉力大小常用的工具是？', va: '弹簧测力计', vw: ['温度计', '量筒', '指南针'] },
      { title: '摩擦力利弊', q: '冬天路面结冰很滑，给轮胎绑防滑链是为了？', a: '增大摩擦力', w: ['减小摩擦力', '让车子飞起来', '降低轮胎温度'], vq: '给生锈的自行车链条涂润滑油是为了？', va: '减小摩擦力，骑行更省力', vw: ['增大摩擦', '让链条生锈', '增加重量'] },
      { title: '水的沸腾温度', q: '在标准大气压下，水开始剧烈沸腾的温度大约是？', a: '100℃', w: ['0℃', '37℃', '50℃'], vq: '在标准大气压下，水结成冰的温度是？', va: '0℃', vw: ['100℃', '25℃', '60℃'] },
      { title: '岩石与矿物', q: '以下哪项是组成地壳岩石的天然矿物？', a: '石英与云母', w: ['塑料片', '合成橡胶', '玻璃瓶'], vq: '鉴别矿物软硬可以用什么简易方法？', va: '相互刻画比较划痕', vw: ['闻一闻气味', '扔进水里看漂浮', '放在太阳下晒'] },
      { title: '鸟类共同特征', q: '盐城湿地的丹顶鹤属于鸟类，鸟类最核心的共同特征是？', a: '体表覆盖羽毛、有喙无齿、卵生', w: ['体表长满鳞片用鳃呼吸', '用乳汁直接哺育幼儿', '没有脊柱'], vq: '下列哪种动物也属于鸟类？', va: '企鹅与家燕', vw: ['蝙蝠', '鲸鱼', '青蛙'] },
      { title: '鱼类呼吸器官', q: '太湖银鱼在水里自由呼吸靠的是？', a: '鳃', w: ['肺', '羽毛', '叶片'], vq: '鲸鱼虽然生活在大海里，但它属于？', va: '哺乳动物', vw: ['鱼类', '两栖类', '昆虫'] },
      { title: '昆虫身体结构', q: '昆虫的身体通常分头、胸、腹三部分，且胸部有几对足？', a: '3 对（共 6 条腿）', w: ['4 对', '2 对', '10 对'], vq: '以下哪种小动物属于昆虫？', va: '蜻蜓与蚂蚁', vw: ['蜘蛛（8条腿）', '蜈蚣', '蚯蚓'] },
      { title: '影子长短变化', q: '阳光下旗杆的影子在一天中最短的时刻是？', a: '正午（中午12点左右）', w: ['清晨日出时', '傍晚日落时', '午夜零点'], vq: '日晷是古人利用什么原理计时的？', va: '太阳下物体影子的方向和长短变化', vw: ['水结冰体积变大', '磁铁吸引铁钉', '声音传播'] },
      { title: '月相周期', q: '农历每月的满月（圆月）通常出现在？', a: '农历十五或十六', w: ['农历初一', '农历初三', '农历三十'], vq: '农历初一几乎看不见月亮，这一月相叫？', va: '新月（朔月）', vw: ['满月', '上弦月', '下弦月'] },
      { title: '声音高低对比', q: '同样材质的水杯装水越多，用筷子敲击杯壁时发出的音调？', a: '越低', w: ['越高', '完全相同', '变成无声'], vq: '对着瓶口吹气时，水越少空气柱越长，音调？', va: '越低', vw: ['越高', '消失', '变咸'] },
      { title: '太阳与地球关系', q: '能够自己发光发热、为地球提供光和热的天体是？', a: '太阳（恒星）', w: ['月球', '木星', '地球'], vq: '月球本身会不会自己发光？', va: '不会，它反射太阳光', vw: ['会发出绿光', '会发出火焰', '自己发热发光'] },
      { title: '江苏地理之最', q: '江苏省境内最大的淡水湖是？', a: '太湖', w: ['洪泽湖', '骆马湖', '玄武湖'], vq: '下列哪座湖泊地跨淮安与宿迁两市？', va: '洪泽湖', vw: ['玄武湖', '瘦西湖', '云龙湖'] },
    ],
    g5: [
      { title: '光的直线传播', q: '在同种均匀介质中，光是沿什么路线传播的？', a: '直线', w: ['波浪折线', '随意拐弯', '圆圈'], vq: '下列哪种自然现象主要是由光沿直线传播引起的？', va: '日食、月食与影子', vw: ['彩虹色散', '铁钉生锈', '声音回声'] },
      { title: '平面镜成像', q: '照平面镜时，镜中的像与实际物体相比？', a: '大小相等，左右相反', w: ['像比人高一倍', '像上下颠倒', '像变成黑白色'], vq: '潜望镜内部至少装有几面倾斜 45° 的平面镜？', va: '2 面', vw: ['1 面', '6 面', '10 面'] },
      { title: '三棱镜色散', q: '牛顿用三棱镜把一束太阳白光分解成了？', a: '红橙黄绿蓝靛紫七色光', w: ['只有黑色', '只有红绿两色', '变成纯净水'], vq: '光的三原色是哪三种色光？', va: '红、绿、蓝', vw: ['红、黄、黑', '白、灰、粉', '紫、棕、金'] },
      { title: '热的传递', q: '暖气片装在房间下方，空气变暖上升带动冷空气下沉，这主要是？', a: '热对流', w: ['热辐射', '光的折射', '磁感应'], vq: '太阳光把热量穿过真空宇宙传到地球属于？', va: '热辐射', vw: ['热传导', '热对流', '静电'] },
      { title: '大脑与神经', q: '人体的“总指挥部”，负责思考、记忆和指挥运动的是？', a: '大脑', w: ['胃', '皮肤', '指甲'], vq: '脊髓主要承担人体的什么功能？', va: '传递神经信号并完成简单反射', vw: ['消化米饭', '过滤血液', '存储空气'] },
      { title: '斜面的省力作用', q: '推重物上卡车时搭一块木板形成斜面，斜面越平缓（坡度越小）？', a: '越省力，但费距离', w: ['越费力', '既省力又省距离', '没有任何作用'], vq: '盘山公路修成弯弯曲曲的“之”字形利用了什么？', va: '斜面省力原理', vw: ['磁铁原理', '小孔成像', '热胀冷缩'] },
      { title: '轮轴简单机械', q: '汽车方向盘、水龙头阀门、螺丝刀都属于哪类简单机械？', a: '轮轴', w: ['动滑轮', '磁力器', '杠杆尺'], vq: '拧螺丝时握住粗手柄的螺丝刀比细杆更？', va: '省力（轮半径越大越省力）', vw: ['费力', '难看', '易断'] },
      { title: '地壳与岩石分类', q: '由岩浆冷却凝固形成的岩石叫？', a: '岩浆岩（如花岗岩、玄武岩）', w: ['沉积岩', '塑料岩', '水泥块'], vq: '常见含有古生物化石的岩石通常是？', va: '沉积岩', vw: ['花岗岩', '大理石', '钢铁'] },
      { title: '水循环动力', q: '地球上江河湖海的水循环永不停止，最主要的能量来源是？', a: '太阳辐射', w: ['汽车发动机', '手电筒', '空调外机'], vq: '云是由高空中无数极小的什么组成的？', va: '小水滴和小冰晶', vw: ['白棉花', '面粉颗粒', '白烟'] },
      { title: '电磁铁性质', q: '增加电磁铁线圈的匝数，电磁铁的磁力会？', a: '增强', w: ['减弱', '完全消失', '变成木头'], vq: '电磁铁与普通永久磁铁最大的不同是？', va: '通电有磁性，断电磁性消失', vw: ['电磁铁不能吸铁', '普通磁铁能放电', '没有南北极'] },
      { title: '人类保护生态', q: '保护江苏长江江豚最根本的措施是？', a: '保护长江水域生态环境、禁渔治污', w: ['全部抓进小鱼缸', '向江里排放废水', '噪音驱赶'], vq: '大运河江苏段申遗成功后，沿线更注重？', va: '生态修复与文化遗产协同保护', vw: ['填平河道建停车场', '拆除古桥', '随意倾倒垃圾'] },
      { title: '透镜光学基础', q: '放大镜中间厚、边缘薄，它属于哪一种透镜？', a: '凸透镜（有聚光和放大作用）', w: ['凹透镜', '平面镜', '毛玻璃'], vq: '近视眼镜的镜片通常属于？', va: '凹透镜', vw: ['凸透镜', '三棱镜', '平面镜'] },
      { title: '微生物发酵初识', q: '蒸馒头时加入能让面团松软多孔的有益微生物是？', a: '酵母菌', w: ['蚊子', '霉菌毒素', '蛔虫'], vq: '牛奶发酵变酸奶主要依靠哪种有益菌？', va: '乳酸菌', vw: ['苍蝇', '病毒', '草履虫'] },
    ],
    g6: [
      { title: '物理与化学变化', q: '下列现象中，属于产生了新物质的变化（化学变化）的是？', a: '蜡烛燃烧与铁钉生锈', w: ['把易拉罐压扁', '冰块融化成水', '折纸飞机'], vq: '切开的苹果放久了变褐色，这属于？', va: '产生新物质的化学变化', vw: ['没有新物质产生的形状变化', '光学幻觉', '静电吸附'] },
      { title: '二氧化碳性质', q: '苏教版六上实验：小苏打与白醋混合产生的气体是？', a: '二氧化碳（不支持燃烧）', w: ['氧气', '氢气', '水蒸气'], vq: '向燃烧的蜡烛倾倒二氧化碳，蜡烛会？', va: '熄灭（CO₂比空气重且不支持燃烧）', vw: ['越烧越旺', '变成烟花', '飞起来'] },
      { title: '能量转化形式', q: '盐城海上风力发电机把什么能量转化成了电能？', a: '风能（动能）转化为电能', w: ['化学能变声能', '光能变重力', '核能变水能'], vq: '电风扇通电转动主要把电能转化为？', va: '动能（机械能）', vw: ['化学能', '光能', '热能为主'] },
      { title: '太阳系八大行星', q: '太阳系八大行星中，距离太阳最近的行星是？', a: '水星', w: ['地球', '木星', '海王星'], vq: '太阳系中体积最大的行星是？', va: '木星', vw: ['水星', '火星', '金星'] },
      { title: '生物遗传与变异', q: '“种瓜得瓜，种豆得豆”形象说明了生物的？', a: '遗传现象', w: ['变异现象', '蒸发', '对流'], vq: '“一母生九子，连母十个样”说明了生物的？', va: '变异现象', vw: ['遗传现象', '凝固', '折射'] },
      { title: '自然选择学说', q: '长颈鹿脖子越长越容易吃到高处树叶存活下来，这一理论的提出者是？', a: '达尔文（自然选择学说）', w: ['牛顿', '爱迪生', '瓦特'], vq: '现代遗传学之父、做豌豆杂交实验的是？', va: '孟德尔', vw: ['哥白尼', '伽利略', '法拉第'] },
      { title: '细胞基本结构', q: '构成大多数生物体生命活动的基本单位是？', a: '细胞', w: ['分子', '岩石', '水滴'], vq: '植物细胞比动物细胞通常多出的结构是？', va: '细胞壁与叶绿体等', vw: ['肌肉与骨骼', '血管', '牙齿'] },
      { title: '新能源与双碳', q: '以下哪一组全部属于可再生的清洁新能源？', a: '风能、太阳能、潮汐能', w: ['煤炭、石油、天然气', '柴油、汽油、焦炭', '木柴、煤炭、塑料'], vq: '我国提倡“低碳生活”，日常最可行的做法是？', va: '随手关灯、绿色出行、垃圾分类', vw: ['夏天空调开16℃开窗', '大量使用一次性塑料袋', '常开水龙头'] },
      { title: '生态平衡保护', q: '如果草原上的狼被全部捕杀，短期内野兔数量暴增会导致？', a: '草场退化，最终兔群也因缺食骤减', w: ['草永远长不完', '生态系统更稳定', '狼自己变成兔子'], vq: '食物网中多种生物相互关联，说明自然界需要？', va: '保护生物多样性与生态平衡', vw: ['只留下一种植物', '消灭所有肉食动物', '把湿地全填成水泥地'] },
      { title: '杠杆三类应用', q: '理发剪刀、船桨、筷子、镊子都属于哪种杠杆？', a: '费力杠杆（但省距离或使用灵巧）', w: ['省力杠杆', '等臂杠杆', '动滑轮'], vq: '开瓶器、核桃夹、指甲剪都属于？', va: '省力杠杆', vw: ['费力杠杆', '斜面', '定滑轮'] },
      { title: '仿生学智慧', q: '科学家根据苍耳倒钩发明了？', a: '尼龙搭扣（魔术贴）', w: ['潜水艇', '电灯泡', '计算机'], vq: '雷达利用超声波/无线电波回波探测，灵感来自？', va: '蝙蝠回声定位', vw: ['蝴蝶翅膀', '青蛙跳跃', '乌龟硬壳'] },
      { title: '月球环形山', q: '月球表面布满大小不一的环形山，主要成因被公认为？', a: '天体陨石撞击', w: ['海浪冲刷', '树木倒塌', '人类修建公园'], vq: '在月球上航天员之间无法直接开口交谈，因为？', va: '月球表面是真空，真空不能传声', vw: ['氧气太多', '风声太大', '头盔太重'] },
      { title: '江苏科创力量', q: '常驻江苏无锡研发、下潜深度突破万米的载人潜水器叫？', a: '“奋斗者”号', w: ['“嫦娥”号', '“天问”号', '“复兴”号'], vq: '人类历史上最早提出“日心说”的波兰天文学家是？', va: '哥白尼', vw: ['牛顿', '爱因斯坦', '达芬奇'] },
    ],
  };

  const bank = topicSets[grade as 'g4' | 'g5' | 'g6'];
  return bank.map((b, idx) => {
    const cityId = ALL_CITIES[(idx + (grade === 'g5' ? 2 : grade === 'g6' ? 5 : 0)) % ALL_CITIES.length];
    const tipText = b.tip ?? `结合「${b.title}」的核心科学概念与生活经验进行推理判断。`;
    return {
      id: `${grade}-jiangsu-x${idx + 1}`,
      grade,
      subject: 'jiangsu',
      cityId,
      interaction: 'choice',
      sceneTitle: `${CITY_NAME[cityId]}·${b.title}`,
      heroId: 'jianghai-scholar',
      prompt: b.q,
      voiceText: b.q,
      voiceLang: 'zh-CN',
      ...makeChoiceOptions(b.a, b.w, ['🔬', '🏮', '🌍', '✨'], idx),
      scaffold: {
        title: '阿泽的苏教科学探究锦囊',
        steps: [
          '第一步：先回忆课本里的对比实验现象和江苏地理常识。',
          `第二步：核心线索：${tipText}`,
          '第三步：逐个排查干扰项，选出最严谨的科学结论！',
        ],
        visualType: 'poem-scene',
        visualData: tipText,
        voicePrompt: tipText,
      },
      explanation: `苏教版科学核心知识：${tipText}`,
      variant: {
        id: `${grade}-jiangsu-x${idx + 1}-v`,
        grade,
        subject: 'jiangsu',
        cityId,
        interaction: 'choice',
        sceneTitle: `${CITY_NAME[cityId]}·${b.title}变式`,
        heroId: 'jianghai-scholar',
        prompt: b.vq,
        voiceText: b.vq,
        voiceLang: 'zh-CN',
        ...makeChoiceOptions(b.va, b.vw, ['🧪', '🌟', '🔭', '🎯'], idx + 1),
        scaffold: {
          title: '阿泽的举一反三锦囊',
          steps: [
            '第一步：联系主关卡的同一个科学原理。',
            `第二步：提示：${tipText}`,
            '第三步：选出最科学准确的答案！',
          ],
          visualType: 'poem-scene',
          visualData: tipText,
          voicePrompt: tipText,
        },
        explanation: `举一反三：${b.va}。${tipText}`,
      },
    };
  });
}

export function generateG36ExpandedQuestions(): QuestionItem[] {
  return [
    ...buildMathG3(),
    ...buildMathG4(),
    ...buildMathG5(),
    ...buildMathG6(),
    ...buildChineseFromSeeds('g3', G3_CHINESE_SEEDS),
    ...buildChineseFromSeeds('g4', G4_CHINESE_SEEDS),
    ...buildChineseFromSeeds('g5', G5_CHINESE_SEEDS),
    ...buildChineseFromSeeds('g6', G6_CHINESE_SEEDS),
    ...buildEnglishFromSeeds('g3', G3_ENGLISH_SEEDS),
    ...buildEnglishFromSeeds('g4', G4_ENGLISH_SEEDS),
    ...buildEnglishFromSeeds('g5', G5_ENGLISH_SEEDS),
    ...buildEnglishFromSeeds('g6', G6_ENGLISH_SEEDS),
    ...buildJiangsuForGrade('g3'),
    ...buildJiangsuForGrade('g4'),
    ...buildJiangsuForGrade('g5'),
    ...buildJiangsuForGrade('g6'),
  ];
}
