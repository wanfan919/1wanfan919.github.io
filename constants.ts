import { GameLocation, LocationId, Npc, TimeOfDay, StatType, DialogueNode, GameState } from './types';

// --- ASSETS ---
export const BACKGROUNDS = {
  [LocationId.CLASS_3_5]: "https://picsum.photos/seed/class35/1200/800",
  [LocationId.OFFICE]: "https://picsum.photos/seed/office/1200/800",
  [LocationId.CANTEEN]: "https://picsum.photos/seed/canteen/1200/800",
  [LocationId.SHUREN_HALL]: "https://picsum.photos/id/1036/1200/800",
  [LocationId.GYMNASIUM]: "https://picsum.photos/id/1059/1200/800",
  [LocationId.GATE]: "https://picsum.photos/id/1015/1200/800",
  [LocationId.ROOFTOP]: "https://picsum.photos/seed/rooftop/1200/800",
  [LocationId.DORM]: "https://picsum.photos/seed/dorm/1200/800",
  [LocationId.GARDEN]: "https://picsum.photos/seed/garden/1200/800",
  [LocationId.LIBRARY]: "https://picsum.photos/seed/library/1200/800",
  [LocationId.LAB]: "https://picsum.photos/seed/lab/1200/800",
};

export const AVATARS = {
  WF: "https://picsum.photos/seed/wf/200/200",
  ZHI: "https://picsum.photos/seed/zhi/200/200", 
  TR: "https://picsum.photos/seed/tr/200/200",
  HWZ: "https://picsum.photos/seed/hwz/200/200",
  LTY: "https://picsum.photos/seed/lty/200/200",
  CJT: "https://picsum.photos/seed/cjt/200/200",
  CRQ: "https://picsum.photos/seed/crq/200/200",
  SHUOZI: "https://picsum.photos/seed/shuozi/200/200",
  LI_XIA: "https://picsum.photos/seed/lixia/200/200",
  LIN_SHUN: "https://picsum.photos/seed/linshun/200/200",
  WHY: "https://picsum.photos/seed/why_ghost/200/200",
  INTERNAL: "https://picsum.photos/seed/brain/200/200",
  TEACHER_LIU: "https://picsum.photos/seed/liu/200/200",
  TEACHER_WANG: "https://picsum.photos/seed/wang/200/200",
  COACH_ZHANG: "https://picsum.photos/seed/zhang/200/200",
  CAT_HUANG: "https://picsum.photos/seed/cat/200/200",
  CRUSH: "https://picsum.photos/seed/crush/200/200"
};

// --- LOCATIONS ---
export const LOCATIONS: Record<LocationId, GameLocation> = {
  [LocationId.CLASS_3_5]: {
    id: LocationId.CLASS_3_5,
    name: "高三(5)班",
    nameEn: "Class 3-5",
    backgroundUrl: BACKGROUNDS[LocationId.CLASS_3_5],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 300 },
    unlocked: true
  },
  [LocationId.OFFICE]: {
    id: LocationId.OFFICE,
    name: "教师办公室",
    nameEn: "Faculty Office",
    backgroundUrl: BACKGROUNDS[LocationId.OFFICE],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 500 },
    unlocked: true
  },
  [LocationId.CANTEEN]: {
    id: LocationId.CANTEEN,
    name: "食堂",
    nameEn: "The Canteen",
    backgroundUrl: BACKGROUNDS[LocationId.CANTEEN],
    width: 800,
    height: 600,
    spawnPoint: { x: 100, y: 400 },
    unlocked: true
  },
  [LocationId.SHUREN_HALL]: {
    id: LocationId.SHUREN_HALL,
    name: "树人堂",
    nameEn: "Shuren Hall",
    backgroundUrl: BACKGROUNDS[LocationId.SHUREN_HALL],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 500 },
    unlocked: true
  },
  [LocationId.GYMNASIUM]: {
    id: LocationId.GYMNASIUM,
    name: "体育馆",
    nameEn: "Gymnasium",
    backgroundUrl: BACKGROUNDS[LocationId.GYMNASIUM],
    width: 800,
    height: 600,
    spawnPoint: { x: 100, y: 300 },
    unlocked: true
  },
  [LocationId.GATE]: {
    id: LocationId.GATE,
    name: "校门",
    nameEn: "School Gate",
    backgroundUrl: BACKGROUNDS[LocationId.GATE],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 550 },
    unlocked: true
  },
  [LocationId.ROOFTOP]: {
    id: LocationId.ROOFTOP,
    name: "天台",
    nameEn: "Rooftop",
    backgroundUrl: BACKGROUNDS[LocationId.ROOFTOP],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 300 },
    unlocked: true
  },
  [LocationId.DORM]: {
    id: LocationId.DORM,
    name: "宿舍",
    nameEn: "Dormitory",
    backgroundUrl: BACKGROUNDS[LocationId.DORM],
    width: 800,
    height: 600,
    spawnPoint: { x: 300, y: 500 },
    unlocked: true
  },
  [LocationId.GARDEN]: {
    id: LocationId.GARDEN,
    name: "小花园",
    nameEn: "Garden",
    backgroundUrl: BACKGROUNDS[LocationId.GARDEN],
    width: 800,
    height: 600,
    spawnPoint: { x: 500, y: 400 },
    unlocked: true
  },
  [LocationId.LIBRARY]: {
    id: LocationId.LIBRARY,
    name: "图书馆",
    nameEn: "Library",
    backgroundUrl: BACKGROUNDS[LocationId.LIBRARY],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 400 },
    unlocked: true
  },
  [LocationId.LAB]: {
    id: LocationId.LAB,
    name: "化学实验室",
    nameEn: "Chemistry Lab",
    backgroundUrl: BACKGROUNDS[LocationId.LAB],
    width: 800,
    height: 600,
    spawnPoint: { x: 400, y: 300 },
    unlocked: true
  }
};

// --- STORY BIBLE (Injecting the Full User Context) ---
export const STORY_BIBLE = `
WORLD VIEW:
- Time Folding: The countdown board has magic power; numbers falling off symbolize the collapse of time order.
- Text Materialization: Graffiti left by 'why' turns into living moths. Text alters reality.
- Memory Field: Fluorescent powder traces in classrooms store forgotten memories of the "Wandering Fiction" (WF).
- The "Wandering Fiction" is a relay novel activity started by students, now forgotten, but the reality is being rewritten by it.

CHARACTERS (The Admins - All Boys except Li Xia):
- why (Ghost/Leader): Absentee leader. Leaves graffiti. His avatar is gray. He is rewriting reality.
- tr (Admin, Male): Sporty, injured (patches/bandages), repressed anger. Reads "One Hundred Years of Solitude". Has a "Not Yet (未)" character growing on his hand. Best friend/rival of hwz.
- hwz (Admin, Male): Chemistry rep. Rational but mad. Sees chemical formulas in text. His glasses reflect poetry.
- lty (Admin, Male): Associated with mirrors/water. His school badge melts.
- cjt (Admin, Male): Nightmares. Keeps a binder of the fiction.
- crq (Admin, Male): The incubator. Keeps why's paper scraps which hatch into moths.
- Shuozi (Admin, Male): The observer/sketcher.
- Li Xia (Female): Transfer student with amber eyes. The Catalyst. Can read the text codes. Uses a fountain pen with gold ink.
- Lin Shun (The Forgotten): A character written out of the novel who rides a rusty bike. A "ghost" of the fiction.

KEY EVENTS:
1. The Countdown "3" Falls: Reality starts rotting.
2. Moths: Silver-blue moths appear from why's graffiti.
3. The Lab Conflict: tr and hwz fight. Chemical text vs Physical pain.
4. The Roof Jump: The climax involving Li Xia and the original manuscript.
`;

// --- NPCS ---
export const NPCS: Npc[] = [
  // THE ADMINS
  {
    id: 'tr',
    name: 'tr',
    nameEn: 'tr',
    location: LocationId.LIBRARY,
    position: { x: 200, y: 450 },
    avatar: AVATARS.TR,
    description: "总是把卷子折成纸飞机。锁骨贴着退烧贴。",
    personalityPrompt: "Aggressive, athletic but injured. Repressed anger. Has a 'Not Yet' (未) character infection on his hand. Hates 'why' but obsessed with him.",
    romanceable: false
  },
  {
    id: 'hwz',
    name: 'hwz',
    nameEn: 'hwz',
    location: LocationId.LAB,
    position: { x: 400, y: 300 },
    avatar: AVATARS.HWZ,
    description: "化学课代表。眼镜片上总是反光着奇怪的公式。",
    personalityPrompt: "Rational to the point of madness. Speaks in chemical metaphors. Rival of tr.",
    romanceable: false
  },
  {
    id: 'li_xia',
    name: '黎夏',
    nameEn: 'Li Xia',
    location: LocationId.CLASS_3_5,
    position: { x: 700, y: 350 },
    avatar: AVATARS.LI_XIA,
    description: "转学生。琥珀色的眼睛，手里总是拿着一支钢笔。",
    personalityPrompt: "Mysterious, prophetic, tragic. Knows the truth about the text-world. The Catalyst.",
    romanceable: true
  },
  {
    id: 'zhi',
    name: '阿之',
    nameEn: 'Zhi',
    location: LocationId.CLASS_3_5,
    position: { x: 600, y: 250 },
    avatar: AVATARS.ZHI,
    description: "共犯。",
    personalityPrompt: "Cynical co-author.",
    romanceable: false
  },
  {
    id: 'lin_shun',
    name: '林瞬',
    nameEn: 'Lin Shun',
    location: LocationId.GATE,
    position: { x: 100, y: 500 },
    avatar: AVATARS.LIN_SHUN,
    description: "骑着生锈自行车的幽灵。",
    personalityPrompt: "A deleted character trying to exist. Melancholic, glitchy.",
    romanceable: false
  },
  {
    id: 'shuozi',
    name: '硕子',
    nameEn: 'Shuozi',
    location: LocationId.CLASS_3_5,
    position: { x: 300, y: 400 },
    avatar: AVATARS.SHUOZI,
    description: "一直在画素描。",
    personalityPrompt: "Observant, quiet, documenting the collapse.",
    romanceable: false
  }
];

export const INITIAL_RELATIONSHIPS: Record<string, number> = {};
export const INITIAL_NPC_STATE: Record<string, string> = {};

NPCS.forEach(npc => {
    INITIAL_RELATIONSHIPS[npc.id] = 50; 
    INITIAL_NPC_STATE[npc.id] = 'root'; 
});

// --- MASSIVE PRE-WRITTEN DIALOGUE TREE (Framework) ---
// AI will fill the rest based on STORY_BIBLE
export const PREMADE_DIALOGUES: Record<string, Record<string, DialogueNode>> = {
    // === TR ===
    'tr': {
        'root': {
            id: 'root',
            speaker: 'tr',
            text: "tr正坐在图书馆的地板上，手里捏着一瓶修正液。他的锁骨处贴着一片退烧贴，随着呼吸起伏。“你看见why留下的那个字了吗？在《百年孤独》第137页。”",
            subtext: "tr sits on the library floor, gripping a bottle of correction fluid. A fever patch on his collarbone rises and falls. 'Did you see the character why left? Page 137 of One Hundred Years of Solitude.'",
            choices: [
                { id: 'c1', text: "看见了，是‘未’。", subtext: "I saw it. It's 'Not Yet' (Wei).", nextId: 'tr_wei' },
                { id: 'c2', text: "你的手怎么了？", subtext: "What's wrong with your hand?", nextId: 'tr_hand' },
                { id: 'leave', text: "[离开] 我还得去别处看看。", subtext: "[LEAVE] I need to check elsewhere.", actionType: 'LEAVE' }
            ]
        },
        'tr_wei': {
            id: 'tr_wei',
            speaker: 'tr',
            text: "“未。未来，未知，未完成。”他猛地把修正液涂在那页书上，但白色的液体立刻变成了黑色，“他想让我们永远困在这个字里。就像这该死的高考倒计时。”",
            subtext: "'Not yet. Future, unknown, unfinished.' He slams the correction fluid onto the page, but the white liquid turns black. 'He wants to trap us in this character forever. Like this damn Gaokao countdown.'",
            choices: [
                { id: 'c1', text: "也许我们可以写完它。", subtext: "Maybe we can finish it.", nextId: 'ai_gen' },
                { id: 'leave', text: "[离开] 别太激动。", subtext: "[LEAVE] Calm down.", actionType: 'LEAVE' }
            ]
        },
        'tr_hand': {
            id: 'tr_hand',
            speaker: 'tr',
            text: "他下意识地把左手藏到身后。你隐约看见手背上凸起的青筋组成了一个扭曲的汉字。空气中弥漫着铁锈味。“打篮球撞的。别多管闲事。”",
            subtext: "He instinctively hides his left hand. You glimpse veins forming a twisted character. The air smells of rust. 'Basketball injury. Mind your own business.'",
            choices: [
                { id: 'c1', text: "hwz说那是感染。", subtext: "hwz says it's an infection.", nextId: 'tr_hwz_conflict' },
                { id: 'leave', text: "[离开] 好的。", subtext: "[LEAVE] Okay.", actionType: 'LEAVE' }
            ]
        },
        'tr_hwz_conflict': {
            id: 'tr_hwz_conflict',
            speaker: 'tr',
            text: "“hwz？”tr冷笑一声，周围的书架发出共振般的嗡鸣，“那个化学疯子觉得一切都是方程式。但他忘了他欠我一条腿——在高一那场运动会上。”",
            subtext: "'hwz?' tr sneers, bookshelves humming around him. 'That chemistry maniac thinks everything is an equation. But he forgets he owes me a leg—from that sports day in freshman year.'",
            choices: [
                { id: 'ai', text: "告诉我更多。", subtext: "Tell me more.", nextId: 'ai_gen' } // Hand off to AI
            ]
        }
    },

    // === HWZ ===
    'hwz': {
        'root': {
            id: 'root',
            speaker: 'hwz',
            text: "实验室里弥漫着紫红色的蒸汽。hwz正对着一根试管发呆，试管里悬浮着黑色的结晶。“你血管里流的已经不是血了。”他头也不回地说道。",
            subtext: "Purple steam fills the lab. hwz stares at a test tube containing black crystals. 'It's no longer blood flowing in your veins,' he says without turning.",
            choices: [
                { id: 'c1', text: "那是墨水吗？", subtext: "Is it ink?", nextId: 'hwz_ink' },
                { id: 'c2', text: "你在做什么实验？", subtext: "What experiment is this?", nextId: 'hwz_exp' },
                { id: 'leave', text: "[离开] 打扰了。", subtext: "[LEAVE] Excuse me.", actionType: 'LEAVE' }
            ]
        },
        'hwz_ink': {
            id: 'hwz_ink',
            speaker: 'hwz',
            text: "“是why上周打翻的红墨水。”他转过身，护目镜上倒映出无数个你的影子，“这些棱柱形结构正在重组我们的DNA。如果不续写完那个故事，我们都会变成文字的容器。”",
            subtext: "'The red ink why spilled last week.' He turns, goggles reflecting infinite versions of you. 'These prismatic structures are rewriting our DNA. If we don't finish that story, we all become vessels for text.'",
            choices: [
                { id: 'ai', text: "怎么续写？", subtext: "How to finish it?", nextId: 'ai_gen' }
            ]
        }
    },

    // === LI XIA ===
    'li_xia': {
        'root': {
            id: 'root',
            speaker: '黎夏 (Li Xia)',
            text: "她站在教室窗边，逆光。她的制服裙摆上沾着银蓝色的粉末。“你们听见哭声了吗？”她的声音很轻，像飞蛾扑火。",
            subtext: "She stands by the window, backlit. Silver-blue powder dusts her skirt. 'Do you hear the weeping?' Her voice is light, like a moth to a flame.",
            choices: [
                { id: 'c1', text: "是风声吧。", subtext: "Just the wind.", nextId: 'li_wind' },
                { id: 'c2', text: "我听见了，在井底。", subtext: "I hear it. At the bottom of a well.", nextId: 'li_well' },
                { id: 'leave', text: "[离开] 沉默。", subtext: "[LEAVE] Silence.", actionType: 'LEAVE' }
            ]
        },
        'li_well': {
            id: 'li_well',
            speaker: '黎夏 (Li Xia)',
            text: "她琥珀色的眼睛瞬间聚焦在你身上。“你是被选中的记录者。看，倒计时牌上的‘3’就要掉下来了。那是时间的牙齿。”",
            subtext: "Her amber eyes instantly focus on you. 'You are the chosen recorder. Look, the '3' on the countdown board is about to fall. That is the tooth of time.'",
            choices: [
                { id: 'ai', text: "我们要怎么做？", subtext: "What do we do?", nextId: 'ai_gen' }
            ]
        }
    }
};

export const DEFAULT_NOVEL_CONTENT = "《流浪小说》\n\n序章：世界是一张巨大的草稿纸。\n我们生活在被擦除的痕迹里。扬州中学的围墙很高，但天空很低。当我们抬起头时，看到的不是云，而是密密麻麻的红笔批注。\n";