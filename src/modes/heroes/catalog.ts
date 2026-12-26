import { JiangsuCityMeta, SubjectId } from '../../types';

export interface HeroCatalogItem {
  id: string;
  name: string;
  title: string;
  specialty: string;
  unlockStars: number;
  themeColor: string;
  motto: string;
}

export const HEROES_CATALOG: HeroCatalogItem[] = [
  {
    id: 'jinling-mecha',
    name: '星辰',
    title: '金陵机甲少年',
    specialty: '苏教数学策略 · 逻辑破阵',
    unlockStars: 0,
    themeColor: '#38BDF8',
    motto: '数形合一，线段列阵，万题皆可破！',
  },
  {
    id: 'gusu-poet',
    name: '婉儿',
    title: '姑苏诗词少女',
    specialty: '部编大语文 · 江南文脉解谜',
    unlockStars: 12,
    themeColor: '#10B981',
    motto: '一诗一江南，墨染十三城烟雨。',
  },
  {
    id: 'jianghai-scholar',
    name: '阿泽',
    title: '江海科学博士',
    specialty: '译林英语交际 · 苏教科学探索',
    unlockStars: 21,
    themeColor: '#8B5CF6',
    motto: '通江达海，用实验与双语对话世界！',
  },
];

export interface HeroExtendedInfo {
  originCity: string;
  relicName: string;
  badgeTag: string;
  gradient: string;
  glowRgba: string;
  favSubjects: SubjectId[];
}

export const HERO_EXTENDED_META: Record<string, HeroExtendedInfo> = {
  'jinling-mecha': {
    originCity: '南京 · 紫金机甲枢密院',
    relicName: '天枢全息星盘',
    badgeTag: '科技国潮 · 策略队长',
    gradient: 'linear-gradient(135deg, #0EA5E9 0%, #2563EB 60%, #F59E0B 100%)',
    glowRgba: 'rgba(56, 189, 248, 0.35)',
    favSubjects: ['math', 'jiangsu'],
  },
  'gusu-poet': {
    originCity: '苏州 · 平江青绿诗画阁',
    relicName: '沧浪流光诗卷',
    badgeTag: '青绿国风 · 文脉策士',
    gradient: 'linear-gradient(135deg, #10B981 0%, #0D9488 60%, #34D399 100%)',
    glowRgba: 'rgba(16, 185, 129, 0.35)',
    favSubjects: ['chinese', 'jiangsu'],
  },
  'jianghai-scholar': {
    originCity: '南通 · 江海双语科创港',
    relicName: '量子潮汐棱镜',
    badgeTag: '江海探索 · 双语博士',
    gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 60%, #38BDF8 100%)',
    glowRgba: 'rgba(139, 92, 246, 0.35)',
    favSubjects: ['english', 'jiangsu'],
  },
};

export const FALLBACK_JIANGSU_CITIES: JiangsuCityMeta[] = [
  {
    id: 'nanjing',
    name: '南京',
    nickname: '六朝古都',
    landmark: '明城墙与南京长江大桥',
    vehicleSite: '南京长江大桥工地',
    cultureFact: '南京又称金陵，云锦织造技艺被誉为“寸锦寸金”的人类非物质文化遗产。',
    emoji: '🏯',
    mapPos: { x: 34, y: 66 },
  },
  {
    id: 'wuxi',
    name: '无锡',
    nickname: '太湖明珠',
    landmark: '鼋头渚与惠山古镇',
    vehicleSite: '太湖隧道工地',
    cultureFact: '无锡坐拥太湖佳绝处，还是“奋斗者”号万米载人潜水器的科研摇篮。',
    emoji: '🌊',
    mapPos: { x: 64, y: 80 },
  },
  {
    id: 'xuzhou',
    name: '徐州',
    nickname: '两汉文化发源地',
    landmark: '云龙山与汉文化景区',
    vehicleSite: '徐州高铁枢纽工地',
    cultureFact: '“千古龙飞地，一代帝王乡”，徐州拥有震撼世界的汉兵马俑与汉画像石。',
    emoji: '🐎',
    mapPos: { x: 24, y: 14 },
  },
  {
    id: 'changzhou',
    name: '常州',
    nickname: '智造龙城',
    landmark: '天宁宝塔与青果巷',
    vehicleSite: '常州新能源产业园',
    cultureFact: '常州梳篦传承千年，如今更是中国新能源智造之都。',
    emoji: '🐉',
    mapPos: { x: 54, y: 74 },
  },
  {
    id: 'suzhou',
    name: '苏州',
    nickname: '人间天堂',
    landmark: '拙政园与寒山寺',
    vehicleSite: '苏州轨道交通工地',
    cultureFact: '苏州古典园林甲天下，苏绣与昆曲尽显江南千年风雅。',
    emoji: '🎋',
    mapPos: { x: 74, y: 86 },
  },
  {
    id: 'nantong',
    name: '南通',
    nickname: '江海门户',
    landmark: '狼山与濠河博物苑',
    vehicleSite: '沪苏通长江公铁大桥',
    cultureFact: '南通集“黄金海岸”与“黄金水道”于一身，拥有中国最早的自建博物馆——南通博物苑。',
    emoji: '⚓',
    mapPos: { x: 76, y: 66 },
  },
  {
    id: 'lianyungang',
    name: '连云港',
    nickname: '山海丝路港城',
    landmark: '花果山与连云港国际大港',
    vehicleSite: '连云港集装箱码头',
    cultureFact: '《西游记》花果山原型所在地，也是新亚欧大陆桥的东方起点。',
    emoji: '⛰️',
    mapPos: { x: 58, y: 16 },
  },
  {
    id: 'huaian',
    name: '淮安',
    nickname: '运河之都',
    landmark: '清江浦与水上立交',
    vehicleSite: '淮安水上立交枢纽',
    cultureFact: '明清漕运总督署驻地，淮扬菜名震天下，《西游记》作者吴承恩故里。',
    emoji: '⛵',
    mapPos: { x: 48, y: 36 },
  },
  {
    id: 'yancheng',
    name: '盐城',
    nickname: '东方湿地之都',
    landmark: '黄海湿地与中华麋鹿园',
    vehicleSite: '盐城海上风电基地',
    cultureFact: '盐城黄海湿地是世界自然遗产，每年守护无数丹顶鹤、勺嘴鹬与野生麋鹿。',
    emoji: '🦌',
    mapPos: { x: 68, y: 40 },
  },
  {
    id: 'yangzhou',
    name: '扬州',
    nickname: '淮左名都',
    landmark: '瘦西湖与大运河博物馆',
    vehicleSite: '扬州大运河船闸工地',
    cultureFact: '中国大运河申遗牵头城市，雕版印刷与漆器工艺流传千年。',
    emoji: '🌙',
    mapPos: { x: 48, y: 56 },
  },
  {
    id: 'zhenjiang',
    name: '镇江',
    nickname: '天下第一江山',
    landmark: '金山寺、北固山与西津渡',
    vehicleSite: '五峰山长江大桥',
    cultureFact: '长江与京杭大运河在此“十字交汇”，恒顺香醋固态分层发酵技艺闻名中外。',
    emoji: '🏞️',
    mapPos: { x: 46, y: 66 },
  },
  {
    id: 'taizhou',
    name: '泰州',
    nickname: '祥泰水城',
    landmark: '凤城河与溱潼会船湿地',
    vehicleSite: '常泰长江大桥工地',
    cultureFact: '京剧大师梅兰芳故乡，溱潼会船被誉为“民俗文化之大观，水乡风情之博览”。',
    emoji: '🎭',
    mapPos: { x: 58, y: 58 },
  },
  {
    id: 'suqian',
    name: '宿迁',
    nickname: '水韵花乡',
    landmark: '项王故里与洪泽湖湿地',
    vehicleSite: '宿迁运河港工地',
    cultureFact: '坐拥骆马湖与洪泽湖两大淡水湖，“第一江山春好处”说的正是水城宿迁。',
    emoji: '🌸',
    mapPos: { x: 36, y: 28 },
  },
];
