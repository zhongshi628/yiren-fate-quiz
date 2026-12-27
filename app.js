(() => {
  'use strict';

  // 五维属性顺序：[进攻压制, 机动拉扯, 防反预判, 控场消耗, 心理博弈]
  const DIM_LABELS = ['进攻压制', '机动拉扯', '防反预判', '控场消耗', '心理博弈'];

  const CHARACTERS = [
    {
      id: 'fengbaobao',
      name: '冯宝宝',
      sigil: '宝',
      title: '阿威十八式 · 埋人战神',
      archetype: '全能压制型',
      color: '#34d399',
      soft: 'rgba(52, 211, 153, 0.22)',
      tags: ['新手之友', '高爆发追击', '残局一穿三'],
      position: '压轴 / 先锋',
      team: '王也（先锋消耗） + 张楚岚（中坚游走）',
      quote: '你不喜欢拖泥带水，逮住破绽就要一鼓作气把对面按在墙角打满整套！冯宝宝干脆利落的节奏最合你胃口。',
      profile: [96, 80, 62, 55, 68],
      tips: [
        '普攻穿梭刺击节奏极快，记得把上撩追击和炁刃击飞打满再收招。',
        '压轴登场残局收割能力极强，手头至少留 2 格体力随时防对手反扑。',
        '面对龟缩防御的对手直接近身普攻破防，别拿平招白白撞防。',
      ],
    },
    {
      id: 'zhangchulan',
      name: '张楚岚',
      sigil: '雷',
      title: '不摇碧莲 · 阳雷游侠',
      archetype: '极速游走型',
      color: '#fbbf24',
      soft: 'rgba(251, 191, 36, 0.22)',
      tags: ['迅雷垫步', '高机动拉扯', '心理老六'],
      position: '先锋 / 中坚',
      team: '冯宝宝（压轴收割） + 诸葛青（中坚稳场）',
      quote: '你打架脑子活、身法飘，最擅长把对面耍得团团转再抓后摇一套阳五雷带走，天生就是张楚岚路数！',
      profile: [78, 96, 68, 65, 92],
      tips: [
        '开阳雷经脉垫步极快且有体力下限保底，靠高频走位骗出对面关键技能再突进。',
        '多用浮空连段消耗对手血量，绝技「小白长虫」留到对面交完强制脱出再放。',
        '切忌和莽夫站桩硬拼，打完一套立刻拉扯重塑节奏。',
      ],
    },
    {
      id: 'wangye',
      name: '王也',
      sigil: '道',
      title: '风后奇门 · 踏青道长',
      archetype: '太极控场型',
      color: '#38bdf8',
      soft: 'rgba(56, 189, 248, 0.22)',
      tags: ['太极云手', '空间控场', '稳健首发'],
      position: '先锋（首发消耗神选）',
      team: '诸葛青（双奇门中坚） + 冯宝宝（压轴收割）',
      quote: '你心态超稳、极有大局观，懂得“以柔克刚”打乱对手节奏，首发派王也上场就能把对面耗到心态崩盘。',
      profile: [58, 82, 86, 95, 84],
      tips: [
        '首发目标不是硬拼一穿三，而是稳稳压低敌方一号位血线并消耗其体力与闪避。',
        '善用太极云手与空间限制逼迫走位，诱骗对面交出红光险招后极限闪避反打。',
        '时刻捏稳 2 格以上体力，保持不贪刀的松弛感就是王也最强形态。',
      ],
    },
    {
      id: 'zhugeqing',
      name: '诸葛青',
      sigil: '奇',
      title: '武侯奇门 · 算无遗策',
      archetype: '防反读招型',
      color: '#60a5fa',
      soft: 'rgba(96, 165, 250, 0.22)',
      tags: ['极致防反', '阵法灼烧', '高容错中坚'],
      position: '中坚（承上启下最稳）',
      team: '王也（先锋压血） + 夏禾（压轴压制）',
      quote: '你天生擅长观察对手习惯、算计出招破绽！对手越急着莽你，越容易一头撞进你算好的防反陷阱。',
      profile: [64, 62, 98, 88, 82],
      tips: [
        '防住普攻后精准接普攻可打强力防反，时机稍差也会自动触发化解推开，容错极高。',
        '善用巽字风场把爱拉扯的对手拉回身前，绝技铺奇门阵持续压制走位。',
        '切忌一直死按防御，盯紧对手红光险招与贴身破防投技。',
      ],
    },
    {
      id: 'xiahe',
      name: '夏禾',
      sigil: '魅',
      title: '刮骨刀 · 魅影主宰',
      archetype: '魅影压制型',
      color: '#f472b6',
      soft: 'rgba(244, 114, 182, 0.22)',
      tags: ['魅影位移', '大范围压制', '抓择高手'],
      position: '中坚 / 压轴',
      team: '张楚岚（先锋拉扯） + 冯宝宝（双核爆发）',
      quote: '你追求华丽又有侵略性的打法，喜欢用位移和心理抓择让对手猜不透下一步，夏禾的压迫感简直为你量身定做！',
      profile: [88, 90, 60, 72, 94],
      tips: [
        '利用大范围起手与位移在中距离打压制，混合红光抓投与蓝光快攻让对手难防。',
        '逼出对手强制脱出后立刻抢攻压起身，掌握主动权就能滚雪球带走。',
        '注意保留应急位移和 2 格体力，别盲目空交技能露出大后摇。',
      ],
    },
    {
      id: 'zhanglingyu',
      name: '张灵玉',
      sigil: '阴',
      title: '北境苍潭 · 阴雷真人',
      archetype: '中远消耗型',
      color: '#a78bfa',
      soft: 'rgba(167, 139, 250, 0.22)',
      tags: ['阴五雷控场', '中远压迫', '严谨稳健'],
      position: '先锋 / 中坚',
      team: '王也（双消耗控场） + 冯宝宝（近身收割）',
      quote: '你打法干净克制、距离感极好，不喜欢无脑贴脸换血，用阴五雷稳稳掌控中远距离才是你的主场。',
      profile: [72, 74, 80, 96, 70],
      tips: [
        '用中远距离阴雷持续消耗血线，逼迫对手急躁突进而暴露破绽。',
        '对手贴身交蓝光平招时冷静防御化解，反手拉开安全身位继续掌控节奏。',
        '绝技留到对手交完脱出后用于高伤斩杀，切忌开局随意空放。',
      ],
    },
    {
      id: 'zhugemeng',
      name: '诸葛萌',
      sigil: '焰',
      title: '烈焰小魔女 · 压起身狂魔',
      archetype: '狂暴快攻型',
      color: '#fb7185',
      soft: 'rgba(251, 113, 133, 0.24)',
      tags: ['火流星压制', '极致进攻', '爽快连段'],
      position: '先锋 / 中坚',
      team: '冯宝宝（极速莽穿） + 诸葛青（中坚兜底）',
      quote: '进攻就是最好的防守！你讨厌磨磨唧唧的拉扯，就喜欢一顿狂风暴雨把对手压到起不来身。',
      profile: [98, 76, 52, 74, 66],
      tips: [
        '拿到先手就用火流星持续压起身，别给对手喘息和回复体力的机会。',
        '猛攻时留意对手的红光险招与满炁绝技反打，别把 5 格体力全挥空。',
        '适合配合身外身打连招补伤害或强行霸体抢回进攻权。',
      ],
    },
    {
      id: 'xuefan',
      name: '薛幡',
      sigil: '幡',
      title: '哭坟人 · 鬼火折磨王',
      archetype: '奇兵折磨型',
      color: '#2dd4bf',
      soft: 'rgba(45, 212, 191, 0.22)',
      tags: ['鬼火消耗', '信息差绝活', '专治莽夫'],
      position: '先锋（心态破坏者）',
      team: '王也（双折磨拉扯） + 冯宝宝（残局收割）',
      quote: '你不走寻常路，最爱用冷门绝活和奇招把对手折磨到怀疑人生！拿薛幡打排位绝对能让对面头皮发麻。',
      profile: [66, 78, 74, 92, 96],
      tips: [
        '善用尸气和鬼火打持续恶心消耗，逼对手在追击和躲弹幕之间频频失误。',
        '避免和纯近战爆发角色硬拼贴脸普攻，多打距离拉扯与技能信息差。',
        '配合 3V3 先锋出战极易打乱对方王牌心态，为后排收割铺路。',
      ],
    },
  ];

  // 7 道实战情景题，每项 weights 对应 [进攻压制, 机动拉扯, 防反预判, 控场消耗, 心理博弈]
  const QUESTIONS = [
    {
      scene: '开局博弈',
      title: '3V3 倒计时刚结束，对手站在中场试探，你的第一反应是？',
      sub: '凭你平时打格斗/竞技游戏最顺手的第一步来选',
      options: [
        { main: '直接冲脸抢先手！打他个措手不及', desc: '先手就是王道，压制到死最爽', w: [3, 1, 0, 0, 1] },
        { main: '先垫步晃两下，看他先交什么技能', desc: '敌不动我不动，专抓对手后摇', w: [0, 3, 1, 1, 2] },
        { main: '原地稳住架势，等他莽过来直接防反', desc: '以静制动，我就喜欢教莽夫做人', w: [0, 0, 3, 2, 1] },
        { main: '远远丢技能磨血，逼他自己着急冲过来', desc: '先占领地盘，远程消耗拿主动权', w: [0, 1, 1, 3, 2] },
      ],
    },
    {
      scene: '红蓝光反应',
      title: '对手突然周身闪光出招，你在实战中最容易怎么处理？',
      sub: '诚实面对你的真实手速与习惯',
      options: [
        { main: '看到红光就想拼手速「极限闪避」秀他', desc: '追求极限操作和返体力的爽感', w: [1, 3, 1, 0, 2] },
        { main: '先按住防御稳一手，看清蓝光再反打', desc: '稳健第一，先保血线再寻破绽', w: [0, 0, 3, 2, 1] },
        { main: '干脆比他更快出招压回去，不给他起手机会', desc: '进攻压死，少做防守选择题', w: [3, 1, 0, 1, 0] },
        { main: '提前拉开身位，根本不让他进我攻击圈', desc: '只要打不着我，我就不用猜红蓝光', w: [0, 2, 1, 3, 2] },
      ],
    },
    {
      scene: '破防决策',
      title: '遇到死按防御不松手的“乌龟流”对手，你会怎么治他？',
      sub: '不同风格玩家处理龟防的方式截然不同',
      options: [
        { main: '直接冲脸普攻破防投技，砸开他的壳', desc: '简单粗暴，专治一切花里胡哨', w: [3, 1, 0, 0, 1] },
        { main: '贴脸假装出招骗他松防，再打心理择', desc: '就喜欢折磨对手的心理防线', w: [1, 2, 1, 0, 3] },
        { main: '铺阵法/丢持续消耗，看你防到什么时候', desc: '你有龟壳，我有阵法磨死你', w: [0, 0, 2, 3, 2] },
        { main: '拉扯打时间差，骗他交急躁险招再反制', desc: '比谁更有耐心，你先急你就输了', w: [0, 2, 3, 2, 1] },
      ],
    },
    {
      scene: '体力管理',
      title: '实战里你的 5 格体力条，通常处于什么状态？',
      sub: '体力上限 5 格，强制脱出耗 3 格、极限闪避返 2 格',
      options: [
        { main: '经常不知不觉就按空了，追着人砍太上头', desc: '激情进攻派，主打一个痛快', w: [3, 1, 0, 0, 1] },
        { main: '强迫症必须时刻留 2 格以上保底', desc: '严谨理智，绝不让自己陷入虚弱', w: [0, 1, 3, 2, 1] },
        { main: '用垫步高频走位，靠极限闪避白嫖回体力', desc: '刀尖跳舞，越秀越有体力', w: [1, 3, 1, 0, 2] },
        { main: '靠距离和控场省体力，对手比我先空体', desc: '算计资源差，拼持久战我必赢', w: [0, 1, 2, 3, 2] },
      ],
    },
    {
      scene: '逆风抗压',
      title: '不小心被对手打浮空连段时，你一般什么时候交「强制脱出」？',
      sub: '脱出有 12 秒冷却且起身瞬间不无敌',
      options: [
        { main: '忍住先吃一小段，等对面技能空档再交反打', desc: '冷静读帧，绝不交冤枉替身', w: [0, 1, 3, 2, 2] },
        { main: '看对面要接高伤大招/墙角压制时果断交', desc: '止损精准，马上拉开重开局势', w: [1, 3, 1, 1, 1] },
        { main: '交完脱出直接甩霸体身外身/抢攻反压回去', desc: '挨打不能白挨，必须立刻还手', w: [3, 1, 0, 0, 2] },
        { main: '很少被贴脸连到，平时都把对手控在远处', desc: '最好的防连段就是别让对面近身', w: [0, 1, 1, 3, 1] },
      ],
    },
    {
      scene: '3V3 顺位',
      title: '打 3V3 鼎足论战（车轮战），你最享受自己担任哪个位置？',
      sub: '每个顺位承载完全不同的团队使命',
      options: [
        { main: '压轴收割位！残局一穿二、一穿三封神', desc: '全队最后一张底牌，逆转翻盘', w: [3, 2, 0, 0, 1] },
        { main: '先锋开路位！把对面一号位耗残打崩心态', desc: '开局建立血量与心理双重优势', w: [1, 2, 1, 3, 2] },
        { main: '中坚定海神针！稳住节奏不给对面翻盘机会', desc: '兜底稳场，最靠谱的战术核心', w: [0, 1, 3, 2, 1] },
        { main: '奇兵搞事位！专门用来克制对面最怕的套路', desc: '田忌赛马，智商压制最过瘾', w: [1, 2, 1, 2, 3] },
      ],
    },
    {
      scene: '高光时刻',
      title: '以下哪种赢法最让你上头，甚至想录屏发 TapTap 论坛？',
      sub: '最后一题！选出最戳你的格斗成就感',
      options: [
        { main: '一套行云流水的爆发连段+绝技直接满血融化', desc: '极致暴力美学，操作拉满', w: [3, 1, 0, 0, 1] },
        { main: '把对面所有招式全部看穿，丝血防反完成反杀', desc: '一切都在计算之中的顶级爽感', w: [0, 1, 3, 1, 2] },
        { main: '全场拉扯戏耍对手，对面碰都碰不到我一下', desc: '身法与距离掌控的艺术', w: [0, 3, 1, 3, 2] },
        { main: '用冷门奇招/心理抓择把对面逼到自己失误', desc: '杀人诛心，打赢操作更打赢脑子', w: [1, 1, 1, 2, 3] },
      ],
    },
  ];

  // --- 安全存储（兼容受限 WebView / iframe）---
  const memStore = Object.create(null);
  function safeGet(k) {
    try {
      const v = window.localStorage.getItem(k);
      return v !== null ? v : (k in memStore ? memStore[k] : null);
    } catch {
      return k in memStore ? memStore[k] : null;
    }
  }
  function safeSet(k, v) {
    memStore[k] = String(v);
    try {
      window.localStorage.setItem(k, String(v));
    } catch {
      // ignore
    }
  }

  // --- DOM ---
  const homeView = document.getElementById('homeView');
  const quizView = document.getElementById('quizView');
  const resultView = document.getElementById('resultView');

  const startQuizBtn = document.getElementById('startQuizBtn');
  const lastResultTip = document.getElementById('lastResultTip');

  const stepLabel = document.getElementById('stepLabel');
  const sceneTag = document.getElementById('sceneTag');
  const progressFill = document.getElementById('progressFill');
  const questionTitle = document.getElementById('questionTitle');
  const questionSub = document.getElementById('questionSub');
  const optionsList = document.getElementById('optionsList');
  const prevBtn = document.getElementById('prevBtn');

  const resArchetype = document.getElementById('resArchetype');
  const resMatch = document.getElementById('resMatch');
  const resSigil = document.getElementById('resSigil');
  const resName = document.getElementById('resName');
  const resTitle = document.getElementById('resTitle');
  const resTags = document.getElementById('resTags');
  const resQuote = document.getElementById('resQuote');
  const resPosition = document.getElementById('resPosition');
  const radarBars = document.getElementById('radarBars');
  const resTeam = document.getElementById('resTeam');
  const resRunnerUp = document.getElementById('resRunnerUp');
  const resTips = document.getElementById('resTips');

  const posterBtn = document.getElementById('posterBtn');
  const retakeBtn = document.getElementById('retakeBtn');

  const rosterBtn = document.getElementById('rosterBtn');
  const rosterModal = document.getElementById('rosterModal');
  const closeRosterBtn = document.getElementById('closeRosterBtn');
  const rosterList = document.getElementById('rosterList');

  const posterModal = document.getElementById('posterModal');
  const closePosterBtn = document.getElementById('closePosterBtn');
  const posterPreviewImg = document.getElementById('posterPreviewImg');
  const downloadPosterBtn = document.getElementById('downloadPosterBtn');

  // --- 状态 ---
  let currentStep = 0;
  let answers = new Array(QUESTIONS.length).fill(-1);
  let lastComputed = null;
  let lastPosterUrl = '';

  function showView(viewEl) {
    [homeView, quizView, resultView].forEach((v) => v.classList.toggle('hidden', v !== viewEl));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applyTheme(char) {
    document.documentElement.style.setProperty('--theme', char.color);
    document.documentElement.style.setProperty('--theme-soft', char.soft);
  }

  function renderQuestion() {
    const q = QUESTIONS[currentStep];
    stepLabel.textContent = `第 ${currentStep + 1} / ${QUESTIONS.length} 题`;
    sceneTag.textContent = q.scene;
    progressFill.style.width = `${Math.round(((currentStep + 1) / QUESTIONS.length) * 100)}%`;
    questionTitle.textContent = q.title;
    questionSub.textContent = q.sub;
    prevBtn.disabled = currentStep === 0;

    optionsList.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `option-btn${answers[currentStep] === idx ? ' selected' : ''}`;
      btn.innerHTML = `
        <span class="opt-letter">${letters[idx]}</span>
        <span class="opt-body">
          <span class="opt-main">${opt.main}</span>
          <span class="opt-desc">${opt.desc}</span>
        </span>
      `;
      btn.addEventListener('click', () => selectOption(idx));
      optionsList.appendChild(btn);
    });
  }

  function selectOption(optIdx) {
    answers[currentStep] = optIdx;
    if (currentStep < QUESTIONS.length - 1) {
      currentStep += 1;
      renderQuestion();
    } else {
      computeAndShowResult();
    }
  }

  function computeResultFromAnswers(ansArr) {
    const raw = [0, 0, 0, 0, 0];
    ansArr.forEach((optIdx, qIdx) => {
      const q = QUESTIONS[qIdx];
      const opt = q && q.options[optIdx];
      if (!opt) return;
      for (let i = 0; i < 5; i++) raw[i] += opt.w[i];
    });

    // 归一化为 45 ~ 99 的用户五维打分，视觉更有区分度
    const maxRaw = Math.max(1, ...raw);
    const userVec = raw.map((v) => Math.round(46 + (v / maxRaw) * 52));

    // 余弦相似度 + 欧氏距离混合匹配，确保 8 个角色都能精准区分
    const scored = CHARACTERS.map((ch) => {
      let dot = 0;
      let na = 0;
      let nb = 0;
      let sqDiff = 0;
      for (let i = 0; i < 5; i++) {
        dot += userVec[i] * ch.profile[i];
        na += userVec[i] * userVec[i];
        nb += ch.profile[i] * ch.profile[i];
        sqDiff += (userVec[i] - ch.profile[i]) ** 2;
      }
      const cos = dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
      const distPenalty = Math.sqrt(sqDiff / 5) / 100;
      const combined = cos * 0.78 + (1 - distPenalty) * 0.22;
      return { char: ch, score: combined };
    }).sort((a, b) => b.score - a.score);

    const best = scored[0];
    const second = scored[1];
    const matchPct = Math.min(99, Math.max(84, Math.round(best.score * 100)));
    const secondPct = Math.min(matchPct - 2, Math.max(76, Math.round(second.score * 100)));

    return {
      char: best.char,
      matchPct,
      runnerUp: second.char,
      runnerUpPct: secondPct,
      userVec,
      date: new Date().toLocaleDateString('zh-CN'),
    };
  }

  function renderResult(res) {
    lastComputed = res;
    applyTheme(res.char);

    resArchetype.textContent = res.char.archetype;
    resMatch.textContent = `契合度 ${res.matchPct}%`;
    resSigil.textContent = res.char.sigil;
    resName.textContent = res.char.name;
    resTitle.textContent = res.char.title;
    resQuote.textContent = res.char.quote;
    resPosition.textContent = `推荐顺位：${res.char.position}`;
    resTeam.textContent = res.char.team;
    resRunnerUp.textContent = `${res.runnerUp.name}（${res.runnerUp.archetype} · ${res.runnerUpPct}%）`;

    resTags.innerHTML = '';
    res.char.tags.forEach((t) => {
      const sp = document.createElement('span');
      sp.className = 'char-tag';
      sp.textContent = t;
      resTags.appendChild(sp);
    });

    radarBars.innerHTML = '';
    DIM_LABELS.forEach((label, i) => {
      const val = res.userVec[i];
      const row = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = `
        <span class="bar-label">${label}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${val}%"></div></div>
        <span class="bar-num">${val}</span>
      `;
      radarBars.appendChild(row);
    });

    resTips.innerHTML = '';
    res.char.tips.forEach((tip) => {
      const li = document.createElement('li');
      li.textContent = tip;
      resTips.appendChild(li);
    });

    showView(resultView);
  }

  function computeAndShowResult() {
    const res = computeResultFromAnswers(answers);
    safeSet('yiren_fate_last', JSON.stringify({ answers, charName: res.char.name, matchPct: res.matchPct }));
    updateLastTip();
    renderResult(res);
  }

  function updateLastTip() {
    try {
      const raw = safeGet('yiren_fate_last');
      if (!raw) {
        lastResultTip.classList.add('hidden');
        return;
      }
      const saved = JSON.parse(raw);
      if (saved && saved.charName && Array.isArray(saved.answers)) {
        lastResultTip.textContent = `上次鉴定结果：${saved.charName}（契合度 ${saved.matchPct}%）· 点击查看`;
        lastResultTip.classList.remove('hidden');
      }
    } catch {
      lastResultTip.classList.add('hidden');
    }
  }

  // --- 图鉴弹窗 ---
  function buildRosterList() {
    rosterList.innerHTML = '';
    CHARACTERS.forEach((ch) => {
      const item = document.createElement('div');
      item.className = 'roster-item';
      item.innerHTML = `
        <div class="roster-sigil" style="background:${ch.soft};border:1.5px solid ${ch.color};">${ch.sigil}</div>
        <div class="roster-info">
          <h4>${ch.name}<span>${ch.archetype} · ${ch.position}</span></h4>
          <p>${ch.title}｜${ch.tags.join(' · ')}</p>
        </div>
      `;
      rosterList.appendChild(item);
    });
  }

  // --- 命格卡海报生成（750x1160 PNG）---
  function generatePoster() {
    if (!lastComputed) return;
    const { char, matchPct, runnerUp, runnerUpPct, userVec, date } = lastComputed;
    const c = document.getElementById('posterCanvas');
    const g = c.getContext('2d');
    const W = c.width;
    const H = c.height;

    // 背景
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#060912');
    bg.addColorStop(0.5, '#0d1527');
    bg.addColorStop(1, '#070a12');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // 角色专属光晕
    const aura = g.createRadialGradient(W * 0.5, 290, 20, W * 0.5, 290, 320);
    aura.addColorStop(0, char.soft);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = aura;
    g.fillRect(0, 0, W, H);

    // 外框
    g.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    g.lineWidth = 3;
    roundRect(g, 32, 32, W - 64, H - 64, 28);
    g.stroke();

    // 顶部标题
    g.textAlign = 'center';
    g.fillStyle = '#fbbf24';
    g.font = '800 26px "PingFang SC", -apple-system, sans-serif';
    g.fillText('异人之下 · 本命异人命格鉴定卡', W / 2, 96);

    g.fillStyle = '#94a3b8';
    g.font = '600 18px "PingFang SC", -apple-system, sans-serif';
    g.fillText(`鉴定日期：${date}  |  ${char.archetype}`, W / 2, 132);

    // 居中徽章
    g.save();
    g.fillStyle = char.soft;
    g.strokeStyle = char.color;
    g.lineWidth = 4;
    g.shadowColor = char.color;
    g.shadowBlur = 24;
    roundRect(g, W / 2 - 74, 166, 148, 148, 34);
    g.fill();
    g.stroke();
    g.restore();

    g.fillStyle = '#ffffff';
    g.font = '900 78px "PingFang SC", -apple-system, sans-serif';
    g.fillText(char.sigil, W / 2, 268);

    // 角色名 & 契合度
    g.fillStyle = '#ffffff';
    g.font = '900 58px "PingFang SC", -apple-system, sans-serif';
    g.fillText(char.name, W / 2, 384);

    g.fillStyle = char.color;
    g.font = '700 24px "PingFang SC", -apple-system, sans-serif';
    g.fillText(`${char.title}  ·  契合度 ${matchPct}%`, W / 2, 426);

    // 评语框
    g.fillStyle = 'rgba(15, 23, 42, 0.9)';
    g.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    g.lineWidth = 1.5;
    roundRect(g, 60, 458, W - 120, 112, 16);
    g.fill();
    g.stroke();

    g.textAlign = 'left';
    g.fillStyle = '#e2e8f0';
    g.font = '500 21px "PingFang SC", -apple-system, sans-serif';
    wrapText(g, char.quote, 86, 498, W - 172, 32);

    // 五维属性条
    g.fillStyle = 'rgba(15, 23, 42, 0.9)';
    roundRect(g, 60, 592, W - 120, 246, 16);
    g.fill();
    g.stroke();

    g.fillStyle = '#fbbf24';
    g.font = '800 21px "PingFang SC", -apple-system, sans-serif';
    g.fillText('五维格斗画像', 86, 632);

    g.textAlign = 'right';
    g.fillStyle = '#38bdf8';
    g.font = '700 19px "PingFang SC", -apple-system, sans-serif';
    g.fillText(`推荐顺位：${char.position}`, W - 86, 632);

    DIM_LABELS.forEach((label, idx) => {
      const y = 674 + idx * 34;
      const val = userVec[idx];
      g.textAlign = 'left';
      g.fillStyle = '#cbd5e1';
      g.font = '600 19px "PingFang SC", -apple-system, sans-serif';
      g.fillText(label, 86, y);

      const bx = 186;
      const bw = 410;
      g.fillStyle = 'rgba(148, 163, 184, 0.16)';
      roundRect(g, bx, y - 14, bw, 14, 7);
      g.fill();

      const grad = g.createLinearGradient(bx, y, bx + bw, y);
      grad.addColorStop(0, char.color);
      grad.addColorStop(1, '#fbbf24');
      g.fillStyle = grad;
      roundRect(g, bx, y - 14, Math.round((bw * val) / 100), 14, 7);
      g.fill();

      g.textAlign = 'right';
      g.fillStyle = '#ffffff';
      g.font = '800 19px "SF Pro Display", -apple-system, sans-serif';
      g.fillText(String(val), W - 86, y);
    });

    // 推荐搭档与次选
    g.fillStyle = 'rgba(15, 23, 42, 0.9)';
    roundRect(g, 60, 860, W - 120, 144, 16);
    g.fill();
    g.stroke();

    g.textAlign = 'left';
    g.fillStyle = '#fbbf24';
    g.font = '700 19px "PingFang SC", -apple-system, sans-serif';
    g.fillText('🤝 3V3 黄金搭档', 86, 898);
    g.fillStyle = '#f8fafc';
    g.font = '600 20px "PingFang SC", -apple-system, sans-serif';
    g.fillText(char.team, 86, 930);

    g.fillStyle = '#38bdf8';
    g.font = '700 19px "PingFang SC", -apple-system, sans-serif';
    g.fillText(`✨ 次选本命：${runnerUp.name}（${runnerUp.archetype} · ${runnerUpPct}%）`, 86, 976);

    // 底部引导
    g.textAlign = 'center';
    g.fillStyle = '#94a3b8';
    g.font = '700 20px "PingFang SC", -apple-system, sans-serif';
    g.fillText('TapTap 异人之下游戏工具箱 · 测测你的本命是谁？', W / 2, 1068);

    lastPosterUrl = c.toDataURL('image/png');
    posterPreviewImg.src = lastPosterUrl;
    posterModal.classList.remove('hidden');
  }

  function downloadPoster() {
    if (!lastPosterUrl || !lastComputed) return;
    try {
      const a = document.createElement('a');
      a.download = `本命异人鉴定_${lastComputed.char.name}.png`;
      a.href = lastPosterUrl;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {
      // Fallback handled by long-press modal image
    }
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxW, lineH) {
    let line = '';
    let curY = y;
    for (const ch of text) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, curY);
        line = ch;
        curY += lineH;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, curY);
  }

  // --- 事件绑定 ---
  startQuizBtn.addEventListener('click', () => {
    currentStep = 0;
    answers = new Array(QUESTIONS.length).fill(-1);
    renderQuestion();
    showView(quizView);
  });

  lastResultTip.addEventListener('click', () => {
    try {
      const saved = JSON.parse(safeGet('yiren_fate_last') || 'null');
      if (saved && Array.isArray(saved.answers)) {
        answers = saved.answers.slice();
        renderResult(computeResultFromAnswers(answers));
      }
    } catch {
      // ignore
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep -= 1;
      renderQuestion();
    }
  });

  retakeBtn.addEventListener('click', () => {
    currentStep = 0;
    answers = new Array(QUESTIONS.length).fill(-1);
    renderQuestion();
    showView(quizView);
  });

  posterBtn.addEventListener('click', generatePoster);
  downloadPosterBtn.addEventListener('click', downloadPoster);

  rosterBtn.addEventListener('click', () => rosterModal.classList.remove('hidden'));
  closeRosterBtn.addEventListener('click', () => rosterModal.classList.add('hidden'));
  rosterModal.addEventListener('click', (e) => {
    if (e.target === rosterModal) rosterModal.classList.add('hidden');
  });

  closePosterBtn.addEventListener('click', () => posterModal.classList.add('hidden'));
  posterModal.addEventListener('click', (e) => {
    if (e.target === posterModal) posterModal.classList.add('hidden');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      rosterModal.classList.add('hidden');
      posterModal.classList.add('hidden');
    }
  });

  // 初始化
  buildRosterList();
  updateLastTip();
})();
