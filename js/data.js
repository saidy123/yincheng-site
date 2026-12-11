/**
 * =========================================================================
 * 尹成个人网站 · 一站式内容配置文件 (data.js)
 * -------------------------------------------------------------------------
 * 后续修改个人圈名、替换真人写真、增删穿搭/随笔或绑定真实社媒账号，
 * 只需要编辑本文件即可，无需修改 HTML 结构。
 * =========================================================================
 */

window.SITE_DATA = {
  profile: {
    siteTitle: "尹成 · Code & Ribbon",
    realName: "尹成",
    // 若有常用圈名 / CN，直接填在这里，例如 "小樱 / 尹成"，留空则默认显示真名
    nickname: "",
    roleHeadline: "程序员 × 二次元穿搭玩家",
    heroTitleMain: "理性写代码的程序员",
    heroTitleSub: "偏爱裙摆的穿搭玩家",
    subTitle: "白天落地制造业数字化与 AI 应用，下班切进自己的二次元小宇宙——在代码之外，认真记录穿搭、妆造与镜头里轻盈闪光的一面。",
    heroBannerImage: "assets/images/hero-banner.jpg?v=20261211c",
    heroImage: "assets/images/hero-portrait.jpg?v=20261211c",
    heroImageCaption: "看板主造型 · 粉蓝代码女仆立绘",
    // 首屏立绘展示台支持一键实时换装预览（类似二游/AI娘角色设定官网站）
    heroWardrobe: [
      {
        id: "maid",
        label: "粉蓝看板",
        image: "assets/images/hero-portrait.jpg?v=20261211c",
        caption: "看板主造型 · 粉蓝哥特代码女仆 + 小蓝鲸笔记本",
        tag: "Default Skin"
      },
      {
        id: "whale",
        label: "深海鲸蓝",
        image: "assets/images/look-cosplay.jpg?v=20261211c",
        caption: "DeepSeek 鲸鱼蓝灵感 · 蓝发波浪披发 + 抱小蓝鲸女仆装",
        tag: "Ocean Blue"
      },
      {
        id: "jk",
        label: "极光马尾",
        image: "assets/images/look-jk.jpg?v=20261211c",
        caption: "Gemini 极光蓝紫灵感 · 元气高马尾 + 星芒学院 JK",
        tag: "Aurora JK"
      },
      {
        id: "minimax",
        label: "珊瑚音浪",
        image: "assets/images/look-minimax.jpg?v=20261211c",
        caption: "MiniMax 全模态音浪灵感 · 珊瑚姬发式 + 耳机麦克风打歌服",
        tag: "Coral Idol"
      },
      {
        id: "qwen",
        label: "紫云折扇",
        image: "assets/images/look-qwen.jpg?v=20261211c",
        caption: "通义千问 Qwen 灵感 · 优雅高盘丸子头 + 紫云折扇新东方礼服",
        tag: "Qwen Violet"
      },
      {
        id: "glm",
        label: "青蓝眼镜",
        image: "assets/images/look-glm.jpg?v=20261211c",
        caption: "智谱 GLM 理工学院灵感 · 外翻锁骨发半框眼镜 + 蓝图西装裙",
        tag: "GLM Teal"
      }
    ],
    stats: [
      { value: "10", label: "不同发型与多色系造型" },
      { value: "6", label: "落地制造业数字化项目" },
      { value: "6", label: "场企业 AI 实操培训" },
      { value: "∞", label: "代码与可爱的双倍热爱" }
    ],
    // 首屏可点击切换的「双面角色设定卡」
    personas: {
      sweet: {
        badge: "CHARACTER SHEET · 另一面日常",
        title: "多变发型 × 多彩配色的二次元造型面",
        quote: "不设限单一发色与发型——从长波浪、高马尾、双马尾、狼尾短发，到古风双髻、侧麻花辫、公主切、丸子头与半框眼镜锁骨发，每换一套都是全新的元气开关。",
        tags: ["深海鲸蓝", "极光高马尾", "银白双马尾", "暗黑短发", "星月双髻", "珊瑚音浪", "紫云折扇", "青蓝眼镜"],
        currentMood: "隐藏设定：跳过诺神的秃头惩罚，悄悄点亮了「图灵的祝福」天赋树 ✨"
      },
      dev: {
        badge: "TECH SPEC · 硬核程序员面",
        title: "制造业数字化与 AI 应用实践者",
        quote: "更正飞达保养记录后怎样处理使用计数，采购表上哪些报价可以用于比价，员工怎样查到适用的制度，这些都是我在项目里处理过的问题。",
        tags: ["TPM / MES", "DeepSeek 知识问答", "采购比价", "WorkBuddy / Codex", "真实入口验收"],
        currentMood: "技术日常：在业务部门与开发之间拆解细节，把 AI 工具带进产线与办公实操"
      }
    }
  },

  lookbookCategories: [
    { id: "all", label: "全部 9 套造型" },
    { id: "cosplay", label: "深海鲸蓝" },
    { id: "jk", label: "极光 JK" },
    { id: "lolita", label: "银白 Lolita" },
    { id: "casual", label: "暗黑甜酷" },
    { id: "hanfu", label: "月夜新中式" },
    { id: "cafe", label: "焦糖文学" },
    { id: "minimax", label: "珊瑚音浪" },
    { id: "qwen", label: "紫云国风" },
    { id: "glm", label: "青蓝学院" }
  ],

  lookbookItems: [
    {
      id: "whale-cosplay",
      title: "深海鲸蓝 · 钴蓝波浪女仆装",
      category: "cosplay",
      categoryLabel: "深海鲸蓝 · DeepSeek",
      image: "assets/images/look-cosplay.jpg?v=20261211c",
      date: "2026.07",
      location: "长波浪披发 · DeepSeek 鲸鱼娘色系灵感",
      tagTone: "sky",
      caption: "平时项目里重度使用 DeepSeek 做企业知识问答，配了一整套钴蓝渐变冰青长卷发 + 蓝白波浪蕾丝女仆装，抱着小蓝鲸超治愈！",
      ootd: {
        top: "深海藏蓝泡泡袖女仆连衣裙 + 白色花边围裙与冰蓝缎带结",
        skirt: "双层深蓝冰青交叉绑带百褶裙摆 + 纯白蕾丝边",
        wig: "钴蓝渐变水青色长卷披发 + 呆毛与深蓝双蝴蝶结",
        shoes: "白色提花过膝袜配蓝丝带 + 宝蓝色蝴蝶结玛丽珍鞋",
        makeup: "深海宝石蓝通透眼妆 + 眼下清甜元气颊彩"
      }
    },
    {
      id: "sakura-jk",
      title: "极光星芒 · 元气高马尾 JK 制服",
      category: "jk",
      categoryLabel: "极光高马尾 · Gemini",
      image: "assets/images/look-jk.jpg?v=20261211c",
      date: "2026.06",
      location: "侧甩高马尾 · Gemini 极光星芒色系灵感",
      tagTone: "violet",
      caption: "一头晴空蓝渐变紫罗兰高马尾在风里扬起，四角星发夹配蓝紫格纹百褶裙和学院书包，挥手打招呼元气感满分。",
      ootd: {
        top: "蓝边纯白水手衬衫 + 珍珠灰针织马甲 + 蓝紫渐变四角星领结",
        skirt: "皇家蓝 × 薰衣草紫 45cm 锋利百褶格裙",
        wig: "晴空蓝渐变紫罗兰高扎侧马尾 + 四角星发卡与 <> 代码发卡",
        shoes: "纯白紫丝带小腿袜 + 藏青色亮面学院乐福鞋",
        makeup: "星光蓝紫细闪眼妆 + 灵动清澈元气笑颜"
      }
    },
    {
      id: "strawberry-lolita",
      title: "银白薄荷 · 螺旋双马尾 Lolita",
      category: "lolita",
      categoryLabel: "银白双马尾 · GPT",
      image: "assets/images/look-lolita.jpg?v=20261211c",
      date: "2026.05",
      location: "华丽螺旋双马尾 · GPT 银白轻灵色系灵感",
      tagTone: "matcha",
      caption: "蓬松优雅的银白螺旋大卷双马尾配薄荷青缎带蝴蝶结，提着纯白多层蕾丝裙摆撑一把白蕾丝洋伞，通透得像云端精灵。",
      ootd: {
        top: "纯白多层蕾丝泡泡袖 OP 洋装 + 薄荷青缎带立领蝴蝶结",
        skirt: "白紫双层蛋糕蕾丝裙摆 + 日常 48cm 轻盈软纱裙撑",
        wig: "月光银白螺旋长卷双马尾 + 珍珠花边 KC 发箍",
        shoes: "白色暗花蕾丝连裤袜 + 银白蝴蝶结玛丽珍鞋",
        makeup: "清冷珠光白开水底妆 + 浅蓝紫晶莹眼妆"
      }
    },
    {
      id: "tokyo-casual",
      title: "暗黑曜石 · 狼尾短发甜酷出街",
      category: "casual",
      categoryLabel: "暗黑短发 · Grok",
      image: "assets/images/look-casual.jpg?v=20261211c",
      date: "2026.06",
      location: "层次狼尾短发 · Grok 黑红银链酷感灵感",
      tagTone: "obsidian",
      caption: "利落飒爽的乌黑银灰挂耳染层次短发！曜石黑短外套半露肩配绯红领结、黑红格裙银链与黑透小腿袜，眨眼比耶甜酷拉满。",
      ootd: {
        top: "曜石黑短款机能拉链外套 + 白蕾丝花边衬衣与绯红领结",
        skirt: "经典黑红格纹高腰百褶短裙 + 金属银裤链",
        wig: "齐颈乌黑狼尾层次短发 + 银灰挂耳挑染",
        shoes: "透肤黑色中筒袜 + 厚底暗黑银扣玛丽珍鞋",
        makeup: "绯红宝石系下至眼妆 + 飒爽微扬立体眉眼"
      }
    },
    {
      id: "peach-hanfu",
      title: "月夜星河 · 双环髻鎏金新中式",
      category: "hanfu",
      categoryLabel: "月夜双髻 · Kimi",
      image: "assets/images/look-hanfu.jpg?v=20261211c",
      date: "2026.04",
      location: "古风双环髻 + 细编发 · Kimi 星月夜空灵感",
      tagTone: "indigo",
      caption: "夜空蓝黑长发盘成对称古风双环髻，点缀弯月珍珠流苏发簪与双缕细麻花辫，舒展星河轻纱广袖摇着团扇，仙气十足。",
      ootd: {
        top: "月夜靛蓝交领鎏金刺绣新中式礼服 + 星辰薄纱飘带广袖",
        skirt: "靛蓝月白双层星图长裙 + 金色弯月流苏腰链",
        wig: "夜空蓝黑古风双环髻 + 双侧细长麻花辫与弯月发簪",
        shoes: "白色蕾丝暗纹袜 + 靛蓝金绣搭扣圆头鞋",
        makeup: "星眸深靛蓝眼尾微晕染 + 清雅月光感提亮"
      }
    },
    {
      id: "weekend-cafe",
      title: "焦糖文学 · 侧麻花辫复古咖啡馆",
      category: "cafe",
      categoryLabel: "焦糖侧辫 · Claude",
      image: "assets/images/look-cafe.jpg?v=20261211c",
      date: "2026.05",
      location: "贝雷帽 + 低侧麻花辫 · Claude 暖橙文学灵感",
      tagTone: "amber",
      caption: "暖橘长发松松编成一条温柔低侧麻花辫，戴上巧克力羊毛贝雷帽，怀抱精装笔记本与冰焦糖拿铁，安静耐看又有书卷气。",
      ootd: {
        top: "象牙白花边褶皱衬衣 + 焦糖砖红缎带结 + 深棕羊毛贝雷帽",
        skirt: "炭黑色金边刺绣高腰背带百褶中长裙",
        wig: "琥珀暖橘色温柔低侧麻花辫 + 丝绒砖红发带",
        shoes: "奶油米白中筒袜 + 复古焦糖棕乐福鞋 + 银黑旁轴相机",
        makeup: "暖琥珀大地色清透眼妆 + 奶茶杏子温柔腮红"
      }
    },
    {
      id: "minimax-idol",
      title: "珊瑚音浪 · 姬发式全模态打歌服",
      category: "minimax",
      categoryLabel: "珊瑚音浪 · MiniMax",
      image: "assets/images/look-minimax.jpg?v=20261211c",
      date: "2026.08",
      location: "一刀切直发姬发式 · MiniMax 语音视频全模态灵感",
      tagTone: "coral",
      caption: "致敬全模态音视频创作！利落一刀切珊瑚橘渐变洋红直发公主切，颈挂潮酷耳机、手持星光麦克风，百褶裙边印满彩色均衡器声波。",
      ootd: {
        top: "纯白珊瑚拼色短款打歌外套 + 潮酷头戴耳机与星光手麦",
        skirt: "白色音浪频谱印花百褶短裙 + 幻彩半透镭射裙边",
        wig: "珊瑚橘渐变洋红直发姬发式（公主切）+ 彩色音符发卡",
        shoes: "不对称音符撞色长筒袜 + 珊瑚白厚底潮流运动鞋",
        makeup: "活力珊瑚西柚元气眼妆 + 舞台细闪高光"
      }
    },
    {
      id: "qwen-violet",
      title: "紫云折扇 · 高盘丸子头东方雅韵",
      category: "qwen",
      categoryLabel: "紫云雅韵 · 千问 Qwen",
      image: "assets/images/look-qwen.jpg?v=20261211c",
      date: "2026.08",
      location: "优雅高盘丸子头 · 通义千问星云紫东方灵感",
      tagTone: "violet",
      caption: "端庄灵动的通义星云紫高盘单丸子头，缀着银珠发簪与飘逸淡紫丝带；身着银线祥云纹轻纱东方礼服、轻执紫云折扇，温润又从容。",
      ootd: {
        top: "星云紫珍珠立领盘扣东方上衣 + 银白祥云纹短袖罩衫",
        skirt: "不对称紫白轻纱祥云纹叠层短裙 + 紫银流苏腰饰",
        wig: "皇家紫罗兰高盘单丸子头 + 珍珠银簪与飘逸紫缎带",
        shoes: "纯白花边蕾丝短袜 + 紫罗兰刺绣圆头玛丽珍鞋",
        makeup: "清雅丁香紫晕染眼妆 + 温柔豆沙粉唇色"
      }
    },
    {
      id: "glm-teal",
      title: "青蓝蓝图 · 眼镜锁骨发科技学院",
      category: "glm",
      categoryLabel: "青蓝知性 · 智谱 GLM",
      image: "assets/images/look-glm.jpg?v=20261211c",
      date: "2026.09",
      location: "外翻锁骨发 + 半框眼镜 · 智谱 GLM / ZCode 灵感",
      tagTone: "teal",
      caption: "清冷知性的湖水青蓝外翻锁骨中短发配细边银框眼镜，一手怀抱透明科技蓝图平板、一手轻推镜框，把硬核理工学姐范拿捏得死死的。",
      ootd: {
        top: "炭灰湖青滚边修身学院西装外套 + 象牙白衬衣与青蓝领带",
        skirt: "炭灰拼湖青风琴百褶学院短裙 + 透明发光蓝图平板",
        wig: "湖水青蓝渐变外翻锁骨中短发 + 银色细边半框眼镜",
        shoes: "纯白竖纹中筒袜 + 青白拼色学院乐福鞋",
        makeup: "清透伪素颜裸妆 + 翡翠青透亮清冷眼眸"
      }
    }
  ],

  beautyNotes: [
    {
      id: "base-makeup",
      tag: "底妆校色",
      title: "清透不假面的日系底妆与局部校色思路",
      summary: "先做好妆前保湿与橘粉色精准校色提亮，再用轻薄粉底少量多次拍开，镜头近看也自然通透。",
      details: [
        "妆前用轻润型水乳打底，重点抚平鼻翼和嘴周起皮，避免卡粉显粗糙。",
        "针对下巴、唇周和眼下的暗沉青灰色调，用极少量橘调或三文鱼色校色遮瑕轻拍中和，再覆盖贴近肤色的粉底。",
        "修容重点放在下颌转折角与鼻头两侧，颧骨高光往面中苹果肌内收，脸型视觉会立刻柔和很多。"
      ]
    },
    {
      id: "wig-care",
      tag: "假发打理",
      title: "告别「头盔感」的假发挑选与二次元渐变发打理",
      summary: "优先选哑光高温丝 + 仿真头皮顶心，佩戴前把发网压平，并用吹风机微调刘海与呆毛弧度。",
      details: [
        "避开高反光廉价亮丝，日常可选低饱和栗棕/奶茶色，拍二次元主题则非常推荐粉蓝渐变、奶白银灰等通透动漫色系。",
        "用宽齿钢梳从发尾分段往上梳，搭配防静电护理喷雾，长卷发也不容易打结毛躁。",
        "耳前留出两缕碎发修饰太阳穴和颧骨，再别上蝴蝶结或小巧金属发卡，自然度和二次元萌感直接拉满。"
      ]
    },
    {
      id: "body-styling",
      tag: "版型穿搭",
      title: "修饰肩宽与身材比例的选裙小公式",
      summary: "选落肩/V领/水手领弱化肩线，用高腰 A 字百褶或轻盈裙撑拉出腰臀曲线。",
      details: [
        "上衣尽量避开生硬垫肩和紧身小圆领；水手领、娃娃领开衫或柔和 V 领能把视觉重心引向锁骨和胸前蝴蝶结。",
        "裙子选择高腰线设计（腰线落在肋骨下方最细处），配 A 字百褶裙或轻盈裙撑，立刻形成自然的二次元灵动比例。",
        "拍照时微微侧身 30°、双肩自然下沉放松、一只脚轻点前方，体态瞬间轻盈修长。"
      ]
    },
    {
      id: "photo-lighting",
      tag: "出片布光",
      title: "自拍与外景怎么用光线拍出清透动漫奶油感",
      summary: "45° 侧顺自然窗光是免费磨皮神器，室内棚拍用大柔光面补光，后期提亮通透感与眼神光。",
      details: [
        "靠窗拍摄时让身体面向窗户 45° 角，白窗纱充当天然柔光箱，皮肤通透感比硬闪光灯好太多。",
        "微单搭配 35mm / 50mm 定焦大光圈，配合桌面小环灯打出清亮眼神光，画面瞬间像精修动漫插画。",
        "调色偏好干净清透的日系粉蓝空气感：高光纯净不发黄、保留柔和冷暖对比，不过度磨皮保留真实细节。"
      ]
    }
  ],

  beautyFavorites: [
    { name: "橘调三文鱼校色盘", category: "底妆核心", note: "中和唇周阴影超自然，薄涂不发灰" },
    { name: "哑光渐变高温丝假发", category: "高频出镜", note: "仿真头皮分缝，粉蓝渐层和日常栗棕都好打理" },
    { name: "细管棕色极细眼线胶笔", category: "眼妆灵魂", note: "画下至和卧蚕阴影比纯黑温柔通透" },
    { name: "奶白色软纱日常裙撑", category: "裙型搭档", note: "撑起女仆装与 Lolita 轮廓又不显臃肿" }
  ],

  devGear: {
    image: "assets/images/desk-setup.jpg",
    imageCaption: "粉白 × 晴空蓝二次元治愈桌搭：写代码、跑 AI、拍穿搭三合一基地",
    intro: "谁说写制造业系统和 AI 应用的工位只能黑漆漆？把粉蓝撞色客制化键盘、小蓝鲸摆件、环灯和微单融进纯白桌面，切场景只要三秒钟。",
    items: [
      {
        category: "输入与外设",
        title: "樱花粉 × 冰蓝客制化 75% 机械键盘",
        spec: "线性轻压力提前触底轴 · 白色卷线航插",
        note: "敲代码清脆软弹，粉蓝撞色正好呼应主角立绘配色，摆在纯白桌垫上百看不厌。"
      },
      {
        category: "影像与补光",
        title: "银色轻便微单 + 50mm 定焦 & 柔光环灯",
        spec: "高显色 Ra97+ 双色温无极调光",
        note: "既能拍高质感人像穿搭，夜间化妆或线上分享 AI 工具时顺手一开就是通透眼神光。"
      },
      {
        category: "AI 编程搭档",
        title: "DeepSeek + Codex + WorkBuddy 实战工作流",
        spec: "从企业知识问答、BOM 处理到自动排产",
        note: "不仅自己高频用来写代码、搭大屏、做知识库溯源，还把这套工具链带进了公司 6 场实操培训。"
      },
      {
        category: "桌面治愈物",
        title: "小蓝鲸摆件、蝴蝶结耳机 & 冰抹茶",
        spec: "二次元桌面陪伴 · 写码续命组合",
        note: "显示器增高架上摆满喜欢的萌物和小手办，戴上粉色蝴蝶结耳机，修 bug 都能修出好心情。"
      }
    ]
  },

  hobbies: [
    {
      id: "anime",
      tag: "ACG · 二次元",
      title: "追番、AI 娘梗图与漫展逛展",
      accent: "pink",
      description: "超爱画风精致的二次元立绘、治愈日常番以及最近爆火的 DeepSeek 鲸鱼娘 / Claude 娘 / GPT 娘同人文化！周末也爱去漫展集邮、交流妆造与角色设定。",
      chips: ["AI 娘同人文化", "日常治愈番", "漫展逛展", "立牌手办收集"]
    },
    {
      id: "photography",
      tag: "Photo · 影像",
      title: "人像摄影与通透日系调色",
      accent: "sky",
      description: "从架三脚架自拍到帮朋友拍外景，享受研究自然光、构图和 Lightroom 粉蓝通透色调的过程，把每套喜欢的穿搭认真存档。",
      chips: ["清透日系色调", "50mm 大光圈", "三脚架自拍术", "眼神光布光"]
    },
    {
      id: "gaming",
      tag: "Game · 放松",
      title: "二游、音游与换装收集",
      accent: "matcha",
      description: "写完复杂 MES 逻辑和接口联调后，最解压的就是打两局音游、在二游里欣赏精美立绘和给角色搭衣服，或者和朋友语音轻松开黑。",
      chips: ["二次元立绘鉴赏", "节奏音游", "暖暖换装审美", "轻松联机"]
    },
    {
      id: "music",
      tag: "BGM · 歌单",
      title: "写代码 & 化妆循环歌单",
      accent: "pink",
      description: "不同状态配不同 BGM：梳理系统架构时听清澈日系电子与 Lo-Fi，换装化妆时切到元气动漫 OP 与甜系女声。",
      playlist: [
        { mode: "写代码专注", track: "Blue Sky Lo-Fi & Anime Piano Beats" },
        { mode: "化妆换装中", track: "Sakura Idol Pop & 甜系 Anime OP" },
        { mode: "深夜修图时", track: "City Pop & 清透晚风轻电子" }
      ]
    },
    {
      id: "cafe",
      tag: "Sweet · 探店",
      title: "甜品雷达与咖啡馆巡礼",
      accent: "sky",
      description: "对草莓奶油短蛋糕、宇治冰抹茶拿铁和采光绝佳的纯白日系甜品店毫无抵抗力，穿小裙子带微单去探店是周末固定仪式感。",
      chips: ["草莓奶油短蛋糕", "冰抹茶拿铁控", "纯白采光窗边位", "贴纸手账"]
    }
  ],

  timeline: [
    {
      period: "起点 · 代码世界",
      type: "dev",
      title: "扎根制造业数字化一线",
      text: "走进产线、品保、采购与仓储，在业务部门和开发之间反复对齐操作步骤、判断条件与边界异常，把复杂现场流程做成顺手的系统。"
    },
    {
      period: "萌芽 · 遇见可爱",
      type: "sweet",
      title: "解锁第一套格裙，开启二次元造型副本",
      text: "抱着好奇试了人生第一套 JK 制服与假发，发现认真研究配色、剪裁与妆容细节的快乐，竟然和打磨好产品一样让人着迷。"
    },
    {
      period: "进阶 · AI 实践",
      type: "dev",
      title: "落地 DeepSeek 知识问答与 6 场 AI 实操培训",
      text: "把 DeepSeek、WorkBuddy 和 Codex 带进真实业务场景：制度表格溯源问答、BOM 处理、大屏开发，并发起自动排产项目辅导 PMC 同事接手。"
    },
    {
      period: "绽放 · 角色换装",
      type: "sweet",
      title: "玩转女仆装、Lolita、新中式与人像摄影",
      text: "从甜系 Lolita 到蓝白深海女仆、温柔新中式国风，越拍越顺手，慢慢攒下属于自己的换装图鉴、布光笔记和甜品探店地图。"
    },
    {
      period: "现在 · 双面自由",
      type: "both",
      title: "写靠谱的系统，也认真经营喜欢的小世界",
      text: "搭建这个个人小站，用自己最喜欢的二次元立绘风展示真实多元的自己——既能搞定产线与 AI 落地，也能自在享受镜头里闪闪发光的另一面。"
    }
  ],

  journalPosts: [
    {
      id: "pleats-and-rollback",
      date: "2026.07.18",
      tag: "双面碎碎念",
      readTime: "3 分钟阅读",
      title: "从写 MES 同步回滚到挑一条不踩雷的百褶裙，其实都在讲究细节",
      excerpt: "很多人好奇，平时写硬核工业系统的程序员，怎么会对裙摆、配色和日系妆造这么上头。对我来说，两者底层是一模一样的审美洁癖：边界清晰、质感在线、经得起近看。",
      paragraphs: [
        "刚跟朋友聊起我平时既要做制造业系统、下班又爱研究二次元穿搭和妆造时，大家第一反应往往是“反差也太大了吧”。但认真想想，这两件事在我这里其实特别自洽。",
        "做 TPM 设备维护项目时，更正一条飞达保养记录，如果换了关联飞达，系统必须判断它是否属于目标飞达的当前保养周期，还要保证同步 MES 失败时能够干净回滚——少核对一步，现场数据就会错乱。",
        "挑裙子和画妆也是一样的逻辑：格裙的褶子够不够锋利、假发顶心是不是自然哑光、橘调校色有没有薄薄拍匀、光线角度是不是顺着下颌线落下来……差一点点，镜子里的整体氛围就会大打折扣。",
        "所以对我而言，写代码不是枯燥的加班工具，换上喜欢的造型也不是一时兴起的标签，它们都是我认真对待生活、追求“刚刚好”的方式。"
      ]
    },
    {
      id: "six-ai-workshops",
      date: "2026.06.25",
      tag: "AI 落地笔记",
      readTime: "4 分钟阅读",
      title: "在制造企业做完 6 场 AI 工具培训后，我最深的三个体会",
      excerpt: "比起讲玄乎的大模型概念，让品保、工程、MIS 和 PMC 同事直接拿着手头真实表格和任务上手实操，才是 AI 真正跑起来的关键。",
      paragraphs: [
        "这半年我一共做了 6 场面向内部的 AI 工具分享，既有全员通用的入门课，也有贴着岗位任务拆解的实战专场。",
        "最让我有成就感的不是 PPT 做得多炫，而是看到不同岗位真的把工具用在了手头工作里：品保和 SMT 同事用 WorkBuddy 提效，工程场拿 WorkBuddy 处理繁琐的 BOM，MIS 开发用 Codex 搭起数据大屏。",
        "自动排产项目也是这样——最开始由我发起并跑通思路，随后一步步辅导交接，现在的后续开发已经主要由 PMC 同事自己用 Codex 接手推进。看到业务同学从“觉得 AI 离自己很远”变成“自己就能动手调排产”，大概是数字化工作里最甜的时刻之一。"
      ]
    },
    {
      id: "first-outing-makeup",
      date: "2026.05.12",
      tag: "变美日记",
      readTime: "3 分钟阅读",
      title: "第一次认真化完出门妆去甜品店，紧张和开心各占一半",
      excerpt: "在家试穿无数次，真正背着小包推开门走进午后阳光里还是心跳加速。但点好草莓蛋糕坐下来那一刻，突然觉得世界好温柔。",
      paragraphs: [
        "在镜子前反复检查了三遍假发边缘和颈部色差，又确认了开衫领口和裙摆长度，终于鼓起勇气选了一个阳光很好的周六下午出门。",
        "其实一路上大家都在忙着享受自己的周末，并没有想象中那么多紧盯的目光。走进提前收藏好的窗边甜品店，点了一块草莓奶油蛋糕和冰抹茶拿铁，顺手把相机摆在桌上。",
        "阳光透过窗纱落在裙摆和蛋糕盒上时，我拍下了这组很喜欢的照片。那一刻突然明白：喜欢可爱的事物、想把自己打扮得漂漂亮亮，本来就是一件大大方方、让人充满能量的事。"
      ]
    }
  ],

  // 严格保留并丰富参考文档《尹成个人网站_建站文档.md》中的全部专业内容
  aboutWork: {
    heading: "硬核反差面 · 制造业数字化与 AI 应用",
    subheading: "切回工作模式回到产线与代码里，我是一个极其较真业务细节、重视真实入口验收的实干派。",
    methodology: "我的工作常在业务部门和开发之间展开。梳理需求时，我会问清操作步骤、判断条件和容易出错的地方。验收时，我会回到员工或管理员实际使用的入口，核对他们能看到什么、下一步能做什么、出了问题到哪里查。"
  },

  projects: [
    {
      slug: "tpm",
      name: "TPM 设备维护",
      category: "设备与 MES 联动",
      badge: "核心逻辑与事务回滚",
      summary: "让飞达保养记录、使用计数和 MES 状态按同一保养周期处理。",
      highlights: ["保养周期判定", "MES 状态同步", "失败自动回滚", "模拟 MES 回归验证"],
      problem: "生产设备使用的飞达需要定期保养。更正一条保养记录时，如果换了关联的飞达，系统还要判断这条记录是否属于目标飞达的当前保养周期。",
      solution: "我参与梳理了保养记录更正与 MES 同步规则。符合当前周期时，系统按规则更新计数并同步 MES。同步失败时，更新会回滚。",
      verification: "相关场景已通过模拟 MES 的本地回归验证，确保异常网络或接口失败下不会产生脏计数与状态漂移。",
      diagramType: "tpm"
    },
    {
      slug: "knowledge-qa",
      name: "企业知识问答",
      category: "AI 检索增强 · DeepSeek",
      badge: "权限检索与表格溯源",
      summary: "从制度和表格里找依据，让员工知道答案来自哪里。",
      highlights: ["按用户权限检索", "DeepSeek 生成答复", "表格行列级溯源", "依据不足主动提示"],
      problem: "员工查制度时，答案常在表格的一行里，或取决于制度版本和适用范围。回答能否回到原文核对，直接影响员工是否能据此办事。",
      solution: "项目按用户权限从制度和表格中检索资料，再由 DeepSeek 根据检索结果生成答复。处理表格问题时，证据可以定位到相应行列。问答也考虑制度更新，并在依据不足时给出提示。",
      verification: "核验了多版本制度切换、权限隔离边界以及表格行列证据定位效果，保证员工能沿着引用直接回查原文。",
      diagramType: "knowledge-qa"
    },
    {
      slug: "procurement",
      name: "采购比价",
      category: "供应链与自动化导出",
      badge: "供应商取价与条款区分",
      summary: "把供应商报价整理进同一张表，让采购看清可用报价和待确认条款。",
      highlights: ["供应商接口取价", "阶梯价 / MOQ / 交期", "固定列待确认标记", "线上比价表核对"],
      problem: "采购询价要同时看型号、数量阶梯价、库存、交期和起订量。价格拿到了，交期或起订量也可能还在确认。",
      solution: "系统通过供应商接口取价，按业务规则筛选并生成比价表。我参与调整 Excel 导出，将条款待确认的参考报价放在固定列，正式推荐依据已确认条款筛选。",
      verification: "随后用线上生成的比价表逐项核对了列位置、正式推荐逻辑和待确认标记，降低采购误用未确认报价的风险。",
      diagramType: "procurement"
    },
    {
      slug: "5s",
      name: "5S 系统交付",
      category: "现场管理 · 双端改版",
      badge: "桌面工作台 + 手机扫码",
      summary: "梳理现场检查、整改待办和手机扫码评价的操作流程。",
      highlights: ["工作台与筛选改版", "待办闭环返回路径", "手机扫码评价", "12 个菜单上线核对"],
      problem: "现场员工会用手机扫码评价，整改人员会从待办进入检查问题。这两种场景都需要容易找到的操作按钮和返回路径。",
      solution: "我参与了工作台、检查整改和移动端页面的改版。常用操作移到对应的筛选栏或页签，从问题详情可以顺畅回到待办。",
      verification: "上线后回到员工和管理员实际入口，逐一核对了 12 个菜单入口与手机扫码评价完整操作流程。",
      diagramType: "5s"
    },
    {
      slug: "academy",
      name: "博拓学院",
      category: "企业培训与权限联动",
      badge: "员工变动自动匹配试卷",
      summary: "将员工范围和开放考试联动，减少手工维护参试名单的工作。",
      highlights: ["公司范围权限默认全员", "支持按需调整范围", "新员工入职自动匹配", "管理端与员工端双验"],
      problem: "公司级考试需要覆盖在职员工，员工入职后也需要看到仍开放的试卷。参试范围和员工变动之间的联动，是这个项目的重点。",
      solution: "具备公司范围权限的管理员新建普通试卷时，参试范围默认设为全体员工，也可以按实际需求调整。新员工入职后，系统会自动匹配符合参试条件的开放试卷。",
      verification: "对管理端的参试范围配置以及员工端的「待参加」考试列表都进行了完整场景验证。",
      diagramType: "academy"
    },
    {
      slug: "satellite-terminals",
      name: "卫星终端",
      category: "物联网接入与联调核查",
      badge: "上报核查与轨迹演示",
      summary: "处理终端接入后的数据核查，并支持车辆归属和轨迹停留查看。",
      highlights: ["终端档案对照", "有效消息核查", "车辆归属与轨迹停留", "独立演示站联调"],
      problem: "项目涉及终端数据接收、车辆归属和轨迹停留。接入新终端时，常见的排查任务是确认接收端掌握了哪些上报记录。",
      solution: "我的工作涉及独立演示站和终端数据核查。排查时，对照终端档案、有效消息和接收服务状态，系统记录目标终端的查询结果及同时间段其他终端的有效上报。",
      verification: "输出清晰对照记录供后续联调核对，显著缩短新终端接入时定位“未上报 / 归属异常 / 服务接收问题”的排查时间。",
      diagramType: "satellite-terminals"
    }
  ],

  aiSharing: {
    headline: "6 场企业 AI 工具分享与实操赋能",
    intro: "我做过 6 场 AI 工具培训，既有面向各部门员工的通用培训，也有结合岗位任务的实操。",
    handoverNote: "自动排产项目由我发起，我也辅导了交接。后续开发主要由 PMC 同事完成。",
    sessions: [
      {
        audience: "全公司各部门",
        tool: "AI 通用提效",
        focus: "建立提示词与工作流思维，打通文档整理、信息提炼与日常办公提效入口。"
      },
      {
        audience: "品保 & SMT 部门",
        tool: "WorkBuddy",
        focus: "结合一线质量记录与 SMT 岗位场景开展实操演练，缩短数据整理耗时。"
      },
      {
        audience: "工程部门专场",
        tool: "WorkBuddy",
        focus: "聚焦工程场真实痛点，使用 WorkBuddy 辅助处理与核对 BOM 数据。"
      },
      {
        audience: "MIS 开发团队",
        tool: "Codex",
        focus: "演示用 Codex 高效构建与迭代业务可视化大屏，加速研发交付周期。"
      },
      {
        audience: "PMC 计划团队",
        tool: "Codex · 项目交接",
        focus: "发起自动排产项目并辅导交接，帮助 PMC 同事用 Codex 自主接手后续开发。"
      }
    ]
  },

  faqs: [
    {
      q: "写代码这么忙，平时怎么兼顾穿搭、妆造和拍照的？",
      a: "工作日专注把制造业系统和 AI 工具落到位，周末就切换成“二次元换装充电模式”！其实只要把常用的妆品、假发和裙子像代码模块化一样收纳好，化全妆出门拍照很快就能搞定，反而是一种超棒的减压方式。"
    },
    {
      q: "怎么看待“理性写代码 × 偏爱二次元穿搭”这种反差？",
      a: "程序员圈不是常说嘛——果断跳过诺神的秃头惩罚，悄悄点亮「图灵的祝福」天赋树！写代码追求严谨可靠，热爱穿搭与二次元追求精致可爱，两者一点也不冲突，甚至因为平时习惯拆解复杂问题，研究起妆容配色和布光构图时也特别得心应手。"
    },
    {
      q: "网站里的立绘和项目案例都是真实的吗？",
      a: "6 个制造业数字化项目与 6 场 AI 培训都是我亲身参与的真实落地经历（界面示例做了脱敏处理）；首版穿搭画廊为了做成类似鲸鱼娘/AI娘的统一二次元角色设定站，先用了定制二次元换装立绘，后续也随时可以把自己的真人写真一键替换进去！"
    },
    {
      q: "可以找你交流穿搭妆造 / 约拍，或者探讨制造业数字化与 AI 落地吗？",
      a: "都非常欢迎！不管是想聊假发打理、JK/Lolita/女仆装选品、人像调色，还是交流 MES/TPM、DeepSeek 企业知识问答、Codex/WorkBuddy 内部推广经验，都可以直接通过下方社媒或邮箱联系我。"
    }
  ],

  socials: [
    {
      id: "xiaohongshu",
      name: "小红书",
      handle: "@尹成 · 穿搭与妆造手账",
      desc: "日常 OOTD、妆造避坑笔记与甜品探店打卡",
      url: "#connect",
      actionLabel: "待绑定主页",
      tag: "OOTD"
    },
    {
      id: "bilibili",
      name: "Bilibili",
      handle: "@尹成 · 二次元与日常",
      desc: "造型 Vlog、二次元漫展记录与 AI 工具实战分享",
      url: "#connect",
      actionLabel: "待绑定主页",
      tag: "Vlog"
    },
    {
      id: "douyin",
      name: "抖音",
      handle: "@尹成 · 双面反差日常",
      desc: "工位写代码到换装出片的反差瞬间",
      url: "#connect",
      actionLabel: "待绑定主页",
      tag: "短片"
    },
    {
      id: "github",
      name: "GitHub",
      handle: "github.com/saidy123",
      desc: "个人站点、效率小工具与 AI 应用实践",
      url: "https://github.com/saidy123",
      actionLabel: "访问主页",
      tag: "Code"
    },
    {
      id: "email",
      name: "公开邮箱",
      handle: "hello@yincheng.me",
      desc: "技术交流、项目合作、约拍或交朋友都欢迎来信（可在 data.js 替换为真实邮箱）",
      copyValue: "hello@yincheng.me",
      actionLabel: "一键复制邮箱",
      tag: "Mail"
    }
  ]
};
