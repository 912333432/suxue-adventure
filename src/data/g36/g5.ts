import type { QuestionItem } from '../../types';

export const G5_QUESTIONS: QuestionItem[] = [
  {
    id: 'g5-math-1',
    grade: 'g5',
    subject: 'math',
    cityId: 'huaian',
    interaction: 'strategy',
    sceneTitle: '淮安漕运博物馆·倒推还原纪念章',
    heroId: 'jinling-mecha',
    prompt:
      '在淮安中国漕运博物馆研学集章中，星辰原本攒了一些运河纪念章。上午在总督署展区新盖了 10 枚，下午分给小队员 6 枚，接着把现有的纪念章平均装进 2 本集章册，每本正好有 14 枚。星辰原本有多少枚纪念章？',
    voiceText:
      '星辰原本有一些运河纪念章，上午新盖10枚，下午送出6枚，再把剩下的平均装进2本集章册，每本正好14枚。星辰原本有多少枚？用倒推策略还原吧！',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'reverse',
      lines: [
        { label: '初始状态', valueText: '星辰原本有 ？ 枚纪念章', ratio: 0.71, color: '#F59E0B' },
        { label: '上午变化 (+10)', valueText: '新盖 10 枚（逆推时 -10）', ratio: 1, color: '#8B5CF6' },
        { label: '下午变化 (-6)', valueText: '送出 6 枚（逆推时 +6）', ratio: 0.82, color: '#3B82F6' },
        { label: '最终结果 (÷2)', valueText: '平分 2 本后每本 14 枚（逆推先 ×2）', ratio: 0.41, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '20 枚', emoji: '📘' },
      { id: 'b', label: '24 枚', emoji: '⛵' },
      { id: 'c', label: '32 枚', emoji: '🏅' },
      { id: 'd', label: '18 枚', emoji: '🧭' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的“从后往前逆运算”倒推锦囊',
      steps: [
        '第一步：像倒放电影一样从最后的“每本 14 枚”往回推——最后一步是“平均分进 2 本（÷2）”，倒推回去就要乘 2：14 × 2 = 28（枚）。',
        '第二步：再往回退一步——下午“分出去 6 枚（-6）”才剩 28 枚，没分出去之前要把 6 枚加回来：28 + 6 = 34（枚）。',
        '第三步：退回最开始——上午“新盖了 10 枚（+10）”才变成 34 枚，所以原本的数量要减去这 10 枚，最后正着算一遍检验！',
      ],
      visualType: 'reverse-flow',
      visualData: '原有(?) ➔ [+10] ➔ [-6] ➔ [÷2] ➔ 14  ||  倒推：14 × 2 + 6 - 10',
      voicePrompt:
        '像倒放电影一样从最后的14枚往回做逆运算：先乘2得28，加回送出的6枚得34，再减去上午新盖的10枚！',
    },
    explanation:
      '苏教版经典《解决问题的策略（倒推还原法）》：14 × 2 = 28（枚），28 + 6 = 34（枚），34 - 10 = 24（枚）。正向检验：(24 + 10 - 6) ÷ 2 = 14（枚），分毫不差！',
    variant: {
      id: 'g5-math-1-v',
      grade: 'g5',
      subject: 'math',
      cityId: 'huaian',
      interaction: 'strategy',
      sceneTitle: '洪泽湖渔港·大闸蟹竹篓倒推',
      heroId: 'jinling-mecha',
      prompt:
        '淮安洪泽湖渔港码头早市有一批大闸蟹，第一轮卖出了总数的一半，随后渔船靠岸又新运来 15 篓，这时码头上正好有 42 篓大闸蟹。早市刚开始时码头上有多少篓大闸蟹？',
      voiceText:
        '码头早市有一批大闸蟹，先卖出一半，又新运来15篓，这时共有42篓。早市刚开始时有多少篓大闸蟹？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'reverse',
        lines: [
          { label: '初始状态', valueText: '早市刚开始原有 ？ 篓', ratio: 1, color: '#F59E0B' },
          { label: '第一轮变化 (÷2)', valueText: '卖出总数的一半（逆推时 ×2）', ratio: 0.5, color: '#3B82F6' },
          { label: '最终结果 (+15)', valueText: '新运来 15 篓后共 42 篓（逆推先 -15）', ratio: 0.78, color: '#10B981' },
        ],
      },
      options: [
        { id: 'a', label: '54 篓', emoji: '🦀' },
        { id: 'b', label: '57 篓', emoji: '🧺' },
        { id: 'c', label: '114 篓', emoji: '⛵' },
        { id: 'd', label: '48 篓', emoji: '🌊' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '星辰的顺序防反倒推锦囊',
        steps: [
          '第一步：注意倒推顺序一定要“先发生的后退，后发生的先退”，千万不能先把 42 乘 2 哦！',
          '第二步：最后发生的是“又新运来 15 篓（+15）”才达到 42 篓，所以先算运来之前剩多少篓：42 - 15 = 27（篓）。',
          '第三步：这 27 篓是“卖出一半（÷2）”后剩下的另一半，再用 27 × 2 就能还原最初的总篓数！',
        ],
        visualType: 'reverse-flow',
        visualData: '原有(?) ➔ [÷2] ➔ [+15] ➔ 42  ||  倒推：(42 - 15) × 2',
        voicePrompt:
          '倒推要从最后一步往回退：先从42篓里减去后运来的15篓得到27篓，这正好是原来的一半，再乘2就出来啦！',
      },
      explanation:
        '倒推还原：新运来 15 篓之前有 42 - 15 = 27（篓），卖出一半之前原有 27 × 2 = 54（篓）。正向检验：54 ÷ 2 + 15 = 27 + 15 = 42（篓）。',
    },
  },
  {
    id: 'g5-math-2',
    grade: 'g5',
    subject: 'math',
    cityId: 'taizhou',
    interaction: 'strategy',
    sceneTitle: '泰州溱潼湿地·一一列举围观鸟角',
    heroId: 'jinling-mecha',
    prompt:
      '泰州溱潼国家湿地公园准备用 22 根长 1 米的木栅栏，在草坪上围成一个长方形观鸟科普角（长和宽都是整米数，22 根木栅栏全部用完）。一共有多少种不同的围法？围出的最大面积是多少平方米？',
    voiceText:
      '用22根1米长的木栅栏围成长方形观鸟角，长和宽都是整米数。一共有多少种不同围法？最大面积是多少平方米？',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'table',
      lines: [
        { label: '先求长+宽的和', valueText: '周长22米 ➔ 长 + 宽 = 22÷2 = 11米', ratio: 1, color: '#3B82F6' },
        { label: '按序不重不漏列举', valueText: '长10宽1、长9宽2、长8宽3……(长≥宽)', ratio: 0.78, color: '#8B5CF6' },
        { label: '比较各方案面积', valueText: '周长一定时，长与宽越接近面积越大', ratio: 0.9, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '4 种围法，最大面积 28 平方米', emoji: '🌿' },
      { id: 'b', label: '5 种围法，最大面积 30 平方米', emoji: '🦩' },
      { id: 'c', label: '6 种围法，最大面积 36 平方米', emoji: '📐' },
      { id: 'd', label: '5 种围法，最大面积 24 平方米', emoji: '🪵' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的苏教五上“有序一一列举”锦囊',
      steps: [
        '第一步：先算“一条长 + 一条宽”的和：周长 22 ÷ 2 = 11（米）。',
        '第二步：从宽 = 1 米开始按顺序往下列举（保证长 ≥ 宽，做到不重复、不遗漏）：(10,1)、(9,2)、(8,3)、(7,4)、(6,5)，数一数共有几种？',
        '第三步：分别算出每组长×宽的面积（10、18、24、28……），当长和宽最接近时面积达到最大！',
      ],
      visualType: 'line-diagram',
      visualData: '长+宽=11m ➔ ①10×1 ②9×2 ③8×3 ④7×4 ⑤6×5 (共5种)',
      voicePrompt:
        '周长22米说明长加宽等于11米！从宽1米长10米开始按顺序往下列举到宽5米长6米，数数有几种、最大面积是多少！',
    },
    explanation:
      '苏教版五上第七单元《解决问题的策略（一一列举）》经典母题：长 + 宽 = 22 ÷ 2 = 11（米），共有 (10,1)、(9,2)、(8,3)、(7,4)、(6,5) 这 5 种围法；当长 6 米、宽 5 米时面积最大，为 6 × 5 = 30（平方米）。',
    variant: {
      id: 'g5-math-2-v',
      grade: 'g5',
      subject: 'math',
      cityId: 'taizhou',
      interaction: 'strategy',
      sceneTitle: '泰州早茶铺·干丝与点心有序搭配',
      heroId: 'jinling-mecha',
      prompt:
        '泰州老街早茶铺推出学生研学早餐，主菜有 2 种干丝可选（烫干丝、大煮干丝），点心有 4 种可选（蟹黄汤包、翡翠烧卖、秧草蒸饺、千层油糕）。每人任选 1 种干丝和 1 种点心，一共有多少种不同的搭配方案？',
      voiceText:
        '早茶铺有2种干丝和4种点心，每人选1种干丝和1种点心，一共有多少种不同的搭配方案？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'table',
        lines: [
          { label: '干丝选择 (2种)', valueText: '①烫干丝  |  ②大煮干丝', ratio: 0.5, color: '#3B82F6' },
          { label: '每种干丝配点心', valueText: '各可搭配 汤包/烧卖/蒸饺/油糕 (4种)', ratio: 1, color: '#F59E0B' },
        ],
      },
      options: [
        { id: 'a', label: '6 种', emoji: '🥟' },
        { id: 'b', label: '7 种', emoji: '🍵' },
        { id: 'c', label: '8 种', emoji: '🥢' },
        { id: 'd', label: '12 种', emoji: '🍱' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '星辰的连线列举搭配锦囊',
        steps: [
          '第一步：先固定选第 1 种干丝（烫干丝）——它可以分别和 4 种点心牵手搭配，有 4 种选法。',
          '第二步：再换选第 2 种干丝（大煮干丝）——它同样可以分别和这 4 种点心搭配，又有 4 种选法。',
          '第三步：注意别误算成加法 2 + 4 哦！2 个 4 合起来才是全部的搭配种数。',
        ],
        visualType: 'line-diagram',
        visualData: '烫干丝 ➔ 配4种点心 | 大煮干丝 ➔ 配4种点心 ➔ 共 2 × 4 种',
        voicePrompt:
          '不要误算成2加4哦！选烫干丝能配4种点心，选大煮干丝又能配4种点心，合起来是2乘4种搭配！',
      },
      explanation:
        '有序列举可知，每种干丝都可与 4 种点心搭配，共有 2 × 4 = 8（种）不同搭配。泰州早茶“一茶三点一面”（茶、烫干丝、包子、鱼汤面）是极具魅力的苏中饮食文化。',
    },
  },
  {
    id: 'g5-math-3',
    grade: 'g5',
    subject: 'math',
    cityId: 'yancheng',
    interaction: 'choice',
    sceneTitle: '盐城麋鹿保护区·梯形草场小数面积',
    heroId: 'jinling-mecha',
    prompt:
      '盐城大丰中华麋鹿园有一片梯形生态牧草区，测得上底长 1.4 千米，下底长 2.6 千米，高 1.5 千米。这片梯形生态牧草区的面积是多少平方千米？',
    voiceText:
      '梯形生态牧草区的上底长1.4千米，下底长2.6千米，高1.5千米。它的面积是多少平方千米？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '6 平方千米', emoji: '🦌' },
      { id: 'b', label: '3 平方千米', emoji: '🌿' },
      { id: 'c', label: '4.5 平方千米', emoji: '🏞️' },
      { id: 'd', label: '2.73 平方千米', emoji: '📐' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的梯形转化与防漏除2锦囊',
      steps: [
        '第一步：回想苏教版五上《多边形的面积》推导过程——两个完全一样的梯形拼成一个平行四边形，所以“梯形面积 =（上底 + 下底）× 高 ÷ 2”！',
        '第二步：先算小数加法：上底 1.4 + 下底 2.6 = 4（千米）。',
        '第三步：用 4 × 高 1.5 算出拼成的平行四边形面积后，千万别忘了最后还要“除以 2”！',
      ],
      visualType: 'line-diagram',
      visualData: 'S梯形 = (1.4 + 2.6) × 1.5 ÷ 2  （切记最后要 ÷ 2！）',
      voicePrompt:
        '梯形面积等于上底加下底的和乘高再除以2！1.4加2.6等于4，4乘1.5等于6，最后千万别忘了除以2哦！',
    },
    explanation:
      '苏教版五上《多边形的面积》与《小数乘除法》综合应用：(1.4 + 2.6) × 1.5 ÷ 2 = 4 × 1.5 ÷ 2 = 3（平方千米）。忘记除以 2 得 6 是五年级最常见的失分点！',
    variant: {
      id: 'g5-math-3-v',
      grade: 'g5',
      subject: 'math',
      cityId: 'yancheng',
      interaction: 'choice',
      sceneTitle: '湿地木栈道·等底等高面积转化',
      heroId: 'jinling-mecha',
      prompt:
        '湿地公园里有一块面积为 36 平方米的平行四边形观景台。①一个与它等底等高的三角形休息区，面积是多少平方米？②若另一个三角形面积也是 36 平方米且底边长度相同，则该三角形的高是平行四边形高的几倍？',
      voiceText:
        '平行四边形面积是36平方米。与它等底等高的三角形面积是多少？若三角形与它等底等面积，三角形的高是平行四边形高的几倍？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '① 18 平方米；② 2 倍', emoji: '🔺' },
        { id: 'b', label: '① 18 平方米；② 1 倍', emoji: '📏' },
        { id: 'c', label: '① 72 平方米；② 2 倍', emoji: '📐' },
        { id: 'd', label: '① 36 平方米；② 一半', emoji: '🌿' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '星辰的多边形割补转化锦囊',
        steps: [
          '第一步：看第①问——两个完全一样的三角形能拼成一个等底等高的平行四边形，所以等底等高的三角形面积是平行四边形的一半（36 ÷ 2）。',
          '第二步：看第②问——三角形计算面积时要“除以 2”，却依然想和平行四边形面积相等（都是 36 平方米），同时底还一样长！',
          '第三步：既然最后要除以 2 才能追平平行四边形，那三角形的高就必须先达到平行四边形高的 2 倍才行！',
        ],
        visualType: 'line-diagram',
        visualData: '等底等高：S三 = S平 ÷ 2 | 等底等面积：高_三 = 高_平 × 2',
        voicePrompt:
          '等底等高时，三角形面积是平行四边形的一半；如果底一样、面积也想一样，因为三角形公式要除以2，它的高就得是平行四边形的2倍！',
      },
      explanation:
        '苏教版五上高频辨析题：等底等高时，三角形面积 = 36 ÷ 2 = 18（平方米）；等底等面积时，由 底×高_三÷2 = 底×高_平 可知，三角形的高必须是平行四边形高的 2 倍。',
    },
  },
  {
    id: 'g5-math-4',
    grade: 'g5',
    subject: 'math',
    cityId: 'changzhou',
    interaction: 'choice',
    sceneTitle: '常州中华恐龙园·简易方程破骨架之谜',
    heroId: 'jinling-mecha',
    prompt:
      '常州中华恐龙园大厅陈列的霸王龙仿真骨架与迅猛龙模型长度之和为 15.6 米，其中霸王龙骨架比迅猛龙模型的 4 倍还长 0.6 米。设迅猛龙模型长 x 米，所列方程和迅猛龙长度都正确的是：',
    voiceText:
      '霸王龙骨架与迅猛龙模型总长15.6米，霸王龙比迅猛龙的4倍还长0.6米。设迅猛龙长x米，哪个方程和解是正确的？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '4x + 0.6 = 15.6，解得 x = 3.75', emoji: '🦖' },
      { id: 'b', label: 'x + 4x - 0.6 = 15.6，解得 x = 3.24', emoji: '🦕' },
      { id: 'c', label: 'x + 4x + 0.6 = 15.6，解得 x = 3', emoji: '⚡' },
      { id: 'd', label: '4x - x + 0.6 = 15.6，解得 x = 5', emoji: '🦴' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '星辰的苏教五下“找等量关系列方程”锦囊',
      steps: [
        '第一步：先用含 x 的式子表示两个量——迅猛龙长 x 米，霸王龙“比它的 4 倍还长 0.6 米”，所以霸王龙长 (4x + 0.6) 米。',
        '第二步：抓核心等量关系句“两者长度之和为 15.6 米”：迅猛龙长度 + 霸王龙长度 = 15.6，别漏掉迅猛龙本身的 x 哦！',
        '第三步：合并同类项 x + 4x = 5x，两边同时减去 0.6 得 5x = 15，再除以 5 求出 x！',
      ],
      visualType: 'line-diagram',
      visualData: '迅猛龙(x) + 霸王龙(4x + 0.6) = 总长15.6 ➔ 5x + 0.6 = 15.6',
      voicePrompt:
        '15.6米是两条恐龙加起来的总长，列方程时别忘了把迅猛龙的 x 和霸王龙的 4x 加 0.6 合在一起等于15.6哦！',
    },
    explanation:
      '苏教版五下第一单元《简易方程》：设迅猛龙长 x 米，则霸王龙长 (4x + 0.6) 米，列方程 x + 4x + 0.6 = 15.6，5x = 15，解得 x = 3（霸王龙长 12.6 米，总长 3 + 12.6 = 15.6 米）。',
    variant: {
      id: 'g5-math-4-v',
      grade: 'g5',
      subject: 'math',
      cityId: 'changzhou',
      interaction: 'choice',
      sceneTitle: '天宁宝塔步道·异分母分数加减',
      heroId: 'jinling-mecha',
      prompt:
        '常州天宁宝塔广场修缮一段青石步道，第一周铺设了全长的 3/8，第二周铺设了全长的 1/6。两周一共铺了全长的几分之几？还剩全长的几分之几没有铺？',
      voiceText:
        '修缮青石步道，第一周铺了全长的八分之三，第二周铺了全长的六分之一。两周共铺了全长的几分之几？还剩几分之几？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '共铺 4/14，还剩 10/14', emoji: '🧱' },
        { id: 'b', label: '共铺 13/24，还剩 11/24', emoji: '🗼' },
        { id: 'c', label: '共铺 13/48，还剩 35/48', emoji: '📐' },
        { id: 'd', label: '共铺 5/12，还剩 7/12', emoji: '🛠️' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '星辰的“找最小公倍数通分”锦囊',
        steps: [
          '第一步：分母不同（8 和 6）说明分数单位不同，绝对不能把分子和分母直接相加！必须先“通分”。',
          '第二步：找分母 8 和 6 的最小公倍数——8 的倍数有 8、16、24……其中 24 正好也是 6 的倍数，所以公分母取 24！',
          '第三步：把 3/8 和 1/6 都化成以 24 为分母的分数相加；求还剩多少时，把步道全长看作单位“1”（即 24/24）相减即可。',
        ],
        visualType: 'number-bond',
        visualData: '[8, 6]最小公倍数 = 24 ➔ 3/8 = 9/24，1/6 = 4/24 ➔ 还剩 = 1 - 和',
        voicePrompt:
          '异分母分数相加要先通分！8和6的最小公倍数是24，化成二十四分之九加二十四分之四，再用单位1减去它求剩余！',
      },
      explanation:
        '苏教版五下第五单元《分数加法和减法》：3/8 + 1/6 = 9/24 + 4/24 = 13/24；把全长看作单位“1”，还剩 1 - 13/24 = 11/24。',
    },
  },
  {
    id: 'g5-chinese-1',
    grade: 'g5',
    subject: 'chinese',
    cityId: 'suzhou',
    interaction: 'assemble',
    sceneTitle: '苏州寒山寺·《枫桥夜泊》钟声拼句',
    heroId: 'gusu-poet',
    prompt:
      '夜访苏州枫桥与千年古刹寒山寺，唐代诗人张继在此写下部编版五年级上册必背千古名篇《枫桥夜泊》。请按正确顺序拼出名扬天下的后两句！',
    voiceText:
      '月落乌啼霜满天，江枫渔火对愁眠。请按正确顺序拼出张继《枫桥夜泊》的后两句！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'p1', label: '夜半钟声' },
      { id: 'p2', label: '姑苏城外' },
      { id: 'p3', label: '到客船。' },
      { id: 'p4', label: '寒山寺，' },
    ],
    correctOrder: ['p2', 'p4', 'p1', 'p3'],
    scaffold: {
      title: '婉儿的姑苏钟声寻踪锦囊',
      steps: [
        '第一步：先定方位与古寺——苏州古称“姑苏”，第三句按照由大到小的空间顺序写出“姑苏城外”的那座千年名寺。',
        '第二步：再听声音与归宿——半夜里古寺敲响的悠远钟声，穿破秋夜江雾传到了游子停泊的客船上。',
        '第三步：核对韵脚：天、眠、船押平水韵先韵，“到客船”稳稳落在句末！',
      ],
      visualType: 'poem-scene',
      visualData: '空间方位(姑苏城外 + 寒山寺) ➔ 听觉传递(夜半钟声 + 到客船)',
      voicePrompt:
        '第三句先点明苏州城外的古寺位置：姑苏城外寒山寺；第四句再写半夜里的钟声传到了客船上！',
    },
    explanation:
      '“姑苏城外寒山寺，夜半钟声到客船”出自唐代张继《枫桥夜泊》（部编版五上第21课），以夜半清越钟声衬托秋夜静谧与羁旅乡愁，令苏州寒山寺与枫桥名扬四海。',
    variant: {
      id: 'g5-chinese-1-v',
      grade: 'g5',
      subject: 'chinese',
      cityId: 'suzhou',
      interaction: 'assemble',
      sceneTitle: '枫桥秋夜·《枫桥夜泊》意象拼装',
      heroId: 'gusu-poet',
      prompt:
        '《枫桥夜泊》前两句短短十四个字密集描绘了六种秋夜意象（月落、乌啼、秋霜、江枫、渔火、愁眠）。请按正确顺序将前两句拼装完整！',
      voiceText:
        '请将《枫桥夜泊》前两句“月落乌啼霜满天，江枫渔火对愁眠”按正确顺序拼装完整！',
      voiceLang: 'zh-CN',
      options: [
        { id: 'v1', label: '江枫渔火' },
        { id: 'v2', label: '月落乌啼' },
        { id: 'v3', label: '对愁眠。' },
        { id: 'v4', label: '霜满天，' },
      ],
      correctOrder: ['v2', 'v4', 'v1', 'v3'],
      scaffold: {
        title: '婉儿的“由天及水”画面取景锦囊',
        steps: [
          '第一步：看诗人的视线转移——第一句抬头望天空：残月西落、乌鸦啼叫，清冷寒霜弥漫夜空。',
          '第二步：第二句低头看江畔与船舱：江岸枫树与点点渔船灯火，正对着怀有旅愁难以入眠的诗人。',
          '第三步：按照“天上景物（逗号收尾）➔ 江上景物与诗人情怀（句号收尾）”依次拼合！',
        ],
        visualType: 'poem-scene',
        visualData: '仰视夜空(月落乌啼 + 霜满天，) ➔ 平视江岸(江枫渔火 + 对愁眠。)',
        voicePrompt:
          '第一句写天上的残月、乌鸦与漫天寒霜；第二句写江边的枫树、渔火陪伴着愁眠的游子！',
      },
      explanation:
        '“月落乌啼霜满天，江枫渔火对愁眠”中，冷色调的月落霜天与暖色调的江枫渔火动静相宜、冷暖交织，是古诗意象组合的典范。',
    },
  },
  {
    id: 'g5-chinese-2',
    grade: 'g5',
    subject: 'chinese',
    cityId: 'zhenjiang',
    interaction: 'assemble',
    sceneTitle: '京口瓜洲渡·《泊船瓜洲》炼字名句',
    heroId: 'gusu-poet',
    prompt:
      '镇江古称“京口”，与长江北岸扬州“瓜洲”隔江相望。北宋王安石在此乘船北上，回望钟山（南京）写下《泊船瓜洲》：“京口瓜洲一水间，钟山只隔数重山。”请拼出它的后两句！',
    voiceText:
      '京口瓜洲一水间，钟山只隔数重山。请按顺序拼出王安石《泊船瓜洲》的后两句！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'p1', label: '明月何时' },
      { id: 'p2', label: '春风又绿' },
      { id: 'p3', label: '照我还。' },
      { id: 'p4', label: '江南岸，' },
    ],
    correctOrder: ['p2', 'p4', 'p1', 'p3'],
    scaffold: {
      title: '婉儿的大江南北诗脉锦囊',
      steps: [
        '第一步：一题串起江苏三城——京口（镇江）、瓜洲（扬州）、钟山（南京）！诗人停船北岸回望江南。',
        '第二步：第三句写春风吹拂大江以南，用了一个千古传诵的色彩炼字“绿”带出“江南岸”。',
        '第三步：第四句抬头望月抒发思归之情：天上的明月什么时候才能照着我回到家乡呢？',
      ],
      visualType: 'poem-scene',
      visualData: '写景炼字(春风又绿 + 江南岸) ➔ 望月思乡(明月何时 + 照我还)',
      voicePrompt:
        '第三句先写和煦的春风又吹绿了江南岸，第四句再问天上的明月何时照着我回家！',
    },
    explanation:
      '王安石《泊船瓜洲》一诗串联起镇江（京口）、扬州（瓜洲）、南京（钟山）三座江苏历史名城，“春风又绿江南岸，明月何时照我还”更是中国古典诗歌炼字与思乡的绝唱。',
    variant: {
      id: 'g5-chinese-2-v',
      grade: 'g5',
      subject: 'chinese',
      cityId: 'zhenjiang',
      interaction: 'choice',
      sceneTitle: '西津诗话·“春风又绿江南岸”炼字赏析',
      heroId: 'gusu-poet',
      prompt:
        '据南宋洪迈《容斋续笔》记载，王安石写“春风又绿江南岸”时，曾先后试过“到”“过”“入”“满”等十几个字，最终才选定“绿”字。从古诗赏析角度看，“绿”字最精妙之处在于：',
      voiceText:
        '王安石反复推敲，把“到、过、入、满”改为“春风又绿江南岸”的“绿”字，最精妙的地方在哪里？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '因为“绿”字笔画比其他字都少，誊抄起来最省墨水', emoji: '🖋️' },
        { id: 'b', label: '化静为动（形容词活用作动词“吹绿”），既写出春风吹拂的动态，又展现出江南草木葱茏的色彩与生机', emoji: '🌿' },
        { id: 'c', label: '说明当时江南岸边只有绿叶，一朵红花或黄花都没有开', emoji: '🌱' },
        { id: 'd', label: '只是为了和“钟山”的“钟”字凑成同音谐音', emoji: '🔔' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '婉儿的古诗词“炼字赏析三步法”',
        steps: [
          '第一步：先对比词性——“到、过、入、满”只是普通动词，只能说明春风来了，看不出春风带来了什么变化。',
          '第二步：再看“绿”的活用——原本表示颜色的“绿”在这里当动词用，意思是“把……吹绿了”！',
          '第三步：从画面效果想：一个“绿”字，既保留了春风拂过的动态感，又让人眼前立刻浮现出一碧千里的江南春色！',
        ],
        visualType: 'poem-scene',
        visualData: '到/过/入(只有动作无画面) ➔ “绿”(形容词作动词：动态春风 + 碧绿视觉生机)',
        voicePrompt:
          '对比一下“到、过”和“绿”：绿本来是颜色，这里活用成动词吹绿，既有春风吹拂的动感，又让人看见满眼春色！',
      },
      explanation:
        '“绿”字将形容词活用为使动动词（使……变绿），兼具视觉色彩美与春回大地的动态变化美，是小学高年级古诗词“炼字赏析”的经典范例。',
    },
  },
  {
    id: 'g5-chinese-3',
    grade: 'g5',
    subject: 'chinese',
    cityId: 'yangzhou',
    interaction: 'choice',
    sceneTitle: '扬州梅花书院·小古文《杨氏之子》',
    heroId: 'gusu-poet',
    prompt:
      '在扬州梅花书院共读部编版五年级下册《杨氏之子》：“梁国杨氏子九岁，甚聪惠。孔君平诣其父，父不在，乃呼儿出……孔指以示儿曰：‘此是君家果。’儿应声答曰：‘未闻孔雀是夫子家禽。’”下列字词解释完全正确的是：',
    voiceText:
      '在五年级小古文《杨氏之子》中，关于“甚聪惠”、“孔君平诣其父”以及“夫子家禽”的字词解释，哪一项完全正确？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '“诣”指责备，“家禽”和今天一样指家里养的鸡鸭鹅', emoji: '🐓' },
      { id: 'b', label: '“惠”同“慧”（智慧），“诣”指拜访，“家禽”指夫子家的鸟', emoji: '🦚' },
      { id: 'c', label: '“甚”指甚至，“示”指表扬，“夫子”指小男孩自己', emoji: '📜' },
      { id: 'd', label: '“未闻”指没有闻到杨梅的果香', emoji: '🍒' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '婉儿的通假字与古今异义锦囊',
      steps: [
        '第一步：辨通假字——九岁孩童对答机智巧妙，“甚聪惠”就是非常聪明有智慧，“惠”同“慧”。',
        '第二步：辨文言动词——孔君平去杨家找他父亲，父亲不在才叫孩子出来，可见“诣（yì）”是登门拜访的意思。',
        '第三步：重点小心古今异义词“家禽”！孔君平拿姓氏开玩笑说“杨梅是你杨家的果子（君家/果）”，孩子便对仗回应“没听说孔雀是您孔先生家的鸟（夫子家/禽）”，“家”和“禽”在古文里是分开的两个词！',
      ],
      visualType: 'poem-scene',
      visualData: '君家 + 果(杨梅)  对仗  夫子家 + 禽(孔雀：夫子家的鸟，≠现代鸡鸭家禽)',
      voicePrompt:
        '小心古今异义词“家禽”哦！杨梅对应您杨家的果子，孔雀就对应孔夫子家的鸟，禽在古文里指鸟兽！',
    },
    explanation:
      '部编版五下第21课《杨氏之子》必考注释：“惠”同“慧”；“诣”指拜访；“示”指给……看；“家禽”是古今异义，古文中“家”和“禽”分开理解，意为“您家的鸟”，幽默委婉地回应了客人的姓氏调侃。',
    variant: {
      id: 'g5-chinese-3-v',
      grade: 'g5',
      subject: 'chinese',
      cityId: 'yangzhou',
      interaction: 'choice',
      sceneTitle: '广陵论辩堂·小古文《自相矛盾》',
      heroId: 'gusu-poet',
      prompt:
        '品读部编版五年级下册第15课《自相矛盾》：“或曰：‘以子之矛陷子之盾，何如？’其人弗能应也。夫不可陷之盾与无不陷之矛，不可同世而立。”句中“或”与“弗”的意思分别是？',
      voiceText:
        '在《自相矛盾》“或曰：以子之矛陷子之盾，何如？其人弗能应也”中，“或”和“弗”分别是什么意思？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '“或”指或者，“弗”指假装', emoji: '🛡️' },
        { id: 'b', label: '“或”指有的人，“弗”指不', emoji: '⚔️' },
        { id: 'c', label: '“或”指有时，“弗”指非常', emoji: '📖' },
        { id: 'd', label: '“或”指疑惑，“弗”指立刻', emoji: '🤔' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '婉儿的文言虚词与代词推断锦囊',
        steps: [
          '第一步：看“或曰”——后面紧跟着冒号和一句发问的话，“曰”是“说”，能开口说话提问的当然是围观人群中的“有的人”！',
          '第二步：再看“其人弗能应也”——卖盾又卖矛的楚国人被问得哑口无言，（  ）能回答，“弗”和“自愧弗如”的“弗”一样，表示否定“不”！',
          '第三步：代入原句：“有的人问：‘用您的矛刺您的盾会怎样？’那个人不能回答了。”通顺自然！',
        ],
        visualType: 'poem-scene',
        visualData: '或(有的人) + 曰(说) | 其人 + 弗(不) + 能应(能回答)也',
        voicePrompt:
          '后面紧跟着“曰”开口提问，所以“或”指的是围观中有的人；卖矛和盾的人被问住了不能回答，所以“弗”就是不的意思！',
      },
      explanation:
        '部编版五下《自相矛盾》核心字义：“或”指有的人；“陷”指刺破；“弗”指不；“应”指回答。说话办事要前后一致、实事求是，切忌自相矛盾。',
    },
  },
  {
    id: 'g5-english-1',
    grade: 'g5',
    subject: 'english',
    cityId: 'nanjing',
    interaction: 'assemble',
    sceneTitle: '南京地铁新街口站·英文问路指路',
    heroId: 'jianghai-scholar',
    prompt:
      '在南京地铁新街口换乘大厅，一位外国游客想向阿泽打听去夫子庙地铁站的路：“我怎样才能到达夫子庙站？”请按译林版五年级下册 Unit 3 《Asking the way》 标准句型拼出问句！',
    voiceText: 'How do I get to Fuzimiao Station?',
    voiceLang: 'en-US',
    options: [
      { id: 'c1', label: 'get to', audioText: 'get to' },
      { id: 'c2', label: 'How', audioText: 'How' },
      { id: 'c3', label: 'Fuzimiao Station?', audioText: 'Fuzimiao Station' },
      { id: 'c4', label: 'do I', audioText: 'do I' },
    ],
    correctOrder: ['c2', 'c4', 'c1', 'c3'],
    scaffold: {
      title: '阿泽的译林问路黄金句式锦囊',
      steps: [
        '第一步：询问“怎样去某地”用疑问词 How（怎样、如何）打头！',
        '第二步：紧跟一般现在时疑问结构“助动词 + 主语”（do I）。',
        '第三步：接着放固定短语“到达”（get to），最后接目的地名称（Fuzimiao Station?）！',
      ],
      visualType: 'phonics',
      visualData: '问路公式：How + do I + get to + 目的地?',
      voicePrompt:
        '问怎么去某地先放疑问词 How，再接助动词和主语 do I，然后放固定搭配到达 get to，最后接夫子庙站！',
    },
    explanation:
      '译林版五下 Unit 3 《Asking the way》 标题核心句：“How do I get to + 地点?”（get to 表示到达某地；若后面接 home / here / there 等副词则省略 to）。',
    variant: {
      id: 'g5-english-1-v',
      grade: 'g5',
      subject: 'english',
      cityId: 'nanjing',
      interaction: 'choice',
      sceneTitle: '南京地铁3号线·乘车与下车指路',
      heroId: 'jianghai-scholar',
      prompt:
        '阿泽热心地给外国游客指路：“您可以乘坐地铁，在夫子庙站下车。”在译林版五下 Unit 3 中，这句地道准确的英文指路表达是：',
      voiceText: 'You can take the metro and get off at Fuzimiao Station.',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: 'You can take the metro and get off at Fuzimiao Station.', emoji: '🚇', audioText: 'You can take the metro and get off at Fuzimiao Station.' },
        { id: 'b', label: 'You can by metro and put off in Fuzimiao Station.', emoji: '🎫', audioText: 'You can by metro and put off in Fuzimiao Station.' },
        { id: 'c', label: 'You can take the metro and get up on Fuzimiao Station.', emoji: '🚉', audioText: 'You can take the metro and get up on Fuzimiao Station.' },
        { id: 'd', label: 'You can walk the metro and take off at Fuzimiao Station.', emoji: '🗺️', audioText: 'You can walk the metro and take off at Fuzimiao Station.' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的交通动词短语辨析锦囊',
        steps: [
          '第一步：情态动词 can 后面必须接“动词原形”！注意 by metro 是介词短语，不能直接放在 can 后面（can 后面要用动词短语 take the metro）！',
          '第二步：区分上下车短语——上车是 get on，下车是 get off（get up 是起床，take off 是脱衣/起飞，put off 是推迟）。',
          '第三步：在某一个车站下车，车站前用小地点介词 at（at Fuzimiao Station）！',
        ],
        visualType: 'phonics',
        visualData: 'can + take the metro (乘地铁) | get on(上车) / get off(下车) + at + 车站',
        voicePrompt:
          '情态动词 can 后面不能直接跟介词 by，要用动词短语 take the metro；在某站下车要用固定搭配 get off at 加站名！',
      },
      explanation:
        '译林版五下 Unit 2 & Unit 3 高频考点：take the metro（动词短语，作谓语）≠ by metro（介词短语，作状语）；上车 get on，下车 get off，在某站用介词 at。',
    },
  },
  {
    id: 'g5-english-2',
    grade: 'g5',
    subject: 'english',
    cityId: 'lianyungang',
    interaction: 'choice',
    sceneTitle: '连云港云雾茶室·There be 就近原则',
    heroId: 'jianghai-scholar',
    prompt:
      '阿泽用英语描写连云港花果山云雾茶室的茶桌（桌上有 1 把茶壶和 3 只茶杯）。根据译林版五年级上册 《Goldilocks and the three bears》 的 “There be” 语法规则，哪一句完全正确？',
    voiceText: 'There is a teapot and three cups on the table.',
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: 'There are a teapot and three cups on the table.', emoji: '🫖', audioText: 'There are a teapot and three cups on the table.' },
      { id: 'b', label: 'There is a teapot and three cups on the table.', emoji: '🍵', audioText: 'There is a teapot and three cups on the table.' },
      { id: 'c', label: "There isn't some tea in the teapot.", emoji: '🍃', audioText: "There isn't some tea in the teapot." },
      { id: 'd', label: 'Are there any hot soup on the table?', emoji: '🥣', audioText: 'Are there any hot soup on the table?' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的 There be“就近原则”放大镜',
      steps: [
        '第一步：牢记译林五上第一单元铁律——There be 句型是个“近视眼”，be 动词用 is 还是 are，只看紧挨在它后面的第一个名词是单数、不可数还是复数！',
        '第二步：当紧跟在 be 动词后面的是单数“a teapot”（一把茶壶）时，哪怕后面还连着 three cups，be 动词也必须跟“最近”的 a teapot 保持一致！',
        '第三步：顺便排查其他易错项：否定句 isn’t 里 some 要变 any；不可数名词 soup 提问只能用 Is there，不能用 Are there！',
      ],
      visualType: 'phonics',
      visualData: 'There [is / are] + 第一个名词决定！ ➔ There is + a teapot (单数) and three cups...',
      voicePrompt:
        'There be 句型遵守就近原则！看看紧挨在 be 动词后面的第一个词是单数一把茶壶 a teapot，所以 be 动词应该用单数还是复数呢？',
    },
    explanation:
      '译林版五上 Unit 1 核心语法：There be 句型遵循“就近原则”——紧挨 be 动词的 a teapot 是可数名词单数，故用 There is（若把 three cups 放前面则说 There are three cups and a teapot）。',
    variant: {
      id: 'g5-english-2-v',
      grade: 'g5',
      subject: 'english',
      cityId: 'lianyungang',
      interaction: 'choice',
      sceneTitle: '花果山探秘·There be 疑问与回答',
      heroId: 'jianghai-scholar',
      prompt:
        '想用英语询问“这座山上有很多猴子吗？”并作出肯定回答，下列哪一组问答完全符合译林版五年级上册 Unit 2 语法？',
      voiceText: 'Are there any monkeys on the mountain? Yes, there are.',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: 'Is there any monkeys on the mountain? — Yes, there is.', emoji: '🐒', audioText: 'Is there any monkeys on the mountain? Yes, there is.' },
        { id: 'b', label: 'Are there some monkeys on the mountain? — Yes, they are.', emoji: '⛰️', audioText: 'Are there some monkeys on the mountain? Yes, they are.' },
        { id: 'c', label: 'Are there any monkeys on the mountain? — Yes, there are.', emoji: '🌟', audioText: 'Are there any monkeys on the mountain? Yes, there are.' },
        { id: 'd', label: 'Do there have any monkeys on the mountain? — Yes, there do.', emoji: '🌲', audioText: 'Do there have any monkeys on the mountain? Yes, there do.' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '阿泽的 There be 疑问三连检锦囊',
        steps: [
          '第一步：查单复数与结构——monkeys 是复数，要用 Are there...?（英语里绝没有 there have 这种杂糅结构！）。',
          '第二步：查 some 与 any——在一般疑问句和否定句中，通常要把 some 变成 any！',
          '第三步：查简略答语——“Are there...?”提问，回答必须原样用“Yes, there are. / No, there aren’t.”，不能偷换成 Yes, they are！',
        ],
        visualType: 'phonics',
        visualData: '一般疑问句：Are there + any + 复数名词...? ➔ 肯答：Yes, there are.',
        voicePrompt:
          '复数 monkeys 提问用 Are there，一般疑问句里用 any 不用 some，肯定回答也要原汁原味用 Yes, there are 哦！',
      },
      explanation:
        '译林版五上 Unit 2 《A new student》 重点：复数存在句的一般疑问句为“Are there any + 复数名词...?”，肯定回答为“Yes, there are.”，否定回答为“No, there aren’t.”。',
    },
  },
  {
    id: 'g5-english-3',
    grade: 'g5',
    subject: 'english',
    cityId: 'suqian',
    interaction: 'choice',
    sceneTitle: '宿迁美食家庭·三单动词与爱好语法',
    heroId: 'jianghai-scholar',
    prompt:
      '宿迁女孩小雅在英语演讲中介绍爸爸的职业（厨师）与业余爱好（游泳）。根据译林版五年级上册 《Hobbies》 与 《What do they do?》 单元语法，下面哪一句完全正确？',
    voiceText: 'My father is a cook. He cooks nice food and likes swimming.',
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: 'My father is a cook. He cook nice food and like swim.', emoji: '👨‍🍳', audioText: 'My father is a cook. He cook nice food and like swim.' },
      { id: 'b', label: 'My father is a cooker. He cooks nice food and likes swiming.', emoji: '🍳', audioText: 'My father is a cooker. He cooks nice food and likes swiming.' },
      { id: 'c', label: 'My father is a cook. He cooks nice food and likes swimming.', emoji: '🏊', audioText: 'My father is a cook. He cooks nice food and likes swimming.' },
      { id: 'd', label: 'My father is a cook. Does he likes cooking nice food?', emoji: '🍲', audioText: 'My father is a cook. Does he likes cooking nice food?' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '阿泽的五年级三大语法避坑锦囊',
      steps: [
        '第一步：先辨职业名词大坑——cook 既可作动词“做饭”，也可直接作名词“厨师”！而 cooker 指的是“炊具、锅灶”，千万不能说爸爸是一个锅灶哦！',
        '第二步：再看主语 He（第三人称单数）——一般现在时肯定句中，并列的两个谓语动词都要加 -s（cooks 和 likes）！',
        '第三步：最后看“喜欢做某事（like doing）”——swim 是重读闭音节结尾，加 -ing 时必须双写末尾字母 m（swimming）！',
      ],
      visualType: 'phonics',
      visualData: '厨师 = cook (≠ cooker炊具) | 主语He(三单) ➔ cooks & likes + swimming(双写m)',
      voicePrompt:
        '小心三个高频考点：厨师是 cook 不是 cooker；主语 He 是第三人称单数，动词要加 s；还有喜欢游泳 like swimming 要双写字母 m！',
    },
    explanation:
      '一题囊括译林五上 Unit 4 & Unit 5 三大核心考点：① cook 表“厨师”（cooker 是炊具）；② 主语 He 为第三人称单数，动词变为 cooks、likes；③ like + 动名词，swim 需双写 m 为 swimming。',
    variant: {
      id: 'g5-english-3-v',
      grade: 'g5',
      subject: 'english',
      cityId: 'suqian',
      interaction: 'choice',
      sceneTitle: '骆马湖龙舟赛·中国传统节日英文表达',
      heroId: 'jianghai-scholar',
      prompt:
        '宿迁骆马湖每年端午节都会举行热闹的赛龙舟活动。根据译林版五年级下册 Unit 7 《Chinese festivals》 课文内容，关于端午节（the Dragon Boat Festival）的英文介绍完全准确的是：',
      voiceText: 'It is in May or June. People watch dragon boat races and eat rice dumplings.',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: 'It is in May or June. People watch dragon boat races and eat rice dumplings.', emoji: '🐉', audioText: 'It is in May or June. People watch dragon boat races and eat rice dumplings.' },
        { id: 'b', label: 'It is in September or October. People look at the moon and eat moon cakes.', emoji: '🥮', audioText: 'It is in September or October. People look at the moon and eat moon cakes.' },
        { id: 'c', label: 'It is in January or February. People eat jiaozi and get red packets.', emoji: '🧧', audioText: 'It is in January or February. People eat jiaozi and get red packets.' },
        { id: 'd', label: 'It is in October or November. People climb mountains and eat rice cakes.', emoji: '⛰️', audioText: 'It is in October or November. People climb mountains and eat rice cakes.' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的译林四大传统节日配对锦囊',
        steps: [
          '第一步：锁定节日英文名——“Dragon Boat Festival”直译就是“龙舟节”，即中国的端午节！',
          '第二步：回忆端午节的公历月份与传统美食：农历五月初五通常在公历五月或六月（May or June），传统美食粽子在译林教材中写作“rice dumplings”。',
          '第三步：排除赏月吃月饼（中秋节）、吃饺子拿红包（春节）、登高吃重阳糕（重阳节）的描述！',
        ],
        visualType: 'phonics',
        visualData: 'Dragon Boat Festival(端午) ➔ May or June | dragon boat races(赛龙舟) & rice dumplings(粽子)',
        voicePrompt:
          '端午节通常在公历五月或六月 May or June，人们会看赛龙舟 dragon boat races、吃粽子 rice dumplings！',
      },
      explanation:
        '译林版五下 Unit 7 《Chinese festivals》 原文同步：端午节在 May or June，习俗为 dragon boat races（赛龙舟）和 eat rice dumplings（吃粽子）；其余三项分别对应中秋节、春节和重阳节。',
    },
  },
  {
    id: 'g5-jiangsu-1',
    grade: 'g5',
    subject: 'jiangsu',
    cityId: 'wuxi',
    interaction: 'choice',
    sceneTitle: '无锡宜兴紫砂壶·热传递与保温奥秘',
    heroId: 'gusu-poet',
    prompt:
      '无锡宜兴被誉为“中国陶都”，国家级非遗“宜兴紫砂壶”冲泡沸水茗茶时，手握壶把不易烫手，且茶汤保温时间比薄壁金属壶更久。结合苏教版五年级上册《热传递》，这主要是因为：',
    voiceText:
      '宜兴紫砂壶冲泡热茶时握住壶把不易烫手，保温性能也比金属壶更好。结合五年级科学热传递原理，这主要是为什么？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '紫砂陶土是热的极良导体，能瞬间把热传给空气并自己源源不断发热', emoji: '🔥' },
      { id: 'b', label: '紫砂陶质具有独特的双气孔结构，陶瓷与微小孔隙中的空气都是热的不良导体，传热慢、散热也慢', emoji: '🫖' },
      { id: 'c', label: '紫砂壶能彻底阻断一切热传递，壶里的茶水放三天也完全不会降温', emoji: '🌡️' },
      { id: 'd', label: '金属银壶和铁壶比陶瓷传热慢得多，属于热的不良导体', emoji: '🥄' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '婉儿与阿泽的非遗热学联名锦囊',
      steps: [
        '第一步：回想苏教版五上《热的良导体与不良导体》——金属（铜、铝、铁）传热很快，是热的良导体；而陶瓷、木头、玻璃以及静止的空气传热很慢，都是“热的不良导体”！',
        '第二步：宜兴紫砂泥烧成后内部含有独特的“双气孔结构”，孔隙中储存着微小的空气层。',
        '第三步：传热慢的材料不仅不容易把热传到壶把烫手，也减缓了茶水向外界散失热量的速度，因此保温效果出色！',
      ],
      visualType: 'poem-scene',
      visualData: '紫砂陶瓷 + 双气孔内空气 = 热的不良导体 ➔ 传热慢(壶把不烫) + 散热慢(保温好)',
      voicePrompt:
        '金属是热的良导体，而紫砂陶瓷和它双气孔里的空气都是热的不良导体，传热慢、散热也慢，所以既不烫手又保温！',
    },
    explanation:
      '苏教版五上第二单元《热传递》与江苏非遗融合：宜兴紫砂壶特有的双气孔结构使其透气不渗水，且陶瓷本体与微孔空气均为热的不良导体，导热慢、保温佳，泡茶不夺茶香。',
    variant: {
      id: 'g5-jiangsu-1-v',
      grade: 'g5',
      subject: 'jiangsu',
      cityId: 'wuxi',
      interaction: 'choice',
      sceneTitle: '无锡小笼汤包·三种热传递方式辨析',
      heroId: 'jianghai-scholar',
      prompt:
        '品尝热气腾腾的无锡小笼包配骨头汤时，阿泽把一把不锈钢汤勺浸在热汤里，过了一会儿，露在汤面外的金属勺柄末端也变得热乎乎的。热量从勺头传到勺柄主要属于哪种热传递方式？',
      voiceText:
        '把不锈钢汤勺一端浸在热汤里，一会儿露在外面的金属勺柄末端也变热了。这主要属于哪种热传递方式？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '热传导（热沿着相互接触的固体金属，从温度高的一端传向温度低的一端）', emoji: '🥄' },
        { id: 'b', label: '热对流（坚硬的不锈钢分子像烧开水一样上下翻滚流动）', emoji: '🌊' },
        { id: 'c', label: '热辐射（像太阳光穿过宇宙真空一样，完全不靠任何物体接触传递）', emoji: '☀️' },
        { id: 'd', label: '静电感应（汤里的盐分让不锈钢产生了电流）', emoji: '⚡' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的热传递三兄弟区分锦囊',
        steps: [
          '第一步：对比苏教五上热传递三兄弟：①热传导（主要发生在固体中，直接接触从高温传向低温）；②热对流（发生在液体或气体中，靠冷热流体循环流动）；③热辐射（不依赖介质直接发射热射线，如晒太阳、烤篝火）。',
          '第二步：不锈钢汤勺是坚硬的“固体”，勺头浸在热汤里温度升高，热量顺着金属勺身一路传到了低温的勺柄末端。',
          '第三步：固体内部从高温部分向低温部分传热，正是最典型的第一种方式！',
        ],
        visualType: 'poem-scene',
        visualData: '固体传热 = 热传导(勺头高温➔勺柄低温) | 液体/气体循环 = 热对流 | 隔空照射 = 热辐射',
        voicePrompt:
          '不锈钢汤勺是固体！热量沿着固体从温度高的勺头传到温度低的勺柄，在热传导、热对流、热辐射里属于哪一种呢？',
      },
      explanation:
        '热在固体中从温度较高的部位传向温度较低部位的方式叫“热传导”。金属不锈钢是热的良导体，热传导速度很快，因此长柄汤勺常在柄端加装木质或塑料防烫套。',
    },
  },
  {
    id: 'g5-jiangsu-2',
    grade: 'g5',
    subject: 'jiangsu',
    cityId: 'xuzhou',
    interaction: 'choice',
    sceneTitle: '徐州工程机械之都·巨型起重机滑轮组',
    heroId: 'jianghai-scholar',
    prompt:
      '徐州被誉为“中国工程机械之都”，徐工集团研发的千吨级起重机享誉全球。起重机吊臂顶端与吊钩处联合使用了“定滑轮”和“动滑轮”组成滑轮组。根据苏教版五年级下册《简单机械》，滑轮组的核心作用是：',
    voiceText:
      '徐州巨型起重机联合使用定滑轮和动滑轮组成了滑轮组。根据五年级科学简单机械原理，滑轮组有什么优势？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '只能改变用力的方向，完全不能省力', emoji: '⚙️' },
      { id: 'b', label: '既能省力，又能改变用力的方向', emoji: '🏗️' },
      { id: 'c', label: '只能省力，但绝对不能改变用力的方向', emoji: '🪝' },
      { id: 'd', label: '既能省力又能省距离，轻轻拉1厘米绳子就能把百吨重物吊高10米', emoji: '📏' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的定滑轮+动滑轮合体锦囊',
      steps: [
        '第一步：先拆开看各自的本领——旗杆顶端的“定滑轮”位置固定，能改变用力方向（向下拉绳旗上升），但不省力。',
        '第二步：跟随重物一起移动的“动滑轮”能省力，但不能改变用力方向。',
        '第三步：把定滑轮和动滑轮强强联合组成“滑轮组”，自然就把两者的优点合二为一啦！（注意：任何简单机械省了力就一定费距离，不可能既省力又省距离哦！）',
      ],
      visualType: 'poem-scene',
      visualData: '定滑轮(改方向) + 动滑轮(省力) ➔ 滑轮组合二为一：既能省力，又能改变用力方向！',
      voicePrompt:
        '定滑轮能改变用力方向，动滑轮能省力，把它们俩组合成滑轮组，就把两项优点合在一起啦！',
    },
    explanation:
      '苏教版五下《简单机械·滑轮》核心结论：定滑轮不省力但可改变用力方向；动滑轮可省力但不能改变用力方向；定滑轮与动滑轮组合成“滑轮组”，既能省力又能改变用力方向！',
    variant: {
      id: 'g5-jiangsu-2-v',
      grade: 'g5',
      subject: 'jiangsu',
      cityId: 'xuzhou',
      interaction: 'choice',
      sceneTitle: '彭城采石场·省力杠杆支点布局',
      heroId: 'jianghai-scholar',
      prompt:
        '古人在徐州建造汉墓石室时，常使用结实的铁木撬棍（杠杆）撬动沉重的巨石。想要用最小的力气撬起巨石，垫在撬棍下面的小石块（支点）应该放在什么位置最省力？',
      voiceText:
        '用撬棍撬动沉重的巨石时，垫在撬棍下面的支点小石块放在什么位置最省力？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '支点尽量靠近巨石（阻力点），离手握用力的位置（用力点）越远越省力', emoji: '🪨' },
        { id: 'b', label: '支点尽量远离巨石，紧贴着自己手握的位置最省力', emoji: '✋' },
        { id: 'c', label: '支点放在正中间或任何位置，所用的力气都完全相同', emoji: '⚖️' },
        { id: 'd', label: '把垫的小石块拿走不用支点，直接抓着棍子硬抬最省力', emoji: '💪' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的苏教五下杠杆省力口诀锦囊',
        steps: [
          '第一步：认清杠杆三点——巨石压住的一端是“阻力点”，垫的小石块是“支点”，双手下压的一端是“用力点”。',
          '第二步：回想科学课杠杆尺平衡实验：当“用力点到支点的距离”大于“阻力点到支点的距离”时，就是省力杠杆，而且差距越大越省力！',
          '第三步：因此要把支点小石块尽量往巨石底下塞近一点，双手握在撬棍远远的另一端！',
        ],
        visualType: 'line-diagram',
        visualData: '[巨石:阻力点]━(近)━▲[支点]━━━━━━(远)━━━━━━[手压:用力点] ➔ 最省力！',
        voicePrompt:
          '回想杠杆尺实验：用力点离支点越远、阻力点离支点越近就越省力！所以垫的小石块应该靠近巨石还是靠近手呢？',
      },
      explanation:
        '苏教版五下《撬重物的窍门（杠杆）》：当支点到用力点的距离大于支点到阻力点的距离时杠杆省力；支点越靠近巨石（阻力点）、手握处离支点越远，撬动巨石就越省力。',
    },
  },
  {
    id: 'g5-jiangsu-3',
    grade: 'g5',
    subject: 'jiangsu',
    cityId: 'nantong',
    interaction: 'choice',
    sceneTitle: '南通博物苑·张謇与蓝印花布光色科学',
    heroId: 'jianghai-scholar',
    prompt:
      '1905年，清末状元张謇在南通创办了中国人独立自办的第一座公共博物馆——南通博物苑。馆藏国家级非遗“南通蓝印花布”在阳光下呈现出清雅的“蓝底白花”。结合苏教版五年级上册《光与色彩》，我们能看见不透明花布上的蓝色与白色，是因为：',
    voiceText:
      '张謇创办的南通博物苑珍藏着国家级非遗南通蓝印花布。在自然光下，我们能看见花布呈蓝底白花，从光与色彩的科学原理解释是因为什么？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '蓝印花布本身是光源，在完全漆黑的暗室里自己也能发出蓝光和白光', emoji: '🌑' },
      { id: 'b', label: '太阳白光由多种色光混合而成，花布蓝色部分主要反射蓝光、白色花纹反射各种色光进入人眼', emoji: '🪁' },
      { id: 'c', label: '蓝色布面把蓝光全部吞没吸收了，白色花纹把所有色光都吸收了', emoji: '🎨' },
      { id: 'd', label: '人眼自己发射出蓝色激光把花布染成了蓝色', emoji: '👁️' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的光的反射与物体颜色锦囊',
      steps: [
        '第一步：先辨“光源”——花布自己不会发光，不是光源；我们能看见不发光的物体，全靠它“反射”周围的光进入我们的眼睛（人眼不会发射光线哦！）。',
        '第二步：牛顿三棱镜色散实验告诉我们，太阳白光是由红、橙、黄、绿、蓝、靛、紫等多种色光混合而成的。',
        '第三步：不透明物体反射什么色光就显什么颜色——蓝底反射蓝光（吸收其他色光），白花几乎反射所有色光（黑色则是吸收所有色光）！',
      ],
      visualType: 'poem-scene',
      visualData: '阳光(复色白光)照在花布上 ➔ 蓝底反射蓝光入眼 | 白花反射所有色光合成白光入眼',
      voicePrompt:
        '花布自己不发光，人眼也不会射出光！太阳白光包含七种色光，蓝色布面反射蓝光进入眼睛，白色花纹则把各种色光都反射进眼睛！',
    },
    explanation:
      '融合江苏人文与苏教版五上第一单元《光与色彩》：张謇被誉为“状元实业家”，使南通成为“中国近代第一城”；南通蓝印花布以黄豆粉石灰防染、板蓝根靛蓝染色，其蓝底反射蓝光、白花反射复色光进入人眼。',
    variant: {
      id: 'g5-jiangsu-3-v',
      grade: 'g5',
      subject: 'jiangsu',
      cityId: 'nantong',
      interaction: 'choice',
      sceneTitle: '南通狼山竹林·树荫下的圆形小光斑',
      heroId: 'jianghai-scholar',
      prompt:
        '晴朗的中午漫步南通狼山树林，阳光透过浓密树叶间形状各异的细小缝隙，在石板路上洒下了许多个圆溜溜的小光斑。根据苏教版五年级上册《光的传播》，地面上的这些圆形小光斑其实是：',
      voiceText:
        '晴天阳光透过树叶间形状不规则的细小缝隙，在地面上投下许多圆形的小光斑。这些圆形光斑其实是什么？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '树叶间的每一道缝隙恰好全都长成了标准的正圆形', emoji: '🍃' },
        { id: 'b', label: '光沿直线传播形成的“小孔成像”现象，圆形小光斑其实是太阳的像', emoji: '☀️' },
        { id: 'c', label: '大树叶子掉落在地面上的圆形影子', emoji: '🌳' },
        { id: 'd', label: '石板路自己发光形成的小圆点', emoji: '🪨' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '阿泽的墨子“小孔成像”揭秘锦囊',
        steps: [
          '第一步：想一想——树叶交错的缝隙有三角形、月牙形、不规则形，为什么投到地上的小光斑却清一色都是圆形的呢？说明光斑形状跟小孔形状无关！',
          '第二步：回想苏教五上《小孔成像》实验（两千多年前我国学者墨子就发现了）：光在同种均匀介质中沿“直线”传播。',
          '第三步：细小的树叶缝隙相当于“小孔”，天空中圆圆的太阳发出的光直线穿过小孔，在地面上就投射出了太阳的圆形实像！',
        ],
        visualType: 'poem-scene',
        visualData: '圆太阳(光源) ━━光沿直线穿过树叶细小缝隙(小孔)━━➔ 地面呈现圆太阳的像！',
        voicePrompt:
          '树叶缝隙明明形状各异，地上的光斑却全是圆的！想想科学课上的小孔成像实验，光沿直线穿过小孔，地面上照出的是天上谁的形状呢？',
      },
      explanation:
        '苏教版五上第一单元《光的传播》经典考点：茂密树叶间的细小缝隙相当于一个个小孔，由于光沿直线传播，太阳光穿过小孔在地面上形成“小孔成像”，因此圆形光斑是太阳的实像，而非树叶缝隙的形状。',
    },
  },
];
