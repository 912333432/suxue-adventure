import type { QuestionItem } from '../../types';

export const G4_QUESTIONS: QuestionItem[] = [
  {
    id: 'g4-math-1',
    grade: 'g4',
    subject: 'math',
    cityId: 'nanjing',
    interaction: 'strategy',
    sceneTitle: '南京夫子庙灯会·和差线段图破阵',
    heroId: 'jinling-mecha',
    prompt:
      '南京夫子庙秦淮灯会上，星辰和婉儿一共收集了 76 张非遗花灯纪念卡，星辰比婉儿多收集了 12 张。星辰和婉儿各收集了多少张？',
    voiceText:
      '星辰和婉儿一共收集了76张花灯纪念卡，星辰比婉儿多收集12张。他们两人各收集了多少张？观察线段图用和差策略破阵吧！',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'segment',
      lines: [
        { label: '婉儿收集数', valueText: '较少的一段 (？张)', ratio: 0.58, color: '#10B981' },
        { label: '星辰收集数', valueText: '比婉儿多 12 张 (两人共76张)', ratio: 0.85, color: '#3B82F6' },
        { label: '去多成双法', valueText: '从总数 76 里先减去多出的 12 张', ratio: 1, color: '#F59E0B' },
      ],
    },
    options: [
      { id: 'a', label: '星辰 42 张，婉儿 34 张', emoji: '🏮' },
      { id: 'b', label: '星辰 44 张，婉儿 32 张', emoji: '✨' },
      { id: 'c', label: '星辰 50 张，婉儿 26 张', emoji: '🎋' },
      { id: 'd', label: '星辰 38 张，婉儿 26 张', emoji: '🎐' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的“去多补少”和差线段锦囊',
      steps: [
        '第一步：看线段图——如果把星辰比婉儿多出来的 12 张先拿走，两人的线段就变得一样长了！',
        '第二步：拿走 12 张后，剩下的总数是 76 - 12 = 64（张），这正好等于婉儿张数的 2 倍，除以 2 就能算出婉儿的张数。',
        '第三步：算出婉儿的张数后，再加上 12 张就是星辰的张数，最后检验两数之和是否等于 76、之差是否等于 12！',
      ],
      visualType: 'line-diagram',
      visualData: '总数76 - 多出12 = 64 (婉儿的2倍) ➔ 婉儿 = 64÷2 ➔ 星辰 = 婉儿+12',
      voicePrompt:
        '用苏教版和差问题画图法：先从总数76里减去星辰多出的12张，剩下的64张正好是婉儿的两倍，除以2试试看！',
    },
    explanation:
      '苏教版四下第五单元《解决问题的策略（画线段图）》经典和差问题：婉儿有 (76 - 12) ÷ 2 = 32（张），星辰有 32 + 12 = 44（张）。秦淮灯会又称“金陵灯会”，是首批国家级非物质文化遗产。',
    variant: {
      id: 'g4-math-1-v',
      grade: 'g4',
      subject: 'math',
      cityId: 'nanjing',
      interaction: 'strategy',
      sceneTitle: '南京博物院·展厅青瓷和差重练',
      heroId: 'jinling-mecha',
      prompt:
        '南京博物院上下两层特展厅一共展出了 94 件六朝青瓷文物，上层展厅比下层展厅少展出 16 件。下层展厅展出了多少件青瓷文物？',
      voiceText:
        '上下两层展厅共展出94件青瓷文物，上层比下层少16件。下层展厅展出了多少件青瓷文物？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '上层展厅', valueText: '比下层少 16 件', ratio: 0.65, color: '#3B82F6' },
          { label: '下层展厅', valueText: '较多的一段 (？件，两层共94件)', ratio: 0.95, color: '#8B5CF6' },
          { label: '补少成双法', valueText: '给上层补上 16 件 ➔ 总数+16=下层2倍', ratio: 1, color: '#10B981' },
        ],
      },
      options: [
        { id: 'a', label: '39 件', emoji: '🏺' },
        { id: 'b', label: '47 件', emoji: '🏛️' },
        { id: 'c', label: '55 件', emoji: '💎' },
        { id: 'd', label: '63 件', emoji: '📜' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '星辰的“补短求大数”线段锦囊',
        steps: [
          '第一步：看清题目求的是较多的“下层展厅”有多少件。',
          '第二步：给较短的上层线段补上 16 件，使上层和下层一样多，此时总件数变成 94 + 16 = 110（件）。',
          '第三步：现在的 110 件正好是下层展厅件数的 2 倍，用 110 ÷ 2 即可直接求出下层件数！',
        ],
        visualType: 'line-diagram',
        visualData: '(总数94 + 相差16) ÷ 2 = 较大数（下层展厅件数）',
        voicePrompt:
          '求较多的下层展厅时，假设给上层补上16件变得和下层一样多，总数94加16等于110，再除以2就是下层的件数啦！',
      },
      explanation:
        '求较大数（下层）：(94 + 16) ÷ 2 = 110 ÷ 2 = 55（件），上层为 55 - 16 = 39（件），验算 55 + 39 = 94（件）。',
    },
  },
  {
    id: 'g4-math-2',
    grade: 'g4',
    subject: 'math',
    cityId: 'suzhou',
    interaction: 'strategy',
    sceneTitle: '苏州平江绣坊·列表整理归一策略',
    heroId: 'jinling-mecha',
    prompt:
      '苏州平江路非遗绣坊里，3 位绣娘在相同时间内能绣好 45 枚双面苏绣书签。照这样计算，如果要按时完成 120 枚同样的苏绣书签，需要安排多少位绣娘同时刺绣？',
    voiceText:
      '3位绣娘在相同时间能绣好45枚苏绣书签。照这样计算，要完成120枚同样的书签，需要安排多少位绣娘？用列表整理条件策略思考！',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'table',
      lines: [
        { label: '已知条件整理', valueText: '3 位绣娘 ➔ 绣 45 枚书签', ratio: 0.38, color: '#3B82F6' },
        { label: '先求单一量', valueText: '1 位绣娘 ➔ 绣 45 ÷ 3 枚', ratio: 0.2, color: '#10B981' },
        { label: '所求目标问题', valueText: '？位绣娘 ➔ 绣 120 枚书签', ratio: 1, color: '#8B5CF6' },
      ],
    },
    options: [
      { id: 'a', label: '6 位绣娘', emoji: '🪡' },
      { id: 'b', label: '7 位绣娘', emoji: '🧵' },
      { id: 'c', label: '8 位绣娘', emoji: '🪭' },
      { id: 'd', label: '9 位绣娘', emoji: '🌸' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '星辰的“列表抓不变量”锦囊',
      steps: [
        '第一步：抓关键词“照这样计算”——说明每位绣娘在相同时间内绣出的书签枚数（单一量）是不变的！',
        '第二步：看条件表第一行，3 位绣娘绣 45 枚，先用 45 ÷ 3 = 15（枚）算出 1 位绣娘能绣多少枚。',
        '第三步：总任务是 120 枚，每位绣 15 枚，用 120 ÷ 15 就能求出需要几位绣娘啦！',
      ],
      visualType: 'line-diagram',
      visualData: '每位绣娘效率 = 45 ÷ 3 = 15(枚) ➔ 所需人数 = 120 ÷ 15',
      voicePrompt:
        '抓紧“照这样计算”这个不变量！先用45除以3算出1位绣娘能绣15枚，再算120里面有几个15吧！',
    },
    explanation:
      '苏教版四上第五单元《解决问题的策略（列表整理）》：先求单一量 45 ÷ 3 = 15（枚/人），再求人数 120 ÷ 15 = 8（位）。苏绣针法精细，“双面绣”在同一块底料上正反两面皆现精美图案。',
    variant: {
      id: 'g4-math-2-v',
      grade: 'g4',
      subject: 'math',
      cityId: 'suzhou',
      interaction: 'strategy',
      sceneTitle: '苏州留园·研学明信片列表策略',
      heroId: 'jinling-mecha',
      prompt:
        '苏州留园文创店里，买 4 套“姑苏名园”手绘明信片一共用去 108 元。照这样计算，研学小队买 9 套同样的明信片一共需要多少元？',
      voiceText:
        '买4套手绘明信片一共用去108元。买9套同样的明信片一共需要多少元？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'table',
        lines: [
          { label: '已知购买记录', valueText: '4 套 ➔ 共 108 元', ratio: 0.44, color: '#3B82F6' },
          { label: '每套单价不变', valueText: '1 套 ➔ 108 ÷ 4 元', ratio: 0.22, color: '#10B981' },
          { label: '研学小队购买', valueText: '9 套 ➔ 共 ？ 元', ratio: 1, color: '#F59E0B' },
        ],
      },
      options: [
        { id: 'a', label: '216 元', emoji: '🖼️' },
        { id: 'b', label: '243 元', emoji: '🎑' },
        { id: 'c', label: '252 元', emoji: '📮' },
        { id: 'd', label: '270 元', emoji: '🏮' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '星辰的“先求单价再求总价”锦囊',
        steps: [
          '第一步：把条件排成两行对照：4 套对应 108 元，9 套对应 ？元。',
          '第二步：先用“总价 ÷ 数量 = 单价”，计算 108 ÷ 4 求出 1 套明信片多少元。',
          '第三步：再用“单价 × 9 套”，算出购买 9 套的总价。',
        ],
        visualType: 'line-diagram',
        visualData: '单价 = 108 ÷ 4 = 27(元/套) ➔ 9套总价 = 27 × 9',
        voicePrompt:
          '先用108除以4算出一套明信片的单价是27元，再用单价乘9就能算出总价啦！',
      },
      explanation:
        '每套单价 = 108 ÷ 4 = 27（元），买 9 套需要 27 × 9 = 243（元）。',
    },
  },
  {
    id: 'g4-math-3',
    grade: 'g4',
    subject: 'math',
    cityId: 'yangzhou',
    interaction: 'strategy',
    sceneTitle: '扬州瘦西湖·画示意图解花圃扩建',
    heroId: 'jinling-mecha',
    prompt:
      '扬州瘦西湖畔有一块长方形芍药花圃，原来的长是 16 米。扩建花圃时，把长增加了 4 米（宽保持不变），这样花圃的面积就增加了 48 平方米。原来这块芍药花圃的面积是多少平方米？',
    voiceText:
      '长方形芍药花圃原来长16米。扩建时把长增加了4米、宽不变，面积增加了48平方米。原来花圃的面积是多少平方米？',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'segment',
      lines: [
        { label: '原花圃长16米', valueText: '原面积 = 16米 × 原宽(？米)', ratio: 0.8, color: '#3B82F6' },
        { label: '新增花圃长4米', valueText: '新增面积 48㎡ = 4米 × 原宽', ratio: 0.2, color: '#EC4899' },
        { label: '扩建后总长20米', valueText: '关键突破：先由新增区反求“原宽”', ratio: 1, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '144 平方米', emoji: '🌺' },
      { id: 'b', label: '192 平方米', emoji: '🌷' },
      { id: 'c', label: '240 平方米', emoji: '🌿' },
      { id: 'd', label: '64 平方米', emoji: '🪴' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的苏教四下“画示意图”破阵锦囊',
      steps: [
        '第一步：脑海或纸上画出扩建示意图——新增的 48 平方米其实也是一个小长方形，它的一条边是增加的 4 米，另一条边恰好就是花圃原来的宽！',
        '第二步：根据“长方形的宽 = 面积 ÷ 长”，用新增面积 48 ÷ 新增的长 4 = 12（米），求出原来花圃的宽！',
        '第三步：看准问题问的是“原来”花圃的面积（别误算成扩建后的 20 米哦），用原来的长 16 米乘原来的宽 12 米即可。',
      ],
      visualType: 'line-diagram',
      visualData: '新增部分：48㎡ ÷ 4m = 原宽12m ➔ 原面积 = 原长16m × 原宽12m',
      voicePrompt:
        '画示意图一眼就能看清：增加的48平方米除以增加的4米，算出来的12米就是花圃原来的宽！再用原来的长16乘12吧！',
    },
    explanation:
      '苏教版四下第五单元《解决问题的策略（画示意图）》标志性题型：先由新增部分求出原来的宽 48 ÷ 4 = 12（米），原来花圃面积为 16 × 12 = 192（平方米）。扬州芍药与洛阳牡丹并称“洛阳牡丹扬州芍药”。',
    variant: {
      id: 'g4-math-3-v',
      grade: 'g4',
      subject: 'math',
      cityId: 'yangzhou',
      interaction: 'strategy',
      sceneTitle: '扬州个园·竹林苗圃缩减面积',
      heroId: 'jinling-mecha',
      prompt:
        '扬州个园竹林旁有一块长方形翠竹苗圃，原来的宽是 10 米。因拓宽青石步道，苗圃的宽减少了 3 米（长不变），面积随之减少了 45 平方米。现在剩余苗圃的面积是多少平方米？',
      voiceText:
        '长方形苗圃原来宽10米，拓宽步道使宽减少了3米、长不变，面积减少了45平方米。现在剩余苗圃的面积是多少平方米？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '原苗圃宽10米', valueText: '原宽 10米 × 原长(？米)', ratio: 1, color: '#3B82F6' },
          { label: '减少部分宽3米', valueText: '减少 45㎡ = 原长 × 3米', ratio: 0.3, color: '#EF4444' },
          { label: '现剩苗圃宽7米', valueText: '现剩面积 = 原长 × (10 - 3)米', ratio: 0.7, color: '#10B981' },
        ],
      },
      options: [
        { id: 'a', label: '150 平方米', emoji: '🎋' },
        { id: 'b', label: '120 平方米', emoji: '🎍' },
        { id: 'c', label: '95 平方米', emoji: '🍃' },
        { id: 'd', label: '105 平方米', emoji: '🏞️' },
      ],
      correctAnswer: 'd',
      scaffold: {
        title: '星辰的示意图逆推与审题锦囊',
        steps: [
          '第一步：减少的 45 平方米是一个宽 3 米、长等于“原苗圃长”的长方形，先用 45 ÷ 3 = 15（米）求出苗圃不变的长。',
          '第二步：注意这次问的是“现在剩余苗圃的面积”！原来的宽 10 米减少了 3 米，现在的宽是 10 - 3 = 7（米）。',
          '第三步：用长 15 米乘现在的宽 7 米（或算出原面积 150 平方米再减 45 平方米）即可。',
        ],
        visualType: 'line-diagram',
        visualData: '原长 = 45㎡ ÷ 3m = 15m | 现宽 = 10 - 3 = 7m ➔ 现面积 = 15 × 7',
        voicePrompt:
          '先用减少的45平方米除以3米，求出苗圃的长是15米；注意问的是现在剩余的面积，用现在的宽7米乘15米哦！',
      },
      explanation:
        '苗圃的长为 45 ÷ 3 = 15（米），现在的宽为 10 - 3 = 7（米），现在剩余面积为 15 × 7 = 105（平方米）。',
    },
  },
  {
    id: 'g4-math-4',
    grade: 'g4',
    subject: 'math',
    cityId: 'xuzhou',
    interaction: 'choice',
    sceneTitle: '徐州汉文化馆·运算律黄金搭档巧算',
    heroId: 'jinling-mecha',
    prompt:
      '徐州汉文化博物馆定制了 25 盒汉画像石纪念书签，每盒装 16 枚，每枚定价 4 元。计算总价 25 × 16 × 4 时，运用乘法运算律变形且结果完全正确的是哪一项？',
    voiceText:
      '计算总价25乘16乘4时，运用乘法运算律最简便且结果完全正确的是哪一项？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '(25 × 4) × 16 = 1600（元）', emoji: '⚡' },
      { id: 'b', label: '25 × 4 + 16 × 4 = 164（元）', emoji: '🧮' },
      { id: 'c', label: '(25 × 10) + (6 × 4) = 274（元）', emoji: '📝' },
      { id: 'd', label: '25 × 16 + 25 × 4 = 500（元）', emoji: '📦' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '星辰的运算律“黄金凑整对”锦囊',
      steps: [
        '第一步：寻找简便计算的黄金好朋友——看到 25 就找 4（25 × 4 = 100），看到 125 就找 8（125 × 8 = 1000）！',
        '第二步：原式 25 × 16 × 4 是纯连乘算式，只能运用乘法交换律和乘法结合律调整相乘顺序，不能把乘号偷偷改成加号（别和乘法分配律混淆！）。',
        '第三步：先算 25 × 4 得整百数 100，再乘 16 就能口算秒出结果！',
      ],
      visualType: 'number-bond',
      visualData: '连乘巧算：25 × 16 × 4 = (25 × 4) × 16 = 100 × 16',
      voicePrompt:
        '25和4是凑成100的黄金搭档！连乘算式要用乘法交换律和结合律，千万别把连乘错拆成加号哦！',
    },
    explanation:
      '苏教版四下第六单元《运算律》：利用乘法交换律和乘法结合律，25 × 16 × 4 = (25 × 4) × 16 = 100 × 16 = 1600（元）。区分连乘结合律与乘加分配律是四年级关键考点。',
    variant: {
      id: 'g4-math-4-v',
      grade: 'g4',
      subject: 'math',
      cityId: 'xuzhou',
      interaction: 'choice',
      sceneTitle: '彭城算术擂台·拆数凑千巧算',
      heroId: 'jinling-mecha',
      prompt:
        '在彭城算术速算擂台上，要用简便方法计算 125 × 32，下面拆分方法和得数都完全正确的是哪一项？',
      voiceText:
        '用简便方法计算125乘32，下面哪种拆分方法和计算结果完全正确？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '125 × 30 + 2 = 3752', emoji: '🔢' },
        { id: 'b', label: '(125 × 8) × (125 × 4) = 500000', emoji: '💥' },
        { id: 'c', label: '(125 × 8) × 4 = 4000', emoji: '🏆' },
        { id: 'd', label: '125 × 8 + 4 = 1004', emoji: '📏' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '星辰的“125找8”拆因数锦囊',
        steps: [
          '第一步：看到 125，立刻寻找它的凑千搭档 8（因为 125 × 8 = 1000）！',
          '第二步：把 32 拆成两个数相乘：32 = 8 × 4，原式变成 125 × (8 × 4)。',
          '第三步：注意这是乘法结合律，125 只需要乘一次 8 得到 1000，再接着乘 4 即可（不能给 8 和 4 各乘一次 125 哦）！',
        ],
        visualType: 'number-bond',
        visualData: '125 × 32 = 125 × (8 × 4) = (125 × 8) × 4 = 1000 × 4',
        voicePrompt:
          '把32拆成8乘4，先用乘法结合律算125乘8得1000，再乘剩下的4就完成啦！',
      },
      explanation:
        '125 × 32 = 125 × (8 × 4) = (125 × 8) × 4 = 1000 × 4 = 4000。若错写成 (125×8)×(125×4) 就多乘了一个 125，这是乘法结合律最典型的易错点。',
    },
  },
  {
    id: 'g4-chinese-1',
    grade: 'g4',
    subject: 'chinese',
    cityId: 'zhenjiang',
    interaction: 'assemble',
    sceneTitle: '镇江芙蓉楼·《芙蓉楼送辛渐》拼句',
    heroId: 'gusu-poet',
    prompt:
      '唐代诗人王昌龄在镇江西北的芙蓉楼送别好友辛渐，写下部编版四年级下册必背名篇《芙蓉楼送辛渐》。请按顺序拼出表达诗人冰清玉洁操守的后两句！',
    voiceText:
      '寒雨连江夜入吴，平明送客楚山孤。请按正确顺序拼出王昌龄《芙蓉楼送辛渐》的后两句！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'p1', label: '一片冰心' },
      { id: 'p2', label: '洛阳亲友' },
      { id: 'p3', label: '在玉壶。' },
      { id: 'p4', label: '如相问，' },
    ],
    correctOrder: ['p2', 'p4', 'p1', 'p3'],
    scaffold: {
      title: '婉儿的冰心玉壶诗境锦囊',
      steps: [
        '第一步：理解诗意——好友辛渐即将远赴洛阳，王昌龄嘱托他：“如果洛阳的亲朋好友问起我的近况，请转告他们我的心依然像玉壶里的冰一样纯洁透明。”',
        '第二步：第三句先提出假设“洛阳的亲友如果问起”，先选人物，再接假设动作。',
        '第三步：第四句用千古名喻作答——先摆出“一片冰心”，再点明盛放在“玉壶”之中（孤、壶押韵）。',
      ],
      visualType: 'poem-scene',
      visualData: '嘱托问答：谁(洛阳亲友) + 怎样(如相问) ➔ 自喻高洁(一片冰心 + 在玉壶)',
      voicePrompt:
        '第三句先说洛阳的亲友如果问起我，第四句再回答我的一颗冰清玉洁之心就在玉壶里！',
    },
    explanation:
      '“洛阳亲友如相问，一片冰心在玉壶”出自王昌龄《芙蓉楼送辛渐》（部编版四下第22课）。芙蓉楼旧址位于今江苏镇江，诗人以晶莹冰心置于玉壶自喻清廉正直、不改初衷的高尚品格。',
    variant: {
      id: 'g4-chinese-1-v',
      grade: 'g4',
      subject: 'chinese',
      cityId: 'zhenjiang',
      interaction: 'assemble',
      sceneTitle: '北固山诗会·《凉州词》豪迈拼句',
      heroId: 'gusu-poet',
      prompt:
        '在镇江诗会上飞花令对诵边塞诗！部编版四年级上册必背王翰《凉州词》：“葡萄美酒夜光杯，欲饮琵琶马上催。”请按顺序拼出豪放旷达的后两句！',
      voiceText:
        '葡萄美酒夜光杯，欲饮琵琶马上催。请按顺序拼出王翰《凉州词》的后两句！',
      voiceLang: 'zh-CN',
      options: [
        { id: 'v1', label: '古来征战' },
        { id: 'v2', label: '醉卧沙场' },
        { id: 'v3', label: '几人回？' },
        { id: 'v4', label: '君莫笑，' },
      ],
      correctOrder: ['v2', 'v4', 'v1', 'v3'],
      scaffold: {
        title: '婉儿的边塞豪情拼句锦囊',
        steps: [
          '第一步：回想画面——将士们痛饮美酒时笑着说：“就算我喝醉倒卧在战场上，请你不要笑话我，自古以来出征作战有几个人能平安归来呢？”',
          '第二步：第三句先写将士的豪迈姿态“醉卧沙场”，再接劝语“君莫笑”。',
          '第三步：第四句发出千古反问“古来征战……”，以问号词块收束全诗（杯、催、回押韵）。',
        ],
        visualType: 'poem-scene',
        visualData: '豪饮姿态(醉卧沙场 + 君莫笑) ➔ 慷慨反问(古来征战 + 几人回？)',
        voicePrompt:
          '先拼第三句喝醉躺在战场上请您别笑话，再拼第四句自古以来出征打仗有几人归回！',
      },
      explanation:
        '“醉卧沙场君莫笑，古来征战几人回？”出自唐代王翰《凉州词》（部编版四上第21课），在旷达豪迈的笑语中尽显边塞将士视死如归的英雄气概。',
    },
  },
  {
    id: 'g4-chinese-2',
    grade: 'g4',
    subject: 'chinese',
    cityId: 'changzhou',
    interaction: 'choice',
    sceneTitle: '常州青果巷·小古文《囊萤夜读》',
    heroId: 'gusu-poet',
    prompt:
      '常州青果巷自古崇文重教。品读部编版四年级下册小古文《囊萤夜读》：“胤恭勤不倦，博学多通。家贫不常得油，夏月则练囊盛数十萤火以照书，以夜继日焉。”文中“倦”和“练囊”的意思分别是？',
    voiceText:
      '小古文《囊萤夜读》中，“胤恭勤不倦”的“倦”和“夏月则练囊盛数十萤火以照书”的“练囊”分别是什么意思？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '“倦”指偷懒，“练囊”指上学背的粗布书包', emoji: '🎒' },
      { id: 'b', label: '“倦”指疲倦，“练囊”指白色薄绢做的口袋', emoji: '✨' },
      { id: 'c', label: '“倦”指厌烦，“练囊”指竹篾编的小笼子', emoji: '🎋' },
      { id: 'd', label: '“倦”指书卷，“练囊”指练习写字用的笔袋', emoji: '🖌️' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '婉儿的文言字义结合情境推理锦囊',
      steps: [
        '第一步：先用现代双音节词联想“倦”——“疲倦”“诲人不倦”，“恭勤不倦”形容车胤肃敬勤勉、不知疲倦。',
        '第二步：再结合科学常识推理“练囊”：车胤捉萤火虫装进口袋里是为了“照书”看字，口袋材料必须薄而透光！古汉语中“练”指洁白的熟绢（薄丝绸），“囊”指口袋。',
        '第三步：又白又薄的绢袋才能让数十只萤火虫的微光透出来照亮书页！',
      ],
      visualType: 'poem-scene',
      visualData: '恭勤不倦(疲倦) | 练(白色薄绢，透光好) + 囊(口袋) = 练囊',
      voicePrompt:
        '想想萤火虫的光很微弱，口袋必须用透光的白色薄绢做才能照亮书本哦！倦就像疲倦的倦。',
    },
    explanation:
      '部编版四下第23课《囊萤夜读》标准注释：“倦”指疲倦；“练囊”指白色薄绢做的口袋（薄绢透光性好，便于映照书字）；“通”指通晓、明白。',
    variant: {
      id: 'g4-chinese-2-v',
      grade: 'g4',
      subject: 'chinese',
      cityId: 'changzhou',
      interaction: 'choice',
      sceneTitle: '青果书院·小古文《铁杵成针》',
      heroId: 'gusu-poet',
      prompt:
        '品读部编版四年级下册另一则小古文《铁杵成针》：“世传李太白读书山中，未成，弃去。过是溪，逢老媪方磨铁杵。”句中“弃去”和“方”的准确意思是？',
      voiceText:
        '在《铁杵成针》“未成，弃去。过是溪，逢老媪方磨铁杵”中，“弃去”和“方”的意思分别是什么？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '“弃去”指放弃离开，“方”指正在', emoji: '🪡' },
        { id: 'b', label: '“弃去”指把书扔进溪水，“方”指方向', emoji: '🌊' },
        { id: 'c', label: '“弃去”指忘记过去，“方”指方法', emoji: '📖' },
        { id: 'd', label: '“弃去”指生气跑开，“方”指方形的石头', emoji: '🪨' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '婉儿的上下文语境代入法锦囊',
        steps: [
          '第一步：看前文“李太白读书山中，未成，弃去”——学业还没有完成，就半途而废“放弃”学业“离开”了山中。',
          '第二步：再看后文“过是溪，逢老媪方磨铁杵”——李白路过这条小溪时，正好遇见一位老奶奶（  ）在磨一根铁棒！',
          '第三步：把“正在”代入“方磨铁杵”，句子立刻生动通顺：“遇见一位老奶奶正在磨铁杵”。',
        ],
        visualType: 'poem-scene',
        visualData: '未成，弃(放弃)去(离开) | 逢老媪 + 方(正在) + 磨铁杵',
        voicePrompt:
          '李白学业没完成就放弃离开了；路过小溪时遇到老奶奶当时在做什么呢？把正在代进方字读读看！',
      },
      explanation:
        '部编版四下《铁杵成针》注释：“弃”是放弃，“去”是离开；“是”指这，“老媪（ǎo）”指老妇人，“方”表示“正在”。李白受老奶奶恒心感召回去发奋苦读，终成一代诗仙。',
    },
  },
  {
    id: 'g4-chinese-3',
    grade: 'g4',
    subject: 'chinese',
    cityId: 'huaian',
    interaction: 'choice',
    sceneTitle: '淮安吴承恩故居·神话人物成语阵',
    heroId: 'gusu-poet',
    prompt:
      '淮安是古典神魔小说《西游记》作者吴承恩的故乡！在部编版四年级上册第四单元“神话故事”词句积累中，下列哪一组成语全部适合形容神话英雄神通广大、本领非凡？',
    voiceText:
      '淮安是《西游记》作者吴承恩的故乡。下面哪一组成语全部适合形容神话人物本领高强、神通广大？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '三头六臂、腾云驾雾、各显神通', emoji: '🐒' },
      { id: 'b', label: '提心吊胆、手忙脚乱、垂头丧气', emoji: '😰' },
      { id: 'c', label: '鹤发童颜、老态龙钟、慈眉善目', emoji: '👴' },
      { id: 'd', label: '自相矛盾、鼠目寸光、邯郸学步', emoji: '📕' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '婉儿的成语主题归类锦囊',
      steps: [
        '第一步：回想部编版四年级上册《语文园地四》的神话成语库——孙悟空踩着筋斗云飞上天、哪吒变出法相、八仙过海施展法术，会用到哪些词？',
        '第二步：逐组排查主题：描写人物紧张害怕的心理词、描写老人外貌神态的词、寓言讽刺词都不符合“本领非凡”。',
        '第三步：认准带有飞翔云端、神奇变化、施展神通意象的那一组！',
      ],
      visualType: 'poem-scene',
      visualData: '哪吒(三头六臂) | 孙悟空(腾云驾雾) | 八仙过海(各显神通)',
      voicePrompt:
        '想想孙悟空驾着筋斗云、哪吒施展法术、八仙过海的场景，哪一组成语全部在夸神话人物本领高强呢？',
    },
    explanation:
      '部编版四上《语文园地四》核心积累：腾云驾雾、上天入地、神机妙算、各显神通、三头六臂、神通广大、未卜先知、刀枪不入，都常用于表现神话或传奇人物的非凡本领。',
    variant: {
      id: 'g4-chinese-3-v',
      grade: 'g4',
      subject: 'chinese',
      cityId: 'huaian',
      interaction: 'choice',
      sceneTitle: '淮安读书台·历史故事与主人公',
      heroId: 'gusu-poet',
      prompt:
        '部编版四年级上册第八单元带我们认识了许多历史人物故事。下列经典故事与历史人物对应完全正确的一项是？',
      voiceText:
        '下列四年级学过的历史人物故事与主人公对应完全正确的一项是？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '《凿壁偷光》——司马光', emoji: '🕯️' },
        { id: 'b', label: '《入木三分》——匡衡', emoji: '🖌️' },
        { id: 'c', label: '《扁鹊治病》——名医扁鹊与蔡桓侯', emoji: '🌿' },
        { id: 'd', label: '《纪昌学射》——西门豹', emoji: '🏹' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '婉儿的历史名篇对号入座锦囊',
        steps: [
          '第一步：回忆各故事主角——砸瓮救友的是司马光，而凿穿墙壁借邻家烛光苦读的是汉代学者匡衡！',
          '第二步：书法苍劲有力、墨迹渗入木板三分深（《入木三分》）的是“书圣”王羲之；《纪昌学射》中拜飞卫为师练眼力的是纪昌。',
          '第三步：部编四上第27课《故事二则》第一篇，屡次劝谏大王趁早医治小疾的名医是谁？',
        ],
        visualType: 'poem-scene',
        visualData: '凿壁偷光(匡衡) | 入木三分(王羲之) | 扁鹊治病(扁鹊与蔡桓侯)',
        voicePrompt:
          '凿壁偷光是匡衡，入木三分是书圣王羲之，再看看哪一项是四年级课文《故事二则》里的正确搭档！',
      },
      explanation:
        '《扁鹊治病》出自部编版四上第27课，讲述名医扁鹊四次拜见蔡桓侯劝其及早治病的故事，启发我们要防微杜渐、善于听取正确意见。',
    },
  },
  {
    id: 'g4-english-1',
    grade: 'g4',
    subject: 'english',
    cityId: 'wuxi',
    interaction: 'assemble',
    sceneTitle: '无锡校园开放日·学科喜好英文拼句',
    heroId: 'jianghai-scholar',
    prompt:
      '在无锡国际友好学校开放日，阿泽想用英语询问新同伴：“你喜欢什么学科？”请按译林版四年级下册 Unit 1 标准句型拼出问句！',
    voiceText: 'What subjects do you like?',
    voiceLang: 'en-US',
    options: [
      { id: 'e1', label: 'do you', audioText: 'do you' },
      { id: 'e2', label: 'What', audioText: 'What' },
      { id: 'e3', label: 'like?', audioText: 'like' },
      { id: 'e4', label: 'subjects', audioText: 'subjects' },
    ],
    correctOrder: ['e2', 'e4', 'e1', 'e3'],
    scaffold: {
      title: '阿泽的特殊疑问句拼装公式锦囊',
      steps: [
        '第一步：“什么学科”在英语里要把疑问词 What 和复数名词 subjects 紧紧连在一起放在句首，组成疑问词组！',
        '第二步：紧接着放一般疑问句语序“助动词 + 主语”（do you）。',
        '第三步：最后放实义动词原形（带问号）收尾！',
      ],
      visualType: 'phonics',
      visualData: '疑问词组(What subjects) + 助动词主语(do you) + 动词(like)?',
      voicePrompt:
        '问什么学科时，What 和 subjects 要手拉手放在最前面，接着放助动词加主语 do you，最后放动词 like！',
    },
    explanation:
      '译林版四下 Unit 1 《Our school subjects》 核心句型：“What subjects do you like?”注意 subjects 要用复数形式！',
    variant: {
      id: 'g4-english-1-v',
      grade: 'g4',
      subject: 'english',
      cityId: 'wuxi',
      interaction: 'assemble',
      sceneTitle: '科学课堂·我最喜欢的学科表达',
      heroId: 'jianghai-scholar',
      prompt:
        '阿泽微笑着回答：“我喜欢科学和数学。”请按照译林版四年级规范拼出这句英文！',
      voiceText: 'I like Science and Maths.',
      voiceLang: 'en-US',
      options: [
        { id: 'v1', label: 'Science', audioText: 'Science' },
        { id: 'v2', label: 'I like', audioText: 'I like' },
        { id: 'v3', label: 'Maths.', audioText: 'Maths' },
        { id: 'v4', label: 'and', audioText: 'and' },
      ],
      correctOrder: ['v2', 'v1', 'v4', 'v3'],
      scaffold: {
        title: '阿泽的并列学科表达锦囊',
        steps: [
          '第一步：先用“主语 + 谓语动词”（我喜欢）开头。',
          '第二步：连接两个并列的学科名称（科学与数学）时，中间要用并列连词 and 连接。',
          '第三步：注意句末带句号的学科单词排在最后一位（译林版教材中学科专有名词首字母大写，数学写作 Maths）！',
        ],
        visualType: 'phonics',
        visualData: '主谓(I like) + 学科A(Science) + 连词(and) + 学科B(Maths.).',
        voicePrompt:
          '先放主语和动词我喜欢，再用连词 and 把两门学科连接起来，注意带句号的单词放在句末哦！',
      },
      explanation:
        '译林版四下 Unit 1 规范：I like Science and Maths. 教材中课程名称（Chinese, Maths, English, Science, Music, Art, PE）首字母通常大写，且“数学”使用英式拼写 Maths。',
    },
  },
  {
    id: 'g4-english-2',
    grade: 'g4',
    subject: 'english',
    cityId: 'nantong',
    interaction: 'choice',
    sceneTitle: '南通江畔连线·日常作息时间问答',
    heroId: 'jianghai-scholar',
    prompt:
      '阿泽与英国友好学校同学视频连线，对方问：“When do you usually do your homework every day?” 下面哪句回答最符合译林版四年级下册 《My day》 单元语法？',
    voiceText: 'When do you usually do your homework every day?',
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: "It's seven o'clock now.", emoji: '🕖', audioText: "It's seven o'clock now." },
      { id: 'b', label: 'I usually do my homework at six thirty.', emoji: '📝', audioText: 'I usually do my homework at six thirty.' },
      { id: 'c', label: 'Yes, I do my homework every day.', emoji: '✅', audioText: 'Yes, I do my homework every day.' },
      { id: 'd', label: 'In the living room with my cat.', emoji: '🐱', audioText: 'In the living room with my cat.' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的时间介词与疑问词匹配锦囊',
      steps: [
        '第一步：看清疑问词“When do you...?”——问的是“你通常什么时候做作业”，不是问“现在几点了（What time is it now?）”，也不是问地点（Where）。',
        '第二步：特殊疑问句绝不能用 Yes 或 No 开头回答。',
        '第三步：表达“在具体几点几分做某事”时，钟点前面要用时间介词 at（如 at six thirty）！',
      ],
      visualType: 'phonics',
      visualData: 'When do you...? ➔ I usually ... at + 具体钟点 (at six thirty).',
      voicePrompt:
        '对方问的是你每天通常什么时候写作业，不是问现在几点钟，找找含有 I usually 和介词 at 加钟点的回答吧！',
    },
    explanation:
      '译林版四下 Unit 3 《My day》 核心句型：询问日常作息时间用“When do you...?”，回答用“I (usually) ... at + 具体时间点”（简答也可直接说 At six thirty.）。',
    variant: {
      id: 'g4-english-2-v',
      grade: 'g4',
      subject: 'english',
      cityId: 'nantong',
      interaction: 'choice',
      sceneTitle: '江风戏剧节·衣物归属所有格问答',
      heroId: 'jianghai-scholar',
      prompt:
        '校园英语戏剧节后台，婉儿拿起一件温暖的毛衣问大家：“Whose sweater is this?” 下面哪一句回答语法完全正确？',
      voiceText: 'Whose sweater is this?',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: "They're my cousin's.", emoji: '👖', audioText: "They're my cousin's." },
        { id: 'b', label: "It's my cousin.", emoji: '👧', audioText: "It's my cousin." },
        { id: 'c', label: "It's my cousin's.", emoji: '🧶', audioText: "It's my cousin's." },
        { id: 'd', label: 'Yes, it is very nice.', emoji: '✨', audioText: 'Yes, it is very nice.' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '阿泽的“Whose + 单复数 + 所有格”锦囊',
        steps: [
          '第一步：看问句主语“sweater is this”——毛衣是单数（若是裤子 trousers、手套 gloves 才是复数），所以答句要用单数 It’s，不能用 They’re！',
          '第二步：看疑问词“Whose”（谁的）——回答“是我表姐的（毛衣）”必须在人称后面加上名词所有格 ’s！',
          '第三步：如果漏掉 ’s 说成“It’s my cousin.”，意思就变成“这件毛衣是我表姐本人”啦！',
        ],
        visualType: 'phonics',
        visualData: "Whose + 单数 + is this? ➔ It's + 某人's! (千万别漏掉 's)",
        voicePrompt:
          '毛衣 sweater 是单数，要用 It’s 开头；回答是谁的衣服时，人名或称呼后面千万别漏掉所有格撇 s 哦！',
      },
      explanation:
        "译林版四下 Unit 6 《Whose dress is this?》 必考易错点：单数衣物用“It's + 某人's.”，复数衣物（gloves/trousers/jeans/shoes）用“They're + 某人's.”，名词所有格 's 不可遗漏！",
    },
  },
  {
    id: 'g4-english-3',
    grade: 'g4',
    subject: 'english',
    cityId: 'taizhou',
    interaction: 'choice',
    sceneTitle: '泰州老街文创铺·购物询价交际',
    heroId: 'jianghai-scholar',
    prompt:
      '在泰州凤城河老街非遗铺子，星辰想买一把梅兰芳戏曲折扇作为纪念，礼貌地问店主：“Excuse me, how much is this fan?” 店主最恰当的回答是：',
    voiceText: 'Excuse me, how much is this fan?',
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: 'They are twenty-five yuan.', emoji: '💴', audioText: 'They are twenty-five yuan.' },
      { id: 'b', label: "It's twenty-five yuan.", emoji: '🪭', audioText: "It's twenty-five yuan." },
      { id: 'c', label: 'I have twenty-five fans.', emoji: '🛍️', audioText: 'I have twenty-five fans.' },
      { id: 'd', label: "No, thank you. I'm full.", emoji: '🍵', audioText: "No, thank you. I'm full." },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的购物询价单复数锦囊',
      steps: [
        '第一步：识别句型——“How much...?”用来询问商品的价格（多少钱），而“How many...?”才是问数量有多少个。',
        '第二步：核对单复数——问句里是“is this fan”（这一把扇子，单数），回答价格时主语必须对应单数代词 It’s，不能用复数 They are！',
        '第三步：人民币单位“元”用英文 yuan 表示（没有复数 s 哦）！',
      ],
      visualType: 'phonics',
      visualData: "How much is + 单数商品? ➔ It's + 数字 + yuan.",
      voicePrompt:
        'How much 是在问多少钱，而且 this fan 是一把单数折扇，要用单数 It’s 来回答价格哦！',
    },
    explanation:
      '译林版四上 Unit 7 《How much?》：询问单数或不可数商品价格用“How much is it/this...?”，答语为“It’s ... yuan.”；询问复数商品（如 socks, shoes）才用“How much are they? — They’re ... yuan.”。',
    variant: {
      id: 'g4-english-3-v',
      grade: 'g4',
      subject: 'english',
      cityId: 'taizhou',
      interaction: 'choice',
      sceneTitle: '泰州小吃吧·礼貌点餐情景应答',
      heroId: 'jianghai-scholar',
      prompt:
        '在泰州特色小吃吧（At the snack bar），服务员微笑着招呼道：“What would you like?” 你想点一些面条和一杯牛奶，最地道礼貌的回答是：',
      voiceText: 'What would you like?',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: 'I like cute pandas and monkeys.', emoji: '🐼', audioText: 'I like cute pandas and monkeys.' },
        { id: 'b', label: 'Yes, please. It is yummy.', emoji: '😋', audioText: 'Yes, please. It is yummy.' },
        { id: 'c', label: "I'd like some noodles and a glass of milk, please.", emoji: '🍜', audioText: "I'd like some noodles and a glass of milk, please." },
        { id: 'd', label: 'Forty yuan, here you are.', emoji: '💰', audioText: 'Forty yuan, here you are.' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '阿泽的“would like”点餐黄金法则',
        steps: [
          '第一步：区分“What do you like?”（你平时喜欢什么事物）和“What would you like?”（你现在想要点/吃什么）！',
          '第二步：问句用了 would like，回答点餐时也要对应使用“I’d like...”（即 I would like...，我想要……）。',
          '第三步：面条常用复数 some noodles，不可数的牛奶用“a glass of milk”计量，句末加 please 礼貌满分！',
        ],
        visualType: 'phonics',
        visualData: "What would you like? ➔ I'd like (= I would like) + 食物/饮品, please.",
        voicePrompt:
          '服务员问 What would you like 请你点餐时，要用 I’d like 回答想要点的食物和饮品哦！',
      },
      explanation:
        "译林版四上 Unit 6 《At the snack bar》 核心交际：“What would you like? — I'd like ..., please.”（I'd like 是 I would like 的缩写，礼貌表达“我想要点……”）。",
    },
  },
  {
    id: 'g4-jiangsu-1',
    grade: 'g4',
    subject: 'jiangsu',
    cityId: 'lianyungang',
    interaction: 'choice',
    sceneTitle: '连云港海滨盐田·晒盐与水的蒸发',
    heroId: 'jianghai-scholar',
    prompt:
      '连云港濒临黄海，自古便是著名的“淮盐”产区。盐工把海水引入宽阔浅平的盐池，借阳光暴晒与海风吹拂析出海盐晶体。结合苏教版四年级科学，海水变水蒸气散入空中的过程叫什么？怎样能加快它？',
    voiceText:
      '连云港海滨盐田引海水晒盐。海水在阳光和海风下变成水蒸气散入空气的过程叫什么？哪些条件能加快这一过程？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '凝结；降低温度并把海水装进窄口深缸里盖紧', emoji: '🫙' },
      { id: 'b', label: '蒸发；阳光提高温度、海风加快空气流动、浅平盐池扩大液面面积', emoji: '☀️' },
      { id: 'c', label: '凝固；只有在零摄氏度结冰时海水才会变成水蒸气', emoji: '🧊' },
      { id: 'd', label: '沸腾；海水必须烧开到100℃才会开始变成水蒸气', emoji: '🔥' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的水的三态与蒸发三要素锦囊',
      steps: [
        '第一步：先定名称——液态的水在任何温度下慢慢变成气态水蒸气飞散到空气中的现象，叫做“蒸发”（不需要烧开到100℃沸腾也能发生！）。',
        '第二步：联想生活经验“怎样晒衣服干得最快”：①放到太阳下晒（温度越高）；②挂在通风处吹风（表面空气流动越快）；③把衣服完全摊开（蒸发面积越大）。',
        '第三步：盐工修筑宽阔浅平的露天海滨盐池，正好同时利用了这三大加速蒸发的条件！',
      ],
      visualType: 'poem-scene',
      visualData: '液态水 ➔ 气态水蒸气 = 蒸发 | 加快三法：①升温 ②吹风 ③扩大表面积',
      voicePrompt:
        '液态水变成水蒸气叫蒸发，就像晒衣服一样，阳光升温、海风吹拂、把盐池摊得宽阔平坦，都能让水分蒸发得更快！',
    },
    explanation:
      '苏教版四下科学《水受热以后》：水在常温下变为水蒸气的现象叫蒸发；提高温度、加快表面空气流动、增大蒸发面积都能显著加快蒸发速度，连云港海盐晒制正是这一原理的智慧应用。',
    variant: {
      id: 'g4-jiangsu-1-v',
      grade: 'g4',
      subject: 'jiangsu',
      cityId: 'lianyungang',
      interaction: 'choice',
      sceneTitle: '花果山晨露·水蒸气遇冷凝结',
      heroId: 'jianghai-scholar',
      prompt:
        '盛夏游览连云港花果山后，阿泽从冷饮箱拿出一瓶冰镇果汁放在桌上，不一会儿瓶子外壁就冒出了许多晶莹的小水珠。这些小水珠是从哪里来的？',
      voiceText:
        '夏天从冰箱拿出一瓶冰镇果汁，不一会儿瓶子外壁就冒出了许多小水珠。这些小水珠是怎么形成的？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '周围空气中的水蒸气遇到冰冷的瓶壁，受冷凝结成了液态小水珠', emoji: '💧' },
        { id: 'b', label: '瓶子里面的果汁穿透密封玻璃壁渗漏到了外面', emoji: '🧃' },
        { id: 'c', label: '空气中的氧气受热直接融化变成了果汁水滴', emoji: '🌬️' },
        { id: 'd', label: '桌面的木头被冷瓶子压出了水分爬上瓶身', emoji: '🪵' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的“外壁水珠探源”实验锦囊',
        steps: [
          '第一步：先排除错觉——密封完好的玻璃或塑料瓶是不会漏水的，而且外壁水珠是无色无味的清水，不是有颜色的甜果汁，说明不是从瓶里渗出来的！',
          '第二步：周围温暖的空气里其实含有许多肉眼看不见的气态“水蒸气”。',
          '第三步：当热空气里的水蒸气碰到冰凉的瓶子外壁，受冷变成液态小水珠，这种现象在苏教版科学中叫做“凝结”！',
        ],
        visualType: 'poem-scene',
        visualData: '空气中看不见的水蒸气(气态) + 遇到冷瓶壁(受冷) ➔ 凝结成小水珠(液态)',
        voicePrompt:
          '密封瓶子不会漏果汁哦！其实是空气里看不见的水蒸气碰到冰凉的瓶子外壁，受冷凝结成了小水珠！',
      },
      explanation:
        '水蒸气遇冷变成液态小水珠的过程叫“凝结”。夏天冰镇饮料瓶外壁“出汗”、冬天室内玻璃窗上的水珠、清晨花果山树叶上的露珠，都是空气中水蒸气遇冷凝结形成的。',
    },
  },
  {
    id: 'g4-jiangsu-2',
    grade: 'g4',
    subject: 'jiangsu',
    cityId: 'yancheng',
    interaction: 'choice',
    sceneTitle: '盐城海上风电·导体与绝缘体检测',
    heroId: 'jianghai-scholar',
    prompt:
      '盐城沿海矗立着壮观的海上风力发电机群，源源不断输送绿色电力。在苏教版四年级上册《简单电路：导体和绝缘体》检测实验中，把下列哪一组物品接入电路检测器，全都能让小灯泡亮起来（全属于导体）？',
    voiceText:
      '在四年级科学导体和绝缘体实验中，下面哪一组物品全都是容易导电的导体，接入电路后能让小灯泡亮起来？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '塑料直尺、美术橡皮、干燥竹签', emoji: '📏' },
      { id: 'b', label: '铜钥匙、铁质回形针、铅笔芯（石墨）', emoji: '💡' },
      { id: 'c', label: '玻璃弹珠、陶瓷茶杯片、干棉线', emoji: '🔮' },
      { id: 'd', label: '干木头梳子、厚卡纸、橡胶手套', emoji: '🧤' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的电路检测器避坑锦囊',
      steps: [
        '第一步：明确概念——容易导电的物体叫“导体”（接入电路检测器能让小灯泡发光），不容易导电的物体叫“绝缘体”。',
        '第二步：各种金属（铜、铁、铝等）都是常见的良导体；而塑料、橡胶、玻璃、陶瓷、干燥木材、纸张都属于绝缘体。',
        '第三步：特别留意一个非金属“隐藏高手”——我们写字用的铅笔芯主要成分是“石墨”，石墨虽然不是金属，却是容易导电的导体哦！',
      ],
      visualType: 'poem-scene',
      visualData: '导体：铜/铁/铝等金属 + 铅笔芯(石墨) | 绝缘体：塑料/橡胶/玻璃/陶瓷/干木头',
      voicePrompt:
        '铜和铁等金属容易导电，而且写字用的铅笔芯成分是石墨，它也是能让小灯泡亮起来的导体哦！',
    },
    explanation:
      '苏教版四上第四单元《简单电路》重点：铜钥匙、铁回形针（金属）以及铅笔芯（石墨）都是导体，能形成闭合回路点亮小灯泡；塑料、橡胶、陶瓷、玻璃、干木头则是绝缘体。',
    variant: {
      id: 'g4-jiangsu-2-v',
      grade: 'g4',
      subject: 'jiangsu',
      cityId: 'yancheng',
      interaction: 'choice',
      sceneTitle: '风电安全课堂·绝缘体防护原理',
      heroId: 'jianghai-scholar',
      prompt:
        '盐城风电场工程师使用的验电笔和电工钳，握持手柄部分都包有厚实的橡胶或塑料外壳；家庭电线铜芯外也包着塑料皮。这样设计主要是为了：',
      voiceText:
        '电工钳手柄和电线铜芯外面都包裹着橡胶或塑料皮，这样设计的主要科学原理是什么？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '利用橡胶和塑料属于绝缘体、不容易导电的特性，防止人体触电和电线短路', emoji: '🛡️' },
        { id: 'b', label: '橡胶和塑料比铜丝导电更快，能把电流直接引到人手上', emoji: '⚡' },
        { id: 'c', label: '塑料外壳能自己源源不断发电，不用连接电源', emoji: '🔋' },
        { id: 'd', label: '只是为了增加工具重量，没有任何安全作用', emoji: '🔧' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的安全用电内外分工锦囊',
        steps: [
          '第一步：观察电线和电工工具的“里外分工”——里面是负责输送电流的金属铜芯（导体），外面是人手直接接触的外皮。',
          '第二步：如果人手直接触碰带电导体会发生危险触电事故！',
          '第三步：在外层包裹不容易导电的“绝缘体”（橡胶、塑料），就能把电流安全阻隔在内部，保护人身安全。',
        ],
        visualType: 'poem-scene',
        visualData: '内部铜芯(导体：传输电流) + 外部塑料/橡胶(绝缘体：阻隔电流防触电)',
        voicePrompt:
          '里面的铜芯负责导电，外面的橡胶和塑料不容易导电，属于绝缘体，这样人手握住时就不会触电啦！',
      },
      explanation:
        '电器和电工工具总是巧妙配合导体与绝缘体：用金属导体把电送到需要的地方，用橡胶、塑料、陶瓷等绝缘体阻止电流流向不该去的地方，保障用电安全。',
    },
  },
  {
    id: 'g4-jiangsu-3',
    grade: 'g4',
    subject: 'jiangsu',
    cityId: 'suqian',
    interaction: 'choice',
    sceneTitle: '宿迁高铁跨河大桥·热胀冷缩的智慧',
    heroId: 'jinling-mecha',
    prompt:
      '观察飞驰过宿迁骆马湖周边的徐宿淮盐高铁桥梁与公路桥面，工程师在桥面连接处都会专门留出一道齿状“伸缩缝”；野外架设电线时，夏天也不能把电线拉得太紧。这主要针对什么科学现象？',
    voiceText:
      '桥梁连接处专门留出伸缩缝，夏天架设野外电线也不能拉得太紧，这主要是为了应对什么科学现象？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '为了偷工减料少用几厘米钢铁和水泥', emoji: '🧱' },
      { id: 'b', label: '固体具有热胀冷缩的性质，防止夏天受热膨胀挤压拱起、冬天遇冷收缩绷断', emoji: '🌉' },
      { id: 'c', label: '钢铁在夏天会融化成液体流进缝隙里', emoji: '🌡️' },
      { id: 'd', label: '电线只有在松弛垂到地面时才能输送电流', emoji: '🔌' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的“铜球穿环”热胀冷缩锦囊',
      steps: [
        '第一步：回想苏教版四年级下册第一单元《冷和热》的“铜球穿铁环”实验——加热后的铜球体积变大穿不过铁环，冷却后体积缩小又能穿过去了！',
        '第二步：这说明钢铁、混凝土、电线等固体大多具有“受热体积膨胀、受冷体积收缩”（热胀冷缩）的性质。',
        '第三步：桥面留伸缩缝是为了给夏天受热膨胀预留空间；夏天电线稍留弧度，是为了防止严冬遇冷收缩时把电线绷断！',
      ],
      visualType: 'poem-scene',
      visualData: '固体热胀冷缩 ➔ 桥面留缝(防夏热膨胀拱起) | 夏电线略松(防冬冷收缩绷断)',
      voicePrompt:
        '回想科学课铜球加热后穿不过铁环的实验！固体受热会膨胀、受冷会收缩，留出伸缩缝和余量正是为了保护大桥和电线！',
    },
    explanation:
      '苏教版四下《物体的热胀冷缩》：气体、液体、固体一般都具有热胀冷缩的性质。高铁长轨焊接应力释放、桥梁伸缩缝、水泥路面分块切缝、冬夏架设电线松紧调节，都是工程中应对热胀冷缩的智慧。',
    variant: {
      id: 'g4-jiangsu-3-v',
      grade: 'g4',
      subject: 'jiangsu',
      cityId: 'suqian',
      interaction: 'choice',
      sceneTitle: '宿迁校园球场·瘪乒乓球复原记',
      heroId: 'jinling-mecha',
      prompt:
        '体育课上，一个乒乓球不小心被踩瘪了一块（但外壳没有破裂漏气）。星辰把瘪乒乓球放进一杯热水里烫了一会儿，乒乓球居然自己鼓回圆溜溜的样子了！这主要是因为：',
      voiceText:
        '没有破洞的瘪乒乓球放进热水里烫一会儿，自己又鼓圆了。这主要是因为什么受热膨胀了？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '杯子里的热水钻进密封的乒乓球里把它灌满了', emoji: '💧' },
        { id: 'b', label: '乒乓球内部的空气受热后体积显著膨胀，把瘪下去的外壳顶了回来', emoji: '🏓' },
        { id: 'c', label: '乒乓球外壳在热水中长厚了十倍把凹坑填平了', emoji: '🫧' },
        { id: 'd', label: '乒乓球里的空气遇热体积缩小，把外壳吸了出去', emoji: '🌀' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '星辰的气体热胀冷缩放大镜',
        steps: [
          '第一步：看准前提“外壳没有破裂漏气”——水进不去，球里的空气也跑不出来。',
          '第二步：对比气体和固体的热胀冷缩本领：气体受热时体积膨胀得比固体明显得多！',
          '第三步：球内的空气被热水加热后迅速膨胀，产生向外的推力，就把变软的外壳重新顶圆啦！',
        ],
        visualType: 'poem-scene',
        visualData: '热水传热 ➔ 球内密封空气受热体积大幅膨胀(↑) ➔ 向外把瘪壳顶圆',
        voicePrompt:
          '乒乓球没有破洞，水是进不去的！想想球里面密封着的空气受热以后体积会怎么变化，是谁把瘪壳顶回来的？',
      },
      explanation:
        '气体具有明显的热胀冷缩性质。未破损的瘪乒乓球浸入热水后，球内空气受热体积急剧膨胀，压强增大，便将凹陷处重新顶鼓复原（若球壳已裂开漏气，这一招就不灵啦）。',
    },
  },
];
