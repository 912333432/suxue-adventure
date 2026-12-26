import { JiangsuCityId, JiangsuCityMeta, QuestionCore, SubjectId } from '../../types';

export interface VehicleCatalogItem {
  id: string;
  name: string;
  role: string;
  unlockStars: number;
  colors: string[];
  slogan: string;
}

export const VEHICLES_CATALOG: {
  id: string;
  name: string;
  role: string;
  unlockStars: number;
  colors: string[];
  slogan: string;
}[] = [
  {
    id: 'excavator',
    name: '大力神挖掘机',
    role: '破土挖掘先锋',
    unlockStars: 0,
    colors: ['#F59E0B', '#EF4444', '#10B981'],
    slogan: '轰隆隆！大力神挖掘机出动，一铲挖出大智慧！',
  },
  {
    id: 'crane',
    name: '擎天大吊车',
    role: '高空配重专家',
    unlockStars: 4,
    colors: ['#F97316', '#2563EB', '#EAB308'],
    slogan: '滴——擎天大吊车长臂一伸，再重的货物也稳稳吊起！',
  },
  {
    id: 'firetruck',
    name: '云梯消防车',
    role: '水枪救援队长',
    unlockStars: 2,
    colors: ['#EF4444', '#F97316', '#EC4899'],
    slogan: '呜哇呜哇！云梯消防车来啦，水枪瞄准，百发百中！',
  },
  {
    id: 'mixer',
    name: '旋风搅拌车',
    role: '混凝土魔法师',
    unlockStars: 9,
    colors: ['#3B82F6', '#10B981', '#8B5CF6'],
    slogan: '咕噜咕噜转不停！旋风搅拌车，把大桥修得超坚固！',
  },
  {
    id: 'dumptruck',
    name: '巨无霸自卸卡车',
    role: '重载运输大力士',
    unlockStars: 6,
    colors: ['#EAB308', '#22C55E', '#F97316'],
    slogan: '哔哔——巨无霸自卸卡车，装满金色星星倒出来咯！',
  },
  {
    id: 'roller',
    name: '轰隆隆压路机',
    role: '平整大道建造师',
    unlockStars: 12,
    colors: ['#10B981', '#F59E0B', '#06B6D4'],
    slogan: '轰隆轰隆！大滚轮压一压，江苏公路平又宽！',
  },
  {
    id: 'highspeed',
    name: '复兴号高铁',
    role: '跨江飞驰闪电号',
    unlockStars: 15,
    colors: ['#DC2626', '#2563EB', '#D97706'],
    slogan: '嗖——复兴号高铁加速，飞越长江大桥奔向十三城！',
  },
];

export interface VehicleExtraMeta {
  actionLabel: string;
  hornText: string;
  colorNames: string[];
  badgeEmoji: string;
}

export const VEHICLE_EXTRAS: Record<string, VehicleExtraMeta> = {
  excavator: {
    actionLabel: '挥动挖斗',
    hornText: '咔嚓轰隆！挖斗准备就绪！',
    colorNames: ['琥珀工程黄', '烈焰先锋红', '森林环保绿'],
    badgeEmoji: '🏗️',
  },
  crane: {
    actionLabel: '升降吊钩',
    hornText: '滴滴！吊臂配重平衡完毕！',
    colorNames: ['活力橙红', '晴空海港蓝', '金辉柠檬黄'],
    badgeEmoji: '🏗️',
  },
  firetruck: {
    actionLabel: '喷水救援',
    hornText: '呜哇呜哇！高压水枪发射！',
    colorNames: ['消防英雄红', '阳光救援橙', '樱花闪电粉'],
    badgeEmoji: '🚒',
  },
  mixer: {
    actionLabel: '旋转搅拌罐',
    hornText: '咕噜咕噜！搅拌罐高速旋转！',
    colorNames: ['海洋旋风蓝', '薄荷清爽绿', '星际梦幻紫'],
    badgeEmoji: '🚛',
  },
  dumptruck: {
    actionLabel: '翻斗卸货',
    hornText: '哔哔！液压车斗升起来啦！',
    colorNames: ['巨无霸金黄', '青草能量绿', '熔岩动力橙'],
    badgeEmoji: '🚚',
  },
  roller: {
    actionLabel: '滚轮铺路',
    hornText: '轰隆隆！大铁轮把路压得平平的！',
    colorNames: ['翡翠大道绿', '暖阳琥珀黄', '太湖浪花青'],
    badgeEmoji: '🚜',
  },
  highspeed: {
    actionLabel: '跨江冲刺',
    hornText: '呜——复兴号高铁全速前进！',
    colorNames: ['中国复兴红', '江海飞驰蓝', '金凤凰流光'],
    badgeEmoji: '🚄',
  },
};

export const SUBJECT_SITE_CARDS: Record<
  SubjectId,
  {
    siteName: string;
    shortDesc: string;
    voiceIntro: string;
    bgGradient: string;
    borderColor: string;
    accentColor: string;
    bigEmoji: string;
    subIcon: string;
  }
> = {
  math: {
    siteName: '苏教数学工地',
    shortDesc: '配重凑数 · 巧算闯关',
    voiceIntro: '数学工地！帮大吊车和大卡车搬货物、凑数字吧！',
    bgGradient: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)',
    borderColor: '#60A5FA',
    accentColor: '#1D4ED8',
    bigEmoji: '📐',
    subIcon: '🧱',
  },
  chinese: {
    siteName: '部编语文工地',
    shortDesc: '儿歌拼音 · 古诗汉字',
    voiceIntro: '语文工地！跟挖掘机一起听儿歌、拼古诗、认汉字吧！',
    bgGradient: 'linear-gradient(135deg, #FEF2F2 0%, #FECACA 100%)',
    borderColor: '#F87171',
    accentColor: '#B91C1C',
    bigEmoji: '📜',
    subIcon: '🏮',
  },
  english: {
    siteName: '英语国际港口',
    shortDesc: '听音辨物 · 货箱拼词',
    voiceIntro: '英语国际港口！听好听的英文，帮轮船和吊车装集装箱吧！',
    bgGradient: 'linear-gradient(135deg, #F5F3FF 0%, #DDD6FE 100%)',
    borderColor: '#A78BFA',
    accentColor: '#6D28D9',
    bigEmoji: '🔤',
    subIcon: '🚢',
  },
  jiangsu: {
    siteName: '江苏奇遇科考',
    shortDesc: '十三城地标 · 趣味科学',
    voiceIntro: '江苏奇遇工地！开着工程车游遍南京大桥、苏州园林和十三城吧！',
    bgGradient: 'linear-gradient(135deg, #ECFDF5 0%, #A7F3D0 100%)',
    borderColor: '#34D399',
    accentColor: '#047857',
    bigEmoji: '🏮',
    subIcon: '🌉',
  },
};

export const FALLBACK_JIANGSU_SITES: Record<
  JiangsuCityId,
  Pick<JiangsuCityMeta, 'id' | 'name' | 'landmark' | 'vehicleSite' | 'cultureFact' | 'emoji'>
> = {
  nanjing: {
    id: 'nanjing',
    name: '南京',
    landmark: '南京长江大桥',
    vehicleSite: '南京长江大桥工地',
    cultureFact: '南京长江大桥上层跑汽车，下层跑火车，超级威武！',
    emoji: '🌉',
  },
  yangzhou: {
    id: 'yangzhou',
    name: '扬州',
    landmark: '京杭大运河与瘦西湖',
    vehicleSite: '扬州大运河船闸工地',
    cultureFact: '古老的大运河让大轮船坐着“水电梯”过船闸！',
    emoji: '⛵',
  },
  suzhou: {
    id: 'suzhou',
    name: '苏州',
    landmark: '苏州园林与东方之门',
    vehicleSite: '苏州地铁园林站工地',
    cultureFact: '苏州园林有漂亮的花窗，地下还有穿城而过的地铁！',
    emoji: '🚇',
  },
  lianyungang: {
    id: 'lianyungang',
    name: '连云港',
    landmark: '花果山与连云港大海港',
    vehicleSite: '连云港集装箱海港工地',
    cultureFact: '连云港有大吊车把五颜六色的集装箱装上大海轮！',
    emoji: '🚢',
  },
  wuxi: {
    id: 'wuxi',
    name: '无锡',
    landmark: '太湖鼋头渚',
    vehicleSite: '无锡太湖湖底隧道工地',
    cultureFact: '无锡太湖水清又美，湖底还有神奇的汽车隧道呢！',
    emoji: '🌊',
  },
  xuzhou: {
    id: 'xuzhou',
    name: '徐州',
    landmark: '云龙湖与工程机械之都',
    vehicleSite: '徐州重型工程车基地',
    cultureFact: '徐州是中国工程机械之都，造出了超厉害的大吊车和挖掘机！',
    emoji: '🏗️',
  },
  changzhou: {
    id: 'changzhou',
    name: '常州',
    landmark: '中华恐龙园与天宁宝塔',
    vehicleSite: '常州恐龙园轻轨站工地',
    cultureFact: '常州有热闹的恐龙主题乐园，还是新能源智造之城！',
    emoji: '🦕',
  },
  nantong: {
    id: 'nantong',
    name: '南通',
    landmark: '沪苏通长江公铁大桥',
    vehicleSite: '南通跨江公铁大桥工地',
    cultureFact: '南通靠江又靠海，跨江大桥上复兴号高铁飞快驶过！',
    emoji: '🚄',
  },
  huaian: {
    id: 'huaian',
    name: '淮安',
    landmark: '淮安水上立交',
    vehicleSite: '淮安运河水上立交工地',
    cultureFact: '淮安有神奇的水上立交桥，上面行船、下面流河水！',
    emoji: '⚓',
  },
  yancheng: {
    id: 'yancheng',
    name: '盐城',
    landmark: '黄海湿地丹顶鹤与麋鹿园',
    vehicleSite: '盐城海上大风车发电站',
    cultureFact: '盐城海边有洁白的大风车发电，还住着可爱的麋鹿和丹顶鹤！',
    emoji: '🦌',
  },
  zhenjiang: {
    id: 'zhenjiang',
    name: '镇江',
    landmark: '金山寺与五峰山大桥',
    vehicleSite: '镇江五峰山悬索桥工地',
    cultureFact: '镇江长江边山美水美，五峰山大桥力气超大能跑高铁！',
    emoji: '⛰️',
  },
  taizhou: {
    id: 'taizhou',
    name: '泰州',
    landmark: '泰州长江大桥与溱湖湿地',
    vehicleSite: '泰州三塔跨江大桥工地',
    cultureFact: '泰州大桥有三座高高的大桥塔，像巨人牵手跨过长江！',
    emoji: '🛣️',
  },
  suqian: {
    id: 'suqian',
    name: '宿迁',
    landmark: '骆马湖与三台山森林公园',
    vehicleSite: '宿迁骆马湖生态绿道工地',
    cultureFact: '宿迁同时拥抱洪泽湖和骆马湖，鲜花绿树特别漂亮！',
    emoji: '🌳',
  },
};

export function getVehicleById(id?: string): VehicleCatalogItem {
  const found = VEHICLES_CATALOG.find((v) => v.id === id);
  return found ?? VEHICLES_CATALOG[0];
}

const MEASURE_WORD_PATTERN =
  '顶|个|吨|袋|块|节|盏|组|箱|件|根|条|辆|份|只|颗|包|桶|本|支|张|米|千克|克';

export function getBalanceDisplayMeta(question: QuestionCore): {
  unit: string;
  currentTitle: string;
  targetTitle: string;
  hideTargetBeforeSolve: boolean;
} {
  const targetVal = question.targetValue ?? 0;
  const prompt = question.prompt || '';

  // 1. Prefer unit directly asked after 多少 / 几
  const askMatch = prompt.match(
    new RegExp(`(?:多少|几)\\s*(${MEASURE_WORD_PATTERN})`)
  );
  // 2. Otherwise inspect option labels (e.g. "1顶帽子", "8组配件", "4吨")
  let optUnit = '';
  for (const opt of question.options) {
    const m = opt.label.match(
      new RegExp(`\\d+\\s*(${MEASURE_WORD_PATTERN})`)
    );
    if (m?.[1]) {
      optUnit = m[1];
      break;
    }
  }
  // 3. Otherwise inspect targetValue in prompt (e.g. "凑满 10 吨", "70 袋水泥")
  const targetUnitMatch = prompt.match(
    new RegExp(`${targetVal}\\s*(${MEASURE_WORD_PATTERN})`)
  );

  const unit = askMatch?.[1] || optUnit || targetUnitMatch?.[1] || '';

  // Detect whether targetValue is the unknown answer being tested (e.g. 4 x 6 = ?, 24 / 3 = ?)
  const promptNumbers = (prompt.match(/\d+(\.\d+)?/g) ?? []).map(Number);
  const targetStatedInPrompt = promptNumbers.some(
    (n) => Math.abs(n - targetVal) < 1e-6
  );
  const asksUnknownTotalOrQuotient =
    (question.initialValue ?? 0) === 0 &&
    /(一共需要多少|一共要装多少|一共多少|总共多少|每.*分到几|每.*分得几|平均.*几)/.test(
      prompt
    );

  const hideTargetBeforeSolve =
    !targetStatedInPrompt || asksUnknownTotalOrQuotient;

  const isWeight = unit === '吨' || unit === '千克' || unit === '克';
  return {
    unit,
    currentTitle: isWeight ? '🚛 当前配重' : '🚛 当前数量',
    targetTitle: isWeight ? '🎯 目标配重' : '🎯 目标数量',
    hideTargetBeforeSolve,
  };
}
