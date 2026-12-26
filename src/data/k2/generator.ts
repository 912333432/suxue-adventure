import type {
  GradeId,
  JiangsuCityId,
  QuestionCore,
  QuestionItem,
  SubjectId,
  VisualSceneHint,
} from '../../types';

const VEHICLES = [
  'excavator',
  'crane',
  'firetruck',
  'mixer',
  'dumptruck',
  'roller',
  'highspeed',
] as const;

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

const pickVeh = (i: number) => VEHICLES[i % VEHICLES.length];
const pickCity = (i: number) => CITIES[i % CITIES.length];

function buildNumericChoices(
  answer: number,
  prefix: string,
  unit = '',
  emoji = '🔢',
  fixed?: number[],
) {
  const vals = fixed ?? (() => {
    const set = new Set<number>([answer]);
    const deltas = [1, -1, 2, -2, 3, -3, 4, 5, 10];
    for (const d of deltas) {
      if (set.size >= 4) break;
      const cand = answer + d;
      if (cand >= 0 && cand !== answer) set.add(cand);
    }
    return Array.from(set).sort((a, b) => a - b);
  })();
  return vals.map((v) => ({
    id: `${prefix}-${v}`,
    label: unit ? `${v}${unit}` : `${v}`,
    emoji,
    audioText: unit ? `${v}${unit}` : `${v}`,
  }));
}

function rotate<T>(arr: T[], shift: number): T[] {
  if (arr.length <= 1) return arr;
  const s = ((shift % arr.length) + arr.length) % arr.length;
  return [...arr.slice(s), ...arr.slice(0, s)];
}

/**
 * Make sure existing handcrafted k1/k3 items have short prompts and rich visualScene hints.
 */
export function enrichExistingK2Question(item: QuestionItem): QuestionItem {
  const applyVisual = (q: QuestionCore): QuestionCore => {
    if (q.visualScene) return q;

    const eqMatch = q.prompt.match(/(\d+\s*[+\-×÷]\s*(?:\d+|\?)\s*=\s*(?:\d+|\?))/);
    if (eqMatch) {
      return {
        ...q,
        prompt: q.grade === 'k1' || q.grade === 'k3' ? eqMatch[1] : q.prompt,
        visualScene: {
          kind: 'equation-blocks',
          equation: eqMatch[1],
          caption: '想一想，填几？',
        },
      };
    }

    if (q.grade === 'k1') {
      if (q.subject === 'math') {
        if (q.interaction === 'balance' && typeof q.initialValue === 'number' && typeof q.targetValue === 'number') {
          const itemEmoji = q.prompt.includes('路锥') ? '🚧' : '⛑️';
          return {
            ...q,
            prompt: `${q.initialValue} + ? = ${q.targetValue}`,
            visualScene: {
              kind: 'equation-blocks',
              equation: `${q.initialValue} + ? = ${q.targetValue}`,
              leftCount: q.initialValue,
              leftEmoji: itemEmoji,
              targetCount: q.targetValue,
              caption: `凑满 ${q.targetValue} 个！`,
            },
          };
        }
        return {
          ...q,
          prompt: q.prompt.includes('最少')
            ? '哪盘最少？'
            : q.prompt.includes('最多')
              ? '哪盘最多？'
              : q.prompt.includes('三角形')
                ? '找三角形！'
                : '找圆形！',
          visualScene: {
            kind: 'counting-items',
            leftCount: q.prompt.includes('三角形') ? 3 : q.prompt.includes('圆形') ? 1 : 4,
            leftEmoji: q.prompt.includes('桃')
              ? '🍑'
              : q.prompt.includes('星')
                ? '⭐'
                : q.prompt.includes('三角形')
                  ? '🔺'
                  : '⭕',
            caption: q.prompt.includes('最少') ? '比一比谁最少' : q.prompt.includes('最多') ? '比一比谁最多' : '找一样的形状',
          },
        };
      }
      if (q.subject === 'chinese') {
        const short = q.prompt.includes('嘎嘎')
          ? '谁在嘎嘎叫？'
          : q.prompt.includes('长长耳朵')
            ? '谁爱吃萝卜？'
            : q.prompt.includes('洗手')
              ? '洗手用什么？'
              : q.prompt.includes('刷牙')
                ? '刷牙用什么？'
                : q.prompt.includes('绿灯')
                  ? '哪个灯能走？'
                  : '谁去灭火？';
        return {
          ...q,
          prompt: short,
          visualScene: {
            kind: 'story-stage',
            highlightSymbol: q.options.find((o) => o.id === q.correctAnswer)?.emoji || '🎵',
            caption: short,
          },
        };
      }
      if (q.subject === 'english') {
        const wordMatch = q.prompt.match(/“([A-Za-z]+)!/);
        const word = wordMatch ? wordMatch[1] : 'Hello';
        return {
          ...q,
          prompt: `听音认词：${word}`,
          visualScene: {
            kind: 'phonics-card',
            highlightSymbol: word,
            leftEmoji: q.options.find((o) => o.id === q.correctAnswer)?.emoji || '🔤',
            caption: '听一听，点一点！',
          },
        };
      }
      return {
        ...q,
        prompt: q.prompt.includes('大熊猫')
          ? '熊猫爱吃啥？'
          : q.prompt.includes('脖子长长')
            ? '谁脖子最长？'
            : q.prompt.includes('水面')
              ? '谁在水里开？'
              : q.prompt.includes('救生')
                ? '坐船穿什么？'
                : q.prompt.includes('汤汁')
                  ? '猜猜江苏早点'
                  : '元宵吃什么？',
        visualScene: {
          kind: 'story-stage',
          highlightSymbol: q.options.find((o) => o.id === q.correctAnswer)?.emoji || '🏮',
          caption: '江苏好玩小发现',
        },
      };
    }

    if (q.grade === 'k3') {
      if (q.subject === 'math' && q.interaction === 'balance' && typeof q.initialValue === 'number' && typeof q.targetValue === 'number') {
        return {
          ...q,
          prompt: `${q.initialValue} + ? = ${q.targetValue}`,
          visualScene: {
            kind: 'equation-blocks',
            equation: `${q.initialValue} + ? = ${q.targetValue}`,
            leftCount: q.initialValue,
            leftEmoji: '🧱',
            targetCount: q.targetValue,
            caption: `凑成 ${q.targetValue}！`,
          },
        };
      }
      if (q.subject === 'math') {
        const isLight = q.prompt.includes('彩灯');
        return {
          ...q,
          prompt: isLight ? '下盏灯啥颜色？' : '下辆车是谁？',
          visualScene: {
            kind: 'story-stage',
            highlightSymbol: isLight ? '🔴🟡🟡' : '🚜🚒🚜',
            caption: '找规律，接下去！',
          },
        };
      }
      if (q.subject === 'chinese') {
        if (q.prompt.includes('四声')) {
          return {
            ...q,
            prompt: '找四声：à',
            visualScene: {
              kind: 'pinyin-tone',
              highlightSymbol: 'à',
              caption: '四声降，下山坡',
            },
          };
        }
        if (q.prompt.includes('第三声')) {
          return {
            ...q,
            prompt: '找三声：ǒ',
            visualScene: {
              kind: 'pinyin-tone',
              highlightSymbol: 'ǒ',
              caption: '三声拐个弯',
            },
          };
        }
        if (q.prompt.includes('象形') || q.prompt.includes('月牙')) {
          const isShan = q.prompt.includes('山峰');
          return {
            ...q,
            prompt: isShan ? '⛰️ 是哪个字？' : '🌙 是哪个字？',
            visualScene: {
              kind: 'char-picture',
              leftEmoji: isShan ? '⛰️' : '🌙',
              highlightSymbol: isShan ? '山' : '月',
              caption: '看图猜象形字',
            },
          };
        }
        const isBee = q.prompt.includes('春游') || q.prompt.includes('飞进');
        return {
          ...q,
          prompt: isBee ? '拼春游短句！' : '拼工地短句！',
          visualScene: {
            kind: 'story-stage',
            highlightSymbol: isBee ? '🐝' : '🚂',
            caption: '按顺序装车厢',
          },
        };
      }
      if (q.subject === 'english') {
        if (q.interaction === 'assemble') {
          return {
            ...q,
            prompt: q.prompt.includes('1 → 2 → 3') ? '排顺序：1-2-3' : '排顺序：4-5-6',
            visualScene: {
              kind: 'phonics-card',
              highlightSymbol: q.prompt.includes('1 → 2 → 3') ? '1→2→3' : '4→5→6',
              caption: '从小到大排好！',
            },
          };
        }
        const short = q.prompt.includes('Bus')
          ? '听首音：B /b/'
          : q.prompt.includes('Car')
            ? '听首音：C /k/'
            : q.prompt.includes('Good morning')
              ? '早安怎么说？'
              : '再见怎么说？';
        return {
          ...q,
          prompt: short,
          visualScene: {
            kind: 'phonics-card',
            highlightSymbol: q.prompt.includes('Bus')
              ? 'B'
              : q.prompt.includes('Car')
                ? 'C'
                : q.prompt.includes('Good morning')
                  ? '☀️'
                  : '👋',
            caption: short,
          },
        };
      }
      return {
        ...q,
        prompt: q.prompt.includes('花窗')
          ? '找对称图案！'
          : q.prompt.includes('剪纸')
            ? '哪个左右对称？'
            : q.prompt.includes('味道')
              ? '海水啥味道？'
              : q.prompt.includes('集装箱')
                ? '谁跨海运货？'
                : q.prompt.includes('大风车')
                  ? '海边风车干啥？'
                  : '湿地红顶鸟是谁？',
        visualScene: {
          kind: 'story-stage',
          highlightSymbol: q.options.find((o) => o.id === q.correctAnswer)?.emoji || '🏮',
          caption: '江苏小探索',
        },
      };
    }

    return q;
  };

  return {
    ...applyVisual(item),
    variant: applyVisual(item.variant),
  };
}

// ============================================================================
// 1. K1 EXTRA (15 per subject => total 18 main + 18 var per subject)
// ============================================================================
function genK1Math(): QuestionItem[] {
  const countItems = [
    { id: '04', emoji: '🍎', name: '苹果', c: 2, vc: 3, vEmoji: '🍌', vName: '香蕉' },
    { id: '05', emoji: '🦆', name: '小鸭', c: 3, vc: 4, vEmoji: '🐸', vName: '青蛙' },
    { id: '06', emoji: '⭐', name: '星星', c: 4, vc: 5, vEmoji: '🌸', vName: '小花' },
    { id: '07', emoji: '🚗', name: '小车', c: 5, vc: 2, vEmoji: '🚌', vName: '公交' },
    { id: '08', emoji: '🍓', name: '草莓', c: 1, vc: 3, vEmoji: '🍑', vName: '桃子' },
    { id: '09', emoji: '🎈', name: '气球', c: 3, vc: 5, vEmoji: '🍩', vName: '甜甜圈' },
    { id: '10', emoji: '🐟', name: '小鱼', c: 4, vc: 2, vEmoji: '🐢', vName: '小龟' },
    { id: '11', emoji: '🍪', name: '饼干', c: 2, vc: 4, vEmoji: '🧁', vName: '蛋糕' },
  ];
  const eqItems = [
    { id: '12', a: 1, t: 3, ea: '🍎', va: 1, vt: 2, vea: '🍊' },
    { id: '13', a: 2, t: 4, ea: '🧱', va: 2, vt: 3, vea: '⭐' },
    { id: '14', a: 1, t: 4, ea: '🎈', va: 1, vt: 5, vea: '🍓' },
    { id: '15', a: 2, t: 5, ea: '🍪', va: 3, vt: 5, vea: '🍑' },
    { id: '16', a: 3, t: 4, ea: '🦆', va: 4, vt: 5, vea: '🐟' },
    { id: '17', a: 2, t: 3, ea: '🌸', va: 2, vt: 4, vea: '🍌' },
    { id: '18', a: 1, t: 5, ea: '🚗', va: 3, vt: 4, vea: '🐢' },
  ];

  const out: QuestionItem[] = [];
  countItems.forEach((it, i) => {
    const c = pickCity(i);
    const vc = pickCity(i + 2);
    out.push({
      id: `k1-math-${it.id}`,
      grade: 'k1',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `${it.emoji} 数一数有几个？`,
      voiceText: `小队长，快伸出小手指点一点屏幕上的${it.name}，数一数一共有几个呀？听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'counting-items',
        leftCount: it.c,
        leftEmoji: it.emoji,
        caption: `数一数${it.name}！`,
      },
      options: buildNumericChoices(it.c, `k1m${it.id}`, '个', it.emoji, [1, 2, 3, 4].includes(it.c) ? [1, 2, 3, 4] : [2, 3, 4, 5]),
      correctAnswer: `k1m${it.id}-${it.c}`,
      scaffold: {
        title: '手指点点数一数',
        steps: [
          `从左往右指着每个${it.name}慢慢数，数一个点头一次。`,
          '最后停在数字几，就点几的卡片哦！',
        ],
        visualType: 'number-bond',
        visualData: `${it.emoji.repeat(it.c)} → 一个一个数`,
        voicePrompt: `从左往右指着每个${it.name}慢慢数，数到最后是几就选几哦！`,
      },
      explanation: `数得真准！一共是 ${it.c} 个${it.name}！`,
      variant: {
        id: `k1-math-${it.id}-v`,
        grade: 'k1',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 1),
        prompt: `${it.vEmoji} 数一数有几个？`,
        voiceText: `再数一次哦！屏幕上共有几个${it.vName}？一个一个数清楚，点选大卡片吧！`,
        voiceLang: 'zh-CN',
        visualScene: {
          kind: 'counting-items',
          leftCount: it.vc,
          leftEmoji: it.vEmoji,
          caption: `数一数${it.vName}！`,
        },
        options: buildNumericChoices(it.vc, `k1m${it.id}v`, '个', it.vEmoji, [1, 2, 3, 4].includes(it.vc) ? [1, 2, 3, 4] : [2, 3, 4, 5]),
        correctAnswer: `k1m${it.id}v-${it.vc}`,
        scaffold: {
          title: '慢一点不漏数',
          steps: [
            `从左边开始挨个指着${it.vName}数一数。`,
            '数完看看最后一个数字是多少！',
          ],
          visualType: 'number-bond',
          visualData: `${it.vEmoji.repeat(it.vc)} → 挨个数到最后`,
          voicePrompt: `从左边开始一个一个指着${it.vName}数，不要跳过哦！`,
        },
        explanation: `太棒啦！一共是 ${it.vc} 个${it.vName}！`,
      },
    });
  });

  eqItems.forEach((it, i) => {
    const ans = it.t - it.a;
    const vans = it.vt - it.va;
    const c = pickCity(i + 3);
    const vc = pickCity(i + 5);
    out.push({
      id: `k1-math-${it.id}`,
      grade: 'k1',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i + 2),
      prompt: `${it.a} + ? = ${it.t}`,
      voiceText: `小魔法算式来啦！左边有${it.a}个，还要添几个才能变成${it.t}个呢？听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'equation-blocks',
        equation: `${it.a} + ? = ${it.t}`,
        leftCount: it.a,
        leftEmoji: it.ea,
        targetCount: it.t,
        caption: '还要添几个？',
      },
      options: buildNumericChoices(ans, `k1e${it.id}`, '', it.ea, [1, 2, 3, 4]),
      correctAnswer: `k1e${it.id}-${ans}`,
      scaffold: {
        title: '接着数到目标',
        steps: [
          `先把已有的 ${it.a} 记在心里，伸出手指接着往后数到 ${it.t}。`,
          '数一数一共伸出了几根手指，就是问号里的数！',
        ],
        visualType: 'number-bond',
        visualData: `${it.ea.repeat(it.a)} + [ ? ] = ${it.ea.repeat(it.t)}`,
        voicePrompt: `从${it.a}往后接着数到${it.t}，看看伸出了几根小手指吧！`,
      },
      explanation: `算对啦！${it.a} + ${ans} = ${it.t}！`,
      variant: {
        id: `k1-math-${it.id}-v`,
        grade: 'k1',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 3),
        prompt: `${it.va} + ? = ${it.vt}`,
        voiceText: `再来试试这一题：已经有${it.va}个，还要再加几个才能凑满${it.vt}个呀？`,
        voiceLang: 'zh-CN',
        visualScene: {
          kind: 'equation-blocks',
          equation: `${it.va} + ? = ${it.vt}`,
          leftCount: it.va,
          leftEmoji: it.vea,
          targetCount: it.vt,
          caption: '还差几个呢？',
        },
        options: buildNumericChoices(vans, `k1e${it.id}v`, '', it.vea, [1, 2, 3, 4]),
        correctAnswer: `k1e${it.id}v-${vans}`,
        scaffold: {
          title: '手指添数小妙招',
          steps: [
            `从 ${it.va} 后面开始接着数到 ${it.vt}。`,
            '看一看多了几个，就选几哦！',
          ],
          visualType: 'number-bond',
          visualData: `${it.vea.repeat(it.va)} + [ ? ] = ${it.vea.repeat(it.vt)}`,
          voicePrompt: `从${it.va}后面接着数到${it.vt}，看看还要添几个吧！`,
        },
        explanation: `真聪明！${it.va} + ${vans} = ${it.vt}！`,
      },
    });
  });
  return out;
}

function genK1Chinese(): QuestionItem[] {
  const bank: [string, string, string, string, [string, string][], string][] = [
    ['谁会喵喵叫？', '小花猫喵喵叫，爱吃香香的小鱼干，是谁呀？', '小花猫', '🐱', [['小花猫', '🐱'], ['小黄狗', '🐶'], ['小公鸡', '🐓'], ['小青蛙', '🐸']], '爱吃鱼、喵喵叫的是小花猫哦'],
    ['谁会汪汪叫？', '摇着尾巴看大门，汪汪汪汪真精神，是谁呀？', '小黄狗', '🐶', [['小鸭子', '🦆'], ['小黄狗', '🐶'], ['小白兔', '🐰'], ['小山羊', '🐐']], '会摇尾巴汪汪叫的是小黄狗'],
    ['谁会喔喔叫？', '大红冠子花外衣，清早喔喔叫起床，是谁呀？', '大公鸡', '🐓', [['小猫咪', '🐱'], ['小金鱼', '🐟'], ['大公鸡', '🐓'], ['小刺猬', '🦔']], '清晨喔喔打鸣叫大家起床的是大公鸡'],
    ['谁会呱呱叫？', '绿绿衣裳白肚皮，荷叶上呱呱抓害虫，是谁呀？', '小青蛙', '🐸', [['小青蛙', '🐸'], ['小乌龟', '🐢'], ['小老虎', '🐯'], ['长颈鹿', '🦒']], '蹲在荷叶上呱呱叫抓虫子的是小青蛙'],
    ['谁会咩咩叫？', '弯弯小角白毛衣，草原上咩咩吃青草，是谁呀？', '小绵羊', '🐑', [['小猪猪', '🐷'], ['小绵羊', '🐑'], ['小海豚', '🐬'], ['大象伯', '🐘']], '软绵绵的白毛爱吃青草会咩咩叫'],
    ['谁爱啃竹子？', '圆圆胖胖黑眼圈，最爱咔嚓咔嚓啃竹子，是谁呀？', '大熊猫', '🐼', [['小蜜蜂', '🐝'], ['小企鹅', '🐧'], ['大熊猫', '🐼'], ['小鳄鱼', '🐊']], '黑白花纹国宝最爱抱竹子啃'],
    ['下雨带什么？', '乌云飘来下雨啦，出门要带什么挡雨不淋湿？', '小雨伞', '☂️', [['小雨伞', '☂️'], ['太阳镜', '🕶️'], ['小足球', '⚽'], ['铅笔盒', '✏️']], '遮风挡雨撑开来的好帮手'],
    ['睡觉用什么？', '夜里星星眨眼啦，躺在小床上头枕着什么香香睡？', '小枕头', '🛏️', [['小水壶', '🫗'], ['小铲子', '⛏️'], ['小枕头', '🛏️'], ['大鼓鼓', '🥁']], '软软的放在头底下睡觉用'],
    ['喝水用什么？', '跑完步口渴啦，倒满温开水用什么端起来喝？', '小水杯', '🥤', [['小牙刷', '🪥'], ['小水杯', '🥤'], ['小积木', '🧱'], ['小毛巾', '🧻']], '专门用来装水喝的小器具'],
    ['吃饭用什么？', '香喷喷的米饭和热汤，舀起来送到嘴里用什么？', '小勺子', '🥄', [['大铁锤', '🔨'], ['小剪刀', '✂️'], ['小勺子', '🥄'], ['彩色笔', '🖍️']], '能一口一口舀汤舀饭的餐具'],
    ['擦脸用什么？', '早晨洗完脸湿漉漉，用什么轻轻擦干小脸蛋？', '小毛巾', '🧻', [['小毛巾', '🧻'], ['橡皮擦', '🧽'], ['小篮球', '🏀'], ['红气球', '🎈']], '柔软吸水用来擦干小脸和小手'],
    ['谁在天上飞？', '张开翅膀飞得高，在蓝天白云里叽叽唱，是谁呀？', '小飞鸟', '🐦', [['小金鱼', '🐟'], ['小螃蟹', '🦀'], ['小飞鸟', '🐦'], ['小蜗牛', '🐌']], '有翅膀能在天空中飞翔'],
    ['谁在水里游？', '摇摇尾巴吐泡泡，在水里自由自在游，是谁呀？', '小金鱼', '🐟', [['小猴子', '🐒'], ['小金鱼', '🐟'], ['大公鸡', '🐓'], ['小骆驼', '🐫']], '有鱼鳍和尾巴，在水里游泳吐泡泡'],
    ['谁有长鼻子？', '耳朵像扇子，鼻子长长能卷树叶喷水，是谁呀？', '大象', '🐘', [['小蚂蚁', '🐜'], ['小老鼠', '🐭'], ['小喜鹊', '🐦'], ['大象', '🐘']], '陆地上个头很大、鼻子长长的朋友'],
    ['谁是甜果王？', '红红圆圆像灯笼，咬一口咔嚓又脆又甜，是谁呀？', '红苹果', '🍎', [['红苹果', '🍎'], ['红辣椒', '🌶️'], ['大蒜头', '🧄'], ['大洋葱', '🧅']], '酸酸甜甜脆脆的水果，不是蔬菜哦'],
  ];

  return bank.map(([prompt, voice, ansLabel, ansEmoji, opts, hint], i) => {
    const num = String(i + 4).padStart(2, '0');
    const c = pickCity(i);
    const vc = pickCity(i + 4);
    const alt = bank[(i + 5) % bank.length];
    return {
      id: `k1-chinese-${num}`,
      grade: 'k1',
      subject: 'chinese',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt,
      voiceText: `${voice}听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: '🎵', caption: prompt },
      options: opts.map(([l, e], oi) => ({ id: `k1c${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `k1c${num}-${opts.findIndex(([l]) => l === ansLabel)}`,
      scaffold: {
        title: '听儿歌找线索',
        steps: [hint, '点每个选项的小喇叭再听一遍名字吧！'],
        visualType: 'poem-scene',
        visualData: `${ansEmoji} 线索：${hint}`,
        voicePrompt: `${hint}。再听一遍小喇叭选一选吧！`,
      },
      explanation: `猜对啦！就是 ${ansEmoji} ${ansLabel}！`,
      variant: {
        id: `k1-chinese-${num}-v`,
        grade: 'k1',
        subject: 'chinese',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: alt[0],
        voiceText: `再猜一个生活小常识！${alt[1]}点选它的卡片吧！`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: '✨', caption: alt[0] },
        options: rotate(alt[4], 1).map(([l, e], oi) => ({ id: `k1c${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `k1c${num}v-${rotate(alt[4], 1).findIndex(([l]) => l === alt[2])}`,
        scaffold: {
          title: '生活小帮手提醒',
          steps: [alt[5], '结合平时在幼儿园里的经验想一想！'],
          visualType: 'poem-scene',
          visualData: `${alt[3]} 线索：${alt[5]}`,
          voicePrompt: `${alt[5]}，点一点小喇叭再找一找吧！`,
        },
        explanation: `宝贝真棒！就是 ${alt[3]} ${alt[2]}！`,
      },
    };
  });
}

function genK1English(): QuestionItem[] {
  const words: [string, string, string, string][] = [
    ['Blue', '蓝色', '🔵', 'blue'],
    ['Green', '绿色', '🟢', 'green'],
    ['Orange', '橙色', '🟠', 'orange'],
    ['Pink', '粉色', '🌸', 'pink'],
    ['Purple', '紫色', '🟣', 'purple'],
    ['Grape', '葡萄', '🍇', 'grape'],
    ['Pear', '梨子', '🍐', 'pear'],
    ['Lemon', '柠檬', '🍋', 'lemon'],
    ['Milk', '牛奶', '🥛', 'milk'],
    ['Cake', '蛋糕', '🎂', 'cake'],
    ['Cat', '小猫', '🐱', 'cat'],
    ['Rabbit', '小兔', '🐰', 'rabbit'],
    ['Bird', '小鸟', '🐦', 'bird'],
    ['Fish', '小鱼', '🐟', 'fish'],
    ['Panda', '熊猫', '🐼', 'panda'],
  ];

  return words.map(([en, zh, em, key], i) => {
    const num = String(i + 4).padStart(2, '0');
    const c = pickCity(i);
    const vc = pickCity(i + 3);
    const pool = [words[i], words[(i + 3) % words.length], words[(i + 6) % words.length], words[(i + 9) % words.length]];
    const shuffled = rotate(pool, i % 4);
    const vTarget = words[(i + 1) % words.length];
    const vPool = rotate([vTarget, words[(i + 4) % words.length], words[(i + 7) % words.length], words[(i + 10) % words.length]], (i + 2) % 4);
    return {
      id: `k1-english-${num}`,
      grade: 'k1',
      subject: 'english',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `听音认词：${en}`,
      voiceText: `${en}! ${en}! Tap the ${en.toLowerCase()} card!`,
      voiceLang: 'en-US',
      visualScene: { kind: 'phonics-card', highlightSymbol: en, leftEmoji: em, caption: '听一听，点一点！' },
      options: shuffled.map(([w, cn, e], oi) => ({ id: `k1en${num}-${oi}`, label: `${w} ${cn}`, emoji: e, audioText: w })),
      correctAnswer: `k1en${num}-${shuffled.findIndex(([w]) => w === en)}`,
      scaffold: {
        title: `英语小耳朵：${en}`,
        steps: [
          `点小喇叭再听一遍 “${en}”，记住它的读音！`,
          `它表示的是生活里可爱的“${zh}”${em}！`,
        ],
        visualType: 'phonics',
        visualData: `${en} = ${zh} ${em}`,
        voicePrompt: `跟着我慢慢读：${en}！它表示的是${zh}哦！`,
      },
      explanation: `Super! ${en} 就是 ${zh} ${em}！`,
      variant: {
        id: `k1-english-${num}-v`,
        grade: 'k1',
        subject: 'english',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `听音认词：${vTarget[0]}`,
        voiceText: `Now find ${vTarget[0]}! Tap ${vTarget[0]}!`,
        voiceLang: 'en-US',
        visualScene: { kind: 'phonics-card', highlightSymbol: vTarget[0], leftEmoji: vTarget[2], caption: '再听一次找出来！' },
        options: vPool.map(([w, cn, e], oi) => ({ id: `k1en${num}v-${oi}`, label: `${w} ${cn}`, emoji: e, audioText: w })),
        correctAnswer: `k1en${num}v-${vPool.findIndex(([w]) => w === vTarget[0])}`,
        scaffold: {
          title: `再听一遍：${vTarget[0]}`,
          steps: [
            `“${vTarget[0]}”在英文里表示“${vTarget[1]}”。`,
            '逐个点选选项小喇叭对比读音吧！',
          ],
          visualType: 'phonics',
          visualData: `${vTarget[0]} = ${vTarget[1]} ${vTarget[2]}`,
          voicePrompt: `慢一点读：${vTarget[0]}，就是${vTarget[1]}哦！`,
        },
        explanation: `Awesome! ${vTarget[0]} 就是 ${vTarget[1]} ${vTarget[2]}！`,
      },
    };
  });
}

function genK1Jiangsu(): QuestionItem[] {
  const facts: [JiangsuCityId, string, string, string, string, [string, string][], string][] = [
    ['nanjing', '谁在紫金山？', '南京紫金山绿树成荫，秋天满山红叶，大家去爬山要穿什么？', '运动鞋', '👟', [['运动鞋', '👟'], ['游泳圈', '🛟'], ['棉被子', '🛏️'], ['大汤锅', '🍲']], '爬山走路要穿轻便防滑的鞋子'],
    ['wuxi', '蜜桃什么色？', '无锡阳山水蜜桃熟透啦，粉嘟嘟又香甜，它是什么水果？', '水蜜桃', '🍑', [['水蜜桃', '🍑'], ['绿黄瓜', '🥒'], ['红辣椒', '🌶️'], ['白萝卜', '🥕']], '粉红带毛、甜甜多汁的夏日水果'],
    ['suzhou', '园林有什么？', '苏州古典园林里有假山、小桥、池塘，池塘里游着谁？', '小红鲤鱼', '🐟', [['小红鲤鱼', '🐟'], ['北极熊', '🐻‍❄️'], ['长颈鹿', '🦒'], ['小骆驼', '🐫']], '花园池塘里游来游去的彩色小鱼'],
    ['yangzhou', '扬州吃早茶？', '扬州早茶真丰盛，热腾腾一碗带虾仁的是什么主食？', '蟹黄汤包', '🥟', [['蟹黄汤包', '🥟'], ['冰激凌', '🍦'], ['烤土豆', '🥔'], ['棒棒糖', '🍭']], '竹蒸笼里热乎乎带鲜美汤汁的点心'],
    ['lianyungang', '花果山住谁？', '连云港花果山是美猴王孙悟空的家乡，那里有很多什么动物？', '小猴子', '🐒', [['小猴子', '🐒'], ['大企鹅', '🐧'], ['小海豹', '🦭'], ['大袋鼠', '🦘']], '机灵古怪、爱爬树吃桃子的小动物'],
    ['yancheng', '湿地飞来谁？', '盐城黄海湿地迎来洁白长腿的保护鸟类，头顶红红的是谁？', '丹顶鹤', '🦢', [['丹顶鹤', '🦢'], ['大公鸡', '🐓'], ['小鸭子', '🦆'], ['小猫头', '🦉']], '洁白羽毛、头顶一点红的长腿仙鹤'],
    ['xuzhou', '徐州有大湖？', '徐州云龙湖风景如画，天气好时湖面上可以划什么玩？', '小游船', '🛶', [['小游船', '🛶'], ['挖掘机', '🚜'], ['大卡车', '🚛'], ['摩托车', '🏍️']], '能漂浮在湖面上划动的交通工具'],
    ['changzhou', '常州看恐龙？', '常州中华恐龙园里高高大大的史前动物朋友是谁？', '大恐龙', '🦖', [['大恐龙', '🦖'], ['小蝴蝶', '🦋'], ['小蚂蚁', '🐜'], ['小金鱼', '🐟']], '长得很高大、电影里常见的远古动物'],
    ['nantong', '海边转大扇？', '南通海边立着高高白白的大风车，风一吹就呼呼转，它在发什么？', '风力发电', '⚡', [['风力发电', '⚡'], ['吹泡泡', '🫧'], ['煮面条', '🍜'], ['折纸船', '⛵']], '把海风变成点亮电灯的清洁能量'],
    ['huaian', '运河有大船？', '淮安京杭大运河上，高高的货船装满沙石粮食，它在哪里跑？', '河水里', '🌊', [['河水里', '🌊'], ['白云上', '☁️'], ['大树顶', '🌳'], ['地铁洞', '🚇']], '轮船没有车轮，是在水面航行的'],
    ['zhenjiang', '镇江有什么？', '镇江有著名的香醋和锅盖面，香醋尝起来是什么味道？', '酸酸的', '🍶', [['酸酸的', '🍶'], ['辣辣的', '🌶️'], ['冰冰的', '🧊'], ['甜甜的', '🍬']], '吃小笼包蘸一蘸，开胃又解腻'],
    ['taizhou', '泰州荷花开？', '夏天到了，泰州溱湖湿地盛开着粉红色的什么花？', '荷花', '🪷', [['荷花', '🪷'], ['梅花', '🌺'], ['雪花', '❄️'], ['菊花', '🌼']], '夏天开在碧绿大圆荷叶中间的花'],
    ['suqian', '宿迁有花海？', '宿迁三台山春天开满五颜六色的花儿，谁最爱来采花蜜？', '小蜜蜂', '🐝', [['小蜜蜂', '🐝'], ['小螃蟹', '🦀'], ['大鲸鱼', '🐳'], ['小北极', '🐻‍❄️']], '嗡嗡嗡飞在花丛里酿甜甜蜂蜜'],
    ['nanjing', '过江走大桥？', '南京长江大桥又宽又长，上面跑汽车，下面跑什么？', '大火车', '🚂', [['大火车', '🚂'], ['大轮船', '🚢'], ['热气球', '🎈'], ['潜水艇', '🤿']], '铁轨上呜呜跑的长长列车'],
    ['suzhou', '苏州有什么？', '苏州古城河道多，人们坐在乌篷小船上听评弹，桥是什么形状？', '圆拱桥', '🌉', [['圆拱桥', '🌉'], ['大高楼', '🏢'], ['滑滑梯', '🛝'], ['跷跷板', '⚖️']], '弯弯像月亮一样横跨在小河上'],
  ];

  return facts.map(([cityId, prompt, voice, ansLabel, ansEmoji, opts, hint], i) => {
    const num = String(i + 4).padStart(2, '0');
    const alt = facts[(i + 4) % facts.length];
    return {
      id: `k1-jiangsu-${num}`,
      grade: 'k1',
      subject: 'jiangsu',
      cityId,
      interaction: 'choice',
      sceneTitle: `${CITIES.find((c) => c.id === cityId)?.site ?? '江苏工地'}`,
      vehicleId: pickVeh(i),
      prompt,
      voiceText: `${voice}听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: ansEmoji, caption: prompt },
      options: opts.map(([l, e], oi) => ({ id: `k1j${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `k1j${num}-${opts.findIndex(([l]) => l === ansLabel)}`,
      scaffold: {
        title: '江苏小导游提示',
        steps: [hint, '结合图片里的生活经验选一选吧！'],
        visualType: 'poem-scene',
        visualData: `${ansEmoji} 提示：${hint}`,
        voicePrompt: `${hint}，点一点大卡片试试看！`,
      },
      explanation: `答对啦！${ansEmoji} ${ansLabel}就是正确答案！`,
      variant: {
        id: `k1-jiangsu-${num}-v`,
        grade: 'k1',
        subject: 'jiangsu',
        cityId: alt[0],
        interaction: 'choice',
        sceneTitle: `${CITIES.find((c) => c.id === alt[0])?.site ?? '江苏工地'}`,
        vehicleId: pickVeh(i + 3),
        prompt: alt[1],
        voiceText: `再来一站江苏奇遇！${alt[2]}点选正确卡片吧！`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: alt[4], caption: alt[1] },
        options: rotate(alt[5], 1).map(([l, e], oi) => ({ id: `k1j${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `k1j${num}v-${rotate(alt[5], 1).findIndex(([l]) => l === alt[3])}`,
        scaffold: {
          title: '小导游再帮你一把',
          steps: [alt[6], '点小喇叭听读音再选！'],
          visualType: 'poem-scene',
          visualData: `${alt[4]} 提示：${alt[6]}`,
          voicePrompt: `${alt[6]}，听完小喇叭再点选吧！`,
        },
        explanation: `真棒！${alt[4]} ${alt[3]}！`,
      },
    };
  });
}

// ============================================================================
// 2. K3 EXTRA (15 per subject => total 18 main + 18 var per subject)
//    Note: Starts with the user's signature `3 + ? = 6` (A:1 B:2 C:3 D:4)!
// ============================================================================
function genK3Math(): QuestionItem[] {
  const missingAddends: { a: number; t: number; e: string; va: number; vt: number; ve: string; fixedOpts?: number[] }[] = [
    { a: 3, t: 6, e: '🍎', va: 4, vt: 7, ve: '🍊', fixedOpts: [1, 2, 3, 4] }, // ★ Signature 3 + ? = 6!
    { a: 4, t: 10, e: '🧱', va: 5, vt: 10, ve: '⭐' },
    { a: 2, t: 7, e: '🎈', va: 3, vt: 8, ve: '🍪' },
    { a: 6, t: 9, e: '🍓', va: 4, vt: 8, ve: '🍑' },
    { a: 3, t: 9, e: '🦆', va: 2, vt: 6, ve: '🐸' },
    { a: 5, t: 9, e: '🌸', va: 6, vt: 10, ve: '🐟' },
    { a: 1, t: 7, e: '🚗', va: 2, vt: 8, ve: '🚌' },
    { a: 8, t: 10, e: '⚡', va: 9, vt: 10, ve: '🏮' },
    { a: 4, t: 6, e: '🍩', va: 5, vt: 7, ve: '🧁' },
    { a: 3, t: 10, e: '🏗️', va: 2, vt: 10, ve: '🛠️' },
  ];
  const subs: { a: number; b: number; e: string; va: number; vb: number; ve: string }[] = [
    { a: 8, b: 3, e: '🍎', va: 9, vb: 4, ve: '🍌' },
    { a: 7, b: 2, e: '⭐', va: 6, vb: 3, ve: '🌸' },
    { a: 10, b: 4, e: '🧱', va: 10, vb: 6, ve: '📦' },
    { a: 9, b: 5, e: '🦆', va: 8, vb: 2, ve: '🐟' },
    { a: 10, b: 3, e: '🎈', va: 7, vb: 4, ve: '🍪' },
  ];

  const out: QuestionItem[] = [];
  missingAddends.forEach((it, i) => {
    const num = String(i + 4).padStart(2, '0');
    const ans = it.t - it.a;
    const vans = it.vt - it.va;
    const c = pickCity(i);
    const vc = pickCity(i + 3);
    out.push({
      id: `k3-math-${num}`,
      grade: 'k3',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `${it.a} + ? = ${it.t}`,
      voiceText: `小工程师，${it.a}加几等于${it.t}呢？看动画数一数还差几个，听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'equation-blocks',
        equation: `${it.a} + ? = ${it.t}`,
        leftCount: it.a,
        leftEmoji: it.e,
        targetCount: it.t,
        caption: '还差几个？',
      },
      options: buildNumericChoices(ans, `k3m${num}`, '', it.e, it.fixedOpts),
      correctAnswer: `k3m${num}-${ans}`,
      scaffold: {
        title: '凑数小魔法',
        steps: [
          `先把 ${it.a} 记在心里，伸出手指往后数到 ${it.t}！`,
          '一共伸出了几根手指，问号里就是几！',
        ],
        visualType: 'number-bond',
        visualData: `${it.a} + [ ? ] = ${it.t}（从 ${it.a} 接着数到 ${it.t}）`,
        voicePrompt: `把${it.a}记在心里，伸出手指往后数到${it.t}，数了几根手指就选几吧！`,
      },
      explanation: `算得太准啦！${it.a} + ${ans} = ${it.t}！`,
      variant: {
        id: `k3-math-${num}-v`,
        grade: 'k3',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `${it.va} + ? = ${it.vt}`,
        voiceText: `再挑战一题：${it.va}加几等于${it.vt}呀？听完选项选一选吧！`,
        voiceLang: 'zh-CN',
        visualScene: {
          kind: 'equation-blocks',
          equation: `${it.va} + ? = ${it.vt}`,
          leftCount: it.va,
          leftEmoji: it.ve,
          targetCount: it.vt,
          caption: '还差几个呢？',
        },
        options: buildNumericChoices(vans, `k3m${num}v`, '', it.ve),
        correctAnswer: `k3m${num}v-${vans}`,
        scaffold: {
          title: '接着数填问号',
          steps: [
            `从 ${it.va} 开始往后接着数到 ${it.vt}。`,
            '数了几个数，就是问号里的答案哦！',
          ],
          visualType: 'number-bond',
          visualData: `${it.va} + [ ? ] = ${it.vt}`,
          voicePrompt: `从${it.va}往后数到${it.vt}，看看还差几个吧！`,
        },
        explanation: `真厉害！${it.va} + ${vans} = ${it.vt}！`,
      },
    });
  });

  subs.forEach((it, i) => {
    const num = String(i + 14).padStart(2, '0');
    const ans = it.a - it.b;
    const vans = it.va - it.vb;
    const c = pickCity(i + 5);
    const vc = pickCity(i + 7);
    out.push({
      id: `k3-math-${num}`,
      grade: 'k3',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i + 4),
      prompt: `${it.a} - ${it.b} = ?`,
      voiceText: `原来有${it.a}个，拿走${it.b}个，还剩几个呢？算一算${it.a}减${it.b}等于几吧！`,
      voiceLang: 'zh-CN',
      visualScene: {
        kind: 'equation-blocks',
        equation: `${it.a} - ${it.b} = ?`,
        leftCount: it.a,
        leftEmoji: it.e,
        rightCount: it.b,
        caption: `拿走 ${it.b} 个还剩？`,
      },
      options: buildNumericChoices(ans, `k3s${num}`, '', it.e),
      correctAnswer: `k3s${num}-${ans}`,
      scaffold: {
        title: '倒着数减法',
        steps: [
          `从 ${it.a} 往前倒着数 ${it.b} 步，或者伸出 ${it.a} 根手指收起 ${it.b} 根。`,
          '数一数还剩下几根手指立着！',
        ],
        visualType: 'number-bond',
        visualData: `${it.a} 拿走 ${it.b} → 还剩 [ ? ]`,
        voicePrompt: `伸出${it.a}根手指收起${it.b}根，看看还剩几根立着吧！`,
      },
      explanation: `减法小能手！${it.a} - ${it.b} = ${ans}！`,
      variant: {
        id: `k3-math-${num}-v`,
        grade: 'k3',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 1),
        prompt: `${it.va} - ${it.vb} = ?`,
        voiceText: `再来算一算：${it.va}减去${it.vb}等于多少呢？`,
        voiceLang: 'zh-CN',
        visualScene: {
          kind: 'equation-blocks',
          equation: `${it.va} - ${it.vb} = ?`,
          leftCount: it.va,
          leftEmoji: it.ve,
          rightCount: it.vb,
          caption: `还剩几个？`,
        },
        options: buildNumericChoices(vans, `k3s${num}v`, '', it.ve),
        correctAnswer: `k3s${num}v-${vans}`,
        scaffold: {
          title: '分合想减法',
          steps: [
            `想一想 ${it.va} 可以分成 ${it.vb} 和几？`,
            '分成的那另一部分就是剩下的数量！',
          ],
          visualType: 'number-bond',
          visualData: `${it.va} = ${it.vb} + [ ? ]`,
          voicePrompt: `想一想${it.vb}和几合起来是${it.va}呢？`,
        },
        explanation: `完全正确！${it.va} - ${it.vb} = ${vans}！`,
      },
    });
  });

  return out;
}

function genK3Chinese(): QuestionItem[] {
  const tones: [string, string, string, string[]][] = [
    ['ē', '一声平 ē', '头顶戴着平平小横线的是第一声 ē！', ['ē', 'é', 'ě', 'è']],
    ['é', '二声扬 é', '从左下往右上爬坡的是第二声 é！', ['ē', 'é', 'ě', 'è']],
    ['í', '二声扬 í', '往上扬起的小斜线是第二声 í！', ['ī', 'í', 'ǐ', 'ì']],
    ['ǐ', '三声拐弯 ǐ', '像小对勾先下再上的是第三声 ǐ！', ['ī', 'í', 'ǐ', 'ì']],
    ['ū', '一声平 ū', '平平坦坦直直走的是第一声 ū！', ['ū', 'ú', 'ǔ', 'ù']],
    ['ù', '四声降 ù', '像滑滑梯往下冲的是第四声 ù！', ['ū', 'ú', 'ǔ', 'ù']],
  ];
  const pictos: [string, string, string, string, [string, string][]][] = [
    ['🔥', '火', '像熊熊燃烧跳动的火苗！', '看哪一个字像跳动的火焰', [['火', '🔥'], ['水', '💧'], ['日', '☀️'], ['口', '👄']]],
    ['💧', '水', '中间一道水流，两边溅起小水花！', '像清清流淌的小河水', [['山', '⛰️'], ['水', '💧'], ['木', '🌲'], ['田', '🌾']]],
    ['☀️', '日', '方框里面一道光，代表圆圆的太阳！', '代表天上发光发热的太阳', [['日', '☀️'], ['月', '🌙'], ['耳', '👂'], ['目', '👁️']]],
    ['🌲', '木', '一横像树枝，一竖像树干，撇捺像树根！', '像一棵挺拔的大树', [['目', '👁️'], ['口', '👄'], ['木', '🌲'], ['火', '🔥']]],
    ['🌾', '田', '四四方方的地里画着田埂！', '像一块块整整齐齐的农田', [['田', '🌾'], ['日', '☀️'], ['手', '✋'], ['人', '🧑']]],
    ['👄', '口', '方方正正一个框，像张开的嘴巴！', '代表说话吃饭的小嘴巴', [['口', '👄'], ['山', '⛰️'], ['足', '🦶'], ['云', '☁️']]],
    ['👁️', '目', '里面有两道小横，像明亮的眼睛！', '代表看风景的眼睛', [['耳', '👂'], ['目', '👁️'], ['火', '🔥'], ['水', '💧']]],
    ['✋', '手', '弯弯小钩像伸出的手掌和手指！', '代表干活画画的小手', [['手', '✋'], ['月', '🌙'], ['木', '🌲'], ['田', '🌾']]],
    ['🧑', '人', '一撇一捺互相支撑，像大步走路的人！', '像两个人互相依靠', [['人', '🧑'], ['日', '☀️'], ['口', '👄'], ['雨', '🌧️']]],
  ];

  const out: QuestionItem[] = [];
  tones.forEach(([sym, lbl, hint, set], i) => {
    const num = String(i + 4).padStart(2, '0');
    const c = pickCity(i);
    const vc = pickCity(i + 3);
    const alt = tones[(i + 1) % tones.length];
    out.push({
      id: `k3-chinese-${num}`,
      grade: 'k3',
      subject: 'chinese',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `找一找：${sym}`,
      voiceText: `拼音声调瞄准！${lbl}，快找出头顶戴着正确声调帽子的${sym}吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'pinyin-tone', highlightSymbol: sym, caption: lbl },
      options: set.map((s, oi) => ({ id: `k3ct${num}-${oi}`, label: s, emoji: ['➡️', '↗️', '〰️', '↘️'][oi], audioText: s })),
      correctAnswer: `k3ct${num}-${set.indexOf(sym)}`,
      scaffold: {
        title: '声调儿歌小帮手',
        steps: ['记住口诀：一声平，二声扬，三声拐弯，四声降！', hint],
        visualType: 'phonics',
        visualData: `─ 一声 | ／ 二声 | ∨ 三声 | ＼ 四声`,
        voicePrompt: `记住儿歌：一声平，二声扬，三声拐弯，四声降！${hint}`,
      },
      explanation: `瞄准太准啦！${lbl}！`,
      variant: {
        id: `k3-chinese-${num}-v`,
        grade: 'k3',
        subject: 'chinese',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `找一找：${alt[0]}`,
        voiceText: `再瞄准一次！找出${alt[1]}的卡片吧！`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'pinyin-tone', highlightSymbol: alt[0], caption: alt[1] },
        options: alt[3].map((s, oi) => ({ id: `k3ct${num}v-${oi}`, label: s, emoji: ['➡️', '↗️', '〰️', '↘️'][oi], audioText: s })),
        correctAnswer: `k3ct${num}v-${alt[3].indexOf(alt[0])}`,
        scaffold: {
          title: '看小帽子方向',
          steps: [alt[2], '对比四个字母头顶的小符号！'],
          visualType: 'phonics',
          visualData: `目标声调：${alt[1]}`,
          voicePrompt: `${alt[2]}再仔细看看小帽子的方向！`,
        },
        explanation: `全对啦！就是 ${alt[1]}！`,
      },
    });
  });

  pictos.forEach(([em, ch, desc, hint, opts], i) => {
    const num = String(i + 10).padStart(2, '0');
    const c = pickCity(i + 2);
    const vc = pickCity(i + 5);
    const alt = pictos[(i + 3) % pictos.length];
    out.push({
      id: `k3-chinese-${num}`,
      grade: 'k3',
      subject: 'chinese',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i + 1),
      prompt: `${em} 是哪个字？`,
      voiceText: `象形字猜一猜！古人照着这个图画造出了哪个汉字？${desc}点选卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'char-picture', leftEmoji: em, highlightSymbol: ch, caption: '看图猜象形字' },
      options: opts.map(([l, e], oi) => ({ id: `k3cp${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `k3cp${num}-${opts.findIndex(([l]) => l === ch)}`,
      scaffold: {
        title: '古人造字小秘密',
        steps: [desc, hint],
        visualType: 'poem-scene',
        visualData: `${em} → 像画出来的汉字`,
        voicePrompt: `${desc}${hint}！`,
      },
      explanation: `识字小达人！${em} 演变成今天的“${ch}”字！`,
      variant: {
        id: `k3-chinese-${num}-v`,
        grade: 'k3',
        subject: 'chinese',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 4),
        prompt: `${alt[0]} 是哪个字？`,
        voiceText: `再猜一个象形字！${alt[2]}点选正确卡片吧！`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'char-picture', leftEmoji: alt[0], highlightSymbol: alt[1], caption: '看画认汉字' },
        options: rotate(alt[4], 2).map(([l, e], oi) => ({ id: `k3cp${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `k3cp${num}v-${rotate(alt[4], 2).findIndex(([l]) => l === alt[1])}`,
        scaffold: {
          title: '比一比字形',
          steps: [alt[2], alt[3]],
          visualType: 'poem-scene',
          visualData: `${alt[0]} → ${alt[3]}`,
          voicePrompt: `${alt[2]}点小喇叭听听每个字的读音！`,
        },
        explanation: `太棒啦！${alt[0]} 就是“${alt[1]}”字！`,
      },
    });
  });

  return out;
}

function genK3English(): QuestionItem[] {
  const phonics: [string, string, string, string, string][] = [
    ['D', '/d/', 'Duck', '🦆', '小鸭'],
    ['F', '/f/', 'Fish', '🐟', '小鱼'],
    ['G', '/g/', 'Grape', '🍇', '葡萄'],
    ['H', '/h/', 'Hat', '🎩', '帽子'],
    ['L', '/l/', 'Lion', '🦁', '狮子'],
    ['M', '/m/', 'Milk', '🥛', '牛奶'],
    ['P', '/p/', 'Pig', '🐷', '小猪'],
    ['R', '/r/', 'Rabbit', '🐰', '小兔'],
    ['S', '/s/', 'Sun', '☀️', '太阳'],
    ['T', '/t/', 'Tiger', '🐯', '老虎'],
    ['A', '/æ/', 'Apple', '🍎', '苹果'],
    ['E', '/e/', 'Egg', '🥚', '鸡蛋'],
    ['K', '/k/', 'Key', '🔑', '钥匙'],
    ['N', '/n/', 'Nose', '👃', '鼻子'],
    ['W', '/w/', 'Whale', '🐳', '鲸鱼'],
  ];

  return phonics.map(([letter, ipa, word, em, zh], i) => {
    const num = String(i + 4).padStart(2, '0');
    const c = pickCity(i);
    const vc = pickCity(i + 5);
    const dists = [phonics[(i + 2) % phonics.length], phonics[(i + 5) % phonics.length], phonics[(i + 8) % phonics.length]];
    const opts = rotate([phonics[i], ...dists], i % 4);
    const vIt = phonics[(i + 1) % phonics.length];
    const vOpts = rotate([vIt, phonics[(i + 4) % phonics.length], phonics[(i + 7) % phonics.length], phonics[(i + 10) % phonics.length]], (i + 1) % 4);
    return {
      id: `k3-english-${num}`,
      grade: 'k3',
      subject: 'english',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `首字母 ${letter} 找朋友`,
      voiceText: `Letter ${letter}! Which word starts with ${letter}, like ${word}? Tap the card!`,
      voiceLang: 'en-US',
      visualScene: { kind: 'phonics-card', highlightSymbol: `${letter}`, leftEmoji: em, caption: `${letter} ${ipa}` },
      options: opts.map(([, , w, e, cn], oi) => ({ id: `k3en${num}-${oi}`, label: `${w} ${cn}`, emoji: e, audioText: w })),
      correctAnswer: `k3en${num}-${opts.findIndex(([, , w]) => w === word)}`,
      scaffold: {
        title: `Phonics 首字母 ${letter}`,
        steps: [
          `看单词最前面的第一个大写字母是不是 ${letter}！`,
          `点小喇叭听一听哪个词发 ${ipa} 音开头！`,
        ],
        visualType: 'phonics',
        visualData: `[${letter}]___ → 发音 ${ipa}`,
        voicePrompt: `找一找哪一个英文单词第一个字母是${letter}哦！`,
      },
      explanation: `Phonics 真棒！${word} 以字母 ${letter} 开头，发 ${ipa} 音！`,
      variant: {
        id: `k3-english-${num}-v`,
        grade: 'k3',
        subject: 'english',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `首字母 ${vIt[0]} 找朋友`,
        voiceText: `Find the word that starts with letter ${vIt[0]}!`,
        voiceLang: 'en-US',
        visualScene: { kind: 'phonics-card', highlightSymbol: vIt[0], leftEmoji: vIt[3], caption: `${vIt[0]} ${vIt[1]}` },
        options: vOpts.map(([, , w, e, cn], oi) => ({ id: `k3en${num}v-${oi}`, label: `${w} ${cn}`, emoji: e, audioText: w })),
        correctAnswer: `k3en${num}v-${vOpts.findIndex(([, , w]) => w === vIt[2])}`,
        scaffold: {
          title: `再找字母 ${vIt[0]}`,
          steps: [
            `观察每个单词开头的第一个字母是不是 ${vIt[0]}。`,
            `听发音，找 ${vIt[1]} 开头的伙伴！`,
          ],
          visualType: 'phonics',
          visualData: `[${vIt[0]}]___ → ${vIt[1]}`,
          voicePrompt: `看看哪个单词的首字母是${vIt[0]}呢？`,
        },
        explanation: `Great! ${vIt[2]} 以字母 ${vIt[0]} 开头！`,
      },
    };
  });
}

function genK3Jiangsu(): QuestionItem[] {
  const bank: [JiangsuCityId, string, string, string, string, [string, string][], string][] = [
    ['suzhou', '哪个对称？', '苏州花窗两边一样美，下面哪个图案也是左右对称的？', '蝴蝶', '🦋', [['蝴蝶', '🦋'], ['小旗', '🚩'], ['茶杯', '☕'], ['球鞋', '👟']], '沿着正中间对折，左右两边一模一样'],
    ['nanjing', '长江大桥几层？', '雄伟的南京长江大桥上下有几层呀？', '两层', '🌉', [['一层', '1️⃣'], ['两层', '2️⃣'], ['五层', '5️⃣'], ['十层', '🔟']], '上层跑汽车，下层跑火车，合起来几层？'],
    ['wuxi', '太湖有啥水果？', '无锡阳山最有名、夏天香甜多汁的水果是？', '水蜜桃', '🍑', [['水蜜桃', '🍑'], ['椰子', '🥥'], ['榴莲', '🍈'], ['牛油果', '🥑']], '粉嘟嘟软绵绵的江南名果'],
    ['yangzhou', '大运河跑啥？', '扬州京杭大运河上南来北往运输货物的是谁？', '大货船', '🚢', [['大货船', '🚢'], ['小飞机', '✈️'], ['推土机', '🚜'], ['自行车', '🚲']], '在水面上漂浮航行的交通工具'],
    ['yancheng', '湿地谁住着？', '盐城湿地保护着头顶红红的珍稀鸟类和麋鹿，红顶鸟是谁？', '丹顶鹤', '🦢', [['丹顶鹤', '🦢'], ['小麻雀', '🐦'], ['大公鸡', '🐓'], ['小企鹅', '🐧']], '“丹”是红色的意思，头顶有一抹红'],
    ['xuzhou', '徐州造什么？', '徐州是中国著名的工程机械之都，擅长制造什么大家伙？', '挖掘机', '🚜', [['挖掘机', '🚜'], ['小风筝', '🪁'], ['毛绒熊', '🧸'], ['冰淇淋', '🍦']], '工地上力气超大的黄澄澄钢铁伙伴'],
    ['changzhou', '磁铁吸什么？', '工地大磁铁能稳稳吸住下面哪一样东西？', '铁钉', '🔩', [['铁钉', '🔩'], ['塑料尺', '📏'], ['木积木', '🪵'], ['小橡皮', '🧽']], '磁铁又叫吸铁石，专吸铁做的东西'],
    ['nantong', '什么能发电？', '南通海边高大的白色大风车靠什么力量转起来发电？', '海风', '🌬️', [['海风', '🌬️'], ['雪花', '❄️'], ['巧克力', '🍫'], ['气球', '🎈']], '呼呼吹过的自然风力'],
    ['lianyungang', '盐从哪晒出来？', '连云港海边盐田里洁白的海盐，是用什么晒出来的？', '海水', '🌊', [['海水', '🌊'], ['牛奶', '🥛'], ['果汁', '🧃'], ['彩虹', '🌈']], '咸咸的大海里藏着丰富的盐分'],
    ['huaian', '冰块化了变？', '科学小观察：把冰块放在温暖的太阳下，会变成什么？', '水', '💧', [['水', '💧'], ['石头', '🪨'], ['木头', '🪵'], ['沙子', '🏖️']], '冰是固体水，受热会融化回液体'],
    ['zhenjiang', '香醋啥味道？', '镇江香醋远近闻名，闻一闻尝一尝是什么味道？', '酸酸的', '🍶', [['酸酸的', '🍶'], ['甜丝丝', '🍬'], ['辣乎乎', '🌶️'], ['苦巴巴', '☕']], '吃汤包时蘸一点开胃又提鲜'],
    ['taizhou', '什么能漂起来？', '科学小实验：把下面哪样放进水盆里会稳稳浮在水面？', '小木船', '⛵', [['小木船', '⛵'], ['小铁球', '⚫'], ['鹅卵石', '🪨'], ['大铁锁', '🔒']], '木头比石头和铁轻很多，能浮在水面'],
    ['suqian', '春天开啥花？', '宿迁三台山春天万花齐放，哪样最能吸引小蜜蜂？', '梨花', '🌼', [['梨花', '🌼'], ['雪人', '⛄'], ['冰块', '🧊'], ['月亮', '🌙']], '春天温暖时盛开、甜甜有花蜜的花朵'],
    ['suzhou', '哪个像圆形？', '苏州园林月亮门弯弯圆圆，下面哪个图案和它形状一样？', '圆盘子', '⭕', [['圆盘子', '⭕'], ['三角尺', '📐'], ['方书本', '📕'], ['长砖块', '🧱']], '没有尖尖角、圆溜溜一圈的图形'],
    ['nanjing', '雨后有啥？', '夏天下完雨太阳出来，天空中常弯起七彩什么桥？', '彩虹', '🌈', [['彩虹', '🌈'], ['月亮', '🌙'], ['雪花', '❄️'], ['流星', '🌠']], '阳光穿过雨滴折射出的红橙黄绿蓝靛紫'],
  ];

  return bank.map(([cityId, prompt, voice, ansLabel, ansEmoji, opts, hint], i) => {
    const num = String(i + 4).padStart(2, '0');
    const alt = bank[(i + 5) % bank.length];
    return {
      id: `k3-jiangsu-${num}`,
      grade: 'k3',
      subject: 'jiangsu',
      cityId,
      interaction: 'choice',
      sceneTitle: `${CITIES.find((c) => c.id === cityId)?.site ?? '江苏工地'}`,
      vehicleId: pickVeh(i),
      prompt,
      voiceText: `${voice}听完选项点大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: ansEmoji, caption: prompt },
      options: opts.map(([l, e], oi) => ({ id: `k3j${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `k3j${num}-${opts.findIndex(([l]) => l === ansLabel)}`,
      scaffold: {
        title: '小科学家来帮忙',
        steps: [hint, '对照生活小经验再点选！'],
        visualType: 'poem-scene',
        visualData: `${ansEmoji} 线索：${hint}`,
        voicePrompt: `${hint}！再听小喇叭选一选吧。`,
      },
      explanation: `棒极了！正确答案是 ${ansEmoji} ${ansLabel}！`,
      variant: {
        id: `k3-jiangsu-${num}-v`,
        grade: 'k3',
        subject: 'jiangsu',
        cityId: alt[0],
        interaction: 'choice',
        sceneTitle: `${CITIES.find((c) => c.id === alt[0])?.site ?? '江苏工地'}`,
        vehicleId: pickVeh(i + 2),
        prompt: alt[1],
        voiceText: `再挑战一个科学小发现！${alt[2]}`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: alt[4], caption: alt[1] },
        options: rotate(alt[5], 1).map(([l, e], oi) => ({ id: `k3j${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `k3j${num}v-${rotate(alt[5], 1).findIndex(([l]) => l === alt[3])}`,
        scaffold: {
          title: '观察小窍门',
          steps: [alt[6], '想想看哪一个最符合自然规律！'],
          visualType: 'poem-scene',
          visualData: `${alt[4]} 线索：${alt[6]}`,
          voicePrompt: `${alt[6]}，点选正确卡片吧！`,
        },
        explanation: `科学小达人！就是 ${alt[4]} ${alt[3]}！`,
      },
    };
  });
}

// ============================================================================
// 3. G1 EXTRA (14 math, 14 chinese, 15 english, 15 jiangsu => 18 per cell)
// ============================================================================
function genG1Math(): QuestionItem[] {
  const pairs: [number, number, number, number][] = [
    [11, 9, 12, 9], [12, 8, 13, 8], [13, 6, 14, 6], [14, 7, 15, 7],
    [15, 9, 16, 9], [16, 7, 17, 7], [17, 8, 18, 9], [11, 6, 12, 7],
    [13, 5, 14, 5], [15, 6, 16, 8],
  ];
  const tens: [number, number, '+' | '-', number, number, '+' | '-'][] = [
    [20, 30, '+', 40, 20, '+'],
    [60, 20, '-', 70, 30, '-'],
    [50, 30, '+', 30, 50, '+'],
    [90, 40, '-', 80, 30, '-'],
  ];
  const out: QuestionItem[] = [];

  pairs.forEach(([a, b, va, vb], i) => {
    const num = String(i + 5).padStart(2, '0');
    const ans = a - b;
    const vans = va - vb;
    const c = pickCity(i);
    const vc = pickCity(i + 3);
    out.push({
      id: `g1-math-${num}`,
      grade: 'g1',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `【破十法】工地有 ${a} 根钢筋，用去 ${b} 根，还剩几根？（${a} - ${b} = ?）`,
      voiceText: `工地有${a}根钢筋，用去了${b}根，还剩几根？用破十法算一算${a}减${b}等于几吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'equation-blocks', equation: `${a} - ${b} = ?`, leftCount: a, leftEmoji: '🔩', rightCount: b, caption: '用破十法试试！' },
      options: buildNumericChoices(ans, `g1m${num}`, '根', '🔩'),
      correctAnswer: `g1m${num}-${ans}`,
      scaffold: {
        title: '破十法两步算',
        steps: [`把 ${a} 分成 10 和 ${a - 10}，先算整十：10 - ${b} = ${10 - b}。`, `再把 ${10 - b} 和个位上的 ${a - 10} 加起来！`],
        visualType: 'number-bond',
        visualData: `${a} → 10 和 ${a - 10} | 10 - ${b} = ${10 - b} | ${10 - b} + ${a - 10} = ?`,
        voicePrompt: `把${a}分成十和${a - 10}，先算十减${b}等于${10 - b}，再加上${a - 10}等于几呢？`,
      },
      explanation: `算得真准！10 - ${b} = ${10 - b}，${10 - b} + ${a - 10} = ${ans}（根）！`,
      variant: {
        id: `g1-math-${num}-v`,
        grade: 'g1',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 1),
        prompt: `车库有 ${va} 辆工程车，出发 ${vb} 辆，还剩几辆？（${va} - ${vb} = ?）`,
        voiceText: `车库有${va}辆工程车，开走了${vb}辆，还剩几辆？算一算${va}减${vb}吧！`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'equation-blocks', equation: `${va} - ${vb} = ?`, leftCount: va, leftEmoji: '🚜', rightCount: vb, caption: '破十法算退位减' },
        options: buildNumericChoices(vans, `g1m${num}v`, '辆', '🚜'),
        correctAnswer: `g1m${num}v-${vans}`,
        scaffold: {
          title: '破十法再练一遍',
          steps: [`把 ${va} 分成 10 和 ${va - 10}，先算 10 - ${vb} = ${10 - vb}。`, `再把 ${10 - vb} 加上 ${va - 10} 得出结果！`],
          visualType: 'number-bond',
          visualData: `${va} → 10 和 ${va - 10} | 10 - ${vb} = ${10 - vb} | ${10 - vb} + ${va - 10} = ?`,
          voicePrompt: `先算十减${vb}等于${10 - vb}，再加上个位剩下的${va - 10}！`,
        },
        explanation: `稳稳算对！${va} - ${vb} = ${vans}（辆）！`,
      },
    });
  });

  tens.forEach(([a, b, op, va, vb, vop], i) => {
    const num = String(i + 15).padStart(2, '0');
    const ans = op === '+' ? a + b : a - b;
    const vans = vop === '+' ? va + vb : va - vb;
    const c = pickCity(i + 6);
    const vc = pickCity(i + 9);
    out.push({
      id: `g1-math-${num}`,
      grade: 'g1',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i + 2),
      prompt: `【整十数计算】${a} ${op} ${b} = ?`,
      voiceText: `整十数计算：${a}${op === '+' ? '加' : '减'}${b}等于多少？看成几个十来算吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'equation-blocks', equation: `${a} ${op} ${b} = ?`, caption: '几个十合起来/去掉' },
      options: buildNumericChoices(ans, `g1t${num}`, '', '🧱', [ans - 20, ans - 10, ans, ans + 10].filter((x) => x > 0).length === 4 ? [ans - 20, ans - 10, ans, ans + 10] : [10, 20, 30, 40].includes(ans) ? [10, 20, 30, 40] : [ans, ans + 10, ans + 20, ans + 30]),
      correctAnswer: `g1t${num}-${ans}`,
      scaffold: {
        title: '看成“几个十”',
        steps: [`${a} 是 ${a / 10} 个十，${b} 是 ${b / 10} 个十。`, `先算 ${a / 10} ${op} ${b / 10}，最后在结果后面添上一个 0！`],
        visualType: 'number-bond',
        visualData: `${a / 10}个十 ${op} ${b / 10}个十 = ?个十`,
        voicePrompt: `把${a}看成${a / 10}个十，${b}看成${b / 10}个十，算完再添零！`,
      },
      explanation: `口算小飞侠！${a} ${op} ${b} = ${ans}！`,
      variant: {
        id: `g1-math-${num}-v`,
        grade: 'g1',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 4),
        prompt: `【整十数计算】${va} ${vop} ${vb} = ?`,
        voiceText: `再来一道整十数计算：${va}${vop === '+' ? '加' : '减'}${vb}等于几？`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'equation-blocks', equation: `${va} ${vop} ${vb} = ?`, caption: '整十数口算' },
        options: buildNumericChoices(vans, `g1t${num}v`, '', '🧱', [vans - 20, vans - 10, vans, vans + 10].filter((x) => x > 0).length === 4 ? [vans - 20, vans - 10, vans, vans + 10] : [vans, vans + 10, vans + 20, vans + 30]),
        correctAnswer: `g1t${num}v-${vans}`,
        scaffold: {
          title: '十位相加减',
          steps: [`先看十位：${va / 10} ${vop} ${vb / 10}。`, '个位保持 0，得出整十结果！'],
          visualType: 'number-bond',
          visualData: `${va / 10}个十 ${vop} ${vb / 10}个十 = ?`,
          voicePrompt: `直接算十位上的数字${vop === '+' ? '相加' : '相减'}，个位写零！`,
        },
        explanation: `全对啦！${va} ${vop} ${vb} = ${vans}！`,
      },
    });
  });

  return out;
}

function genG1Chinese(): QuestionItem[] {
  const rads: [string, string, string, string, string, string, string][] = [
    ['睛', '目（目字旁）', '👁️', '青', '氵（三点水）', '水', '“眼睛”与看东西有关，选目字旁！'],
    ['情', '忄（竖心旁）', '❤️', '青', '日（日字旁）', '太阳', '“心情”与内心感受有关，选竖心旁！'],
    ['请', '讠（言字旁）', '💬', '青', '木（木字旁）', '树木', '“请坐”要用嘴说话，选言字旁！'],
    ['池', '氵（三点水）', '💧', '也', '土（提土旁）', '泥土', '“池塘”里有水，选三点水！'],
    ['地', '土（提土旁）', '🌍', '也', '氵（三点水）', '水', '“大地/草地”是土地，选提土旁！'],
    ['他', '亻（单人旁）', '👦', '也', '女（女字旁）', '女生', '男“他”指人，选单人旁！'],
    ['她', '女（女字旁）', '👧', '也', '亻（单人旁）', '男生', '女“她”指女性，选女字旁！'],
    ['江', '氵（三点水）', '🌊', '工', '土（提土旁）', '泥土', '长江有滚滚江水，选三点水！'],
    ['红', '纟（绞丝旁）', '🧵', '工', '氵（三点水）', '水', '红色最早与丝线染色有关，选绞丝旁！'],
    ['妈', '女（女字旁）', '👩', '马', '口（口字旁）', '嘴', '妈妈是女性，左边选女字旁！'],
  ];
  const poems: [string, string, string, string, [string, string][]][] = [
    ['《静夜思》', '床前明月光，下一句是什么？', '疑是地上霜', '🌙', [['疑是地上霜', '❄️'], ['低头思故乡', '🏠'], ['红掌拨清波', '🦢'], ['莲叶何田田', '🪷']]],
    ['《静夜思》', '举头望明月，下一句是什么？', '低头思故乡', '🏠', [['低头思故乡', '🏠'], ['疑是地上霜', '❄️'], ['处处闻啼鸟', '🐦'], ['春眠不觉晓', '🌸']]],
    ['《画》', '远看山有色，下一句是什么？', '近听水无声', '🖼️', [['近听水无声', '💧'], ['春去花还在', '🌺'], ['人来鸟不惊', '🐦'], ['白毛浮绿水', '🦢']]],
    ['《悯农》', '谁知盘中餐，下一句是什么？', '粒粒皆辛苦', '🍚', [['粒粒皆辛苦', '🌾'], ['汗滴禾下土', '☀️'], ['夜来风雨声', '🌧️'], ['花落知多少', '🌸']]],
  ];

  const out: QuestionItem[] = [];
  rads.forEach(([ch, leftLbl, leftEm, rightLbl, distLbl, , tip], i) => {
    const num = String(i + 5).padStart(2, '0');
    const c = pickCity(i);
    const vc = pickCity(i + 4);
    const alt = rads[(i + 2) % rads.length];
    out.push({
      id: `g1-chinese-${num}`,
      grade: 'g1',
      subject: 'chinese',
      cityId: c.id,
      interaction: 'assemble',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `【偏旁拼字】按从左到右顺序，拼出汉字“${ch}”！`,
      voiceText: `偏旁挖掘机拼字啦！请你按从左到右的顺序，用正确的偏旁拼出汉字${ch}吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'char-picture', leftEmoji: leftEm, highlightSymbol: ch, caption: `左偏旁 + 右声旁` },
      options: [
        { id: `g1r${num}-r`, label: rightLbl, emoji: '✨', audioText: rightLbl },
        { id: `g1r${num}-d`, label: distLbl, emoji: '❓', audioText: distLbl },
        { id: `g1r${num}-l`, label: leftLbl, emoji: leftEm, audioText: leftLbl },
      ],
      correctOrder: [`g1r${num}-l`, `g1r${num}-r`],
      scaffold: {
        title: '形声字偏旁表义',
        steps: [tip, `右边声旁放“${rightLbl}”，按先左后右装进槽位！`],
        visualType: 'phonics',
        visualData: `[表义偏旁] + [${rightLbl}] = ${ch}`,
        voicePrompt: `${tip}左边选正确的表义偏旁，右边放${rightLbl}！`,
      },
      explanation: `拼字成功！${leftLbl} + ${rightLbl} = “${ch}”！`,
      variant: {
        id: `g1-chinese-${num}-v`,
        grade: 'g1',
        subject: 'chinese',
        cityId: vc.id,
        interaction: 'assemble',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `【偏旁拼字】再按从左到右拼出汉字“${alt[0]}”！`,
        voiceText: `再拼一个汉字！按从左到右顺序拼出${alt[0]}字吧！`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'char-picture', leftEmoji: alt[2], highlightSymbol: alt[0], caption: `左右拼出 ${alt[0]}` },
        options: [
          { id: `g1r${num}v-d`, label: alt[4], emoji: '❓', audioText: alt[4] },
          { id: `g1r${num}v-r`, label: alt[3], emoji: '✨', audioText: alt[3] },
          { id: `g1r${num}v-l`, label: alt[1], emoji: alt[2], audioText: alt[1] },
        ],
        correctOrder: [`g1r${num}v-l`, `g1r${num}v-r`],
        scaffold: {
          title: '先左后右拼形声字',
          steps: [alt[6], `右边搭配声旁“${alt[3]}”！`],
          visualType: 'phonics',
          visualData: `[偏旁] + [${alt[3]}] = ${alt[0]}`,
          voicePrompt: `${alt[6]}右边再放${alt[3]}就能拼成${alt[0]}啦！`,
        },
        explanation: `全对！“${alt[0]}”是由 ${alt[1]} 和 ${alt[3]} 组成的！`,
      },
    });
  });

  poems.forEach(([title, prompt, ans, em, opts], i) => {
    const num = String(i + 15).padStart(2, '0');
    const c = pickCity(i + 5);
    const vc = pickCity(i + 8);
    const alt = poems[(i + 1) % poems.length];
    out.push({
      id: `g1-chinese-${num}`,
      grade: 'g1',
      subject: 'chinese',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i + 3),
      prompt: `${title}：${prompt}`,
      voiceText: `必背古诗${title}，${prompt}点选正确诗句吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: em, caption: title },
      options: opts.map(([l, e], oi) => ({ id: `g1p${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `g1p${num}-${opts.findIndex(([l]) => l === ans)}`,
      scaffold: {
        title: `背诵${title}接龙`,
        steps: ['把整首诗轻轻从头背到这一句。', '注意上下两句意境和押韵呼应！'],
        visualType: 'poem-scene',
        visualData: `${em} ${title}`,
        voicePrompt: `把${title}从头轻轻背一遍，就能自然接上下一句啦！`,
      },
      explanation: `背得真熟！${prompt.replace('下一句是什么？', '')}${ans}！`,
      variant: {
        id: `g1-chinese-${num}-v`,
        grade: 'g1',
        subject: 'chinese',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 1),
        prompt: `${alt[0]}：${alt[1]}`,
        voiceText: `再背一首${alt[0]}：${alt[1]}`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: alt[3], caption: alt[0] },
        options: rotate(alt[4], 1).map(([l, e], oi) => ({ id: `g1p${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `g1p${num}v-${rotate(alt[4], 1).findIndex(([l]) => l === alt[2])}`,
        scaffold: {
          title: `接龙${alt[0]}`,
          steps: ['回忆这首古诗描绘的画面。', '点小喇叭听读音对比一下！'],
          visualType: 'poem-scene',
          visualData: `${alt[3]} ${alt[0]}`,
          voicePrompt: `跟着节奏把${alt[0]}再读一遍！`,
        },
        explanation: `满分！就是“${alt[2]}”！`,
      },
    });
  });

  return out;
}

function genG1English(): QuestionItem[] {
  const cvc: [string, string, string, string][] = [
    ['pig', '小猪', '🐷', 'a'], ['hat', '帽子', '🎩', 'o'], ['bed', '小床', '🛏️', 'i'],
    ['pen', '钢笔', '🖊️', 'a'], ['cup', '水杯', '🥤', 'e'], ['box', '盒子', '📦', 'u'],
    ['map', '地图', '🗺️', 'e'], ['bag', '书包', '🎒', 'i'], ['net', '渔网', '🕸️', 'o'],
    ['fan', '风扇', '🪭', 'u'], ['van', '厢车', '🚐', 'o'], ['red', '红色', '🔴', 'a'],
    ['fox', '狐狸', '🦊', 'e'], ['log', '圆木', '🪵', 'i'], ['hen', '母鸡', '🐔', 'o'],
  ];

  return cvc.map(([word, zh, em, dist], i) => {
    const num = String(i + 4).padStart(2, '0');
    const [a, b, d] = word.split('');
    const alt = cvc[(i + 2) % cvc.length];
    const [va, vb, vd] = alt[0].split('');
    const c = pickCity(i);
    const vc = pickCity(i + 4);
    return {
      id: `g1-english-${num}`,
      grade: 'g1',
      subject: 'english',
      cityId: c.id,
      interaction: 'assemble',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `【CVC 拼词】拼出“${zh}”${em}！`,
      voiceText: `Spell the word ${word}! ${a}, ${b}, ${d}, ${word}!`,
      voiceLang: 'en-US',
      visualScene: { kind: 'phonics-card', highlightSymbol: `${em}`, caption: `听音拼 3 个字母` },
      options: [
        { id: `g1cv${num}-3`, label: d, emoji: '📦', audioText: d },
        { id: `g1cv${num}-1`, label: a, emoji: '📦', audioText: a },
        { id: `g1cv${num}-x`, label: dist, emoji: '📦', audioText: dist },
        { id: `g1cv${num}-2`, label: b, emoji: '📦', audioText: b },
      ],
      correctOrder: [`g1cv${num}-1`, `g1cv${num}-2`, `g1cv${num}-3`],
      scaffold: {
        title: `三音拆解拼 ${word}`,
        steps: [
          `听开头的辅音、中间的短元音和结尾的尾音，共 3 个字母！`,
          `中间的元音字母是 ${b}，不要装进干扰字母哦！`,
        ],
        visualType: 'phonics',
        visualData: `${a} + ${b} + ? = ${word}`,
        voicePrompt: `按三个拍子拼一拼：第一个音放字母${a}，中间放字母${b}，最后一个音自己找！`,
      },
      explanation: `Super! ${a}-${b}-${d} 拼成 ${word}（${zh}）！`,
      variant: {
        id: `g1-english-${num}-v`,
        grade: 'g1',
        subject: 'english',
        cityId: vc.id,
        interaction: 'assemble',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `【CVC 拼词】拼出“${alt[1]}”${alt[2]}！`,
        voiceText: `Now spell the word ${alt[0]}!`,
        voiceLang: 'en-US',
        visualScene: { kind: 'phonics-card', highlightSymbol: `${alt[2]}`, caption: `听音拼出单词` },
        options: [
          { id: `g1cv${num}v-2`, label: vb, emoji: '📦', audioText: vb },
          { id: `g1cv${num}v-x`, label: alt[3], emoji: '📦', audioText: alt[3] },
          { id: `g1cv${num}v-3`, label: vd, emoji: '📦', audioText: vd },
          { id: `g1cv${num}v-1`, label: va, emoji: '📦', audioText: va },
        ],
        correctOrder: [`g1cv${num}v-1`, `g1cv${num}v-2`, `g1cv${num}v-3`],
        scaffold: {
          title: `再练 CVC 拼词`,
          steps: [
            `慢读拆音：首音 ${va} → 中间元音 ${vb} → 尾音！`,
            '多余的干扰箱不要装进槽位！',
          ],
          visualType: 'phonics',
          visualData: `${va} + ${vb} + ?`,
          voicePrompt: `开头放字母${va}，中间元音放字母${vb}，再找尾音字母！`,
        },
        explanation: `Awesome! ${va}-${vb}-${vd} = ${alt[0]}（${alt[1]}）！`,
      },
    };
  });
}

function genG1Jiangsu(): QuestionItem[] {
  const bank: [JiangsuCityId, string, string, string, [string, string][], string][] = [
    ['nanjing', '南京的市花是什么花？', '梅花', '🌺', [['梅花', '🌺'], ['荷花', '🪷'], ['玫瑰', '🌹'], ['仙人掌', '🌵']], '冬末初春南京梅花山万树齐放的花'],
    ['suzhou', '苏州园林被誉为“甲天下”的是？', '古典园林', '🏯', [['古典园林', '🏯'], ['大沙漠', '🏜️'], ['大雪山', '🏔️'], ['热带雨林', '🌴']], '拙政园、留园、狮子林都属于这类建筑'],
    ['wuxi', '哪座淡水湖在无锡南边？', '太湖', '🌊', [['太湖', '🌊'], ['西湖', '🛶'], ['青海湖', '🏔️'], ['鄱阳湖', '🐦']], '江苏南部的五大淡水湖之一'],
    ['yangzhou', '扬州著名的标志性古桥是？', '五亭桥', '🌉', [['五亭桥', '🌉'], ['金门大桥', '🌁'], ['赵州桥', '🧱'], ['卢沟桥', '🦁']], '瘦西湖上建有五座亭子的美丽石桥'],
    ['xuzhou', '徐州历史上有名的文化是？', '两汉文化', '📜', [['两汉文化', '📜'], ['玛雅文化', '🗿'], ['北欧文化', '⛵'], ['非洲鼓乐', '🥁']], '徐州是汉高祖刘邦的故乡'],
    ['changzhou', '下面哪个东西不能被磁铁吸起？', '塑料瓶', '🍼', [['塑料瓶', '🍼'], ['铁钥匙', '🔑'], ['大头针', '📌'], ['铁扳手', '🔧']], '磁铁只吸铁、镍等磁性金属'],
    ['nantong', '把一勺面粉放进水里搅拌会？', '变浑浊不易溶解', '🥛', [['变浑浊不易溶解', '🥛'], ['立刻变成糖水', '🍬'], ['飘成小铁块', '🔩'], ['飞到空气里', '🎈']], '面粉不像食盐白糖那样完全溶解'],
    ['lianyungang', '晒盐场上白色海盐来自？', '蒸发海水', '🧂', [['蒸发海水', '🧂'], ['烧干牛奶', '🥛'], ['敲碎石头', '🪨'], ['摘树叶子', '🍃']], '阳光晒干海水里的水分后留下的结晶'],
    ['yancheng', '江苏哪座城市濒临黄海湿地？', '盐城', '🦢', [['盐城', '🦢'], ['南京', '🌉'], ['苏州', '🏯'], ['无锡', '🌸']], '丹顶鹤和麋鹿的世界自然遗产家乡'],
    ['huaian', '淮安位于江苏哪条大水道上？', '京杭大运河', '🚢', [['京杭大运河', '🚢'], ['亚马逊河', '🌳'], ['尼罗河', '🏜️'], ['莱茵河', '🏰']], '古代连接北京与杭州的南北大运河'],
    ['zhenjiang', '下列哪样物质能溶解在水里？', '白糖', '🍬', [['白糖', '🍬'], ['小石子', '🪨'], ['铁钉', '🔩'], ['食用油', '🛢️']], '放进水里搅一搅就变成甜甜透明溶液'],
    ['taizhou', '下列哪样工具能帮我们看清微小的叶脉？', '放大镜', '🔍', [['放大镜', '🔍'], ['大扫把', '🧹'], ['足球', '⚽'], ['木勺子', '🥄']], '中间厚边缘薄、能把物体放大的透镜'],
    ['suqian', '植物生长除了土壤和水分，还需要？', '阳光和空气', '☀️', [['阳光和空气', '☀️'], ['汽水', '🥤'], ['电池', '🔋'], ['塑料袋', '🛍️']], '绿色叶子晒太阳才能制造养分'],
    ['nanjing', '下列哪种行为爱护校园花草？', '不摘花不踩草坪', '🌱', [['不摘花不踩草坪', '🌱'], ['摇晃小树苗', '🌳'], ['往花坛倒墨水', '🖋️'], ['踩进郁金香丛', '🌷']], '爱护植物从文明观赏开始'],
    ['suzhou', '晴天早晨太阳从哪边升起？', '东边', '🌅', [['东边', '🌅'], ['西边', '🌇'], ['北边', '⬆️'], ['南边', '⬇️']], '记住口诀“东升西落”'],
  ];

  return bank.map(([cityId, prompt, ans, em, opts, hint], i) => {
    const num = String(i + 4).padStart(2, '0');
    const alt = bank[(i + 4) % bank.length];
    return {
      id: `g1-jiangsu-${num}`,
      grade: 'g1',
      subject: 'jiangsu',
      cityId,
      interaction: 'choice',
      sceneTitle: `${CITIES.find((c) => c.id === cityId)?.site ?? '江苏工地'}`,
      vehicleId: pickVeh(i),
      prompt,
      voiceText: `${prompt}听完选项选一选吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: em, caption: '江苏与科学小探索' },
      options: opts.map(([l, e], oi) => ({ id: `g1j${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `g1j${num}-${opts.findIndex(([l]) => l === ans)}`,
      scaffold: {
        title: '小科学家思考线索',
        steps: [hint, '对照日常观察选出正确卡片！'],
        visualType: 'poem-scene',
        visualData: `${em} ${hint}`,
        voicePrompt: `${hint}！`,
      },
      explanation: `回答正确！${em} ${ans}！`,
      variant: {
        id: `g1-jiangsu-${num}-v`,
        grade: 'g1',
        subject: 'jiangsu',
        cityId: alt[0],
        interaction: 'choice',
        sceneTitle: `${CITIES.find((c) => c.id === alt[0])?.site ?? '江苏工地'}`,
        vehicleId: pickVeh(i + 2),
        prompt: alt[1],
        voiceText: `再考一题：${alt[1]}`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: alt[3], caption: '江苏与科学小探索' },
        options: rotate(alt[4], 1).map(([l, e], oi) => ({ id: `g1j${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `g1j${num}v-${rotate(alt[4], 1).findIndex(([l]) => l === alt[2])}`,
        scaffold: {
          title: '观察再推理',
          steps: [alt[5], '想想生活中看到的真实样子！'],
          visualType: 'poem-scene',
          visualData: `${alt[3]} ${alt[5]}`,
          voicePrompt: `${alt[5]}！`,
        },
        explanation: `全对啦！${alt[3]} ${alt[2]}！`,
      },
    };
  });
}

// ============================================================================
// 4. G2 EXTRA (13 math, 14 chinese, 15 english, 14 jiangsu => 18 per cell)
// ============================================================================
function genG2Math(): QuestionItem[] {
  const mults: [number, number, number, number][] = [
    [3, 7, 4, 7], [5, 6, 6, 6], [7, 8, 6, 9], [8, 9, 7, 9],
    [4, 8, 5, 9], [6, 7, 7, 7], [3, 9, 4, 9], [8, 8, 9, 9],
  ];
  const divs: [number, number, number, number][] = [
    [36, 6, 42, 6], [48, 8, 56, 8], [63, 9, 72, 9], [35, 5, 45, 5], [27, 3, 28, 4],
  ];
  const out: QuestionItem[] = [];

  mults.forEach(([a, b, va, vb], i) => {
    const num = String(i + 6).padStart(2, '0');
    const ans = a * b;
    const vans = va * vb;
    const c = pickCity(i);
    const vc = pickCity(i + 3);
    out.push({
      id: `g2-math-${num}`,
      grade: 'g2',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `【表内乘法】每排摆 ${a} 块地砖，摆 ${b} 排一共多少块？（${a} × ${b} = ?）`,
      voiceText: `每排摆${a}块地砖，摆${b}排一共需要多少块？想乘法口诀算一算${a}乘${b}吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'equation-blocks', equation: `${a} × ${b} = ?`, caption: '乘法口诀快速算' },
      options: buildNumericChoices(ans, `g2m${num}`, '块', '🧱', Array.from(new Set([ans - a, ans, ans + a, ans + b + (a === b ? 1 : 0)])).sort((x, y) => x - y)),
      correctAnswer: `g2m${num}-${ans}`,
      scaffold: {
        title: '用乘法口诀求积',
        steps: [`${b} 排每排 ${a} 块，就是求 ${b} 个 ${a} 相加。`, `背诵关于 ${Math.min(a, b)} 和 ${Math.max(a, b)} 的乘法口诀！`],
        visualType: 'line-diagram',
        visualData: `${a} × ${b} = ?`,
        voicePrompt: `想一想${Math.min(a, b)}的乘法口诀，算出${a}乘${b}是多少吧！`,
      },
      explanation: `口诀超熟练！${a} × ${b} = ${ans}（块）！`,
      variant: {
        id: `g2-math-${num}-v`,
        grade: 'g2',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `【表内乘法】每盒装 ${va} 颗螺丝，装 ${vb} 盒一共多少颗？（${va} × ${vb} = ?）`,
        voiceText: `每盒装${va}颗螺丝，装${vb}盒一共多少颗？`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'equation-blocks', equation: `${va} × ${vb} = ?`, caption: '表内乘法口诀' },
        options: buildNumericChoices(vans, `g2m${num}v`, '颗', '🔩', Array.from(new Set([vans - va, vans, vans + va, vans + vb + (va === vb ? 1 : 0)])).sort((x, y) => x - y)),
        correctAnswer: `g2m${num}v-${vans}`,
        scaffold: {
          title: '口诀算一算',
          steps: [`列乘法算式 ${va} × ${vb}。`, `背诵乘法口诀得出准确结果！`],
          visualType: 'line-diagram',
          visualData: `${va} × ${vb} = ?`,
          voicePrompt: `用乘法口诀算一算${va}乘${vb}等于几吧！`,
        },
        explanation: `全对啦！${va} × ${vb} = ${vans}（颗）！`,
      },
    });
  });

  divs.forEach(([a, b, va, vb], i) => {
    const num = String(i + 14).padStart(2, '0');
    const ans = a / b;
    const vans = va / vb;
    const c = pickCity(i + 5);
    const vc = pickCity(i + 8);
    out.push({
      id: `g2-math-${num}`,
      grade: 'g2',
      subject: 'math',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i + 3),
      prompt: `【表内除法】把 ${a} 箱建材平均分给 ${b} 支车队，每队几箱？（${a} ÷ ${b} = ?）`,
      voiceText: `把${a}箱建材平均分给${b}支车队，每队分到几箱？想乘法口诀求商吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'equation-blocks', equation: `${a} ÷ ${b} = ?`, caption: '想口诀求商' },
      options: buildNumericChoices(ans, `g2d${num}`, '箱', '📦'),
      correctAnswer: `g2d${num}-${ans}`,
      scaffold: {
        title: '用乘法口诀求商',
        steps: [`把 ${a} 平均分成 ${b} 份，列式 ${a} ÷ ${b}。`, `想一想：${b} × （ ）= ${a}？`],
        visualType: 'number-bond',
        visualData: `${b} × [ ? ] = ${a}`,
        voicePrompt: `想一想${b}乘几等于${a}呢？`,
      },
      explanation: `平均分小高手！${a} ÷ ${b} = ${ans}（箱）！`,
      variant: {
        id: `g2-math-${num}-v`,
        grade: 'g2',
        subject: 'math',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 1),
        prompt: `【表内除法】${va} ÷ ${vb} = ?`,
        voiceText: `算一算${va}除以${vb}等于多少呢？`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'equation-blocks', equation: `${va} ÷ ${vb} = ?`, caption: '口诀求商' },
        options: buildNumericChoices(vans, `g2d${num}v`, '', '📦'),
        correctAnswer: `g2d${num}v-${vans}`,
        scaffold: {
          title: '反推乘法口诀',
          steps: [`想 ${vb} 的乘法口诀：${vb} 乘几等于 ${va}？`, '口诀里缺的数就是除法算式的商！'],
          visualType: 'number-bond',
          visualData: `${vb} × [ ? ] = ${va}`,
          voicePrompt: `想想${vb}的乘法口诀，哪一句的得数是${va}？`,
        },
        explanation: `稳稳算对！${va} ÷ ${vb} = ${vans}！`,
      },
    });
  });

  return out;
}

function genG2Chinese(): QuestionItem[] {
  const bank: [string, string, string, [string, string][], string][] = [
    ['“现（ ）”与“（ ）见”，依次填？', '在、再', '✍️', [['在、再', '✍️'], ['再、在', '❓'], ['在、在', '1️⃣'], ['再、再', '2️⃣']], '“现在”表示时间用“在”，“再见”表示又一次用“再”'],
    ['“走（ ）”与“附（ ）”，依次填？', '进、近', '🚶', [['进、近', '🚶'], ['近、进', '❓'], ['进、进', '1️⃣'], ['近、近', '2️⃣']], '“走进”是动作（井），“附近”表距离（斤）'],
    ['“（ ）事”与“工（ ）”，依次填？', '做、作', '🛠️', [['做、作', '🛠️'], ['作、做', '❓'], ['坐、座', '🪑'], ['座、坐', '🪑']], '具体干活一般用“做事”，固定名词多用“工作”'],
    ['“口（ ）”与“（ ）水”，依次填？', '渴、喝', '💧', [['渴、喝', '💧'], ['喝、渴', '❓'], ['渴、渴', '1️⃣'], ['喝、喝', '2️⃣']], '口渴需要水（三点水），喝水要用嘴（口字旁）'],
    ['“（ ）经”与“可（ ）”，依次填？', '已、以', '✅', [['已、以', '✅'], ['以、已', '❓'], ['己、已', '1️⃣'], ['已、己', '2️⃣']], '“已经”半封口用“已”，“可以”用“以”'],
    ['“（ ）位”与“（ ）下”，依次填？', '座、坐', '🪑', [['座、坐', '🪑'], ['坐、座', '❓'], ['做、坐', '1️⃣'], ['作、座', '2️⃣']], '“座位”是名词带广字头，“坐下”是动作'],
    ['“气（ ）”与“拥（ ）”，依次填？', '泡、抱', '🫧', [['泡、抱', '🫧'], ['抱、泡', '❓'], ['炮、泡', '💥'], ['跑、抱', '🏃']], '水泡用三点水“泡”，拥抱用手“抱”'],
    ['“（ ）花”与“（ ）子”，依次填？', '桂、洼', '🌼', [['桂、洼', '🌼'], ['洼、桂', '❓'], ['娃、挂', '👶'], ['挂、娃', '🪝']], '桂花是木本植物用木字旁，水洼有水用三点水'],
    ['《登鹳雀楼》：白日依山尽，下句是？', '黄河入海流', '🌊', [['黄河入海流', '🌊'], ['更上一层楼', '🏯'], ['飞流直下尺', '💧'], ['独钓寒江雪', '❄️']], '先写夕阳与黄河奔流，再写“欲穷千里目”'],
    ['《登鹳雀楼》：欲穷千里目，下句是？', '更上一层楼', '🏯', [['更上一层楼', '🏯'], ['黄河入海流', '🌊'], ['疑是银河落', '✨'], ['一行白鹭上', '🐦']], '站得更高才能看得更远'],
    ['《夜宿山寺》：危楼高百尺，下句是？', '手可摘星辰', '⭐', [['手可摘星辰', '⭐'], ['恐惊天上人', '🤫'], ['床前明月光', '🌙'], ['春眠不觉晓', '🌸']], '夸张写出山寺高楼仿佛伸手就碰到星星'],
    ['《夜宿山寺》：不敢高声语，下句是？', '恐惊天上人', '🤫', [['恐惊天上人', '🤫'], ['手可摘星辰', '⭐'], ['低头思故乡', '🏠'], ['花落知多少', '🌺']], '怕大声说话惊动了天上的仙人'],
    ['《小儿垂钓》：路人借问遥招手，下句是？', '怕得鱼惊不应人', '🎣', [['怕得鱼惊不应人', '🎣'], ['侧坐莓苔草映身', '🌿'], ['两个黄鹂鸣翠柳', '🐦'], ['千里江陵一日还', '⛵']], '怕说话吓跑了快上钩的小鱼'],
    ['哪组词语全部是“ABB式”叠词？', '白茫茫、红彤彤、笑盈盈', '✨', [['白茫茫、红彤彤、笑盈盈', '✨'], ['高高兴兴、开开心心', '😄'], ['又大又圆、又细又长', '⭕'], ['自言自语、五光十色', '🌈']], 'ABB 式是一个字在前、两个相同字在后'],
  ];

  return bank.map(([prompt, ans, em, opts, hint], i) => {
    const num = String(i + 5).padStart(2, '0');
    const alt = bank[(i + 3) % bank.length];
    const c = pickCity(i);
    const vc = pickCity(i + 4);
    return {
      id: `g2-chinese-${num}`,
      grade: 'g2',
      subject: 'chinese',
      cityId: c.id,
      interaction: 'choice',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt,
      voiceText: `${prompt}看清字形和偏旁，点选正确卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: em, caption: '部编二年级语文' },
      options: opts.map(([l, e], oi) => ({ id: `g2c${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `g2c${num}-${opts.findIndex(([l]) => l === ans)}`,
      scaffold: {
        title: '偏旁与诗意双检法',
        steps: [hint, '结合具体词语或诗句上下句再读一遍！'],
        visualType: 'poem-scene',
        visualData: `${em} 线索：${hint}`,
        voicePrompt: `${hint}！`,
      },
      explanation: `回答正确！就是“${ans}”！`,
      variant: {
        id: `g2-chinese-${num}-v`,
        grade: 'g2',
        subject: 'chinese',
        cityId: vc.id,
        interaction: 'choice',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: alt[0],
        voiceText: `再来一题：${alt[0]}`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: alt[2], caption: '部编语文辨析' },
        options: rotate(alt[3], 1).map(([l, e], oi) => ({ id: `g2c${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `g2c${num}v-${rotate(alt[3], 1).findIndex(([l]) => l === alt[1])}`,
        scaffold: {
          title: '再辨一次',
          steps: [alt[4], '注意偏旁与词义搭配！'],
          visualType: 'poem-scene',
          visualData: `${alt[2]} ${alt[4]}`,
          voicePrompt: `${alt[4]}！`,
        },
        explanation: `全对！正确答案是“${alt[1]}”！`,
      },
    };
  });
}

function genG2English(): QuestionItem[] {
  const sents: [string[], string, string][] = [
    [['She', 'is', 'my', 'mother.'], '她是我的妈妈。', '👩'],
    [['He', 'is', 'my', 'brother.'], '他是我的哥哥。', '👦'],
    [['Look', 'at', 'my', 'car.'], '看我的小汽车。', '🚗'],
    [['Look', 'at', 'the', 'dog.'], '看这只小狗。', '🐶'],
    [['This', 'is', 'my', 'schoolbag.'], '这是我的书包。', '🎒'],
    [['This', 'is', 'a', 'red', 'apple.'], '这是一个红苹果。', '🍎'],
    [['I', 'like', 'blue', 'cars.'], '我喜欢蓝色小汽车。', '🚙'],
    [['I', 'like', 'sweet', 'pears.'], '我喜欢甜甜的梨。', '🍐'],
    [['Are', 'you', 'ready?'], '你准备好了吗？', '👍'],
    [['Open', 'the', 'door.'], '打开门。', '🚪'],
    [['Close', 'the', 'window.'], '关上窗户。', '🪟'],
    [['What', 'is', 'this?'], '这是什么？', '❓'],
    ['This is a green tree.'.split(' '), '这是一棵绿树。', '🌳'],
    ['She is my sister.'.split(' '), '她是我的妹妹。', '👧'],
    ['Look at the bus.'.split(' '), '看这辆公交车。', '🚌'],
  ];

  return sents.map(([words, zh, em], i) => {
    const num = String(i + 4).padStart(2, '0');
    const alt = sents[(i + 2) % sents.length];
    const c = pickCity(i);
    const vc = pickCity(i + 3);
    const shuf = rotate(words, 1);
    const vShuf = rotate(alt[0], 1);
    return {
      id: `g2-english-${num}`,
      grade: 'g2',
      subject: 'english',
      cityId: c.id,
      interaction: 'assemble',
      sceneTitle: c.site,
      vehicleId: pickVeh(i),
      prompt: `【译林衔接】拼出：${zh}`,
      voiceText: `${words.join(' ')} Build the sentence in order!`,
      voiceLang: 'en-US',
      visualScene: { kind: 'phonics-card', highlightSymbol: em, caption: zh },
      options: shuf.map((w, oi) => ({ id: `g2e${num}-${words.indexOf(w)}-${oi}`, label: w, emoji: '📦', audioText: w })),
      correctOrder: words.map((w, wi) => `g2e${num}-${wi}-${shuf.indexOf(w)}`),
      scaffold: {
        title: '英语句子首尾定位',
        steps: [
          `开头找首字母大写的词：“${words[0]}”！`,
          `末尾找带标点符号（. 或 ?）的词：“${words[words.length - 1]}”！`,
        ],
        visualType: 'phonics',
        visualData: `${words[0]} → ... → ${words[words.length - 1]}`,
        voicePrompt: `先放大写开头的${words[0]}，最后放带标点符号的词！`,
      },
      explanation: `Wonderful! "${words.join(' ')}" 就是“${zh}”！`,
      variant: {
        id: `g2-english-${num}-v`,
        grade: 'g2',
        subject: 'english',
        cityId: vc.id,
        interaction: 'assemble',
        sceneTitle: vc.site,
        vehicleId: pickVeh(i + 2),
        prompt: `【译林衔接】拼出：${alt[1]}`,
        voiceText: `Now build: ${alt[0].join(' ')}`,
        voiceLang: 'en-US',
        visualScene: { kind: 'phonics-card', highlightSymbol: alt[2], caption: alt[1] },
        options: vShuf.map((w, oi) => ({ id: `g2e${num}v-${alt[0].indexOf(w)}-${oi}`, label: w, emoji: '📦', audioText: w })),
        correctOrder: alt[0].map((w, wi) => `g2e${num}v-${wi}-${vShuf.indexOf(w)}`),
        scaffold: {
          title: '先头后尾排英语',
          steps: [
            `第 1 格放大写开头的词：“${alt[0][0]}”。`,
            `最后一格放带标点的词：“${alt[0][alt[0].length - 1]}”！`,
          ],
          visualType: 'phonics',
          visualData: `${alt[0][0]} → ... → ${alt[0][alt[0].length - 1]}`,
          voicePrompt: `把大写开头的${alt[0][0]}放在第一个！`,
        },
        explanation: `Great! "${alt[0].join(' ')}" = ${alt[1]}！`,
      },
    };
  });
}

function genG2Jiangsu(): QuestionItem[] {
  const bank: [JiangsuCityId, string, string, string, [string, string][], string][] = [
    ['yangzhou', '北宋在淮安发明的伟大水利工程是？', '复式船闸', '🚢', [['复式船闸', '🚢'], ['风力磨坊', '🌬️'], ['潜水艇', '🤿'], ['摩天轮', '🎡']], '利用水位升降让货船安全过闸'],
    ['nanjing', '紫金山天文台位于江苏哪座城市？', '南京', '🔭', [['南京', '🔭'], ['徐州', '⛰️'], ['宿迁', '🌸'], ['连云港', '🌊']], '江苏省会、被誉为“中国现代天文学摇篮”'],
    ['suzhou', '苏州传统非遗刺绣艺术叫什么？', '苏绣', '🧵', [['苏绣', '🧵'], ['蜀绣', '🐼'], ['苗绣', '🦋'], ['唐卡', '🖌️']], '以“精、细、雅、洁”闻名的四大名绣之一'],
    ['wuxi', '无锡著名的紫砂壶产地在哪个县级市？', '宜兴', '🫖', [['宜兴', '🫖'], ['昆山', '🦀'], ['张家港', '⚓'], ['江阴', '🌉']], '“陶都”宜兴所产的紫砂陶土闻名世界'],
    ['xuzhou', '农历每月初一夜晚，我们看到什么月相？', '新月（几乎看不见）', '🌑', [['新月（几乎看不见）', '🌑'], ['圆圆满月', '🌕'], ['半圆上弦月', '🌓'], ['满天星月', '✨']], '初一新月看不见，十五十六圆又圆'],
    ['changzhou', '农历初七初八夜晚，天边月亮大约是？', '半个圆（上弦月）', '🌓', [['半个圆（上弦月）', '🌓'], ['漆黑新月', '🌑'], ['圆圆满月', '🌕'], ['五角星', '⭐']], '位于初一和十五正中间，露出半边'],
    ['nantong', '下列哪种属于容易“导电”的金属材料？', '铜丝', '⚡', [['铜丝', '⚡'], ['干木头', '🪵'], ['塑料尺', '📏'], ['橡胶手套', '🧤']], '电线芯里常用金属铜来传递电流'],
    ['lianyungang', '我国四大名著《西游记》里的花果山在？', '连云港', '🐒', [['连云港', '🐒'], ['无锡', '🌸'], ['扬州', '🌉'], ['泰州', '🪷']], '云台山北麓，美猴王孙悟空的老家'],
    ['yancheng', '被称为“四不像”的国家一级保护动物是？', '麋鹿', '🦌', [['麋鹿', '🦌'], ['大熊猫', '🐼'], ['丹顶鹤', '🦢'], ['华南虎', '🐯']], '盐城大丰拥有世界最大的野生麋鹿种群'],
    ['huaian', '淮安是哪个伟大历史人物的故乡？', '周恩来总理', '🌹', [['周恩来总理', '🌹'], ['郑和', '⛵'], ['李白', '🌙'], ['苏轼', '📜']], '敬爱的周总理出生于江苏淮安'],
    ['zhenjiang', '镇江“三山”包括金山、焦山和？', '北固山', '⛰️', [['北固山', '⛰️'], ['花果山', '🐒'], ['云龙山', '🐉'], ['惠山', '🍵']], '辛弃疾写下“满眼风光北固楼”的地方'],
    ['taizhou', '下列哪样是春季盛开的花朵？', '油菜花', '🌼', [['油菜花', '🌼'], ['腊梅花', '🌺'], ['秋菊花', '🌻'], ['红枫叶', '🍁']], '泰州兴化春季一片金黄色的水上垛田花海'],
    ['suqian', '植物吸收水分主要靠哪个部位？', '根', '🌱', [['根', '🌱'], ['花瓣', '🌸'], ['果实', '🍎'], ['树皮', '🪵']], '埋在泥土里紧紧抓住大地、吸取水肥'],
    ['suzhou', '一年当中，江苏气温最高的季节通常是？', '夏季', '☀️', [['夏季', '☀️'], ['春季', '🌱'], ['秋季', '🍂'], ['冬季', '❄️']], '荷花盛开、蝉鸣阵阵的炎热季节'],
  ];

  return bank.map(([cityId, prompt, ans, em, opts, hint], i) => {
    const num = String(i + 5).padStart(2, '0');
    const alt = bank[(i + 4) % bank.length];
    return {
      id: `g2-jiangsu-${num}`,
      grade: 'g2',
      subject: 'jiangsu',
      cityId,
      interaction: 'choice',
      sceneTitle: `${CITIES.find((c) => c.id === cityId)?.site ?? '江苏工地'}`,
      vehicleId: pickVeh(i),
      prompt,
      voiceText: `${prompt}点选正确的大卡片吧！`,
      voiceLang: 'zh-CN',
      visualScene: { kind: 'story-stage', highlightSymbol: em, caption: '江苏与苏教科学' },
      options: opts.map(([l, e], oi) => ({ id: `g2j${num}-${oi}`, label: l, emoji: e, audioText: l })),
      correctAnswer: `g2j${num}-${opts.findIndex(([l]) => l === ans)}`,
      scaffold: {
        title: '科学人文提示',
        steps: [hint, '结合江苏十三城风物与科学课知识判断！'],
        visualType: 'poem-scene',
        visualData: `${em} ${hint}`,
        voicePrompt: `${hint}！`,
      },
      explanation: `太棒啦！${em} ${ans}！`,
      variant: {
        id: `g2-jiangsu-${num}-v`,
        grade: 'g2',
        subject: 'jiangsu',
        cityId: alt[0],
        interaction: 'choice',
        sceneTitle: `${CITIES.find((c) => c.id === alt[0])?.site ?? '江苏工地'}`,
        vehicleId: pickVeh(i + 2),
        prompt: alt[1],
        voiceText: `再考一题：${alt[1]}`,
        voiceLang: 'zh-CN',
        visualScene: { kind: 'story-stage', highlightSymbol: alt[3], caption: '江苏与苏教科学' },
        options: rotate(alt[4], 1).map(([l, e], oi) => ({ id: `g2j${num}v-${oi}`, label: l, emoji: e, audioText: l })),
        correctAnswer: `g2j${num}v-${rotate(alt[4], 1).findIndex(([l]) => l === alt[2])}`,
        scaffold: {
          title: '线索提示',
          steps: [alt[5], '逐项排除不符合的一项！'],
          visualType: 'poem-scene',
          visualData: `${alt[3]} ${alt[5]}`,
          voicePrompt: `${alt[5]}！`,
        },
        explanation: `全对！${alt[3]} ${alt[2]}！`,
      },
    };
  });
}

export const GENERATED_K2_QUESTIONS: QuestionItem[] = [
  ...genK1Math(),
  ...genK1Chinese(),
  ...genK1English(),
  ...genK1Jiangsu(),
  ...genK3Math(),
  ...genK3Chinese(),
  ...genK3English(),
  ...genK3Jiangsu(),
  ...genG1Math(),
  ...genG1Chinese(),
  ...genG1English(),
  ...genG1Jiangsu(),
  ...genG2Math(),
  ...genG2Chinese(),
  ...genG2English(),
  ...genG2Jiangsu(),
];
