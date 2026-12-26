import type { QuestionItem } from '../../types';

export const G3_QUESTIONS: QuestionItem[] = [
  {
    id: 'g3-math-1',
    grade: 'g3',
    subject: 'math',
    cityId: 'changzhou',
    interaction: 'strategy',
    sceneTitle: '常州红梅公园·赏梅倍比破阵',
    heroId: 'jinling-mecha',
    prompt:
      '常州红梅公园的赏梅步道旁栽了 28 棵早梅，晚梅的棵数是早梅的 3 倍。早梅和晚梅一共有多少棵？',
    voiceText:
      '常州红梅公园栽了28棵早梅，晚梅的棵数是早梅的3倍。早梅和晚梅一共有多少棵？先看线段图的份数关系再破阵吧！',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'segment',
      lines: [
        { label: '早梅 (1份)', valueText: '28 棵', ratio: 0.25, color: '#3B82F6' },
        { label: '晚梅 (3份)', valueText: '早梅的 3 倍', ratio: 0.75, color: '#EC4899' },
        { label: '两种梅树合计', valueText: '共 1 + 3 = 4 份 (？棵)', ratio: 1, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '84 棵', emoji: '🌸' },
      { id: 'b', label: '112 棵', emoji: '🌺' },
      { id: 'c', label: '96 棵', emoji: '🌿' },
      { id: 'd', label: '56 棵', emoji: '🌱' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的“从条件想起”线段图锦囊',
      steps: [
        '第一步：把较少的“早梅 28 棵”看作 1 份，画一条基准短线段。',
        '第二步：晚梅是早梅的 3 倍，也就是有这样的 3 份；题目求“一共有多少棵”，合起来一共是 1 + 3 = 4 份！',
        '第三步：不要只算完晚梅就停笔哦！用每份的 28 棵乘总份数 4（或算出晚梅后再加上早梅的 28 棵）就能得出总数。',
      ],
      visualType: 'line-diagram',
      visualData: '早梅 [━━28棵━━] (1份) | 晚梅 [━━][━━][━━] (3份) ➔ 合计 1+3=4份',
      voicePrompt:
        '别把晚梅的棵数当成总数啦！看线段图，早梅1份，晚梅3份，合起来一共是4份，用28乘4试一试！',
    },
    explanation:
      '苏教版三年级“从条件想起”策略：早梅 28 棵是 1 份，晚梅是 3 份，两种梅树共 1 + 3 = 4 份，28 × 4 = 112（棵）。常州红梅公园因园内红梅阁得名，是龙城著名的赏梅胜地。',
    variant: {
      id: 'g3-math-1-v',
      grade: 'g3',
      subject: 'math',
      cityId: 'changzhou',
      interaction: 'strategy',
      sceneTitle: '常州恐龙园·徽章差倍重练',
      heroId: 'jinling-mecha',
      prompt:
        '常州中华恐龙园文创店上午卖出 35 枚小恐龙徽章，下午卖出的枚数是上午的 3 倍。下午比上午多卖出多少枚徽章？',
      voiceText:
        '文创店上午卖出35枚小恐龙徽章，下午卖出的枚数是上午的3倍。下午比上午多卖出多少枚？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '上午销量 (1份)', valueText: '35 枚', ratio: 0.3, color: '#3B82F6' },
          { label: '下午销量 (3份)', valueText: '比上午多 3 - 1 = 2 份', ratio: 0.9, color: '#F59E0B' },
        ],
      },
      options: [
        { id: 'a', label: '105 枚', emoji: '🦕' },
        { id: 'b', label: '140 枚', emoji: '🦖' },
        { id: 'c', label: '70 枚', emoji: '🏅' },
        { id: 'd', label: '65 枚', emoji: '⭐' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '星辰的线段对比锦囊',
        steps: [
          '第一步：看清这次问的是“下午比上午多卖出多少枚”，而不是求两段合起来的总数。',
          '第二步：观察线段图，上午是 1 份（35 枚），下午是 3 份，下午比上午多出了 3 - 1 = 2 份。',
          '第三步：用 1 份的数量 35 乘多出来的 2 份（或先算下午 35 × 3，再减去上午的 35）。',
        ],
        visualType: 'line-diagram',
        visualData: '上午 [━━35━━] | 下午 [━━35━━][━━多1份━━][━━多2份━━]',
        voicePrompt:
          '仔细审题哦，这次问的是下午比上午多几枚。下午3份比上午1份多出2份，算算2个35是多少吧！',
      },
      explanation:
        '上午看作 1 份，下午是 3 份，下午比上午多 3 - 1 = 2 份，35 × 2 = 70（枚）。',
    },
  },
  {
    id: 'g3-math-2',
    grade: 'g3',
    subject: 'math',
    cityId: 'suzhou',
    interaction: 'choice',
    sceneTitle: '苏州拙政园·漏窗木框与玻璃',
    heroId: 'jinling-mecha',
    prompt:
      '苏州拙政园工匠修复一扇长方形花窗，长 12 分米，宽 8 分米。沿花窗四周镶一圈木框需要多长的木条？配整块防风玻璃的面积是多少平方分米？',
    voiceText:
      '一扇长方形花窗长12分米，宽8分米。四周镶一圈木框需要多长木条？整块玻璃的面积是多少平方分米？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '木框 20 分米，玻璃 96 平方分米', emoji: '🪟' },
      { id: 'b', label: '木框 40 分米，玻璃 96 平方分米', emoji: '📐' },
      { id: 'c', label: '木框 40 分米，玻璃 80 平方分米', emoji: '🪵' },
      { id: 'd', label: '木框 96 分米，玻璃 40 平方分米', emoji: '✨' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的周长与面积区分锦囊',
      steps: [
        '第一步：先分清概念——“四周镶一圈木框”求的是长方形的周长；“配整块玻璃的大小”求的是长方形的面积！',
        '第二步：长方形周长 =（长 + 宽）× 2，别忘了长和宽各有 2 条，算完 12 + 8 后还要乘 2。',
        '第三步：长方形面积 = 长 × 宽，把 12 和 8 相乘即可得到玻璃面积。',
      ],
      visualType: 'line-diagram',
      visualData: '周长 = (长12 + 宽8) × 2 | 面积 = 长12 × 宽8',
      voicePrompt:
        '四周一圈木框是求周长，要用长加宽的和乘2；整块玻璃表面大小是求面积，用长乘宽来计算！',
    },
    explanation:
      '木框长度即周长：(12 + 8) × 2 = 40（分米）；玻璃大小即面积：12 × 8 = 96（平方分米）。拙政园的花窗“步移景异”，框起了江南四季美景。',
    variant: {
      id: 'g3-math-2-v',
      grade: 'g3',
      subject: 'math',
      cityId: 'suzhou',
      interaction: 'choice',
      sceneTitle: '姑苏绣坊·正方形绣绷面积',
      heroId: 'jinling-mecha',
      prompt:
        '姑苏苏绣工坊用一根长 36 厘米的彩带，刚好沿着一个正方形绣绷的四周绕了一整圈。这个正方形绣绷的面积是多少平方厘米？',
      voiceText:
        '用一根长36厘米的彩带刚好绕正方形绣绷四周一圈。这个正方形绣绷的面积是多少平方厘米？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '36 平方厘米', emoji: '🧵' },
        { id: 'b', label: '72 平方厘米', emoji: '🪡' },
        { id: 'c', label: '81 平方厘米', emoji: '🖼️' },
        { id: 'd', label: '144 平方厘米', emoji: '📏' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '星辰的“先求边长再求面积”锦囊',
        steps: [
          '第一步：“绕四周一整圈长 36 厘米”告诉我们正方形的周长是 36 厘米，而不是边长！',
          '第二步：正方形 4 条边一样长，先用周长 36 ÷ 4 求出一条边的长度。',
          '第三步：再用“正方形面积 = 边长 × 边长”，算出最终面积。',
        ],
        visualType: 'line-diagram',
        visualData: '周长 36cm ➔ 边长 = 36 ÷ 4 ➔ 面积 = 边长 × 边长',
        voicePrompt:
          '36厘米是四条边合起来的周长哦！先用36除以4求出正方形的边长，再用边长乘边长求面积。',
      },
      explanation:
        '正方形边长 = 36 ÷ 4 = 9（厘米），面积 = 9 × 9 = 81（平方厘米）。',
    },
  },
  {
    id: 'g3-math-3',
    grade: 'g3',
    subject: 'math',
    cityId: 'yangzhou',
    interaction: 'choice',
    sceneTitle: '扬州东关街·非遗茶点装箱',
    heroId: 'jinling-mecha',
    prompt:
      '扬州东关街老字号糕点铺新做了 316 块桂花牛皮糖，每 6 块装满一盒。最多可以装满多少盒？还剩几块？',
    voiceText:
      '糕点铺新做了316块桂花牛皮糖，每6块装满一盒。最多可以装满多少盒？还剩几块？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '装满 52 盒，还剩 4 块', emoji: '🎁' },
      { id: 'b', label: '装满 53 盒，还剩 2 块', emoji: '🍬' },
      { id: 'c', label: '装满 51 盒，还剩 4 块', emoji: '📦' },
      { id: 'd', label: '装满 52 盒，还剩 2 块', emoji: '🥮' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '星辰的三位数除以一位数验算锦囊',
      steps: [
        '第一步：列算式 316 ÷ 6。百位上 3 不够除 6，看前两位 31 个十：31 ÷ 6 商 5（在十位写 5），余下 1 个十。',
        '第二步：余下的 1 个十和个位的 6 合起来是 16，16 ÷ 6 商 2，余数是 16 - 12 = 4。',
        '第三步：用“商 × 除数 + 余数 = 被除数”验算一下，确认结果是否恰好等于 316！',
      ],
      visualType: 'number-bond',
      visualData: '316 = 300 + 16 ➔ 300÷6=50，16÷6=2……4',
      voicePrompt:
        '把316拆成300加16更好算：300除以6得50盒，剩下的16块每6块一盒还能装满几盒、余下几块呢？',
    },
    explanation:
      '316 ÷ 6 = 52（盒）……4（块），验算：52 × 6 + 4 = 312 + 4 = 316（块），剩下的 4 块不够装满 1 盒，所以最多装满 52 盒，还剩 4 块。',
    variant: {
      id: 'g3-math-3-v',
      grade: 'g3',
      subject: 'math',
      cityId: 'yangzhou',
      interaction: 'choice',
      sceneTitle: '扬州瘦西湖·画舫乘船进一法',
      heroId: 'jinling-mecha',
      prompt:
        '扬州瘦西湖码头有 258 位游客准备乘画舫游湖，每艘画舫限乘 8 人。至少需要安排多少艘画舫，才能让所有游客全部上船？',
      voiceText:
        '瘦西湖码头有258位游客准备乘画舫，每艘画舫限乘8人。至少需要安排多少艘画舫才能让所有游客全部上船？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '31 艘', emoji: '🛶' },
        { id: 'b', label: '32 艘', emoji: '⛵' },
        { id: 'c', label: '34 艘', emoji: '🚤' },
        { id: 'd', label: '33 艘', emoji: '⛴️' },
      ],
      correctAnswer: 'd',
      scaffold: {
        title: '星辰的“乘船进一法”锦囊',
        steps: [
          '第一步：先算 258 ÷ 8：240 ÷ 8 = 30，余下 18；18 ÷ 8 = 2……2，即坐满 32 艘画舫后还余下 2 位游客。',
          '第二步：想一想实际情境——余下的 2 位游客能不能留在岸上？当然不能，他们也需要单独再安排 1 艘画舫！',
          '第三步：在坐满的船数基础上加 1 艘（进一法），就是至少需要的画舫总数。',
        ],
        visualType: 'number-bond',
        visualData: '258 ÷ 8 = 32(艘) …… 2(人) ➔ 余下2人还需 +1 艘',
        voicePrompt:
          '258除以8得32余2。余下的2位游客也要坐船出发，所以要在32艘的基础上再加1艘哦！',
      },
      explanation:
        '258 ÷ 8 = 32（艘）……2（人），余下的 2 人也需要 1 艘画舫，32 + 1 = 33（艘）。解决租船、租车问题常要用“进一法”。',
    },
  },
  {
    id: 'g3-math-4',
    grade: 'g3',
    subject: 'math',
    cityId: 'wuxi',
    interaction: 'strategy',
    sceneTitle: '无锡阳山桃园·分数的初步认识',
    heroId: 'jinling-mecha',
    prompt:
      '无锡阳山桃农采摘了一筐水蜜桃共 24 个，把这筐水蜜桃的 3/8 送给江海少年团品尝。少年团分到了多少个水蜜桃？',
    voiceText:
      '一筐阳山水蜜桃共24个，把这筐水蜜桃的八分之三送给少年团品尝。少年团分到了多少个水蜜桃？',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'segment',
      lines: [
        { label: '整筐水蜜桃 (8等份)', valueText: '共 24 个', ratio: 1, color: '#F43F5E' },
        { label: '分给少年团 (3/8)', valueText: '取 8 份中的 3 份 (？个)', ratio: 0.375, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '6 个', emoji: '🍑' },
      { id: 'b', label: '8 个', emoji: '🧺' },
      { id: 'c', label: '9 个', emoji: '✨' },
      { id: 'd', label: '12 个', emoji: '🎁' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '星辰的“先分后取”分数图解锦囊',
      steps: [
        '第一步：看分母 8——“这筐桃的 3/8”表示先把 24 个水蜜桃平均分成 8 份。',
        '第二步：用总数 24 ÷ 8，先算出其中 1 份有几个水蜜桃。',
        '第三步：再看分子 3——取其中的 3 份，用每 1 份的个数乘 3 就出来啦！',
      ],
      visualType: 'line-diagram',
      visualData: '24个平均分8份 ➔ 每份 24÷8 个 ➔ 取3份 ×3',
      voicePrompt:
        '八分之三的意思是平均分成8份、取其中的3份。先用24除以8算出一份有几个，再乘3吧！',
    },
    explanation:
      '苏教版三下《分数的初步认识（二）》：先求 1 份是 24 ÷ 8 = 3（个），再求 3 份是 3 × 3 = 9（个）。无锡阳山因火山地质土壤肥沃，盛产汁多味甜的阳山水蜜桃。',
    variant: {
      id: 'g3-math-4-v',
      grade: 'g3',
      subject: 'math',
      cityId: 'wuxi',
      interaction: 'strategy',
      sceneTitle: '宜兴陶坊·剩余紫砂泥计算',
      heroId: 'jinling-mecha',
      prompt:
        '无锡宜兴紫砂体验课共有 30 块紫砂泥，同学们捏小茶杯用去了这些紫砂泥的 2/5。还剩下多少块紫砂泥？',
      voiceText:
        '体验课共有30块紫砂泥，捏小茶杯用去了五分之二。还剩下多少块紫砂泥？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '紫砂泥总数 (5等份)', valueText: '共 30 块', ratio: 1, color: '#8B5CF6' },
          { label: '已用去 (2/5)', valueText: '占 2 份', ratio: 0.4, color: '#F59E0B' },
          { label: '还剩下 (3/5)', valueText: '占 5 - 2 = 3 份 (？块)', ratio: 0.6, color: '#10B981' },
        ],
      },
      options: [
        { id: 'a', label: '12 块', emoji: '🧱' },
        { id: 'b', label: '18 块', emoji: '🫖' },
        { id: 'c', label: '15 块', emoji: '🏺' },
        { id: 'd', label: '20 块', emoji: '✨' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '星辰的分数审题防坑锦囊',
        steps: [
          '第一步：注意题目最后问的是“还剩下多少块”，不是“用去了多少块”哦！',
          '第二步：把 30 块紫砂泥平均分成 5 份，每份是 30 ÷ 5 = 6（块）。',
          '第三步：用去 2 份，还剩下 5 - 2 = 3 份，算出 3 份一共是多少块即可。',
        ],
        visualType: 'line-diagram',
        visualData: '每份 = 30÷5 = 6块 | 用去2份，还剩 5-2 = 3份',
        voicePrompt:
          '小心别掉进陷阱，问的是还剩下多少块！每份是30除以5等于6块，用去2份还剩3份，算算3份是多少块！',
      },
      explanation:
        '每份为 30 ÷ 5 = 6（块），用去 2 份（12 块），还剩 5 - 2 = 3 份，6 × 3 = 18（块）。',
    },
  },
  {
    id: 'g3-chinese-1',
    grade: 'g3',
    subject: 'chinese',
    cityId: 'nanjing',
    interaction: 'assemble',
    sceneTitle: '南京秦淮河·《乌衣巷》飞花拼句',
    heroId: 'gusu-poet',
    prompt:
      '漫步南京夫子庙秦淮河畔的乌衣巷，唐代诗人刘禹锡曾在此凭吊古迹，写下传诵千古的《乌衣巷》。请按正确顺序拼出它的后两句！',
    voiceText:
      '朱雀桥边野草花，乌衣巷口夕阳斜。请按顺序拼出刘禹锡《乌衣巷》的后两句名句！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'p1', label: '飞入寻常' },
      { id: 'p2', label: '旧时王谢' },
      { id: 'p3', label: '百姓家。' },
      { id: 'p4', label: '堂前燕，' },
    ],
    correctOrder: ['p2', 'p4', 'p1', 'p3'],
    scaffold: {
      title: '婉儿的金陵诗境寻踪锦囊',
      steps: [
        '第一步：回想诗意——昔日东晋王导、谢安豪门大宅堂前筑巢的燕子，如今飞进了普通老百姓的屋檐下。',
        '第二步：第三句先写“从前豪门堂前的燕子”，先找“旧时……”，再接地点与“燕”。',
        '第三步：第四句写燕子的去向“飞入……”，最后以押韵字“家”收尾（花、斜、家押韵）。',
      ],
      visualType: 'poem-scene',
      visualData: '何时何人(旧时王谢) + 何物(堂前燕) ➔ 动作(飞入寻常) + 归处(百姓家)',
      voicePrompt:
        '先想从前的燕子在哪里：旧时王谢堂前燕；再想如今飞去了哪里：飞入寻常百姓家！',
    },
    explanation:
      '全诗为：“朱雀桥边野草花，乌衣巷口夕阳斜。旧时王谢堂前燕，飞入寻常百姓家。”朱雀桥与乌衣巷都在今江苏南京秦淮河畔，诗人借堂前春燕寄托沧海桑田的历史感慨。',
    variant: {
      id: 'g3-chinese-1-v',
      grade: 'g3',
      subject: 'chinese',
      cityId: 'nanjing',
      interaction: 'assemble',
      sceneTitle: '江南春色·《忆江南》色彩拼句',
      heroId: 'gusu-poet',
      prompt:
        '部编版三年级下册必背词牌白居易《忆江南》中，用鲜明色彩描绘江南春江美景的两句是什么？请按顺序拼出！',
      voiceText:
        '江南好，风景旧曾谙。请拼出白居易《忆江南》中描写江花与春江水色彩的两句名句！',
      voiceLang: 'zh-CN',
      options: [
        { id: 'v1', label: '春来江水' },
        { id: 'v2', label: '日出江花' },
        { id: 'v3', label: '绿如蓝。' },
        { id: 'v4', label: '红胜火，' },
      ],
      correctOrder: ['v2', 'v4', 'v1', 'v3'],
      scaffold: {
        title: '婉儿的诗词对仗色彩锦囊',
        steps: [
          '第一步：这两句是工整的对偶句——前句写“日出”时的“江花”，后句写“春来”时的“江水”。',
          '第二步：江花在朝阳映照下比火还要红，所以“日出江花”后面搭配红色的比喻。',
          '第三步：春天的江水碧绿得胜过蓝草，“春来江水”后面接碧绿的颜色描写。',
        ],
        visualType: 'poem-scene',
        visualData: '朝阳映江花(红) ， 春风拂江水(绿)',
        voicePrompt:
          '前一句写太阳出来映红了江花，后一句写春天到来江水碧绿如蓝，按景物和颜色对应拼起来吧！',
      },
      explanation:
        '“日出江花红胜火，春来江水绿如蓝”出自白居易《忆江南》，红与绿相互映衬，把江南春景写得绚丽夺目。',
    },
  },
  {
    id: 'g3-chinese-2',
    grade: 'g3',
    subject: 'chinese',
    cityId: 'huaian',
    interaction: 'choice',
    sceneTitle: '淮安河下书院·小古文《司马光》',
    heroId: 'gusu-poet',
    prompt:
      '在淮安河下古镇书院诵读部编版三年级第一篇小古文《司马光》：“众皆弃去，光持石击瓮破之，水迸，儿得活。”句中“皆”和“持”的意思分别是？',
    voiceText:
      '小古文《司马光》中，“众皆弃去，光持石击瓮破之”，请问“皆”和“持”的意思分别是什么？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '“皆”指台阶，“持”指坚持不动', emoji: '📜' },
      { id: 'b', label: '“皆”指全、都，“持”指拿', emoji: '🪨' },
      { id: 'c', label: '“皆”指害怕，“持”指扔出去', emoji: '🏺' },
      { id: 'd', label: '“皆”指一起，“持”指等待', emoji: '📖' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '婉儿的古文组词推断锦囊',
      steps: [
        '第一步：用“成语联想法”猜字义！想想我们学过的成语“皆大欢喜”“草木皆兵”里的“皆”是什么意思（全都）。',
        '第二步：再看动作“光持石击瓮破之”——司马光先（  ）起石头，才能去砸破大水瓮，“持”与手部动作有关。',
        '第三步：把字义放回原句连起来读一读：“别的小朋友全都跑开了，司马光拿起石头把瓮砸破”，看语意是否通顺！',
      ],
      visualType: 'poem-scene',
      visualData: '众(大家) + 皆(全、都) + 弃去 | 光 + 持(拿) + 石 + 击瓮',
      voicePrompt:
        '想想成语皆大欢喜里的皆是什么意思；司马光要砸水瓮，得先用手把石头怎么样呢？',
    },
    explanation:
      '部编版三年级上册《司马光》核心字义：“皆”是全、都；“持”是拿；“迸（bèng）”指水涌出来。司马光沉着冷静、急中生智的品质值得我们学习。',
    variant: {
      id: 'g3-chinese-2-v',
      grade: 'g3',
      subject: 'chinese',
      cityId: 'huaian',
      interaction: 'choice',
      sceneTitle: '河下书院·小古文《守株待兔》',
      heroId: 'gusu-poet',
      prompt:
        '品读部编版三年级下册小古文《守株待兔》：“兔走触株，折颈而死。因释其耒而守株，冀复得兔。”句中“兔走触株”的“走”和“因释其耒”的“释”是什么意思？',
      voiceText:
        '在《守株待兔》“兔走触株”和“因释其耒而守株”中，“走”和“释”在古文里分别是什么意思？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '“走”指慢慢散步，“释”指解释原因', emoji: '🐇' },
        { id: 'b', label: '“走”指跑，“释”指放下', emoji: '🌳' },
        { id: 'c', label: '“走”指离开，“释”指拿起农具', emoji: '🌾' },
        { id: 'd', label: '“走”指跳跃，“释”指修理', emoji: '📘' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '婉儿的古今异义辨析锦囊',
        steps: [
          '第一步：想象画面——野兔如果只是慢悠悠散步，怎么会把脖子撞断在树桩上呢？古文中“走”和“奔走相告”的“走”一样，表示快速奔跑！',
          '第二步：“耒（lěi）”是古代耕田用的农具，农夫想天天守着树桩捡兔子，不再耕田了，所以把手里的农具怎么样了？',
          '第三步：联想词语“爱不释手”（喜欢得舍不得放下），就能推断出“释”的准确意思啦！',
        ],
        visualType: 'poem-scene',
        visualData: '古义“走” = 跑（如飞沙走石） | “释” = 放下（如爱不释手）',
        voicePrompt:
          '兔子只有飞快地跑才会撞断脖子哦！再想想成语爱不释手，舍不得放下，那释就是什么意思呢？',
      },
      explanation:
        '“走”在古汉语中指“跑”（现代说的“步行”古文常用“行”）；“释”指“放下”，“耒”是翻土农具。《守株待兔》告诉我们不能心存侥幸、不劳而获。',
    },
  },
  {
    id: 'g3-chinese-3',
    grade: 'g3',
    subject: 'chinese',
    cityId: 'suqian',
    interaction: 'choice',
    sceneTitle: '宿迁三台山·火眼金睛诊病句',
    heroId: 'gusu-poet',
    prompt:
      '宿迁小记者团写下了四句秋游报道，其中完全没有语病、表达最规范的一句是哪一项？',
    voiceText:
      '请当一回小编辑，找出下面四句秋游报道中完全没有语病、表达最规范的一句！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '在宿迁骆马湖秋游时，看到了成群飞翔的白鹭。', emoji: '🕊️' },
      { id: 'b', label: '通过聆听项羽的故事，使我懂得了做人要讲信用。', emoji: '🛡️' },
      { id: 'c', label: '金秋时节的宿迁三台山公园，到处是五彩缤纷的美景。', emoji: '🍁' },
      { id: 'd', label: '果园竹篮里装满了脆梨、冬桃、黄瓜和新鲜水果。', emoji: '🧺' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '婉儿的三步病句听诊器',
      steps: [
        '第一步：先查“谁干什么”——看看句子有没有丢掉主语（注意：“在……时，看到了……”以及“通过……，使……”最容易把主语弄丢！）。',
        '第二步：再查“并列分类”——把蔬菜（如黄瓜）和“新鲜水果”并列放在一起，属于分类不当。',
        '第三步：找出主语清楚、搭配恰当、分类准确的那一句！',
      ],
      visualType: 'poem-scene',
      visualData: '排查三病：①缺主语(通过…使…) ②分类不当(黄瓜≠水果) ③搭配不当',
      voicePrompt:
        '检查一下哪句话有完整的主语、也没有把黄瓜算进水果里。“通过……使……”连用会让句子丢掉主语哦！',
    },
    explanation:
      '第一句缺主语（谁看到了白鹭？）；第二句“通过……使……”滥用介词导致缺主语；第四句“黄瓜”是蔬菜且与“水果”从属并列不当；只有第三句结构完整、表达规范。',
    variant: {
      id: 'g3-chinese-3-v',
      grade: 'g3',
      subject: 'chinese',
      cityId: 'suqian',
      interaction: 'choice',
      sceneTitle: '宿迁书香阁·寓言成语巧运用',
      heroId: 'gusu-poet',
      prompt:
        '部编版三年级下册“寓言故事”单元积累了许多成语。下列句子中，成语使用最恰当的一项是？',
      voiceText:
        '下面四个句子中，哪一句的寓言成语用得最恰当？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '犯了错误要勇敢改正，如果故意隐瞒哄骗自己，那就是掩耳盗铃。', emoji: '🔔' },
        { id: 'b', label: '我们要多读书看世界，努力成长为见多识广的井底之蛙。', emoji: '🐸' },
        { id: 'c', label: '小画家给骏马补上了漂亮的马鬃，真是画蛇添足、栩栩如生。', emoji: '🐎' },
        { id: 'd', label: '运动会上，接力队员们刻舟求剑，奋力冲向终点线。', emoji: '🏃' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '婉儿的成语感情色彩辨析锦囊',
        steps: [
          '第一步：先回忆每个寓言成语的本义和感情色彩——“掩耳盗铃”“井底之蛙”“画蛇添足”“刻舟求剑”多用来批评错误做法（偏贬义）。',
          '第二步：夸赞“见多识广”“栩栩如生”“奋力冲刺”这些积极表现时，不能搭配批评性的贬义成语。',
          '第三步：“自己捂住耳朵偷铃铛，以为别人也听不见”正用来比喻自己欺骗自己！',
        ],
        visualType: 'poem-scene',
        visualData: '掩耳盗铃=自欺欺人 | 井底之蛙=眼界狭小 | 画蛇添足=多此一举',
        voicePrompt:
          '井底之蛙、画蛇添足、刻舟求剑都是批评不当做法的成语，不能用来夸奖别人；自己欺骗自己对应的正是掩耳盗铃！',
      },
      explanation:
        '“掩耳盗铃”比喻自己欺骗自己，用在此处十分贴切；“井底之蛙”比喻眼界狭小，“画蛇添足”指做多余的事反而不恰当，“刻舟求剑”比喻拘泥不知变通。',
    },
  },
  {
    id: 'g3-english-1',
    grade: 'g3',
    subject: 'english',
    cityId: 'zhenjiang',
    interaction: 'assemble',
    sceneTitle: '镇江古渡书房·译林祈使句拼装',
    heroId: 'jianghai-scholar',
    prompt:
      '在镇江西津渡城市书房里，有人大声喧哗。请按照译林版三年级下册 《In the library》 单元句型，拼出礼貌劝阻句：“不要在图书馆里大喊大叫。”',
    voiceText: "Don't shout in the library.",
    voiceLang: 'en-US',
    options: [
      { id: 'e1', label: 'in the', audioText: 'in the' },
      { id: 'e2', label: "Don't", audioText: "Don't" },
      { id: 'e3', label: 'library.', audioText: 'library' },
      { id: 'e4', label: 'shout', audioText: 'shout' },
    ],
    correctOrder: ['e2', 'e4', 'e1', 'e3'],
    scaffold: {
      title: '阿泽的译林祈使句结构锦囊',
      steps: [
        '第一步：英文表达“不要做某事”的否定祈使句，开头要用大写首字母的否定词启动。',
        '第二步：否定词后面紧跟表示动作的动词原形（大喊大叫）。',
        '第三步：最后接表示地点的介词短语“在图书馆里”（介词 + 冠词 + 地点名词）。',
      ],
      visualType: 'phonics',
      visualData: "否定祈使句公式：Don't + 动词原形 + 地点状语.",
      voicePrompt:
        '不要做某事用否定祈使句开头，后面紧跟动词原形大喊，最后接地点短语在图书馆里！',
    },
    explanation:
      "译林版三下核心句型：否定祈使句由“Don't + 动词原形”构成，如 Don't shout / Don't run / Don't eat or drink in the library。",
    variant: {
      id: 'g3-english-1-v',
      grade: 'g3',
      subject: 'english',
      cityId: 'zhenjiang',
      interaction: 'assemble',
      sceneTitle: '英语早读课·礼貌祈使句拼装',
      heroId: 'jianghai-scholar',
      prompt:
        '英语早读课开始了，老师温柔地对同学们说：“请打开你们的英语书。”请按正确顺序拼出这句英文！',
      voiceText: 'Please open your English books.',
      voiceLang: 'en-US',
      options: [
        { id: 'v1', label: 'your', audioText: 'your' },
        { id: 'v2', label: 'open', audioText: 'open' },
        { id: 'v3', label: 'English books.', audioText: 'English books' },
        { id: 'v4', label: 'Please', audioText: 'Please' },
      ],
      correctOrder: ['v4', 'v2', 'v1', 'v3'],
      scaffold: {
        title: '阿泽的礼貌指令语序锦囊',
        steps: [
          '第一步：礼貌发出指令时，把首字母大写的礼貌词放在句首。',
          '第二步：接着放动作词“打开”，再放“你们的 + 英语书”。',
          '第三步：检查句末带句号的词块一定排在最后一位！',
        ],
        visualType: 'phonics',
        visualData: 'Please + 动词原形(open) + 谁的(your) + 物品.',
        voicePrompt:
          '礼貌词放句首，后面跟动作词打开，最后接你们的英语书！',
      },
      explanation:
        '肯定祈使句前加 Please 更显礼貌：Please open your English books.（对应合上书是 Please close your books.）',
    },
  },
  {
    id: 'g3-english-2',
    grade: 'g3',
    subject: 'english',
    cityId: 'taizhou',
    interaction: 'choice',
    sceneTitle: '泰州早茶馆·礼貌分享情景对话',
    heroId: 'jianghai-scholar',
    prompt:
      '在泰州凤城河早茶馆，阿泽捧着一盘热腾腾的小点心问外国小伙伴：“Would you like a sweet pie?” 如果对方想要，最地道礼貌的英文回答是？',
    voiceText: 'Would you like a sweet pie?',
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: 'Yes, I am.', emoji: '🥧', audioText: 'Yes, I am.' },
      { id: 'b', label: 'Yes, please.', emoji: '😊', audioText: 'Yes, please.' },
      { id: 'c', label: "No, it isn't.", emoji: '🙅', audioText: "No, it isn't." },
      { id: 'd', label: 'It is red and yellow.', emoji: '🎨', audioText: 'It is red and yellow.' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的“Would you like...”黄金应答锦囊',
      steps: [
        '第一步：认准句型——“Would you like...?”是礼貌询问对方“你想要……吗？”。',
        '第二步：在英语日常交际中，接受别人的美食或物品邀请要说“好的，太感谢/请给我”；婉拒则说“不用了，谢谢（No, thank you.）”。',
        '第三步：注意不能中式直译成“Yes, I am”（那是回答 Are you...? 的）！',
      ],
      visualType: 'phonics',
      visualData: 'Would you like...? ➔ 肯定：Yes, please. / 否定：No, thank you.',
      voicePrompt:
        '当别人问 Would you like 邀请你品尝美食时，想要就礼貌地说好的请给我，不能用 I am 回答哦！',
    },
    explanation:
      '译林版三年级核心交际句型：“Would you like...?”表示客气招待，肯定回答固定用“Yes, please.”，否定回答用“No, thank you.”。',
    variant: {
      id: 'g3-english-2-v',
      grade: 'g3',
      subject: 'english',
      cityId: 'taizhou',
      interaction: 'choice',
      sceneTitle: '泰州研学营·年龄与生日祝福',
      heroId: 'jianghai-scholar',
      prompt:
        '今天是研学营新同学 Mike 的生日，大家递上生日蛋糕并问他：“Happy Birthday! How old are you?” Mike 现年 9 岁，应该怎样回答？',
      voiceText: 'Happy Birthday! How old are you?',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: "Thank you! I'm nine.", emoji: '🎂', audioText: "Thank you! I'm nine." },
        { id: 'b', label: "I'm fine, thank you.", emoji: '👋', audioText: "I'm fine, thank you." },
        { id: 'c', label: "It's nine o'clock.", emoji: '🕘', audioText: "It's nine o'clock." },
        { id: 'd', label: 'This is my brother.', emoji: '👦', audioText: 'This is my brother.' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的听问辨答锦囊',
        steps: [
          '第一步：区分易混句——“How are you?”问身体好不好（答 fine）；而“How old are you?”带了 old，问的是“你几岁啦？”。',
          '第二步：别人先祝你 Happy Birthday，要先礼貌致谢。',
          '第三步：表达“我 9 岁了”直接说 I am + 数字（注意 o’clock 是表示几点钟的时间，不能用来回答年龄）！',
        ],
        visualType: 'phonics',
        visualData: "How old are you? (问年龄) ➔ I'm + 数字. (≠ o'clock 钟点)",
        voicePrompt:
          'How old are you 是在问年龄几岁，别把表示九点钟的 o’clock 和年龄搞混啦！',
      },
      explanation:
        "收到生日祝福先说 Thank you，回答年龄“How old are you?”用“I'm nine.”（或 I'm nine years old.），而“It's nine o'clock.”是回答时间“What time is it?”。",
    },
  },
  {
    id: 'g3-english-3',
    grade: 'g3',
    subject: 'english',
    cityId: 'lianyungang',
    interaction: 'choice',
    sceneTitle: '连云港花果山·方位介词寻小猴',
    heroId: 'jianghai-scholar',
    prompt:
      '在连云港花果山景区，调皮的小猴子躲到了大石头后面。婉儿用英语问：“Where’s the little monkey?” 阿泽应该怎么回答？',
    voiceText: "Where's the little monkey?",
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: "Yes, it's a cute monkey.", emoji: '🐒', audioText: "Yes, it's a cute monkey." },
      { id: 'b', label: "It's behind the big rock.", emoji: '🪨', audioText: "It's behind the big rock." },
      { id: 'c', label: "They're on the tree.", emoji: '🌳', audioText: "They're on the tree." },
      { id: 'd', label: "That's a yellow banana.", emoji: '🍌', audioText: "That's a yellow banana." },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的方位问答双核对锦囊',
      steps: [
        '第一步：看疑问词“Where”（在哪里）——它是问位置的特殊疑问句，不能用 Yes 或 No 来回答。',
        '第二步：看单复数——问句里是单数“the little monkey”，答句主语要用单数代词 It，不能用复数 They！',
        '第三步：在选项中找出用单数代词开头、且含有方位介词（如 in / on / under / behind）表示“在大石头后面”的句子。',
      ],
      visualType: 'phonics',
      visualData: "Where's + 单数? ➔ It's + in/on/under/behind + 地点.",
      voicePrompt:
        'Where 问在哪里，不能用 Yes 回答；小猴子只有一只，要用单数 It 来指代，找找表示在石头后面的句子吧！',
    },
    explanation:
      "译林版三下 Unit 4 《Where's the bird?》：询问单数物品/动物位置用“Where's...?”，回答用“It's + 方位介词（in/on/under/behind）+ 地点”，behind 表示“在……后面”。",
    variant: {
      id: 'g3-english-3-v',
      grade: 'g3',
      subject: 'english',
      cityId: 'lianyungang',
      interaction: 'choice',
      sceneTitle: '花果山果园·远近复数问答',
      heroId: 'jianghai-scholar',
      prompt:
        '花果山果园的树上结满了金黄的桃子，星辰指着远处树枝上的桃子问果农：“What are those on the tree?” 最准确的回答是：',
      voiceText: 'What are those on the tree?',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: "It's a sweet peach.", emoji: '🍑', audioText: "It's a sweet peach." },
        { id: 'b', label: 'Those is peaches.', emoji: '🌳', audioText: 'Those is peaches.' },
        { id: 'c', label: "They're sweet peaches.", emoji: '🧺', audioText: "They're sweet peaches." },
        { id: 'd', label: 'Yes, they are.', emoji: '✨', audioText: 'Yes, they are.' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '阿泽的单复数代词转换锦囊',
        steps: [
          '第一步：看问句关键词“What are those...?”——are 和 those 都说明问的是复数（不止一个），不能用单数 It’s 回答，也不能用 Yes 回答特殊疑问句。',
          '第二步：牢记译林三下 Unit 7 《On the farm》 规则：回答 What are these / those? 时，要用人称代词 They are（缩写 They’re）来接力，不重复说 Those！',
          '第三步：同时检查后面的名词复数（peach 以 ch 结尾，复数加 -es 变成 peaches）。',
        ],
        visualType: 'phonics',
        visualData: "What are these/those? ➔ They're + 可数名词复数 (-s/-es).",
        voicePrompt:
          '提问用了复数 What are those，回答时要用 They are 来接力，后面接桃子的复数形式哦！',
      },
      explanation:
        '译林版三下 Unit 7 重点：询问“这些/那些是什么（What are these/those?）”，回答统一用“They’re + 复数名词”，且长在树上的果实用介词 on the tree。',
    },
  },
  {
    id: 'g3-jiangsu-1',
    grade: 'g3',
    subject: 'jiangsu',
    cityId: 'xuzhou',
    interaction: 'choice',
    sceneTitle: '徐州汉兵马俑·土壤与陶土科学',
    heroId: 'jianghai-scholar',
    prompt:
      '徐州是两汉文化发源地，狮子山出土了数千件栩栩如生的汉代彩绘陶兵马俑。结合苏教版三年级科学《土壤的成分与类型》，古代匠人烧制陶俑最适宜选用哪种土壤？为什么？',
    voiceText:
      '徐州狮子山出土了精美的汉代陶兵马俑。结合三年级科学土壤知识，烧制陶器最适合选用沙质土、黏质土还是壤土？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '沙质土，因为颗粒最粗、松散不黏手，一捏就散开', emoji: '🏖️' },
      { id: 'b', label: '黏质土（黏土），因为颗粒细腻、加水后黏性和可塑性强，易塑形烧制', emoji: '🐎' },
      { id: 'c', label: '纯鹅卵石颗粒，因为石头越硬越容易直接捏成泥人', emoji: '🪨' },
      { id: 'd', label: '干燥的落叶腐殖质，因为放入窑火中不会燃烧', emoji: '🍂' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的三种土壤特性实验室',
      steps: [
        '第一步：回忆苏教版三年级上册《土壤的类型》搓泥条实验——沙质土、黏质土、壤土，哪一种加水能搓成细泥条并弯成圆环不裂开？',
        '第二步：制作兵马俑需要先捏出战马、铠甲等精细造型，这就要求原料黏性好、可塑性强。',
        '第三步：沙质土颗粒大、渗水快但捏不成形；颗粒最细、保水性与黏性最强的土壤才是制陶首选！',
      ],
      visualType: 'poem-scene',
      visualData: '沙质土(松散渗水快) | 黏质土(细腻黏性强、易塑形制陶) | 壤土(水气均衡宜耕作)',
      voicePrompt:
        '回想科学课搓泥条实验：沙质土一捏就散，哪种土壤颗粒最细、黏性最强，能捏出兵马俑的精细造型呢？',
    },
    explanation:
      '苏教版三上科学：按沙粒、粉粒、黏粒含量不同，土壤分为沙质土、黏质土和壤土。黏质土黏性强、可塑性极佳，是烧制徐州汉代陶兵马俑与砖瓦的理想原料。',
    variant: {
      id: 'g3-jiangsu-1-v',
      grade: 'g3',
      subject: 'jiangsu',
      cityId: 'xuzhou',
      interaction: 'choice',
      sceneTitle: '徐州丰县果园·土壤渗水性实验',
      heroId: 'jianghai-scholar',
      prompt:
        '科学小组取等量的沙质土、黏质土和壤土放进三个相同的漏斗，同时倒入同样多的水比较渗水性。渗水最快、流下水量最多的是哪一种土壤？',
      voiceText:
        '把同样多的水分别倒入等量的沙质土、黏质土和壤土中，哪一种土壤渗水最快？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '沙质土（颗粒大、孔隙大，透气渗水最快，适合种花生西瓜）', emoji: '🍉' },
        { id: 'b', label: '黏质土（颗粒极细、孔隙极小，渗水最快）', emoji: '🏺' },
        { id: 'c', label: '三种土壤颗粒完全一样，流下的水一滴不差', emoji: '💧' },
        { id: 'd', label: '压实的黏泥块渗水比粗沙还要快十倍', emoji: '🧱' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的土壤孔隙放大镜',
        steps: [
          '第一步：用放大镜看土壤颗粒——沙粒大还是黏粒大？当然是沙粒大！',
          '第二步：颗粒越大，颗粒之间的缝隙（孔隙）就越宽，水穿过去就越顺畅。',
          '第三步：因此沙质土渗水最快、保水性弱，非常适合种植耐旱怕涝的花生、西瓜和红薯。',
        ],
        visualType: 'poem-scene',
        visualData: '颗粒大小：沙粒 > 粉粒 > 黏粒 ➔ 孔隙越大，渗水越快！',
        voicePrompt:
          '颗粒越粗，中间的缝隙就越大，水流过去自然最快！想想沙质土和黏质土谁的颗粒更粗大？',
      },
      explanation:
        '沙质土含沙粒多，颗粒粗、孔隙大，因此透气性和渗水性最好，非常适合种植花生、红薯、西瓜等作物。',
    },
  },
  {
    id: 'g3-jiangsu-2',
    grade: 'g3',
    subject: 'jiangsu',
    cityId: 'yancheng',
    interaction: 'choice',
    sceneTitle: '盐城珍禽湿地·丹顶鹤与声音传播',
    heroId: 'jianghai-scholar',
    prompt:
      '盐城黄海湿地是世界闻名的丹顶鹤越冬家园。进入观鸟区时，指示牌提醒大家“轻声慢步，请勿喧哗”。结合苏教版三年级下册《声音的奥秘》，下列说法完全科学的是？',
    voiceText:
      '在盐城丹顶鹤湿地观鸟为什么要轻声细语？结合苏教版三年级科学声音的知识，选出最科学的说法！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '声音是由物体振动产生的，游客喧哗声会通过空气传到丹顶鹤耳中惊扰它们', emoji: '🦩' },
      { id: 'b', label: '声音只能在固体里传播，在空气和水中完全不能传播', emoji: '🌬️' },
      { id: 'c', label: '只要捂住自己的眼睛，发出的声音就不会向四周传播了', emoji: '🙈' },
      { id: 'd', label: '在完全没有空气的月球真空环境里，面对面说话也能直接听见', emoji: '🌙' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '阿泽的声音产生与传播锦囊',
      steps: [
        '第一步：回想苏教版三下《声音的产生》——说话时摸摸喉咙声带在发麻，说明声音是由物体“振动”产生的。',
        '第二步：声音可以在气体（空气）、液体（水）和固体中向四面八方传播，但在“真空”中不能传声！',
        '第三步：观鸟区保持安静，正是为了减小声带振动幅度（降低音量/响度），避免噪声通过空气惊飞候鸟。',
      ],
      visualType: 'poem-scene',
      visualData: '物体振动产生声音 ➔ 经气体/液体/固体向四周传播 (真空不能传声)',
      voicePrompt:
        '声音是由物体振动产生的，能通过空气、水和固体传播，唯独真空不能传声。据此判断哪一项最科学吧！',
    },
    explanation:
      '苏教版三下《声音的奥秘》：声音由物体振动产生，以声波形式通过气体、液体、固体向四面八方传播（真空不能传声）。在盐城湿地文明静观，是对野生候鸟最好的守护。',
    variant: {
      id: 'g3-jiangsu-2-v',
      grade: 'g3',
      subject: 'jiangsu',
      cityId: 'yancheng',
      interaction: 'choice',
      sceneTitle: '湿地科普馆·音量强弱与音调高低',
      heroId: 'jianghai-scholar',
      prompt:
        '在湿地科普馆的声学互动台，阿泽先后用“轻轻敲”和“重重敲”两种力度敲击同一面小鼓。重重敲鼓时鼓皮振动幅度更大，发出的鼓声会怎样变化？',
      voiceText:
        '用更大的力气重重敲击同一面小鼓，鼓皮振动的幅度变大，发出的声音会发生什么变化？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '声音变得更弱（音量更小）', emoji: '🥁' },
        { id: 'b', label: '声音变得更强（音量更大）', emoji: '🔊' },
        { id: 'c', label: '鼓皮停止振动，不再发出任何声音', emoji: '🤫' },
        { id: 'd', label: '小鼓变成了小提琴的音色', emoji: '🎻' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '阿泽的振动幅度实验锦囊',
        steps: [
          '第一步：想象鼓面上撒几粒小纸屑——轻轻敲时纸屑跳得低，重重敲时纸屑跳得很高（振动幅度大）。',
          '第二步：在苏教版科学中，声音的强弱（音量）与物体振动的幅度有关。',
          '第三步：用力越大 ➔ 振动幅度越大 ➔ 发出的声音越强（越响亮）！',
        ],
        visualType: 'poem-scene',
        visualData: '用力大 ➔ 振动幅度大 ➔ 声音强(音量大) | 用力小 ➔ 幅度小 ➔ 声音弱',
        voicePrompt:
          '用力重重敲鼓时，鼓皮上下振动的幅度变大了，想想这时候听到的鼓声是更响亮还是更微弱呢？',
      },
      explanation:
        '声音的强弱叫“音量”（响度），取决于物体振动的幅度：用力越大，鼓面振动幅度越大，发出的声音就越强。',
    },
  },
  {
    id: 'g3-jiangsu-3',
    grade: 'g3',
    subject: 'jiangsu',
    cityId: 'nantong',
    interaction: 'choice',
    sceneTitle: '南通板鹞风筝·风的形成科学揭秘',
    heroId: 'jianghai-scholar',
    prompt:
      '国家级非遗“南通板鹞风筝”缀满大小哨口，飞上蓝天能奏响雄浑的“空中交响乐”。结合苏教版三年级上册《热空气和冷空气》，大自然中托起风筝的“风”主要是怎样形成的？',
    voiceText:
      '南通板鹞风筝乘风飞上蓝天。结合三年级科学热空气和冷空气的知识，大自然里的风主要是怎样形成的？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '地面各处冷热不均，热空气变轻上升，冷空气流过来补充，空气流动形成了风', emoji: '🪁' },
      { id: 'b', label: '全靠大树自己摇晃树枝把静止的天空扇出了大风', emoji: '🌲' },
      { id: 'c', label: '空气没有质量也不会占据空间，热空气总是往地面沉下去', emoji: '⬇️' },
      { id: 'd', label: '冷空气比同体积的热空气更轻，总是直冲云霄', emoji: '❄️' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '阿泽的冷热空气循环锦囊',
      steps: [
        '第一步：回想科学课上的“纸蛇旋转”或“孔明灯升空”实验——蜡烛上方的空气受热后体积膨胀变轻，会向哪个方向运动？（向上升！）',
        '第二步：当某个地方的热空气上升后，原处空出来的位置会由周围较冷的空气流过来填补。',
        '第三步：空气这样冷热交替流动起来，就形成了大自然里的风！（记得：树枝摇动是因为有风吹，不是树摇造出了风哦！）',
      ],
      visualType: 'poem-scene',
      visualData: '阳光照射冷热不均 ➔ 热空气轻(上升↑) ➔ 冷空气流来补充(→) ➔ 空气流动成风',
      voicePrompt:
        '回想孔明灯为什么能飞上天：热空气比冷空气轻，会往上升，周围的冷空气流过来补充，空气流动就形成了风！',
    },
    explanation:
      '苏教版三上《空气的性质·热空气和冷空气》：同体积的热空气比冷空气轻，受热上升后周围冷空气流来补充，空气流动便形成了风。南通板鹞风筝气流穿过哨口振动发声，堪称科学与非遗的巧妙结合！',
    variant: {
      id: 'g3-jiangsu-3-v',
      grade: 'g3',
      subject: 'jiangsu',
      cityId: 'nantong',
      interaction: 'choice',
      sceneTitle: '南通科技馆·空气占据空间实验',
      heroId: 'jianghai-scholar',
      prompt:
        '阿泽把一团干纸巾塞进透明玻璃杯底部压紧，然后将杯口朝下竖直压入装满水的水槽深处（水没过杯底），再竖直拎出水面。杯底的纸巾会怎样？为什么？',
      voiceText:
        '把塞有纸巾的杯子杯口朝下竖直压入水中再竖直拿出来，杯底的纸巾会湿吗？为什么？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '纸巾全部湿透，因为杯子里什么都没有，水立刻灌满杯子', emoji: '💦' },
        { id: 'b', label: '纸巾没有湿，因为杯子里的空气占据了空间，挡住了水进入杯底', emoji: '🥛' },
        { id: 'c', label: '玻璃杯会在冷水里瞬间融化消失', emoji: '🧊' },
        { id: 'd', label: '纸巾自己变成了防水塑料片', emoji: '🧻' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '阿泽的“看不见的空气”实验锦囊',
        steps: [
          '第一步：看起来“空空如也”的玻璃杯里真的什么都没有吗？其实里面装满了看不见、摸不着的空气！',
          '第二步：当杯口朝下竖直压入水中时，杯里的空气跑不出去，它牢牢占据着杯内的空间。',
          '第三步：既然空间被空气占住了，水就进不到杯底，所以纸巾依然干爽！',
        ],
        visualType: 'poem-scene',
        visualData: '竖直倒扣入水 ➔ 杯内空气跑不出、占据空间 ➔ 水进不到杯底 ➔ 纸巾不湿',
        voicePrompt:
          '空杯子里其实装满了空气！竖直倒扣压进水里时，空气出不去，牢牢占住杯子里的空间，水能碰到杯底的纸巾吗？',
      },
      explanation:
        '这是苏教版三上第一单元《空气占据空间吗》的经典实验：空气虽然看不见，但真实存在且占据空间，因此竖直倒扣入水时杯底纸巾不会湿（若把杯子倾斜冒出气泡，水才会进去）。',
    },
  },
];
