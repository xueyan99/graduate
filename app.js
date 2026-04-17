const STORAGE_KEY = "grad-spirit-quiz:v1";

const $ = (sel) => document.querySelector(sel);

const panels = {
  start: $("#startPanel"),
  quiz: $("#quizPanel"),
  result: $("#resultPanel"),
};

const els = {
  startBtn: $("#startBtn"),
  resumeBtn: $("#resumeBtn"),
  aboutBtn: $("#aboutBtn"),
  aboutDialog: $("#aboutDialog"),
  progressLabel: $("#progressLabel"),
  progressPct: $("#progressPct"),
  progressFill: $("#progressFill"),
  questionKicker: $("#questionKicker"),
  questionTitle: $("#questionTitle"),
  questionBasis: $("#questionBasis"),
  answers: $("#answers"),
  backBtn: $("#backBtn"),
  restartBtn: $("#restartBtn"),
  resultArt: $("#resultArt"),
  resultName: $("#resultName"),
  resultTagline: $("#resultTagline"),
  resultExplain: $("#resultExplain"),
  resultTips: $("#resultTips"),
  resultFineprint: $("#resultFineprint"),
  shareBtn: $("#shareBtn"),
  copyBtn: $("#copyBtn"),
  againBtn: $("#againBtn"),
};

const animals = {
  ant: {
    name: "蚂蚁",
    tagline: "稳定推进、系统化执行，靠持续的小步把论文走到终点。",
    explain: [
      "你更倾向于规划、分解、按节奏推进：把不确定性变成清晰的待办。",
      "在压力下，你会优先选择可控的流程与复盘，而不是“玄学爆发”。",
    ],
    tips: [
      "给每个任务设一个“最小交付物”（例如 200 字/1 张图），避免完美主义拖慢起跑。",
      "为意外预留缓冲：把计划做成可滚动的 2 周迭代，而不是一次性排满。",
    ],
    art: {
      title: "Red ant, macro face shot",
      thumbnail: "https://cdn.shopify.com/s/files/1/0407/1984/3495/files/pencil-sketch-of-an-ant-carrying-food-and-climbing-ai-artwork-520_420x.webp?v=1714127771",
      foreign_landing_url: "https://www.rawpixel.com/image/8752528/red-ant-macro-face-shot",
      creator: "usgsbee",
      creator_url: null,
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("ant", "蚂蚁"),
  },
  owl: {
    name: "猫头鹰",
    tagline: "深度思考、信息密度高，越安静越能写出硬核段落。",
    explain: [
      "你更偏好独立钻研与文献梳理，擅长把混乱的线索整理成结构化论证。",
      "你可能更接近夜型或“安静窗口效率更高”的学习模式。",
    ],
    tips: [
      "用“先粗后细”对抗过度打磨：先写出可运行的论证骨架，再回头精修。",
      "建立睡眠边界：夜间高效不等于无限熬夜，试试固定关机时间。",
    ],
    art: {
      title: "Owl Bird",
      thumbnail: "https://dthezntil550i.cloudfront.net/n6/latest/n61607101058425840001225945/1280_960/e2674f28-3c2f-425b-aad4-3a1f87531782.png",
      foreign_landing_url: "https://stocksnap.io/photo/owl-bird-ROZ6I3LEBW",
      creator: "Leeroy",
      creator_url: "https://www.lifeofpix.com",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("owl", "猫头鹰"),
  },
  otter: {
    name: "水獭",
    tagline: "把科研当成团队运动：一起摸鱼，也一起把项目拽上岸。",
    explain: [
      "你在交流中更容易获得能量与灵感，擅长把复杂问题讲清楚并拉动协作。",
      "你更可能使用社会支持作为重要的压力缓冲。",
    ],
    tips: [
      "把“讨论”变成产出：每次沟通都用 1 段总结/1 张记录图收尾。",
      "为自己留出独处深潜时间：社交增益 + 安静深度，组合拳更强。",
    ],
    art: {
      title: "Sea otter",
      thumbnail: "https://img.mp.sohu.com/q_70,c_zoom,w_640/upload/20170511/8b6e4cc76d624b12b7673b21b139262e_th.jpg",
      foreign_landing_url: "https://www.flickr.com/photos/73080909@N03/8845178867",
      creator: "spongebabyalwaysfull",
      creator_url: "https://www.flickr.com/photos/73080909@N03",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("otter", "水獭"),
  },
  dolphin: {
    name: "海豚",
    tagline: "沟通与同理心拉满：你是组会的翻译器，也是合作的加速器。",
    explain: [
      "你对团队节奏与情绪非常敏感，能把不同角色的需求对齐到一个方案。",
      "你更倾向问题导向应对：通过协调资源与明确下一步来降低焦虑。",
    ],
    tips: [
      "避免“过度背锅”：把责任写进清单，把边界说在前面。",
      "建立可复制的协作模板：固定议程、决策记录、行动项负责人。",
    ],
    art: {
      title: "Dolphins",
      thumbnail: "https://img.freepik.com/premium-vector/dolphin-sketch-hand-drawn-doodle-style-illustration_666729-1746.jpg",
      foreign_landing_url: "https://www.flickr.com/photos/42596236@N07/3952952164",
      creator: "ryn413",
      creator_url: "https://www.flickr.com/photos/42596236@N07",
      license: "by",
      license_version: "2.0",
      license_url: "https://creativecommons.org/licenses/by/2.0/",
    },
    svg: makeAnimalSvg("dolphin", "海豚"),
  },
  fox: {
    name: "狐狸",
    tagline: "灵活、策略与嗅觉：你总能找到更聪明的路径。",
    explain: [
      "你擅长在限制条件里做最优解：选题、资源、合作、展示都讲究策略。",
      "你更容易被目标与反馈驱动，知道什么时候该“冲一波”。",
    ],
    tips: [
      "把策略落到日常：每周一次 30 分钟复盘“本周最关键杠杆”。",
      "别让信息过载：对“有用信息源”设上限，否则会被选择疲劳拖慢。",
    ],
    art: {
      title: "A local Red Fox.",
      thumbnail: "https://imgs.699pic.com/images/601/822/536.jpg!list1x.v2",
      foreign_landing_url: "https://www.flickr.com/photos/44510888@N05/35512854016",
      creator: "Wildlife Terry",
      creator_url: "https://www.flickr.com/photos/44510888@N05",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("fox", "狐狸"),
  },
  octopus: {
    name: "章鱼",
    tagline: "多线程创造力：左手实验右手代码，脑子里还在想新想法。",
    explain: [
      "你对新奇与连接非常敏感，善于跨领域迁移，把 A 的方法用到 B 上。",
      "你可能会同时开很多坑：灵感多，但也更需要管理切换成本。",
    ],
    tips: [
      "用“单线程冲刺”保护产出：一次只推进 1 个主任务到可展示节点。",
      "把灵感落地到收集箱：想到新点子先记录，不立刻切换主线。",
    ],
    art: {
      title: "Octopus tentacles close up",
      thumbnail: "https://thumbs.dreamstime.com/z/none-270027590.jpg",
      foreign_landing_url: "https://www.rawpixel.com/image/6020719/photo-image-public-domain-nature-free",
      creator: null,
      creator_url: null,
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("octopus", "章鱼"),
  },
  honeybadger: {
    name: "蜜獾",
    tagline: "狠劲与韧性：难题不一定能赢，但你一定不先退。",
    explain: [
      "你更偏向高坚持/高投入的推进方式，遇到阻力会选择正面硬刚。",
      "你可能更在意成就与掌控感，压力下更容易进入“加压输出”模式。",
    ],
    tips: [
      "把“硬刚”变聪明：先定义成功指标与止损线，避免无限投入。",
      "给情绪留出口：运动/写作/倾诉任选一个，别把系统压到红线。",
    ],
    art: {
      title: "animals_mammal_honey_badger_003",
      thumbnail: "https://images.freeimages.com/images/premium/previews/4588/45885502-antique-illustration-of-honey-badger-mellivora-capensis.jpg?w=500",
      foreign_landing_url: "https://www.flickr.com/photos/96541566@N06/51746022877",
      creator: "Juhele_CZ",
      creator_url: "https://www.flickr.com/photos/96541566@N06",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("honeybadger", "蜜獾"),
  },
  sloth: {
    name: "树懒",
    tagline: "低耗能高耐久：慢一点，但更稳，不容易被焦虑卷走。",
    explain: [
      "你更倾向先恢复再行动，擅长通过降低噪音来保持长期可持续。",
      "你可能对高强度冲刺不敏感，但在合适窗口能进入深度专注。",
    ],
    tips: [
      "用“启动仪式”减少拖延：固定 5 分钟热身（开文档/列 3 个小点）。",
      "给截止日期上保险：把最终 deadline 拆成 2-3 个更早的自定节点。",
    ],
    art: {
      title: "Vintage sloth, animal illustration vector",
      thumbnail: "https://png.pngtree.com/thumb_back/fh260/background/20230924/pngtree-vector-portrait-illustration-of-a-sloth-in-black-and-white-drawing-image_13934781.jpg",
      foreign_landing_url: "https://www.rawpixel.com/image/6257392/vector-sticker-vintage-public-domain",
      creator: null,
      creator_url: null,
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("sloth", "树懒"),
  },
  cat: {
    name: "黑猫",
    tagline: "边界清晰、行动精准：你不吵，但你一直在推进关键节点。",
    explain: [
      "你更擅长选择性投入：把精力留给真正重要的任务与关系。",
      "你对噪音与无效沟通很敏感，偏好用“标准/模板/边界”换取稳定产出。",
    ],
    tips: [
      "把边界写成规则：例如“开会必须有议程与结论”，否则拒绝或改成异步。",
      "用固定的启动动作降低摩擦：每天同一时间打开同一份主文档。",
    ],
    art: {
      title: "Black cat in the Central Park",
      thumbnail: "https://thumbs.dreamstime.com/b/e-102413868.jpg",
      foreign_landing_url: "https://www.flickr.com/photos/51314820@N00/3539654323",
      creator: "Henrique Vicente",
      creator_url: "https://www.flickr.com/photos/51314820@N00",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("cat", "黑猫"),
  },
  raven: {
    name: "乌鸦",
    tagline: "洞察与整合：你会把碎片线索拼成一张能解释世界的图。",
    explain: [
      "你擅长在文献与数据里嗅到“关键缺口”，把复杂问题抽象成可验证的假设。",
      "你对证据与逻辑的敏感度很高，也因此容易被不确定性拖住步伐。",
    ],
    tips: [
      "为每次阅读设一个输出：1 句结论 + 1 个疑问 + 1 条可复用的表述。",
      "把“还不够确定”拆成下一步实验/检索条件，而不是无限思考。",
    ],
    art: {
      title: "Raven Bird",
      thumbnail: "https://st5.depositphotos.com/46808460/64985/v/450/depositphotos_649858838-stock-illustration-funny-cartoon-raven-line-art.jpg",
      foreign_landing_url: "https://stocksnap.io/photo/raven-bird-FMMKOE7J4Q",
      creator: "Burst",
      creator_url: "https://burst.shopify.com",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("raven", "乌鸦"),
  },
  stag: {
    name: "白鹿",
    tagline: "稳重而高远：你看得远、走得稳，关键时刻能扛住团队的轴心。",
    explain: [
      "你更偏长期主义：愿意用持续的投入换取扎实的积累与更高的上限。",
      "你做决定更谨慎，但一旦选定方向，就能以稳定节奏推进。",
    ],
    tips: [
      "把远目标落到近行动：每周明确一个“可交付”来验证方向。",
      "练习低成本试错：用最小实验/最小分析先验证，再决定是否加码。",
    ],
    art: {
      title: "Stag Deer",
      thumbnail: "https://img.freepik.com/premium-vector/deer-sketch-hand-drawn-engraving-style-vector-illustration_666729-614.jpg",
      foreign_landing_url: "https://stocksnap.io/photo/stag-deer-6CLLXGO5DB",
      creator: "Steve",
      creator_url: "https://instagram.com/cdn_rebel",
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    svg: makeAnimalSvg("stag", "白鹿"),
  },
  phoenix: {
    name: "凤凰",
    tagline: "涅槃式成长：你擅长在崩溃后重构系统，然后更强地回来。",
    explain: [
      "你更可能经历阶段性的低谷与爆发：不是一直稳定，但总能完成关键跃迁。",
      "你对“意义”与“自我叙事”很敏感，能把挫折转化为方法论。",
    ],
    tips: [
      "给自己设“恢复协议”：睡眠、运动、社交支持三者至少保留一项底线。",
      "把复盘写成模板：触发点—反应—成本—替代策略，下次更快翻盘。",
    ],
    art: {
      title: "<div class='fn'> Phoenixes and Paulownia</div>",
      thumbnail: "https://thumbs.dreamstime.com/b/eps-207960658.jpg",
      foreign_landing_url: "https://commons.wikimedia.org/w/index.php?curid=76321643",
      creator: "Tosa Mitsuyoshi",
      creator_url: null,
      license: "cc0",
      license_version: "1.0",
      license_url: "https://creativecommons.org/publicdomain/zero/1.0/deed.en/",
    },
    svg: makeAnimalSvg("phoenix", "凤凰"),
  },
};

const animalOrder = Object.keys(animals);

const questions = [
  {
    title: "遇到一个新课题/新任务，你的第一反应更像哪一种？",
    basis: "依据：大五人格中的尽责性（计划性与自我控制）与学习投入相关。",
    options: [
      { text: "先把目标、里程碑、风险写下来，再开干。", score: { ant: 3, stag: 1, cat: 1 } },
      { text: "先动手做一个最小版本，边做边改。", score: { octopus: 2, honeybadger: 2, phoenix: 1, fox: 1 } },
      { text: "先找人聊聊，确认方向与资源，再动。", score: { otter: 2, dolphin: 2, raven: 1, fox: 1 } },
      { text: "先放一放，等到“不做不行”再爆发。", score: { sloth: 2, owl: 1, phoenix: 1, cat: 1 } },
    ],
  },
  {
    title: "你最容易进入高效率状态的时间段是？",
    basis: "依据：昼夜节律（晨型/夜型）会影响认知表现与学习窗口。",
    options: [
      { text: "清晨到上午：脑子最清楚。", score: { ant: 2, stag: 1, dolphin: 1 } },
      { text: "晚上到深夜：越安静越能写。", score: { owl: 3, raven: 1, cat: 1 } },
      { text: "下午或傍晚：状态慢慢爬升。", score: { sloth: 2, otter: 1, cat: 1 } },
      { text: "看情况：被截止/灵感推着走。", score: { fox: 2, octopus: 2, phoenix: 1, honeybadger: 1 } },
    ],
  },
  {
    title: "卡住的时候，你更可能采取哪种策略？",
    basis: "依据：问题导向/情绪导向应对与压力管理方式相关。",
    options: [
      { text: "补文献、做笔记、把问题拆小。", score: { owl: 2, ant: 2, raven: 2 } },
      { text: "拉人讨论，快速获得反馈与视角。", score: { dolphin: 2, otter: 2, stag: 1 } },
      { text: "先离开一会儿，让大脑缓冲再回来。", score: { sloth: 2, octopus: 1, cat: 1 } },
      { text: "硬刚：先做 3 小时再说，管它对不对。", score: { honeybadger: 3, phoenix: 1, fox: 1 } },
    ],
  },
  {
    title: "论文写作/报告准备时，你最像哪一种？",
    basis: "依据：完美主义的适应/非适应维度会影响启动与修改行为。",
    options: [
      { text: "一句一句抠，写得慢但很精。", score: { owl: 2, ant: 1, raven: 1, honeybadger: 1 } },
      { text: "先写一个“很烂的初稿”，再逐步变好。", score: { octopus: 2, fox: 1, phoenix: 1, dolphin: 1 } },
      { text: "先列结构与小标题，再按块填充。", score: { ant: 3, stag: 1, cat: 1 } },
      { text: "能不写就不写；真写就靠 DDL 爆发。", score: { sloth: 2, phoenix: 1, honeybadger: 1, fox: 1 } },
    ],
  },
  {
    title: "你对组会/合作项目的态度更接近？",
    basis: "依据：外向性与合作偏好、社会支持获取方式有关。",
    options: [
      { text: "我喜欢当组织者：排进度、对齐目标。", score: { dolphin: 3, ant: 1, stag: 1 } },
      { text: "我更享受独立推进：少开会，多输出。", score: { owl: 2, cat: 2, raven: 1 } },
      { text: "我喜欢边玩边做：讨论氛围越好越高效。", score: { otter: 3, dolphin: 1 } },
      { text: "我擅长跨组牵线：找资源、找机会、找路子。", score: { fox: 3, raven: 1, phoenix: 1, octopus: 1 } },
    ],
  },
  {
    title: "是什么最能让你坚持把一个长期项目做完？",
    basis: "依据：自我决定理论（内在动机/外在动机）与坚持度相关。",
    options: [
      { text: "意义感：这件事对我重要。", score: { ant: 2, stag: 2, dolphin: 1 } },
      { text: "好奇心：我真的想搞明白。", score: { owl: 2, octopus: 2, raven: 1 } },
      { text: "成就与对抗：我要赢/我要证明。", score: { honeybadger: 2, fox: 2, phoenix: 1 } },
      { text: "紧迫感：DDL 是我最好的导师。", score: { fox: 2, sloth: 1, phoenix: 1, cat: 1 } },
    ],
  },
  {
    title: "你的桌面/文件夹更像哪一种生态？",
    basis: "依据：环境组织度与尽责性、认知负荷管理有关。",
    options: [
      { text: "井井有条：命名规范，版本清晰。", score: { ant: 3, owl: 1, stag: 1 } },
      { text: "创意混沌：看似乱，但我知道在哪。", score: { octopus: 3, fox: 1, phoenix: 1 } },
      { text: "轻量极简：能少就少，保持低负担。", score: { sloth: 3, cat: 2 } },
      { text: "堆叠战术：先堆起来，关键时刻再整理。", score: { honeybadger: 2, fox: 1, raven: 1, dolphin: 1 } },
    ],
  },
  {
    title: "当压力拉满，你更可能出现的“研究生应激反应”是？",
    basis: "依据：情绪调节与压力应对会影响耗竭与恢复速度。",
    options: [
      { text: "立刻把问题写成清单，安排下一步。", score: { ant: 2, dolphin: 2, stag: 1 } },
      { text: "找人吐槽/抱团取暖，边说边回血。", score: { otter: 2, dolphin: 1, sloth: 1, cat: 1 } },
      { text: "冷处理：先睡一觉/放空，再回来。", score: { sloth: 2, owl: 1, cat: 1, phoenix: 1 } },
      { text: "战斗模式：我今天一定要把它干出来。", score: { honeybadger: 2, fox: 1, phoenix: 2 } },
    ],
  },
];

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function showPanel(name) {
  for (const [k, el] of Object.entries(panels)) {
    el.hidden = k !== name;
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return parsed;
  } catch {
    return null;
  }
}

function clearState() {
  localStorage.removeItem(STORAGE_KEY);
}

function scoreAnswers(answerIndexes) {
  const scores = Object.fromEntries(animalOrder.map((id) => [id, 0]));

  for (let i = 0; i < questions.length; i += 1) {
    const pick = answerIndexes[i];
    if (typeof pick !== "number") continue;
    const opt = questions[i].options[pick];
    if (!opt) continue;
    for (const [id, pts] of Object.entries(opt.score)) {
      scores[id] += pts;
    }
  }

  const pairs = Object.entries(scores).sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return animalOrder.indexOf(a[0]) - animalOrder.indexOf(b[0]);
  });

  const top = pairs[0];
  const second = pairs[1];
  return { scores, topId: top[0], topScore: top[1], secondId: second[0], secondScore: second[1] };
}

function formatPct(n) {
  return `${Math.round(n)}%`;
}

function updateProgress(index) {
  const total = questions.length;
  const cur = clamp(index + 1, 1, total);
  const pct = (cur / total) * 100;
  els.progressLabel.textContent = `第 ${cur} 题 / ${total} 题`;
  els.progressPct.textContent = formatPct(pct);
  els.progressFill.style.width = `${pct}%`;
  els.progressFill.parentElement?.setAttribute("aria-valuenow", String(Math.round(pct)));
}

function renderQuestion(index, state) {
  const q = questions[index];
  if (!q) return;

  els.questionKicker.textContent = `问题 ${index + 1}`;
  els.questionTitle.textContent = q.title;
  els.questionBasis.textContent = q.basis;
  els.answers.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "answer-button";
    btn.innerHTML = `
      <div class="answer-button__badge">${String.fromCharCode(65 + i)}</div>
      <div class="answer-button__text">${escapeHtml(opt.text)}</div>
    `;
    btn.addEventListener("click", () => {
      state.answers[index] = i;
      state.index = index + 1;
      saveState(state);
      if (state.index >= questions.length) {
        finishQuiz(state);
      } else {
        updateProgress(state.index);
        renderQuestion(state.index, state);
      }
    });
    els.answers.appendChild(btn);
  });

  els.backBtn.disabled = index === 0;
}

function finishQuiz(state) {
  const { topId, topScore, secondId, secondScore, scores } = scoreAnswers(state.answers);
  const result = { topId, topScore, secondId, secondScore, scores, answeredAt: Date.now() };
  const finalState = { ...state, result };
  saveState(finalState);
  setResultHash(topId);
  renderResult(finalState);
  showPanel("result");
}

function renderResult(state) {
  const id = state?.result?.topId;
  const top = animals[id];
  if (!top) return;

  els.resultArt.innerHTML = makeAnimalSvg(id, top.name, top.art?.thumbnail ?? null);
  els.resultName.textContent = top.name;
  els.resultTagline.textContent = top.tagline;

  const explain = [
    ...top.explain.map((t) => `<p>${escapeHtml(t)}</p>`),
    state?.result?.secondId
      ? `<div class="panel__fineprint">备选精神体：${escapeHtml(
          animals[state.result.secondId]?.name ?? ""
        )}（你的得分与第一名接近时常见）</div>`
      : "",
  ].join("");

  els.resultExplain.innerHTML = explain;

  els.resultTips.innerHTML = `
    <div style="font-weight:800; letter-spacing:0.2px; margin-bottom:6px;">给你的研究生小建议</div>
    <ul style="margin:0; padding-left:18px; display:grid; gap:6px;">
      ${top.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
    </ul>
  `;

  const credit = top.art ? makeArtCredit(top.art) : "";
  els.resultFineprint.innerHTML = [
    `<div>提示：分享链接只包含精神体代号，不包含你的具体作答。</div>`,
    credit ? `<div class="result__credit">${credit}</div>` : "",
  ].join("");
}

function resetToStart() {
  clearState();
  clearResultHash();
  els.resumeBtn.hidden = true;
  showPanel("start");
}

function startNewQuiz() {
  const state = { index: 0, answers: Array(questions.length).fill(null), result: null };
  saveState(state);
  updateProgress(0);
  renderQuestion(0, state);
  showPanel("quiz");
}

function resumeQuiz(saved) {
  const idx = clamp(saved.index ?? 0, 0, questions.length);
  const state = {
    index: idx,
    answers: Array.isArray(saved.answers) ? saved.answers.slice(0, questions.length) : Array(questions.length).fill(null),
    result: saved.result ?? null,
  };

  if (state.result?.topId) {
    setResultHash(state.result.topId);
    renderResult(state);
    showPanel("result");
    return;
  }

  updateProgress(state.index);
  renderQuestion(state.index, state);
  showPanel("quiz");
}

function getResultIdFromHash() {
  const raw = String(location.hash || "").replace(/^#/, "");
  const m = raw.match(/(?:^|&)r=([a-z0-9_-]+)/i);
  if (!m) return null;
  const id = decodeURIComponent(m[1]);
  return animals[id] ? id : null;
}

function setResultHash(id) {
  const next = `#r=${encodeURIComponent(id)}`;
  if (location.hash !== next) history.replaceState(null, "", next);
}

function clearResultHash() {
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripTags(s) {
  return String(s).replace(/<[^>]*>/g, "");
}

function formatLicense(art) {
  if (!art?.license) return "";
  if (art.license === "cc0") return "CC0 1.0";
  if (art.license === "pdm") return "Public Domain Mark";
  if (art.license === "by") return `CC BY ${art.license_version || ""}`.trim();
  if (art.license === "by-sa") return `CC BY-SA ${art.license_version || ""}`.trim();
  return `${art.license}${art.license_version ? ` ${art.license_version}` : ""}`.trim();
}

function safeHost(url) {
  try {
    return new URL(String(url)).hostname;
  } catch {
    return "";
  }
}

function isTrustedImageHost(hostname) {
  const allow = new Set([
    "api.openverse.org",
    "live.staticflickr.com",
    "upload.wikimedia.org",
    "cdn.stocksnap.io",
    "images.rawpixel.com",
    "cdn.shopify.com",
    "dthezntil550i.cloudfront.net",
  ]);
  return allow.has(hostname);
}

function shouldSuppressCredit(art) {
  if (!art) return true;
  if (art.userProvided === true) return true;
  const imageHost = safeHost(art.thumbnail);
  if (!imageHost) return true;
  if (!isTrustedImageHost(imageHost)) return true;
  return false;
}

function makeArtCredit(art) {
  if (shouldSuppressCredit(art)) {
    const img = art?.thumbnail ? `<a href="${escapeHtml(art.thumbnail)}" target="_blank" rel="noreferrer">打开图片</a>` : "";
    return ["<span>图片：</span>", img ? img : "<span>用户提供（请确认授权）</span>"].filter(Boolean).join("");
  }

  const title = stripTags(art.title || "图片");
  const licenseLabel = formatLicense(art);
  const titleLink = art.foreign_landing_url
    ? `<a href="${escapeHtml(art.foreign_landing_url)}" target="_blank" rel="noreferrer">${escapeHtml(title)}</a>`
    : escapeHtml(title);
  const creatorLink = art.creator
    ? art.creator_url
      ? `<a href="${escapeHtml(art.creator_url)}" target="_blank" rel="noreferrer">${escapeHtml(art.creator)}</a>`
      : escapeHtml(art.creator)
    : "";
  const licenseLink = art.license_url
    ? `<a href="${escapeHtml(art.license_url)}" target="_blank" rel="noreferrer">${escapeHtml(licenseLabel)}</a>`
    : escapeHtml(licenseLabel);

  const parts = [
    `<span>图片来源：</span>`,
    titleLink,
    creatorLink ? `<span> · 作者：${creatorLink}</span>` : "",
    licenseLabel ? `<span> · 许可：${licenseLink}</span>` : "",
  ].filter(Boolean);

  return parts.join("");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function makeSharePayload() {
  const url = location.href;
  const title = "研究生精神体测试";
  const text = "我测出了我的研究生精神体，你也来试试！";
  return { title, text, url };
}

function setupDialog() {
  const dialog = els.aboutDialog;
  if (!dialog) return;

  els.aboutBtn.addEventListener("click", () => {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else alert("本测验使用大五人格、时间观/拖延、应对方式、昼夜节律、完美主义等构念进行娱乐化映射。");
  });
}

function setupButtons() {
  els.startBtn.addEventListener("click", () => startNewQuiz());
  els.resumeBtn.addEventListener("click", () => {
    const saved = loadState();
    if (saved) resumeQuiz(saved);
    else startNewQuiz();
  });

  els.backBtn.addEventListener("click", () => {
    const saved = loadState();
    if (!saved) return;
    const nextIndex = clamp((saved.index ?? 0) - 1, 0, questions.length - 1);
    const state = { ...saved, index: nextIndex };
    saveState(state);
    updateProgress(state.index);
    renderQuestion(state.index, state);
  });

  els.restartBtn.addEventListener("click", () => startNewQuiz());
  els.againBtn.addEventListener("click", () => startNewQuiz());

  els.copyBtn.addEventListener("click", async () => {
    const ok = await copyText(location.href);
    els.copyBtn.textContent = ok ? "已复制" : "复制失败";
    setTimeout(() => (els.copyBtn.textContent = "复制链接"), 1200);
  });

  els.shareBtn.addEventListener("click", async () => {
    const payload = makeSharePayload();
    if (navigator.share) {
      try {
        await navigator.share(payload);
        return;
      } catch {}
    }
    const ok = await copyText(payload.url);
    els.shareBtn.textContent = ok ? "链接已复制" : "分享失败";
    setTimeout(() => (els.shareBtn.textContent = "分享结果"), 1200);
  });
}

function boot() {
  setupDialog();
  setupButtons();

  const idFromHash = getResultIdFromHash();
  if (idFromHash) {
    const state = { index: questions.length, answers: [], result: { topId: idFromHash }, scores: {} };
    renderResult(state);
    showPanel("result");
    els.resumeBtn.hidden = true;
    return;
  }

  const saved = loadState();
  if (saved?.result?.topId) {
    renderResult(saved);
    showPanel("result");
    els.resumeBtn.hidden = false;
    return;
  }

  if (saved && Array.isArray(saved.answers) && (saved.index ?? 0) > 0) {
    els.resumeBtn.hidden = false;
  } else {
    els.resumeBtn.hidden = true;
  }

  showPanel("start");
}

function makeAnimalSvg(kind, name) {
  const frames = {
    ant: { a: "#f5d77b", b: "#22c55e", n: "I" },
    owl: { a: "#a78bfa", b: "#60a5fa", n: "II" },
    otter: { a: "#34d399", b: "#f5d77b", n: "III" },
    dolphin: { a: "#38bdf8", b: "#22c55e", n: "IV" },
    fox: { a: "#fb7185", b: "#f59e0b", n: "V" },
    octopus: { a: "#a78bfa", b: "#38bdf8", n: "VI" },
    honeybadger: { a: "#f43f5e", b: "#f5d77b", n: "VII" },
    sloth: { a: "#94a3b8", b: "#22c55e", n: "VIII" },
    cat: { a: "#f5d77b", b: "#7c3aed", n: "IX" },
    raven: { a: "#60a5fa", b: "#f5d77b", n: "X" },
    stag: { a: "#22c55e", b: "#f5d77b", n: "XI" },
    phoenix: { a: "#f59e0b", b: "#fb7185", n: "XII" },
  };

  const c = frames[kind] ?? { a: "#f5d77b", b: "#7c3aed", n: "0" };
  const uid = `t_${kind}_${Math.random().toString(16).slice(2)}`;

  const ink = "rgba(245,215,123,0.92)";
  const inkSoft = "rgba(245,215,123,0.55)";
  const dark = "rgba(7, 11, 24, 0.98)";
  const title = name || "精神体";

  const stars = Array.from({ length: 18 }).map((_, i) => {
    const x = 88 + ((i * 47) % 440);
    const y = 120 + ((i * 73) % 520);
    const r = (i % 3) + 1.2;
    const o = 0.25 + ((i % 5) * 0.12);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="rgba(255,255,255,${o})" />`;
  });

  const photoUrl = arguments.length >= 3 ? arguments[2] : null;
  const photoR = 150;
  const photoSize = 320;
  const photoX = 310 - photoSize / 2;
  const photoY = 468 - photoSize / 2;

  const photoLayer = `
    <clipPath id="${uid}_photoClip">
      <circle cx="310" cy="468" r="${photoR}" />
    </clipPath>
    <radialGradient id="${uid}_photoShade" cx="50%" cy="45%" r="72%">
      <stop offset="0" stop-color="rgba(0,0,0,0)" />
      <stop offset="1" stop-color="rgba(0,0,0,0.55)" />
    </radialGradient>
    <radialGradient id="${uid}_shine2" cx="35%" cy="25%" r="70%">
      <stop offset="0" stop-color="white" stop-opacity="0.35" />
      <stop offset="1" stop-color="white" stop-opacity="0" />
    </radialGradient>
  `;

  const photoInCard = photoUrl
    ? `
        <g clip-path="url(#${uid}_photoClip)">
          <image href="${escapeHtml(photoUrl)}" x="${photoX}" y="${photoY}" width="${photoSize}" height="${photoSize}" preserveAspectRatio="xMidYMid slice" opacity="0.98" />
        </g>
        <circle cx="310" cy="468" r="${photoR}" fill="url(#${uid}_photoShade)" opacity="0.55" />
        <circle cx="310" cy="468" r="${photoR}" fill="url(#${uid}_shine2)" opacity="0.55" />
      `
    : `
        <circle cx="310" cy="468" r="${photoR}" fill="rgba(255,255,255,0.02)" stroke="rgba(245,215,123,0.12)" stroke-width="2" />
        <circle cx="310" cy="468" r="${photoR}" fill="url(#${uid}_shine2)" opacity="0.35" />
      `;

  return `
    <svg viewBox="0 0 620 900" role="img" aria-label="${escapeHtml(title)} 塔罗牌">
      <defs>
        <linearGradient id="${uid}_bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${c.a}" stop-opacity="0.16" />
          <stop offset="0.55" stop-color="${c.b}" stop-opacity="0.10" />
          <stop offset="1" stop-color="white" stop-opacity="0.05" />
        </linearGradient>
        <linearGradient id="${uid}_edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${ink}" stop-opacity="0.70" />
          <stop offset="1" stop-color="${ink}" stop-opacity="0.25" />
        </linearGradient>
        <radialGradient id="${uid}_glow" cx="50%" cy="44%" r="58%">
          <stop offset="0" stop-color="${c.a}" stop-opacity="0.20" />
          <stop offset="1" stop-color="${c.b}" stop-opacity="0" />
        </radialGradient>
        <filter id="${uid}_shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="22" stdDeviation="18" flood-color="#000" flood-opacity="0.45" />
        </filter>
        ${photoLayer}
      </defs>

      <g filter="url(#${uid}_shadow)">
        <rect x="60" y="40" width="500" height="820" rx="40" fill="${dark}" />
        <rect x="60" y="40" width="500" height="820" rx="40" fill="url(#${uid}_bg)" />
        <rect x="76" y="58" width="468" height="784" rx="32" fill="rgba(255,255,255,0.02)" stroke="rgba(245,215,123,0.18)" stroke-width="2" />
        <rect x="92" y="76" width="436" height="748" rx="26" fill="rgba(0,0,0,0.14)" stroke="url(#${uid}_edge)" stroke-width="3" />

        <g>
          <path d="M112 108 H156" stroke="${inkSoft}" stroke-width="4" stroke-linecap="round" />
          <path d="M464 108 H508" stroke="${inkSoft}" stroke-width="4" stroke-linecap="round" />
          <path d="M112 792 H156" stroke="${inkSoft}" stroke-width="4" stroke-linecap="round" />
          <path d="M464 792 H508" stroke="${inkSoft}" stroke-width="4" stroke-linecap="round" />
        </g>

        <g>
          ${stars.join("")}
          <circle cx="478" cy="210" r="46" fill="rgba(245,215,123,0.06)" stroke="rgba(245,215,123,0.16)" stroke-width="2" />
          <path d="M468 210 a18 18 0 1 0 0.1 0" fill="none" stroke="${ink}" stroke-width="6" stroke-linecap="round" opacity="0.7" />
          <circle cx="170" cy="220" r="58" fill="url(#${uid}_glow)" />
        </g>

        <g>
          <text x="310" y="128" fill="${ink}" font-size="24" text-anchor="middle" font-weight="700" letter-spacing="6">${c.n}</text>
          <path d="M180 150 H440" stroke="rgba(245,215,123,0.18)" stroke-width="2" />
          <text x="310" y="182" fill="rgba(245,215,123,0.82)" font-size="28" text-anchor="middle" font-weight="800" letter-spacing="3">${escapeHtml(
            title
          )}</text>
        </g>

        <g>
          <circle cx="310" cy="468" r="210" fill="rgba(245,215,123,0.04)" stroke="rgba(245,215,123,0.16)" stroke-width="2" />
          <circle cx="310" cy="468" r="165" fill="rgba(124,58,237,0.10)" stroke="rgba(245,215,123,0.12)" stroke-width="2" />
          <path d="M310 258 V678" stroke="rgba(245,215,123,0.08)" stroke-width="2" />
          <path d="M100 468 H520" stroke="rgba(245,215,123,0.08)" stroke-width="2" />
        </g>

        <g>
          ${photoInCard}
        </g>

        <g>
          <path d="M180 744 H440" stroke="rgba(245,215,123,0.16)" stroke-width="2" />
          <text x="310" y="782" fill="rgba(255,255,255,0.74)" font-size="14" text-anchor="middle" font-weight="700" letter-spacing="2">GRADUATE SPIRIT</text>
        </g>
      </g>
    </svg>
  `;
}

boot();
