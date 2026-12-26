import type { QuestionItem } from '../../types';

export const G6_QUESTIONS: QuestionItem[] = [
  {
    id: 'g6-math-1',
    grade: 'g6',
    subject: 'math',
    cityId: 'suzhou',
    interaction: 'strategy',
    sceneTitle: '苏州金鸡湖·假设替换解大小游船',
    heroId: 'jinling-mecha',
    prompt:
      '苏州金鸡湖生态研学团共 46 名师生租乘 10 艘新能源画舫游湖，每艘大船坐 6 人，每艘小船坐 4 人，10 艘船正好全部坐满。大船和小船各租了多少艘？',
    voiceText:
      '46名师生租乘10艘游船正好坐满，每艘大船坐6人，每艘小船坐4人。大船和小船各租了多少艘？用苏教版假设策略破阵！',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'table',
      lines: [
        { label: '第1步：全部假设为大船', valueText: '10 艘 × 6人 = 可坐 60 人', ratio: 1, color: '#3B82F6' },
        { label: '第2步：找总人数差额', valueText: '假设60人 比 实际46人 多算 14 人', ratio: 0.77, color: '#EF4444' },
        { label: '第3步：单船替换调整', valueText: '把1艘大船换回1艘小船 ➔ 减少 6-4=2 人', ratio: 0.35, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '大船 4 艘，小船 6 艘', emoji: '🚤' },
      { id: 'b', label: '大船 3 艘，小船 7 艘', emoji: '⛴️' },
      { id: 'c', label: '大船 7 艘，小船 3 艘', emoji: '⛵' },
      { id: 'd', label: '大船 5 艘，小船 5 艘', emoji: '🛶' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的苏教六年级“假设与替换”王牌锦囊',
      steps: [
        '第一步：先大胆假设 10 艘全是大船，一共能坐 10 × 6 = 60（人），比实际的 46 人多算了 60 - 46 = 14（人）。',
        '第二步：为什么会多出 14 人？因为我们把每艘只能坐 4 人的小船当成了坐 6 人的大船，每艘小船多算了 6 - 4 = 2（人）。',
        '第三步：注意防反陷阱！假设全是大船，用总差额 14 ÷ 单船差 2 算出来的艘数是“被假设掉的小船”艘数，再用 10 减去它才是大船艘数！',
      ],
      visualType: 'line-diagram',
      visualData: '假设全大船(60人) - 实际(46人) = 多14人 ➔ 小船 = 14 ÷ (6-4) ➔ 大船 = 10 - 小船',
      voicePrompt:
        '小心别把大小船弄反啦！假设10艘全是大船会多算14人，每艘小船多算2人，14除以2算出来的是小船的艘数哦！',
    },
    explanation:
      '苏教版六下第四单元《解决问题的策略（假设法）》经典例题：假设全是大船，小船有 (10 × 6 - 46) ÷ (6 - 4) = 14 ÷ 2 = 7（艘），大船有 10 - 7 = 3（艘）。检验：3 × 6 + 7 × 4 = 18 + 28 = 46（人）。',
    variant: {
      id: 'g6-math-1-v',
      grade: 'g6',
      subject: 'math',
      cityId: 'suzhou',
      interaction: 'strategy',
      sceneTitle: '洞庭东山茶室·倍数关系等量替换',
      heroId: 'jinling-mecha',
      prompt:
        '苏州东山碧螺春茶室将 720 毫升茶汤正好倒满 6 个同样的小茶杯和 1 个大茶海，已知 1 个大茶海的容量恰好等于 3 个小茶杯的容量。小茶杯和大茶海的容量各是多少毫升？',
      voiceText:
        '720毫升茶汤正好倒满6个小茶杯和1个大茶海，1个大茶海的容量等于3个小茶杯。小茶杯和大茶海的容量各是多少毫升？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '两种容器混合总量', valueText: '6 个小茶杯 + 1 个大茶海 = 720 毫升', ratio: 1, color: '#10B981' },
          { label: '等量替换合二为一', valueText: '把 1 个大茶海替换成 3 个小茶杯', ratio: 0.75, color: '#3B82F6' },
        ],
      },
      options: [
        { id: 'a', label: '小茶杯 80 毫升，大茶海 240 毫升', emoji: '🍵' },
        { id: 'b', label: '小茶杯 90 毫升，大茶海 180 毫升', emoji: '🫖' },
        { id: 'c', label: '小茶杯 100 毫升，大茶海 120 毫升', emoji: '🍶' },
        { id: 'd', label: '小茶杯 72 毫升，大茶海 288 毫升', emoji: '🌿' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '星辰的“化两种为一种”等量替换锦囊',
        steps: [
          '第一步：题目里有“小茶杯”和“大茶海”两种未知容器，先利用倍数关系把它们统一成同一种容器！',
          '第二步：因为 1 个大茶海 = 3 个小茶杯，把这 1 个大茶海换成 3 个小茶杯，桌上一共就相当于有 6 + 3 = 9（个）小茶杯！',
          '第三步：用总茶汤 720 毫升除以 9 算出 1 个小茶杯的容量，再乘 3 就是大茶海的容量啦！',
        ],
        visualType: 'line-diagram',
        visualData: '6小 + 1大(换成3小) = 9个小杯装720mL ➔ 小杯 = 720÷9 ➔ 大茶海 = 小杯×3',
        voicePrompt:
          '把1个大茶海替换成3个小茶杯，合起来就相当于9个小茶杯一共装了720毫升，先除以9算出小茶杯容量吧！',
      },
      explanation:
        '苏教版六上第四单元《解决问题的策略（替换法）》母题：把 1 个大茶海替换成 3 个小茶杯，小茶杯容量 = 720 ÷ (6 + 3) = 80（毫升），大茶海容量 = 80 × 3 = 240（毫升）。',
    },
  },
  {
    id: 'g6-math-2',
    grade: 'g6',
    subject: 'math',
    cityId: 'nanjing',
    interaction: 'choice',
    sceneTitle: '南京云锦博物馆·无盖长方体防尘罩',
    heroId: 'jinling-mecha',
    prompt:
      '南京云锦博物馆为一件织金妆花缎展品定制了一个无底（开口朝下扣在展台上，共5个玻璃面）的长方体玻璃防尘罩，长 6 分米，宽 4 分米，高 5 分米。制作这个防尘罩至少需要多少平方分米玻璃？它内部罩住的空间体积是多少立方分米？（厚度忽略）',
    voiceText:
      '长方体玻璃防尘罩开口朝下扣在展台上，共有5个玻璃面，长6分米、宽4分米、高5分米。至少需要多少平方分米玻璃？体积是多少立方分米？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '玻璃 148 平方分米，体积 120 立方分米', emoji: '📦' },
      { id: 'b', label: '玻璃 124 平方分米，体积 120 立方分米', emoji: '🏛️' },
      { id: 'c', label: '玻璃 120 平方分米，体积 124 立方分米', emoji: '📐' },
      { id: 'd', label: '玻璃 128 平方分米，体积 120 立方分米', emoji: '✨' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '星辰的长方体“数清几个面”防坑锦囊',
      steps: [
        '第一步：先审清特殊结构——防尘罩扣在展台上“无底（共 5 个玻璃面）”，比完整长方体少了一个“长 × 宽”的底面！',
        '第二步：算 5 个面的玻璃面积：1 个顶面（6 × 4）+ 前后 2 个面（6 × 5 × 2）+ 左右 2 个面（4 × 5 × 2），千万别把顶底算成 2 次！',
        '第三步：算内部空间体积——长方体体积与有几个面无关，直接用“长 × 宽 × 高”计算。',
      ],
      visualType: 'line-diagram',
      visualData: '5个面面积 = 6×4(仅1个) + 6×5×2 + 4×5×2 | 体积 = 6 × 4 × 5',
      voicePrompt:
        '小心六年级第一高频坑！无底防尘罩只有5个玻璃面，长乘宽的面只算1次，再加上前后两个面和左右两个面！',
    },
    explanation:
      '苏教版六上第一单元《长方体和正方体》高频考点：5 个面玻璃面积 = 6×4 + 6×5×2 + 4×5×2 = 24 + 60 + 40 = 124（平方分米）；体积 = 6 × 4 × 5 = 120（立方分米）。南京云锦素有“寸锦寸金”之誉。',
    variant: {
      id: 'g6-math-2-v',
      grade: 'g6',
      subject: 'math',
      cityId: 'nanjing',
      interaction: 'choice',
      sceneTitle: '金陵工坊·正方体等积锻造长方体',
      heroId: 'jinling-mecha',
      prompt:
        '金陵金属工艺坊把一块棱长为 6 厘米的正方体黄铜块，熔铸锻造成一个底面积为 18 平方厘米的长方体印章胚（损耗忽略不计）。这个长方体印章胚的高是多少厘米？',
      voiceText:
        '把棱长6厘米的正方体黄铜块锻造成底面积为18平方厘米的长方体印章胚，长方体的高是多少厘米？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '2 厘米', emoji: '🧱' },
        { id: 'b', label: '6 厘米', emoji: '🔨' },
        { id: 'c', label: '12 厘米', emoji: '📏' },
        { id: 'd', label: '18 厘米', emoji: '🏆' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '星辰的“形状变、体积不变”等积变形锦囊',
        steps: [
          '第一步：抓住锻造过程的不变量——把正方体铜块锻造成长方体，虽然形状和表面积变了，但黄铜的“体积”始终保持不变！',
          '第二步：先用“正方体体积 = 棱长 × 棱长 × 棱长”算出铜块体积：6 × 6 × 6 = 216（立方厘米），注意不是 6 × 3 哦！',
          '第三步：根据“长方体体积 = 底面积 × 高”，用不变的体积 216 除以长方体底面积 18，即可求出高！',
        ],
        visualType: 'number-bond',
        visualData: 'V不变 = 6 × 6 × 6 = 216(cm³) ➔ 长方体的高 = V ÷ 底面积18',
        voicePrompt:
          '熔铸锻造时体积保持不变！先算正方体体积 6乘6乘6 等于216立方厘米，再除以长方体的底面积18吧！',
      },
      explanation:
        '等积变形问题：正方体体积 = 6³ = 216（立方厘米），长方体的高 = 体积 ÷ 底面积 = 216 ÷ 18 = 12（厘米）。',
    },
  },
  {
    id: 'g6-math-3',
    grade: 'g6',
    subject: 'math',
    cityId: 'wuxi',
    interaction: 'strategy',
    sceneTitle: '无锡惠山泥人·按比例分配与折扣',
    heroId: 'jinling-mecha',
    prompt:
      '无锡惠山古镇泥人彩绘坊将红、黄、蓝三种矿物色浆按 2 : 3 : 4 的质量比调配成 180 克复合颜料；同时展厅将标价 80 元的非遗“大阿福”泥人按八五折优惠售予研学学子。调配中用了多少克黄色浆？折后每个泥人多少元？',
    voiceText:
      '红黄蓝三种色浆按2比3比4调配成180克颜料，标价80元的惠山泥人打八五折出售。用了多少克黄色浆？折后价是多少元？',
    voiceLang: 'zh-CN',
    strategyDiagram: {
      kind: 'segment',
      lines: [
        { label: '色浆配比 2:3:4', valueText: '总份数 2+3+4 = 9份 (共180克)', ratio: 1, color: '#3B82F6' },
        { label: '黄色浆所占份额', valueText: '占总量的 3/9 (先求1份或乘占比)', ratio: 0.33, color: '#F59E0B' },
        { label: '八五折百分数转化', valueText: '现价 = 原价 80元 × 85%', ratio: 0.85, color: '#10B981' },
      ],
    },
    options: [
      { id: 'a', label: '黄色浆 60 克，折后价 68 元', emoji: '🎨' },
      { id: 'b', label: '黄色浆 40 克，折后价 68 元', emoji: '🏺' },
      { id: 'c', label: '黄色浆 60 克，折后价 12 元', emoji: '🏷️' },
      { id: 'd', label: '黄色浆 80 克，折后价 64 元', emoji: '✨' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '星辰的“按比分配 + 折扣百分数”双核锦囊',
      steps: [
        '第一步：解按比例分配——红:黄:蓝 = 2:3:4，先求总份数 2 + 3 + 4 = 9（份），每 1 份重 180 ÷ 9 = 20（克），黄色浆占中间的 3 份！',
        '第二步：解百分数折扣——苏教版六上《百分数》规定“几几折就是原价的百分之几十几”，所以“八五折”表示现价是原价的 85%！',
        '第三步：用原价 80 × 85%（即 80 × 0.85）算出现价，注意别把便宜掉的 15%（12 元）误当成折后售价哦！',
      ],
      visualType: 'line-diagram',
      visualData: '每份 = 180÷(2+3+4) = 20g ➔ 黄(3份) | 八五折现价 = 80 × 85%',
      voicePrompt:
        '三种色浆共2加3加4等于9份，180除以9得每份20克，黄色占3份；打八五折就是用原价80元乘百分之八十五！',
    },
    explanation:
      '苏教版六上《按比例分配》与《百分数折扣》综合：黄色浆 = 180 × 3/(2+3+4) = 60（克）；八五折现价 = 80 × 85% = 68（元）。无锡惠山泥人始于明代，以“大阿福”形象享誉海内外。',
    variant: {
      id: 'g6-math-3-v',
      grade: 'g6',
      subject: 'math',
      cityId: 'wuxi',
      interaction: 'strategy',
      sceneTitle: '太湖文博馆·长方体棱长总和按比分配',
      heroId: 'jinling-mecha',
      prompt:
        '工匠用一根长 96 厘米的铜条正好焊接成一个长方体宫灯骨架（接头损耗忽略不计），已知长、宽、高的比是 3 : 2 : 1。这个长方体宫灯骨架的长是多少厘米？',
      voiceText:
        '用96厘米长的铜条焊接成一个长方体骨架，长宽高的比是3比2比1。这个长方体骨架的长是多少厘米？',
      voiceLang: 'zh-CN',
      strategyDiagram: {
        kind: 'segment',
        lines: [
          { label: '12条棱总长 96cm', valueText: '包含 4条长 + 4条宽 + 4条高', ratio: 1, color: '#8B5CF6' },
          { label: '先求1组(长+宽+高)', valueText: '先用 96 ÷ 4，再按 3:2:1 分配！', ratio: 0.45, color: '#10B981' },
        ],
      },
      options: [
        { id: 'a', label: '48 厘米', emoji: '🏮' },
        { id: 'b', label: '24 厘米', emoji: '📏' },
        { id: 'c', label: '16 厘米', emoji: '📐' },
        { id: 'd', label: '12 厘米', emoji: '✨' },
      ],
      correctAnswer: 'd',
      scaffold: {
        title: '星辰的“棱长总和先除以4”避坑锦囊',
        steps: [
          '第一步：警惕六年级头号大坑！96 厘米是长方体全部 12 条棱的总长（4 条长、4 条宽、4 条高），如果直接拿 96 按 3:2:1 去分，算出来的是“4 条长的总和”！',
          '第二步：必须先用 96 ÷ 4 = 24（厘米），求出“1 条长 + 1 条宽 + 1 条高”的一组之和！',
          '第三步：再把 24 厘米按 3 : 2 : 1（共 6 份）分配，长占其中的 3 份。',
        ],
        visualType: 'line-diagram',
        visualData: '一组(长+宽+高) = 96 ÷ 4 = 24(cm) ➔ 长 = 24 × 3/(3+2+1)',
        voicePrompt:
          '千万别直接拿96去分！长方体长宽高各有4条，必须先用96除以4算出一组长宽高的和是24厘米，再按3比2比1分配！',
      },
      explanation:
        '先求一组长、宽、高的和：96 ÷ 4 = 24（厘米）；总份数 3 + 2 + 1 = 6（份），长 = 24 × (3/6) = 12（厘米），宽 8 厘米，高 4 厘米。',
    },
  },
  {
    id: 'g6-math-4',
    grade: 'g6',
    subject: 'math',
    cityId: 'nantong',
    interaction: 'choice',
    sceneTitle: '南通濠河广场·圆形喷泉外围环形步道',
    heroId: 'jinling-mecha',
    prompt:
      '南通濠河风景区有一座圆形音乐喷泉池，池底半径是 4 米。园林工人在水池外围紧贴池壁铺设了一圈宽 1 米的环形花岗岩步道（π 取 3.14）。这圈环形步道的面积是多少平方米？',
    voiceText:
      '圆形音乐喷泉池的半径是4米，外围紧贴池壁铺了一圈宽1米的环形步道，圆周率取3.14。环形步道的面积是多少平方米？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '3.14 平方米', emoji: '⭕' },
      { id: 'b', label: '50.24 平方米', emoji: '⛲' },
      { id: 'c', label: '28.26 平方米', emoji: '🏛️' },
      { id: 'd', label: '78.5 平方米', emoji: '📐' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '星辰的圆环面积“外方减内方”锦囊',
      steps: [
        '第一步：先找准内圆半径 r 和外圆半径 R——内圆水池半径 r = 4 米，外围步道宽 1 米，所以外圆大半径 R = 4 + 1 = 5（米）！',
        '第二步：牢记圆环面积公式 S = π × (R² - r²)，注意 R² - r² 是“5² - 4² = 25 - 16 = 9”，绝对不等于 (5 - 4)² 哦！',
        '第三步：用 3.14 × 9 就能快速算出环形步道的准确面积！',
      ],
      visualType: 'line-diagram',
      visualData: '内半径 r=4m，外半径 R=4+1=5m ➔ S圆环 = 3.14 × (5² - 4²) = 3.14 × 9',
      voicePrompt:
        '水池半径4米加上路宽1米，外圆半径是5米！圆环面积要用外圆面积减内圆面积，也就是3.14乘5的平方减4的平方的差！',
    },
    explanation:
      '苏教版《圆》经典圆环面积问题：外圆半径 R = 4 + 1 = 5（米），圆环面积 S = 3.14 × (5² - 4²) = 3.14 × (25 - 16) = 3.14 × 9 = 28.26（平方米）。南通濠河环绕老城，被誉为“少女颈上的翡翠项链”。',
    variant: {
      id: 'g6-math-4-v',
      grade: 'g6',
      subject: 'math',
      cityId: 'nantong',
      interaction: 'choice',
      sceneTitle: '南通非遗工坊·90度扇形彩绘面积',
      heroId: 'jinling-mecha',
      prompt:
        '风筝匠人裁剪了一块圆心角为 90°、半径为 6 分米的扇形绢布绘制江海图案（π 取 3.14）。这块扇形绢布的面积是多少平方分米？',
      voiceText:
        '一块扇形绢布的圆心角是90度，半径是6分米，圆周率取3.14。这块扇形绢布的面积是多少平方分米？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '18.84 平方分米', emoji: '🪁' },
        { id: 'b', label: '28.26 平方分米', emoji: '🎨' },
        { id: 'c', label: '37.68 平方分米', emoji: '📏' },
        { id: 'd', label: '113.04 平方分米', emoji: '🌕' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '星辰的扇形与整圆占比锦囊',
        steps: [
          '第一步：看圆心角占整圆的几分之几——整圆一圈是 360°，圆心角 90° 恰好是整圆的 90/360 = 1/4！',
          '第二步：先思考整圆面积 πr² = 3.14 × 6² = 3.14 × 36（别把 6² 算成 6×2=12 哦！）。',
          '第三步：巧算小妙招——先把 36 ÷ 4 = 9，再用 3.14 × 9 口算秒出扇形面积！',
        ],
        visualType: 'number-bond',
        visualData: '90°扇形 = 1/4圆 ➔ S = 3.14 × 6² × (1/4) = 3.14 × (36 ÷ 4)',
        voicePrompt:
          '圆心角90度正好占整个圆的四分之一！先算6的平方36除以4等于9，再用3.14乘9就非常快啦！',
      },
      explanation:
        '圆心角 90° 的扇形面积占所在整圆面积的 1/4：3.14 × 6² ÷ 4 = 3.14 × 9 = 28.26（平方分米）。',
    },
  },
  {
    id: 'g6-chinese-1',
    grade: 'g6',
    subject: 'chinese',
    cityId: 'xuzhou',
    interaction: 'assemble',
    sceneTitle: '徐州云龙书院·《石灰吟》托物言志拼句',
    heroId: 'gusu-poet',
    prompt:
      '在徐州云龙山书院诵读部编版六年级下册第10课明代于谦的《石灰吟》：“千锤万凿出深山，烈火焚烧若等闲。”请按课本原诗字句顺序，准确拼出托物言志的后两句！',
    voiceText:
      '千锤万凿出深山，烈火焚烧若等闲。请按正确顺序拼出于谦《石灰吟》的后两句！',
    voiceLang: 'zh-CN',
    options: [
      { id: 'p1', label: '要留清白' },
      { id: 'p2', label: '粉骨碎身' },
      { id: 'p3', label: '在人间。' },
      { id: 'p4', label: '浑不怕，' },
    ],
    correctOrder: ['p2', 'p4', 'p1', 'p3'],
    scaffold: {
      title: '婉儿的托物言志诗脉锦囊',
      steps: [
        '第一步：理清烧制石灰与人生志向的层递——前两句写开凿与烈火焚烧，第三句更进一步：纵使化作粉末、骨碎身裂也全然不惧（“浑”是全、全然的意思）。',
        '第二步：第四句点明终极高洁志向——只为把一片清白高尚的品格留存在天地人间！',
        '第三步：核对韵脚：山、闲、间押平水韵删韵，“在人间”收束全篇！',
      ],
      visualType: 'poem-scene',
      visualData: '无畏磨难(粉骨碎身 + 浑不怕) ➔ 高洁志向(要留清白 + 在人间)',
      voicePrompt:
        '第三句先写纵使粉骨碎身也全然不怕，第四句再写只为把清白品格留在人间！',
    },
    explanation:
      '部编版六下第10课于谦《石灰吟》：“粉骨碎身浑不怕，要留清白在人间。”（特别注意：原诗格律为“粉骨碎身”，默写时切勿误写成口语成语“粉身碎骨”！）“托物言志”是六年级古诗赏析核心手法。',
    variant: {
      id: 'g6-chinese-1-v',
      grade: 'g6',
      subject: 'chinese',
      cityId: 'xuzhou',
      interaction: 'assemble',
      sceneTitle: '彭城竹林·郑板桥《竹石》风骨拼句',
      heroId: 'gusu-poet',
      prompt:
        '清代江苏兴化籍书画名家郑燮（郑板桥）在部编版六年级下册同课古诗《竹石》中写道：“咬定青山不放松，立根原在破岩中。”请按顺序拼出赞美岩竹坚韧风骨的后两句！',
      voiceText:
        '咬定青山不放松，立根原在破岩中。请按正确顺序拼出郑燮《竹石》的后两句！',
      voiceLang: 'zh-CN',
      options: [
        { id: 'v1', label: '任尔东西' },
        { id: 'v2', label: '千磨万击' },
        { id: 'v3', label: '南北风。' },
        { id: 'v4', label: '还坚劲，' },
      ],
      correctOrder: ['v2', 'v4', 'v1', 'v3'],
      scaffold: {
        title: '婉儿的岩竹傲骨拼句锦囊',
        steps: [
          '第一步：看因果呼应——正因为竹根深深扎在破岩之中，所以经历千百次磨砺打击，依然坚韧挺拔（“劲”在此处读 jìng，坚强有力）。',
          '第二步：第四句豪迈宣告——任凭你刮什么方向的狂风都吹不倒我（“尔”是“你”的意思）。',
          '第三步：松、中、风押韵，“东西”与“南北风”相连成句！',
        ],
        visualType: 'poem-scene',
        visualData: '历经磨砺(千磨万击 + 还坚劲) ➔ 傲对狂风(任尔东西 + 南北风)',
        voicePrompt:
          '第三句先写经历千磨万击依然坚韧苍劲，第四句再写任凭你东南西北风吹打也毫不动摇！',
      },
      explanation:
        '“千磨万击还坚劲，任尔东西南北风”出自清代郑燮《竹石》（部编版六下第10课）。郑燮即“扬州八怪”代表人物郑板桥（江苏泰州兴化人），诗中借岩竹歌咏了刚正不阿、铁骨铮铮的气节。',
    },
  },
  {
    id: 'g6-chinese-2',
    grade: 'g6',
    subject: 'chinese',
    cityId: 'yangzhou',
    interaction: 'choice',
    sceneTitle: '扬州广陵古琴馆·文言文《伯牙鼓琴》',
    heroId: 'gusu-poet',
    prompt:
      '扬州广陵琴派是中国最古老的古琴流派之一。品读部编版六年级上册《伯牙鼓琴》：“方鼓琴而志在太山，锺子期曰：‘善哉乎鼓琴，巍巍乎若太山。’……伯牙破琴绝弦，终身不复鼓琴。”源于此文、比喻知音难觅或乐曲高妙的成语是什么？“巍巍乎若太山”的“若”是什么意思？',
    voiceText:
      '源于六年级文言文《伯牙鼓琴》、用来比喻知音难觅的经典成语是什么？文中“巍巍乎若太山”的“若”是什么意思？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '余音绕梁；“若”指如果', emoji: '🎵' },
      { id: 'b', label: '高山流水；“若”指像', emoji: '⛰️' },
      { id: 'c', label: '黄钟大吕；“若”指你', emoji: '🔔' },
      { id: 'd', label: '轻歌曼舞；“若”指比得上', emoji: '💃' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '婉儿的知音典故与文言字义锦囊',
      steps: [
        '第一步：抓文中的两组核心意象——伯牙弹琴时先“志在太山（高山）”，后“志在流水”，锺子期一听便懂，由此诞生了哪个四字成语？',
        '第二步：再看句子“巍巍乎若太山”——“巍巍”形容高大雄伟的样子，琴声高大雄伟得（  ）泰山一样！',
        '第三步：代入“像”字检验：“弹得真好啊，高大雄伟得像泰山一样！”语意准确贴切。',
      ],
      visualType: 'poem-scene',
      visualData: '志在太山 + 志在流水 ➔ 成语“高山流水”(喻知音) | 巍巍乎 + 若(像) + 太山',
      voicePrompt:
        '伯牙鼓琴一会儿志在高山，一会儿志在流水，锺子期都能听懂，对应的成语是什么？琴声雄伟得像泰山一样，若就是像的意思！',
    },
    explanation:
      '部编版六上第22课《伯牙鼓琴》：“若”意为“像”；后人以“高山流水”比喻知己、知音或高雅精妙的乐曲。江苏扬州“广陵琴派”传承千年，是中国古琴艺术瑰宝。',
    variant: {
      id: 'g6-chinese-2-v',
      grade: 'g6',
      subject: 'chinese',
      cityId: 'yangzhou',
      interaction: 'choice',
      sceneTitle: '瘦西湖学堂·文言文《两小儿辩日》',
      heroId: 'gusu-poet',
      prompt:
        '品读部编版六年级下册第14课《两小儿辩日》：“日初出沧沧凉凉，及其日中如探汤，此不为近者热而远者凉乎？”句中“及其日中”的“及”和“如探汤”的“汤”准确意思分别是？',
      voiceText:
        '在《两小儿辩日》“日初出沧沧凉凉，及其日中如探汤”中，“及”和“汤”在古文里分别是什么意思？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '“及”指赶上，“汤”指厨房里煮的鲜菜汤', emoji: '🍲' },
        { id: 'b', label: '“及”指到、到了，“汤”古义指热水', emoji: '☀️' },
        { id: 'c', label: '“及”指和、与，“汤”指浩浩荡荡的江水', emoji: '🌊' },
        { id: 'd', label: '“及”指比得上，“汤”指温暖的火炉', emoji: '🔥' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '婉儿的六年级高频古今异义词锦囊',
        steps: [
          '第一步：对照时间变化——前半句写“日初出”（太阳刚出来时）清凉，后半句“及其日中”写“（  ）了正午的时候”炎热，可见“及”表示“到、到了”。',
          '第二步：重点突破古今异义词“汤”！联想成语“赴汤蹈火”（跳进滚烫的热水、踏入烈火）或“固若金汤”——古汉语里的“汤”不是现代的菜汤，而是指滚热的水！',
          '第三步：“如探汤”就是“像把手伸进热水里一样热”，正好与前文“沧沧凉凉”形成鲜明冷热对比！',
        ],
        visualType: 'poem-scene',
        visualData: '日初出(清凉) ➔ 及(到了)其日中 + 如探汤(古义=热水，把手伸进热水里)',
        voicePrompt:
          '想想成语赴汤蹈火里的汤是什么意思！古文里的汤指热水，到了正午热得就像把手伸进热水里一样！',
      },
      explanation:
        '部编版六下《两小儿辩日》核心古今异义考点：“及”指到、到了；“汤”古义特指“热水”（“探汤”即把手伸到热水里）。两小儿善于观察思考，孔子“知之为知之”的谦逊实事求是态度同样令人敬佩。',
    },
  },
  {
    id: 'g6-chinese-3',
    grade: 'g6',
    subject: 'chinese',
    cityId: 'taizhou',
    interaction: 'choice',
    sceneTitle: '泰州梅兰芳纪念馆·戏曲文化词语',
    heroId: 'gusu-poet',
    prompt:
      '江苏泰州是京剧艺术大师梅兰芳先生的故乡。部编版六年级上册第七单元《语文园地》专门梳理了融入日常生活的戏曲词语：当我们说某位工程师是“科班出身”，或者调侃自己在活动里只是“跑龙套”，这两个词的准确含义是：',
    voiceText:
      '部编版六年级语文园地中的戏曲词语“科班出身”和“跑龙套”，在日常生活里分别比喻什么意思？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '“科班出身”指在科学兴趣班上学，“跑龙套”指在舞台上舞龙灯当第一主角', emoji: '🐉' },
      { id: 'b', label: '“科班出身”比喻受过正规教育或专业训练，“跑龙套”比喻扮演配角或做次要工作', emoji: '🎭' },
      { id: 'c', label: '“科班出身”指完全靠自己摸索成才，“跑龙套”指跑得飞快的武术冠军', emoji: '🏃' },
      { id: 'd', label: '“科班出身”指专门制作戏曲服装，“跑龙套”指独自演完整场大戏', emoji: '👘' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '婉儿的戏曲词语溯源推理锦囊',
      steps: [
        '第一步：溯源“科班”——旧时招收儿童专门系统教授戏曲技艺的学堂叫“科班”，因此“科班出身”引申比喻一个人受过正规系统的教育或专业训练！',
        '第二步：溯源“龙套”——戏曲舞台上穿绣有龙纹套衣扮演随从、兵卒的演员叫“龙套”，他们在场上不是主角，只起烘托配合作用。',
        '第三步：因此日常生活中说“跑龙套”，就是谦称或比喻在团队里充当配角、做次要辅助工作！',
      ],
      visualType: 'poem-scene',
      visualData: '旧时戏曲学校(科班) ➔ 受过正规专业训练 | 扮随从兵卒(跑龙套) ➔ 充当配角/做次要的事',
      voicePrompt:
        '旧时专门系统培养戏曲人才的学校叫科班，所以科班出身比喻受过正规专业训练；舞台上扮随从兵卒叫跑龙套，比喻当配角做次要工作！',
    },
    explanation:
      '部编版六上《语文园地七》核心词句运用：“科班出身”比喻受过正规教育或专业训练；“跑龙套”原指戏曲中扮演随从或兵卒，现比喻在人手下做无关紧要的事或充当配角（与之相对，“挑大梁”则比喻承担主要骨干重任）。',
    variant: {
      id: 'g6-chinese-3-v',
      grade: 'g6',
      subject: 'chinese',
      cityId: 'taizhou',
      interaction: 'choice',
      sceneTitle: '望海楼雅集·艺术之美成语辨析',
      heroId: 'gusu-poet',
      prompt:
        '在部编版六年级上册第七单元“艺术之美”四字词语积累中，下列成语与它所适合形容的艺术门类搭配完全正确的一项是：',
      voiceText:
        '下列六年级“艺术之美”成语与它所描写的艺术门类，搭配完全正确的一项是？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '笔走龙蛇——形容歌唱家的歌声清脆悦耳', emoji: '🎤' },
        { id: 'b', label: '余音绕梁——形容歌声或乐曲优美动听，令人回味无穷', emoji: '🎶' },
        { id: 'c', label: '天籁之音——形容古典园林假山雕刻精巧', emoji: '🪨' },
        { id: 'd', label: '巧夺天工——形容大自然未经人工雕琢的原始森林与云海', emoji: '🌲' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '婉儿的艺术成语字眼定位锦囊',
        steps: [
          '第一步：抓成语里的核心字眼定门类！“笔走龙蛇”带了“笔”，是形容书法笔势雄健洒脱的；“天籁之音”和“余音绕梁”都带了“音”，专门形容音乐或歌声！',
          '第二步：再辨高频易错词“巧夺天工”——意思是“精巧的人工胜过天然”，只能用来夸赞精美的人工技艺品（如苏绣、紫砂壶、园林建筑），绝不能直接形容大自然本身的天然山水！',
          '第三步：歌声停了之后仿佛还绕着屋梁回响三日不绝，正是形容音乐动听回味无穷！',
        ],
        visualType: 'poem-scene',
        visualData: '笔走龙蛇(书法) | 余音绕梁/天籁之音(音乐歌声) | 巧夺天工(仅限人工精品，≠纯自然山水)',
        voicePrompt:
          '抓住关键字眼：带笔的笔走龙蛇写书法，带音的余音绕梁写音乐歌声；另外巧夺天工只能夸人工技艺胜过天然，不能直接夸天然森林哦！',
      },
      explanation:
        '部编版六上《语文园地七》日积月累：“余音绕梁”形容歌声或音乐优美，余音回旋不绝；“笔走龙蛇”形容书法；“天籁之音”形容声音悦耳；“巧夺天工”专指人工技艺极其精巧（不可误用于纯自然景观）。',
    },
  },
  {
    id: 'g6-english-1',
    grade: 'g6',
    subject: 'english',
    cityId: 'changzhou',
    interaction: 'choice',
    sceneTitle: '常州青果巷游记·一般过去时不规则动词',
    heroId: 'jianghai-scholar',
    prompt:
      '阿泽正在写上个国庆假期（last National Day holiday）游览常州青果巷并购买非遗常州梳篦的英文日记。根据译林版六年级上册 Unit 3 《Holiday fun》 一般过去时语法，下列哪一句完全正确？',
    voiceText: 'I went to Changzhou and bought some combs last National Day holiday.',
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: 'I go to Changzhou and buyed some combs last National Day holiday.', emoji: '🪮', audioText: 'I go to Changzhou and buyed some combs last National Day holiday.' },
      { id: 'b', label: 'I went to Changzhou and bought some combs last National Day holiday.', emoji: '📔', audioText: 'I went to Changzhou and bought some combs last National Day holiday.' },
      { id: 'c', label: 'Did you went to Changzhou and saw the tall pagoda yesterday?', emoji: '🗼', audioText: 'Did you went to Changzhou and saw the tall pagoda yesterday?' },
      { id: 'd', label: 'I was went to Changzhou and taked many photos two days ago.', emoji: '📷', audioText: 'I was went to Changzhou and taked many photos two days ago.' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的一般过去时“标志词+不规则动词”锦囊',
      steps: [
        '第一步：先圈时间标志词——“last National Day holiday / yesterday / two days ago”都是明确的过去时间，谓语动词要用一般过去时！',
        '第二步：牢记译林六上不规则动词表：go 的过去式是 went，buy 的过去式是 bought（不能直接加 -ed 写成 buyed！take 过去式是 took 不是 taked！）。',
        '第三步：再排查两大语法雷区：① 实义动词过去式 went 前面绝对不能多加 was/were；② 助动词 Did 出现后，后面的动词要“打回原形”（Did you go...）！',
      ],
      visualType: 'phonics',
      visualData: 'last... (过去时) ➔ go → went | buy → bought (≠ buyed；且不能加 was)',
      voicePrompt:
        '看到过去时间标志词 last National Day holiday，两个并列动词都要用不规则过去式：go 变成 went，buy 变成 bought，而且前面不能加 was 哦！',
    },
    explanation:
      '译林版六上 Unit 1~3 核心语法：含过去时间状语（last..., ...ago, yesterday）的肯定句需用动词过去式，go → went，buy → bought；注意实义动词过去式不可与 was/were 连用，且 Did 后动词须还原。',
    variant: {
      id: 'g6-english-1-v',
      grade: 'g6',
      subject: 'english',
      cityId: 'changzhou',
      interaction: 'choice',
      sceneTitle: '龙城读书角·过去时一般疑问句问答',
      heroId: 'jianghai-scholar',
      prompt:
        '婉儿用英语询问阿泽昨晚（last night）有没有读那本关于江苏非遗的英文绘本。下列哪一组过去时问答语法完全正确？',
      voiceText: "Did you read that book last night? No, I didn't. I drew a poster.",
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: 'Did you read that book last night? — Yes, I readed it.', emoji: '📕', audioText: 'Did you read that book last night? Yes, I readed it.' },
        { id: 'b', label: "Do you read that book last night? — No, I don't.", emoji: '📗', audioText: "Do you read that book last night? No, I don't." },
        { id: 'c', label: "Did you read that book last night? — No, I didn't. I drew a poster.", emoji: '🎨', audioText: "Did you read that book last night? No, I didn't. I drew a poster." },
        { id: 'd', label: 'Were you read that book last night? — Yes, I was.', emoji: '📘', audioText: 'Were you read that book last night? Yes, I was.' },
      ],
      correctAnswer: 'c',
      scaffold: {
        title: '阿泽的过去时疑问句照妖镜',
        steps: [
          '第一步：时间是“last night”（昨晚），提问实义动词 read（读）必须请助动词 Did 出马（不能用 Do，也不能用 Were + 动词原形）！',
          '第二步：Did you...? 的简略回答必须首尾呼应，用“Yes, I did.”或“No, I didn’t.”。',
          '第三步：特别注意两个不规则动词：read 的过去式拼写仍然是 read（绝没有 readed 这个词！），draw（画）的过去式是 drew！',
        ],
        visualType: 'phonics',
        visualData: "Did you + 动词原形 ... last night? ➔ Yes, I did. / No, I didn't. (draw → drew; read → read)",
        voicePrompt:
          '昨晚 last night 要用助动词 Did 提问，回答也要对应 did 或 didn’t；注意 read 过去式不加 ed，画画 draw 的过去式是 drew！',
      },
      explanation:
        '译林版六上高频易错不规则动词：read 的过去式拼写不变仍为 read（发音变为 /red/），绝不可加 -ed；draw 的过去式为 drew；Did 引导的一般疑问句用 did / didn’t 简答。',
    },
  },
  {
    id: 'g6-english-2',
    grade: 'g6',
    subject: 'english',
    cityId: 'suqian',
    interaction: 'assemble',
    sceneTitle: '宿迁骆马湖湿地·Protect the Earth 环保倡议',
    heroId: 'jianghai-scholar',
    prompt:
      '宿迁坐拥骆马湖与洪泽湖碧水生态。少年团制作英文环保标语：“我们不应该把垃圾扔进河里。”请按译林版六年级上册 Unit 6 & Unit 7 《Protect the Earth》 句型拼出这句英文！',
    voiceText: 'We should not throw rubbish into the river.',
    voiceLang: 'en-US',
    options: [
      { id: 'e1', label: 'throw rubbish', audioText: 'throw rubbish' },
      { id: 'e2', label: 'We', audioText: 'We' },
      { id: 'e3', label: 'into the river.', audioText: 'into the river' },
      { id: 'e4', label: 'should not', audioText: 'should not' },
    ],
    correctOrder: ['e2', 'e4', 'e1', 'e3'],
    scaffold: {
      title: '阿泽的环保建议句式拼装锦囊',
      steps: [
        '第一步：先找句子主语“我们”（大写首字母 We）放在最前面。',
        '第二步：表达“不应该做某事”，主语后面紧跟情态动词否定形式 should not。',
        '第三步：情态动词后接动词短语“扔垃圾”（throw rubbish），最后接方位介词短语“进河里”（into the river.）！',
      ],
      visualType: 'phonics',
      visualData: '主语(We) + 情态动词否定(should not) + 动宾(throw rubbish) + 去向(into the river.).',
      voicePrompt:
        '先放主语 We 和情态动词否定 should not，再接动作扔垃圾 throw rubbish，最后接进入河里 into the river！',
    },
    explanation:
      '译林版六上 Unit 6 《Keep our city clean》 & Unit 7 《Protect the Earth》 重点句型：“We should / should not + 动词原形...”，throw rubbish into the river 表示“把垃圾扔进河里”（rubbish 为不可数名词）。',
    variant: {
      id: 'g6-english-2-v',
      grade: 'g6',
      subject: 'english',
      cityId: 'suqian',
      interaction: 'choice',
      sceneTitle: '绿色水韵展·too much 与 too many 辨析',
      heroId: 'jianghai-scholar',
      prompt:
        '在“守护长江与大运河”英文海报评选中，根据译林版六年级上册 Unit 7 《Protect the Earth》 语法，下面哪条环保倡议语法完全正确且符合环保理念？',
      voiceText: 'We should save water and should not use too many plastic bags.',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: 'We should not use too much plastic bags or cut down trees.', emoji: '🛍️', audioText: 'We should not use too much plastic bags or cut down trees.' },
        { id: 'b', label: 'We should save water and should not use too many plastic bags.', emoji: '💧', audioText: 'We should save water and should not use too many plastic bags.' },
        { id: 'c', label: 'We should drive cars every day to waste more energy.', emoji: '🚗', audioText: 'We should drive cars every day to waste more energy.' },
        { id: 'd', label: 'We should reusing water and planting more trees.', emoji: '🌳', audioText: 'We should reusing water and planting more trees.' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '阿泽的译林六上“too much vs too many”必考锦囊',
        steps: [
          '第一步：区分这对双胞胎短语——“too much”后面接不可数名词（如 too much plastic / water / energy）；而“too many”后面接可数名词复数（如 too many plastic bags / trees）！',
          '第二步：仔细看选项里写的是 plastic 还是复数 plastic bags（带了复数 bags 就成了可数名词复数啦）！',
          '第三步：再检查情态动词铁律：should / should not 后面必须跟动词原形（不能加 -ing）！',
        ],
        visualType: 'phonics',
        visualData: 'too much + 不可数(plastic/water)  ||  too many + 可数复数(plastic bags/trees)',
        voicePrompt:
          '看准名词尾巴！虽然塑料 plastic 不可数，但塑料袋 plastic bags 是可数名词复数，前面要用 too many 而不是 too much 哦！',
      },
      explanation:
        '江苏六年级期末必考细节：We should not use too much plastic（plastic 不可数），但若加上 bags 变成 plastic bags（可数复数），则必须用 too many plastic bags！同时 should 后须跟动词原形。',
    },
  },
  {
    id: 'g6-english-3',
    grade: 'g6',
    subject: 'english',
    cityId: 'huaian',
    interaction: 'choice',
    sceneTitle: '淮安有轨电车路口·Road safety 交通规则',
    heroId: 'jianghai-scholar',
    prompt:
      '穿过淮安现代有轨电车与城市主干道交叉路口时，根据译林版六年级下册 Unit 4 《Road safety》 中情态动词 “must” 与 “mustn’t” 的用法，下列哪句话完全正确？',
    voiceText: "We must look at the traffic lights and we mustn't play on the road.",
    voiceLang: 'en-US',
    options: [
      { id: 'a', label: "We must look at the traffic lights and we mustn't play on the road.", emoji: '🚦', audioText: "We must look at the traffic lights and we mustn't play on the road." },
      { id: 'b', label: "We mustn't wait for the green man on the pavement.", emoji: '🚶', audioText: "We mustn't wait for the green man on the pavement." },
      { id: 'c', label: 'We must running fast across the road when we see the red man.', emoji: '🏃', audioText: 'We must running fast across the road when we see the red man.' },
      { id: 'd', label: 'To keep safe, we can play football on the zebra crossing.', emoji: '⚽', audioText: 'To keep safe, we can play football on the zebra crossing.' },
    ],
    correctAnswer: 'a',
    scaffold: {
      title: '阿泽的道路安全情态动词锦囊',
      steps: [
        '第一步：明确词义——must 表示“必须做某事”，mustn’t (= must not) 表示“禁止、千万不能做某事”！',
        '第二步：核对语法形式——情态动词 must / mustn’t / can 后面一律接动词原形（不能接 running 等 -ing 形式）。',
        '第三步：核对交通常识（译林六下 Unit 4 课文原文）：在人行道（pavement）上要等待绿灯小人（green man），过马路必须看红绿灯（traffic lights），禁止在马路上玩耍或踢球！',
      ],
      visualType: 'phonics',
      visualData: "must(必须) / mustn't(禁止) + 动词原形 | look at traffic lights & mustn't play on the road",
      voicePrompt:
        'must 表示必须，mustn’t 表示禁止，后面都要跟动词原形！结合安全过马路常识选出既合语法又安全的一句吧！',
    },
    explanation:
      "译林版六下 Unit 4 《Road safety》 原文核心规则：We must look for a zebra crossing, look at the traffic lights and wait for the green man. We mustn't run or play on the road.",
    variant: {
      id: 'g6-english-3-v',
      grade: 'g6',
      subject: 'english',
      cityId: 'huaian',
      interaction: 'choice',
      sceneTitle: '运河暑期计划·一般将来时问答',
      heroId: 'jianghai-scholar',
      prompt:
        '暑假即将到来（Unit 7 《Summer holiday plans》），星辰和阿泽在讨论下周末（next weekend）的大运河研学计划。下列一般将来时问答语法完全正确的是：',
      voiceText: 'What will you do next weekend? I will visit the Grand Canal Museum.',
      voiceLang: 'en-US',
      options: [
        { id: 'a', label: "Where are you going next weekend? — I going to visit Huai'an.", emoji: '🗺️', audioText: "Where are you going next weekend? I going to visit Huai'an." },
        { id: 'b', label: 'What will you do next weekend? — I will visit the Grand Canal Museum.', emoji: '🏛️', audioText: 'What will you do next weekend? I will visit the Grand Canal Museum.' },
        { id: 'c', label: 'Will you goes to Nanjing tomorrow? — Yes, I will.', emoji: '🚄', audioText: 'Will you goes to Nanjing tomorrow? Yes, I will.' },
        { id: 'd', label: 'Are you going to visit Suzhou yesterday? — Yes, I am.', emoji: '📅', audioText: 'Are you going to visit Suzhou yesterday? Yes, I am.' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '阿泽的两种一般将来时避坑锦囊',
        steps: [
          '第一步：看时间标志词——将来时搭配 tomorrow / next weekend / soon（绝不能搭配过去时间 yesterday！）。',
          '第二步：查“be going to + 动词原形”结构——主语 I 后面千万不能漏掉 be 动词 am（必须是 I am going to...，不能只写 I going to...）！',
          '第三步：查“will + 动词原形”结构——不管主语是谁，助动词 will 后面的动词永远用原形（不能加 -es 写成 goes）！',
        ],
        visualType: 'phonics',
        visualData: '将来时双公式：① am/is/are + going to + 动词原形 (别漏be!) | ② will + 动词原形',
        voicePrompt:
          '检查将来时两大公式：用 be going to 时千万别漏掉 be 动词 am；用 will 时后面的动词一定要保持原形！',
      },
      explanation:
        '译林版六下 Unit 6 & Unit 7 核心语法：一般将来时可用“be going to + 动词原形”（be 动词不可遗漏）或“will + 动词原形”（will 后动词一律用原形）。',
    },
  },
  {
    id: 'g6-jiangsu-1',
    grade: 'g6',
    subject: 'jiangsu',
    cityId: 'zhenjiang',
    interaction: 'choice',
    sceneTitle: '镇江三山与恒顺香醋·微生物发酵科学',
    heroId: 'jianghai-scholar',
    prompt:
      '镇江坐拥金山、焦山、北固山“京口三山”，国家级非遗“镇江香醋”更以优质糯米为原料，历经酒曲酵母菌、醋酸菌等分层固态发酵酿制而成。结合苏教版六年级科学《物质的变化》与《微生物》，糯米发酵酿成香醋的过程属于：',
    voiceText:
      '国家级非遗镇江香醋以糯米为原料经微生物发酵酿成。结合苏教版六年级科学，糯米发酵酿成香醋的过程属于什么变化？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '没有产生新物质的变化，只是把白糯米碾碎泡进清水里', emoji: '🍚' },
      { id: 'b', label: '在酵母菌、醋酸菌等有益微生物作用下，产生了醋酸等新物质的变化', emoji: '🏺' },
      { id: 'c', label: '所有微生物都是致病细菌，酿醋时必须把一切微生物彻底杀死才能发酵', emoji: '🦠' },
      { id: 'd', label: '和把白纸折成纸飞机一样，只改变了糯米的形状与大小', emoji: '✈️' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的物质变化与有益微生物锦囊',
      steps: [
        '第一步：回想苏教版六年级上册第一单元《物质的变化》分类标准——关键看变化过程中“有没有产生新物质”！折纸、冰融化成水没有新物质产生；而燃烧、生锈、发酵都产生了新物质！',
        '第二步：糯米原本甘甜无酸味，发酵后酿出了酸香醇厚的香醋（含有醋酸、酯类等全新物质），显然属于产生新物质的变化（化学变化）。',
        '第三步：再回顾《显微镜下的生命世界》：微生物并非全是有害病菌，酵母菌蒸馒头酿酒、乳酸菌做酸奶、醋酸菌酿镇江香醋，都是人类对有益微生物的智慧利用！',
      ],
      visualType: 'poem-scene',
      visualData: '糯米 ➔ [酵母菌/醋酸菌等有益微生物发酵] ➔ 产生醋酸等新物质！(化学变化)',
      voicePrompt:
        '判断物质变化就看有没有产生新物质！糯米在酵母菌和醋酸菌这些有益微生物帮助下发酵变成酸香的醋，产生了新物质哦！',
    },
    explanation:
      '苏教版六上《物质的变化》与《微生物》融合：镇江香醋采用“固态分层发酵”非遗技艺，在酵母菌、醋酸菌等有益微生物作用下将糯米淀粉逐步转化为酒精、醋酸等新物质，是典型的产生新物质的变化。',
    variant: {
      id: 'g6-jiangsu-1-v',
      grade: 'g6',
      subject: 'jiangsu',
      cityId: 'zhenjiang',
      interaction: 'choice',
      sceneTitle: '北固山江畔铁栏·铁钉生锈条件探究',
      heroId: 'jianghai-scholar',
      prompt:
        '镇江北固山临江步道的铁艺护栏长期处于江风湿润环境中，工人师傅定期在铁护栏表面刷上一层防锈漆。根据苏教版六年级上册《铁钉生锈》对比实验，铁生锈所需的条件及刷漆防锈的原理是：',
      voiceText:
        '根据六年级科学铁钉生锈对比实验，铁在什么条件下最容易生锈？给江边铁栏杆刷油漆为什么能防锈？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '铁只要照到太阳光就会生锈，与水和空气毫无关系', emoji: '☀️' },
        { id: 'b', label: '铁在有水和空气（氧气）共同作用的环境中容易生锈；刷油漆能隔绝水和空气从而防锈', emoji: '🛡️' },
        { id: 'c', label: '把铁钉完全浸没在纯食用植物油里生锈速度最快', emoji: '🫗' },
        { id: 'd', label: '红褐色的铁锈和铁是同一种物质，同样坚硬且能被磁铁牢牢吸起', emoji: '🧲' },
      ],
      correctAnswer: 'b',
      scaffold: {
        title: '阿泽的三支试管铁钉生锈实验锦囊',
        steps: [
          '第一步：回想苏教六上三支试管对比实验：①装满食用油或干燥空气（无水）不生锈；②装满煮沸后封油的凉开水（无空气）极难生锈；③一半浸水一半露在空气中的铁钉在水面交界处生锈最严重！',
          '第二步：由此得出结论：铁生锈不是单一因素造成的，而是水和空气（氧气）共同作用生成新物质“铁锈”的过程（铁锈松脆、不导电、也不能被磁铁吸引！）。',
          '第三步：刷油漆、涂搪瓷、电镀或擦干保持干燥，都是通过隔绝水或空气来防止铁制品生锈！',
        ],
        visualType: 'poem-scene',
        visualData: '铁 + 水 + 空气(氧气) ➔ 铁锈(新物质，不被磁铁吸) || 刷漆 = 隔绝水和空气防锈',
        voicePrompt:
          '回想科学课三支试管实验：半浸在水里、半露在空气里的铁钉生锈最快，说明铁生锈需要水和空气共同作用，刷油漆正好把它们隔绝开！',
      },
      explanation:
        '苏教版六上第一单元《铁钉生锈》必考结论：铁在有水和空气共同作用的环境中最易生锈，生成的铁锈是一种不同于铁的新物质（不能被磁铁吸引）；刷漆、涂油、电镀均可隔绝水与空气达到防锈目的。',
    },
  },
  {
    id: 'g6-jiangsu-2',
    grade: 'g6',
    subject: 'jiangsu',
    cityId: 'yancheng',
    interaction: 'choice',
    sceneTitle: '盐城黄海湿地·丹顶鹤生态食物链',
    heroId: 'jianghai-scholar',
    prompt:
      '盐城“中国黄（渤）海候鸟栖息地”是江苏省首处世界自然遗产。在湿地生态系统中生活着水草、小虾、小鱼和丹顶鹤。根据苏教版六年级下册《生物和栖息地·食物链》书写规范，下列哪一条食物链完全正确？',
    voiceText:
      '在盐城湿地生态系统中，有水草、小虾、小鱼和丹顶鹤。根据苏教版六年级科学规范，哪一条食物链的写法完全正确？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '阳光 → 水草 → 小虾 → 小鱼 → 丹顶鹤', emoji: '☀️' },
      { id: 'b', label: '丹顶鹤 → 小鱼 → 小虾 → 水草', emoji: '🦩' },
      { id: 'c', label: '水草 → 小虾 → 小鱼 → 丹顶鹤', emoji: '🌿' },
      { id: 'd', label: '小虾 → 小鱼 → 丹顶鹤', emoji: '🦐' },
    ],
    correctAnswer: 'c',
    scaffold: {
      title: '阿泽的食物链书写“三大铁律”锦囊',
      steps: [
        '第一步：查起点——食物链反映的是生物之间吃与被吃的营养关系，必须从能自己制造养料的绿色植物（生产者）开始！“阳光、水”是非生物，不能写进食物链；也不能漏掉植物直接从动物小虾写起！',
        '第二步：查箭头方向（最易错！）——食物链的箭头“→”代表物质和能量流动的方向，意思是“被谁吃”（被吃者 → 捕食者）！',
        '第三步：水草的能量流向吃它的小虾，小虾的能量流向小鱼，小鱼的能量流向丹顶鹤，据此核对箭头指向！',
      ],
      visualType: 'line-diagram',
      visualData: '起点：绿色植物(生产者，不含阳光!) ➔ 箭头指向捕食者(能量流向)：被吃者 → 捕食者',
      voicePrompt:
        '记住食物链两条铁律：第一，起点必须是绿色植物水草，不能写非生物阳光；第二，箭头表示能量流向，要从被吃者指向捕食者！',
    },
    explanation:
      '苏教版六下《有趣的食物链》核心规范：① 食物链只包含生物中的生产者与消费者（不写阳光、水分等非生物）；② 通常从绿色植物开始，到凶猛肉食动物结束；③ 箭头指向捕食者，代表物质和能量流动方向：水草 → 小虾 → 小鱼 → 丹顶鹤。',
    variant: {
      id: 'g6-jiangsu-2-v',
      grade: 'g6',
      subject: 'jiangsu',
      cityId: 'yancheng',
      interaction: 'choice',
      sceneTitle: '大丰中华麋鹿园·生产者与消费者角色',
      heroId: 'jianghai-scholar',
      prompt:
        '盐城大丰拥有全球规模最大的野生麋鹿保护区。国家级保护动物麋鹿（俗称“四不像”）以湿地中的芦苇嫩叶与水草为食，而土壤中的蚯蚓、蘑菇与细菌则能把枯叶粪便分解成养分。在生态系统中，芦苇、麋鹿、蘑菇分别属于：',
      voiceText:
        '在盐城麋鹿湿地生态系统中，绿色芦苇、吃草的麋鹿、分解枯叶的蘑菇，依次分别属于什么生态角色？',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '芦苇是生产者，麋鹿是消费者，蘑菇是分解者', emoji: '🦌' },
        { id: 'b', label: '芦苇是分解者，麋鹿是生产者，蘑菇是消费者', emoji: '🍄' },
        { id: 'c', label: '芦苇和蘑菇都是生产者，只有麋鹿是消费者', emoji: '🌾' },
        { id: 'd', label: '芦苇是消费者，麋鹿是生产者，蘑菇是非生物', emoji: '🌱' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的生态三角色辨识锦囊',
        steps: [
          '第一步：谁是“生产者”？能利用阳光通过光合作用自己制造营养物质的绿色植物（如芦苇、水草）。注意：蘑菇属于真菌不是植物，不能进行光合作用哦！',
          '第二步：谁是“消费者”？自己不能制造养料，直接或间接以植物或其他动物为食的动物（如植食性的麋鹿、杂食/肉食性的丹顶鹤）。',
          '第三步：谁是“分解者”？专门分解动植物遗体和排泄物、让养分回归大自然的真菌（蘑菇、霉菌）、细菌以及蚯蚓等腐生生物！',
        ],
        visualType: 'poem-scene',
        visualData: '绿色植物(芦苇)=生产者 | 动物(麋鹿)=消费者 | 真菌细菌蚯蚓(蘑菇)=分解者',
        voicePrompt:
          '绿色植物芦苇靠光合作用自制养料是生产者；吃植物的动物麋鹿是消费者；小心蘑菇不是绿色植物，它专门分解枯枝败叶，属于分解者哦！',
      },
      explanation:
        '生态系统的生物部分由三大角色构成：绿色植物（芦苇）是生产者；动物（麋鹿）是消费者；细菌、真菌（蘑菇）及蚯蚓等将动植物残体分解为无机物归还自然，是大自然的“清洁工”——分解者。',
    },
  },
  {
    id: 'g6-jiangsu-3',
    grade: 'g6',
    subject: 'jiangsu',
    cityId: 'lianyungang',
    interaction: 'choice',
    sceneTitle: '连云港连岛日出·地球自转与昼夜交替',
    heroId: 'jianghai-scholar',
    prompt:
      '连云港连岛位于江苏东北部黄海之滨，每天清晨总比西边的南京、徐州更早迎来壮丽的海上日出，地球上也日复一日出现昼夜交替。结合苏教版高年级科学《地球的运动》，昼夜交替与“东边比西边先看到日出”的原因是：',
    voiceText:
      '连云港位于江苏东部海滨，每天总比西边的城市更早迎来日出，地球也因此产生昼夜交替。这主要是由什么天体运动引起的？',
    voiceLang: 'zh-CN',
    options: [
      { id: 'a', label: '地球自东向西围绕太阳公转，周期是一年', emoji: '🪐' },
      { id: 'b', label: '地球围绕地轴自西向东自转，周期约为24小时（一天）', emoji: '🌍' },
      { id: 'c', label: '地球静止在宇宙中心不动，太阳每天绕着地球转一圈', emoji: '☀️' },
      { id: 'd', label: '月球每天挡住太阳一次形成了黑夜与白天', emoji: '🌑' },
    ],
    correctAnswer: 'b',
    scaffold: {
      title: '阿泽的地球仪手电筒模拟实验锦囊',
      steps: [
        '第一步：回想科学课“手电筒照地球仪”模拟昼夜实验——地球本身不发光也不透明，朝向太阳的一面是白天（昼），背向太阳的一面是黑夜（夜）。',
        '第二步：昼夜每隔约 24 小时（一天）交替一次，这是由地球绕地轴自转引起的（公转周期是一年，引起的是四季变化！）。',
        '第三步：为什么东边的连云港比西边的徐州先迎来日出？就像坐旋转木马向东转时东边先迎上灯光一样，因为地球自转的方向是自西向东！',
      ],
      visualType: 'poem-scene',
      visualData: '地球自西向东自转(约24小时/周) ➔ ①产生昼夜交替 ②东边地点比西边先迎来日出！',
      voicePrompt:
        '一天24小时的昼夜交替是地球自转引起的！东边的连云港比西边先看到日出，正说明地球自转方向是自西向东！',
    },
    explanation:
      '苏教版科学《昼夜交替》核心原理：哥白尼“日心说”揭示地球绕地轴自西向东不停自转（周期约24小时），不仅产生了昼夜交替现象，也使位置偏东的地区比偏西地区更早迎来日出。',
    variant: {
      id: 'g6-jiangsu-3-v',
      grade: 'g6',
      subject: 'jiangsu',
      cityId: 'lianyungang',
      interaction: 'choice',
      sceneTitle: '花果山四季风光·地球公转与四季成因',
      heroId: 'jianghai-scholar',
      prompt:
        '连云港花果山四季分明：春日山花烂漫、盛夏飞瀑清凉、金秋银杏染黄、隆冬玉女峰银装素裹。地球上产生春、夏、秋、冬四季更替的根本原因是：',
      voiceText:
        '地球上为什么会产生春夏秋冬四季更替的现象？选出最准确的科学原因！',
      voiceLang: 'zh-CN',
      options: [
        { id: 'a', label: '地球地轴始终倾斜着围绕太阳自西向东公转（周期约一年），使太阳照射角度和昼夜长短随季节变化', emoji: '🌎' },
        { id: 'b', label: '夏天地球离太阳特别近所以热，冬天地球跑到离太阳最远的地方所以冷', emoji: '📏' },
        { id: 'c', label: '太阳本身的火焰在夏天变旺、冬天熄灭变弱', emoji: '🔥' },
        { id: 'd', label: '地球自转一圈只需要24小时，所以24小时内就过完了春夏秋冬四季', emoji: '⏱️' },
      ],
      correctAnswer: 'a',
      scaffold: {
        title: '阿泽的“四季成因破除迷思”锦囊',
        steps: [
          '第一步：先破除最常见的生活误区！四季冷暖并不是因为“地球离太阳远近变化”——事实上每年 1 月初北半球最冷的隆冬，地球反而处在离太阳较近的近日点（此时南半球正好是炎热的夏天）！',
          '第二步：回想地球仪为什么都是“歪着身子”的？因为地球的地轴是倾斜的，并且在绕太阳公转一年的过程中倾斜方向保持不变！',
          '第三步：地轴倾斜着绕太阳公转，使得一年中正午太阳照射地面的高低角度（直射或斜射）以及白昼长短发生周期变化，这才形成了四季更替！',
        ],
        visualType: 'poem-scene',
        visualData: '地轴倾斜 + 绕太阳公转(1年) ➔ 太阳照射角度(直射热/斜射冷)变化 ➔ 四季更替！',
        voicePrompt:
          '小心别掉进离太阳远近的误区哦！北半球冬天时南半球却是夏天，真正的四季成因是地球地轴倾斜着围绕太阳公转！',
      },
      explanation:
        '苏教版科学《四季循环》重点：地球地轴倾斜且倾斜方向不变，围绕太阳自西向东公转（周期约一年 365 天），导致一年中各地正午太阳高度角与昼夜长短发生周期性变化，从而形成春夏秋冬四季更替。',
    },
  },
];
