(() => {
  'use strict';

  const CHARACTERS = [
    {
      id: 'fengbaobao',
      name: '冯宝宝',
      sigil: '宝',
      color: '#34d399',
      positions: ['压轴', '先锋'],
      styles: ['压制'],
      difficulty: '新手推荐',
      range: '近身快攻',
      core: '普攻穿梭刺击节奏极快，收招衔接上撩追击与炁刃击飞，爆发与追击一体。',
      strength: '连段手感顺滑、残局收割能力极强，对新手容错友好。',
      weakness: '过度追击易耗空体力，怕被防反型角色算计起手节奏。',
      tips: '打满完整追击段数；手头常留 2 格体力防反打；遇到龟防直接普攻破防。',
      aidRec: '爆发补伤型 / 霸体反打型',
    },
    {
      id: 'zhangchulan',
      name: '张楚岚',
      sigil: '雷',
      color: '#fbbf24',
      positions: ['先锋', '中坚'],
      styles: ['游走', '压制'],
      difficulty: '新手推荐',
      range: '中近机动',
      core: '开启阳雷经脉后垫步极快且具耐力下限保护，擅长游走拉扯后浮空连段与绝技爆发。',
      strength: '机动性顶尖、体力周转宽裕，适合探路骗闪避。',
      weakness: '不适合纯站桩对拼，空交突进容易吃后摇反制。',
      tips: '多利用高速垫步拉扯骗技能；绝技「小白长虫」留到对手交完强制脱出再施放。',
      aidRec: '先手控场型 / 回炁续航型',
    },
    {
      id: 'wangye',
      name: '王也',
      sigil: '道',
      color: '#38bdf8',
      positions: ['先锋', '中坚'],
      styles: ['防反', '消耗'],
      difficulty: '进阶精通',
      range: '中距控场',
      core: '太极云手与风后奇门空间限制，能有效打乱对手进攻节奏并持续磨血。',
      strength: '首发压血、耗闪避能力出众，自保与拉扯能力拉满。',
      weakness: '瞬时爆发不如纯突击角色，需要沉住气控制攻防节奏。',
      tips: '首发主打压低一号位血线与体力，不贪刀，诱骗红光险招后极限闪避反打。',
      aidRec: '回炁续航型 / 控场减速型',
    },
    {
      id: 'zhugeqing',
      name: '诸葛青',
      sigil: '奇',
      color: '#60a5fa',
      positions: ['中坚'],
      styles: ['防反', '消耗'],
      difficulty: '进阶精通',
      range: '中距阵法',
      core: '巽字风场拉近目标，绝技展开武侯奇门阵持续灼烧，且防住普攻可触发高容错防反/化解。',
      strength: '中坚位承上启下最稳，防守反击容错率高，专克无脑莽攻。',
      weakness: '忌讳长时间死按防御不松手，容易被对手近身抓投或红光破防。',
      tips: '防住普攻瞬间衔接反击；用风场限制游走型对手走位，阵法压制起身空间。',
      aidRec: '霸体解围型 / 减耗续航型',
    },
    {
      id: 'xiahe',
      name: '夏禾',
      sigil: '魅',
      color: '#f472b6',
      positions: ['中坚', '压轴'],
      styles: ['压制', '游走'],
      difficulty: '进阶精通',
      range: '中近位移',
      core: '高机动位移配合大范围起手与抓投博弈，中距离压制与心理择极具威胁。',
      strength: '节奏侵略性强，逼出对手强制脱出后压起身滚雪球很快。',
      weakness: '关键位移技若放空易暴露后摇，需要良好的体力留存意识。',
      tips: '混合蓝光快攻与红光抓投打心理博弈；保留应急体力防被抢先手。',
      aidRec: '爆发补伤型 / 霸体反打型',
    },
    {
      id: 'zhanglingyu',
      name: '张灵玉',
      sigil: '阴',
      color: '#a78bfa',
      positions: ['先锋', '中坚'],
      styles: ['消耗', '防反'],
      difficulty: '新手推荐',
      range: '中远消耗',
      core: '阴五雷中远距离持续消耗与控场，逼迫对手急躁突进而露出破绽。',
      strength: '距离控制清晰、打法稳健，对近战莽夫有良好拉扯空间。',
      weakness: '被贴身压制时脱身依赖防御和体力管理，切忌乱交脱出。',
      tips: '保持中远距离磨血，对手交蓝光平招近身时稳健防御化解再拉开距离。',
      aidRec: '控场拉扯型 / 回炁续航型',
    },
    {
      id: 'zhugemeng',
      name: '诸葛萌',
      sigil: '焰',
      color: '#fb7185',
      positions: ['先锋', '中坚'],
      styles: ['压制'],
      difficulty: '进阶精通',
      range: '近中火力',
      core: '火流星高频进攻与强力压起身压制，一旦拿到先手能持续给对手高强度压迫。',
      strength: '进攻压迫感拉满、连段节奏明快，极易打乱对手防守节奏。',
      weakness: '连续进攻容易忽略体力余量，遇到对手满炁绝技反打需提前防备。',
      tips: '拿到先手持续压起身消耗对手体力，进攻同时留意留出 2 格闪避体力。',
      aidRec: '连段补伤型 / 霸体抢攻型',
    },
    {
      id: 'xuefan',
      name: '薛幡',
      sigil: '幡',
      color: '#2dd4bf',
      positions: ['先锋'],
      styles: ['消耗', '游走'],
      difficulty: '进阶精通',
      range: '中远骚扰',
      core: '依托尸气与鬼火持续干扰消耗，擅长利用独特技能判定与信息差打乱敌方节奏。',
      strength: '非常适合作为先锋消耗对手主力状态，克制单一突进路线。',
      weakness: '纯近身拼刀不占优势，需要保持拉扯与技能循环。',
      tips: '避免贴身硬换普攻，用持续鬼火限制对手路线，为中坚和压轴铺垫血量优势。',
      aidRec: '减耗续航型 / 控场干扰型',
    },
  ];

  // 身外身配装功能模板（严格对应单局上限 3 个、总点数上限 4 点规则）
  const AIDS = [
    { id: 'a1', name: '1点 · 霸体解围型', cost: 1, tag: '防守反打', desc: '低费高性价比，挨打或被压起身时利用召唤短暂霸体打断对手节奏。' },
    { id: 'a2', name: '1点 · 轻骑追击型', cost: 1, tag: '补伤衔接', desc: '仅占 1 点预算，适合连招末端补伤害或填满 4 点配装空余。' },
    { id: 'a3', name: '1点 · 减耗续航型', cost: 1, tag: '资源周转', desc: '减轻体力/回炁压力，适合王也、张灵玉、诸葛青等打持久拉扯的异人。' },
    { id: 'a4', name: '2点 · 强控封走位型', cost: 2, tag: '控场先手', desc: '中费核心援助，封锁对手走位空间，方便近身抓投或铺设奇门阵法。' },
    { id: 'a5', name: '2点 · 爆发追伤型', cost: 2, tag: '高伤斩杀', desc: '配合冯宝宝、夏禾、诸葛萌等高爆发异人，在对手无脱出时打满斩杀线。' },
    { id: 'a6', name: '2点 · 回炁蓄能型', cost: 2, tag: '快攒绝技', desc: '加快炁条积累，提前拿到满炁绝技的高优先级打断权。' },
    { id: 'a7', name: '3点 · 核心奇门大招型', cost: 3, tag: '高费翻盘', desc: '占 3 点预算（搭配 1 个 1 点身外身凑满 4 点），具备极强控场或压制威慑力。' },
  ];

  const PRESETS = [
    { name: '新手零门槛稳分队', desc: '张楚岚 + 张灵玉 + 冯宝宝', team: ['zhangchulan', 'zhanglingyu', 'fengbaobao'], aids: ['a1', 'a3', 'a5'] },
    { name: '奇门拉扯控场队', desc: '王也 + 诸葛青 + 冯宝宝', team: ['wangye', 'zhugeqing', 'fengbaobao'], aids: ['a1', 'a3', 'a4'] },
    { name: '极速快攻压制队', desc: '诸葛萌 + 夏禾 + 冯宝宝', team: ['zhugemeng', 'xiahe', 'fengbaobao'], aids: ['a1', 'a2', 'a5'] },
    { name: '双消耗心态破坏队', desc: '薛幡 + 王也 + 夏禾', team: ['xuefan', 'wangye', 'xiahe'], aids: ['a1', 'a7'] },
  ];

  // 安全存储
  const mem = Object.create(null);
  function safeGet(k) {
    try {
      const v = window.localStorage.getItem(k);
      return v !== null ? v : (k in mem ? mem[k] : null);
    } catch {
      return k in mem ? mem[k] : null;
    }
  }
  function safeSet(k, v) {
    mem[k] = String(v);
    try { window.localStorage.setItem(k, String(v)); } catch {}
  }

  // 状态
  let filterPos = 'all';
  let filterStyle = 'all';
  let filterDiff = 'all';
  let searchText = '';

  let team = ['wangye', 'zhugeqing', 'fengbaobao'];
  let selectedAids = ['a1', 'a3', 'a4'];
  let lastExportUrl = '';

  // 恢复上次配装
  try {
    const saved = JSON.parse(safeGet('yiren_builder_v11') || 'null');
    if (saved && Array.isArray(saved.team) && saved.team.length === 3) team = saved.team;
    if (saved && Array.isArray(saved.aids)) selectedAids = saved.aids;
  } catch {}

  function persistBuilder() {
    safeSet('yiren_builder_v11', JSON.stringify({ team, aids: selectedAids }));
  }

  function getChar(id) {
    return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
  }

  // --- Tab 切换 ---
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = {
    roster: document.getElementById('tab-roster'),
    builder: document.getElementById('tab-builder'),
    compare: document.getElementById('tab-compare'),
  };

  function switchTab(name) {
    tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === name));
    Object.entries(panels).forEach(([k, el]) => el.classList.toggle('hidden', k !== name));
  }

  tabBtns.forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));

  // --- 模块 1：筛选查表 ---
  const searchInput = document.getElementById('searchInput');
  const rosterGrid = document.getElementById('rosterGrid');
  const rosterCount = document.getElementById('rosterCount');

  function bindChips(containerId, setter) {
    const box = document.getElementById(containerId);
    box.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        box.querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b === btn));
        setter(btn.dataset.val);
        renderRoster();
      });
    });
  }

  function renderRoster() {
    const kw = searchText.trim().toLowerCase();
    const list = CHARACTERS.filter((c) => {
      if (filterPos !== 'all' && !c.positions.includes(filterPos)) return false;
      if (filterStyle !== 'all' && !c.styles.includes(filterStyle)) return false;
      if (filterDiff !== 'all' && c.difficulty !== filterDiff) return false;
      if (kw) {
        const hay = `${c.name} ${c.range} ${c.core} ${c.strength} ${c.tips} ${c.positions.join(' ')} ${c.styles.join(' ')} ${c.difficulty}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    rosterCount.textContent = `匹配到 ${list.length} / ${CHARACTERS.length} 位异人`;
    rosterGrid.innerHTML = '';

    if (!list.length) {
      rosterGrid.innerHTML = '<div class="section-card"><p class="section-desc">当前筛选条件下暂无匹配异人，请放宽条件或点击「重置筛选」。</p></div>';
      return;
    }

    list.forEach((c) => {
      const card = document.createElement('article');
      card.className = 'char-card';
      card.innerHTML = `
        <div class="char-head">
          <div class="char-left">
            <div class="char-badge" style="background:${c.color}26;border:1.5px solid ${c.color};">${c.sigil}</div>
            <div>
              <div class="char-name">${c.name}</div>
              <div class="char-sub">${c.range} · 推荐顺位：${c.positions.join(' / ')}</div>
            </div>
          </div>
          <button class="add-btn" data-add="${c.id}">+ 加入 3V3</button>
        </div>
        <div class="tag-row">
          <span class="tag gold">${c.difficulty}</span>
          ${c.styles.map((s) => `<span class="tag">${s}</span>`).join('')}
          <span class="tag">身外身推荐：${c.aidRec}</span>
        </div>
        <div class="char-detail-list">
          <div><strong>核心机制：</strong>${c.core}</div>
          <div><strong>实战要点：</strong>${c.tips}</div>
          <div><strong>注意短板：</strong>${c.weakness}</div>
        </div>
      `;
      card.querySelector('[data-add]').addEventListener('click', () => {
        // 放入尚未包含的合适槽位，默认替换对应推荐顺位
        if (!team.includes(c.id)) {
          const targetIdx = c.positions[0] === '压轴' ? 2 : c.positions[0] === '中坚' ? 1 : 0;
          team[targetIdx] = c.id;
          persistBuilder();
          syncBuilderUI();
        }
        switchTab('builder');
      });
      rosterGrid.appendChild(card);
    });
  }

  bindChips('posFilter', (v) => { filterPos = v; });
  bindChips('styleFilter', (v) => { filterStyle = v; });
  bindChips('diffFilter', (v) => { filterDiff = v; });

  searchInput.addEventListener('input', (e) => {
    searchText = e.target.value;
    renderRoster();
  });

  document.getElementById('resetFilterBtn').addEventListener('click', () => {
    filterPos = 'all';
    filterStyle = 'all';
    filterDiff = 'all';
    searchText = '';
    searchInput.value = '';
    ['posFilter', 'styleFilter', 'diffFilter'].forEach((id) => {
      const box = document.getElementById(id);
      box.querySelectorAll('.chip').forEach((b) => b.classList.toggle('active', b.dataset.val === 'all'));
    });
    renderRoster();
  });

  // --- 模块 2：3V3 与身外身 4 点计算器 ---
  const presetRow = document.getElementById('presetRow');
  const slotSelects = [
    document.getElementById('slot0'),
    document.getElementById('slot1'),
    document.getElementById('slot2'),
  ];
  const slotNotes = [
    document.getElementById('slotNote0'),
    document.getElementById('slotNote1'),
    document.getElementById('slotNote2'),
  ];
  const dupWarn = document.getElementById('dupWarn');
  const budgetBadge = document.getElementById('budgetBadge');
  const aidList = document.getElementById('aidList');
  const aidWarn = document.getElementById('aidWarn');
  const analysisList = document.getElementById('analysisList');

  function initSelectOptions() {
    const html = CHARACTERS.map((c) => `<option value="${c.id}">${c.name}（${c.positions.join('/')} · ${c.range}）</option>`).join('');
    slotSelects.forEach((sel, idx) => {
      sel.innerHTML = html;
      sel.addEventListener('change', () => {
        team[idx] = sel.value;
        persistBuilder();
        syncBuilderUI();
      });
    });

    const cmpA = document.getElementById('cmpA');
    const cmpB = document.getElementById('cmpB');
    cmpA.innerHTML = html;
    cmpB.innerHTML = html;
    cmpA.value = 'fengbaobao';
    cmpB.value = 'wangye';
    cmpA.addEventListener('change', renderCompare);
    cmpB.addEventListener('change', renderCompare);
  }

  function renderPresets() {
    presetRow.innerHTML = '';
    PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.innerHTML = `<strong>${p.name}</strong><span>${p.desc}</span>`;
      btn.addEventListener('click', () => {
        team = p.team.slice();
        selectedAids = p.aids.slice();
        persistBuilder();
        syncBuilderUI();
      });
      presetRow.appendChild(btn);
    });
  }

  function totalAidPoints() {
    return selectedAids.reduce((sum, id) => {
      const item = AIDS.find((a) => a.id === id);
      return sum + (item ? item.cost : 0);
    }, 0);
  }

  function toggleAid(aid) {
    aidWarn.classList.add('hidden');
    const idx = selectedAids.indexOf(aid.id);
    if (idx >= 0) {
      selectedAids.splice(idx, 1);
    } else {
      const curPts = totalAidPoints();
      if (selectedAids.length >= 3) {
        aidWarn.textContent = '⚠️ 已达到单局身外身数量上限（最多携带 3 个），请先取消 1 个再选择。';
        aidWarn.classList.remove('hidden');
        return;
      }
      if (curPts + aid.cost > 4) {
        aidWarn.textContent = `⚠️ 选择「${aid.name}」后总点数将达到 ${curPts + aid.cost} 点，超出 4 点上限。`;
        aidWarn.classList.remove('hidden');
        return;
      }
      selectedAids.push(aid.id);
    }
    persistBuilder();
    syncBuilderUI();
  }

  function syncBuilderUI() {
    slotSelects.forEach((sel, idx) => {
      sel.value = team[idx];
      const c = getChar(team[idx]);
      slotNotes[idx].textContent = `定位：${c.range} ｜ 推荐身外身：${c.aidRec}`;
    });

    const uniqueCount = new Set(team).size;
    dupWarn.classList.toggle('hidden', uniqueCount === 3);

    const pts = totalAidPoints();
    budgetBadge.textContent = `点数 ${pts}/4 · 数量 ${selectedAids.length}/3`;
    budgetBadge.classList.toggle('full', pts === 4);

    aidList.innerHTML = '';
    AIDS.forEach((aid) => {
      const isSel = selectedAids.includes(aid.id);
      const cannotAdd = !isSel && (selectedAids.length >= 3 || pts + aid.cost > 4);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `aid-card${isSel ? ' selected' : ''}${cannotAdd ? ' disabled' : ''}`;
      btn.innerHTML = `
        <div class="aid-top">
          <span class="aid-name">${isSel ? '✓ ' : ''}${aid.name}</span>
          <span class="aid-cost">${aid.cost}点</span>
        </div>
        <div class="aid-desc">${aid.desc}</div>
      `;
      btn.addEventListener('click', () => toggleAid(aid));
      aidList.appendChild(btn);
    });

    // 客观阵容结构分析
    const chars = team.map(getChar);
    const notes = [];
    if (uniqueCount < 3) {
      notes.push('当前阵容有重复角色，3V3 实战需选择 3 名不同异人。');
    }
    const stylesSet = new Set(chars.flatMap((c) => c.styles));
    notes.push(`阵容风格覆盖：${Array.from(stylesSet).join(' + ')}。`);

    if (!chars[0].positions.includes('先锋')) {
      notes.push(`一号位「${chars[0].name}」更常用于 ${chars[0].positions.join('/')}，首发时注意控制血线与体力消耗。`);
    } else {
      notes.push(`一号位「${chars[0].name}」适合首发试探与压低血量，为后排制造体力与信息优势。`);
    }

    if (!chars[2].positions.includes('压轴')) {
      notes.push(`三号位「${chars[2].name}」偏向 ${chars[2].positions.join('/')}，如想增强残局收割可考虑将冯宝宝或夏禾置于压轴。`);
    } else {
      notes.push(`三号位「${chars[2].name}」残局爆发/追击可靠，适合保留绝技收尾。`);
    }

    if (pts < 4) {
      notes.push(`身外身点数仅使用 ${pts}/4 点，还可补充 ${4 - pts} 点功能援助提升容错。`);
    } else {
      notes.push(`身外身预算已满额配置（4/4 点，共 ${selectedAids.length} 个），资源利用率拉满。`);
    }

    analysisList.innerHTML = notes.map((n) => `<li>${n}</li>`).join('');
  }

  document.getElementById('clearTeamBtn').addEventListener('click', () => {
    team = ['wangye', 'zhugeqing', 'fengbaobao'];
    selectedAids = [];
    aidWarn.classList.add('hidden');
    persistBuilder();
    syncBuilderUI();
  });

  // --- 模块 3：双异人横向对比 ---
  function renderCompare() {
    const a = getChar(document.getElementById('cmpA').value);
    const b = getChar(document.getElementById('cmpB').value);
    const wrap = document.getElementById('compareTableWrap');
    const rows = [
      ['异人', `<strong>${a.name}</strong>`, `<strong>${b.name}</strong>`],
      ['推荐顺位', a.positions.join(' / '), b.positions.join(' / ')],
      ['上手门槛', a.difficulty, b.difficulty],
      ['优势距离', a.range, b.range],
      ['打法风格', a.styles.join(' · '), b.styles.join(' · ')],
      ['核心机制', a.core, b.core],
      ['核心优势', a.strength, b.strength],
      ['注意短板', a.weakness, b.weakness],
      ['身外身方向', a.aidRec, b.aidRec],
    ];
    wrap.innerHTML = `<table class="cmp-table"><tbody>${rows
      .map(([k, va, vb]) => `<tr><th>${k}</th><td>${va}</td><td>${vb}</td></tr>`)
      .join('')}</tbody></table>`;
  }

  // --- 配置单图片导出（纯工具配置单样式，无任何游戏分数/段位）---
  const exportModal = document.getElementById('exportModal');
  const exportPreviewImg = document.getElementById('exportPreviewImg');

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

  function exportConfigCard() {
    const c = document.getElementById('exportCanvas');
    const g = c.getContext('2d');
    const W = c.width;
    const H = c.height;

    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#070b14');
    bg.addColorStop(1, '#0e1729');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    g.strokeStyle = 'rgba(251, 191, 36, 0.42)';
    g.lineWidth = 2.5;
    roundRect(g, 30, 30, W - 60, H - 60, 24);
    g.stroke();

    g.textAlign = 'center';
    g.fillStyle = '#fbbf24';
    g.font = '800 28px "PingFang SC", -apple-system, sans-serif';
    g.fillText('异人之下 · 3V3 鼎足论战与身外身配置单', W / 2, 96);

    g.fillStyle = '#94a3b8';
    g.font = '500 18px "PingFang SC", -apple-system, sans-serif';
    g.fillText(`生成日期：${new Date().toLocaleDateString('zh-CN')}  |  纯配队参考工具`, W / 2, 132);

    const roleLabels = ['一号位 · 先锋', '二号位 · 中坚', '三号位 · 压轴'];
    const chars = team.map(getChar);
    chars.forEach((ch, i) => {
      const y = 166 + i * 144;
      g.fillStyle = 'rgba(15, 23, 42, 0.92)';
      g.strokeStyle = ch.color;
      g.lineWidth = 2;
      roundRect(g, 58, y, W - 116, 126, 16);
      g.fill();
      g.stroke();

      g.fillStyle = `${ch.color}30`;
      roundRect(g, 78, y + 23, 80, 80, 16);
      g.fill();

      g.textAlign = 'center';
      g.fillStyle = '#ffffff';
      g.font = '900 40px "PingFang SC", sans-serif';
      g.fillText(ch.sigil, 118, y + 77);

      g.textAlign = 'left';
      g.fillStyle = '#38bdf8';
      g.font = '700 18px "PingFang SC", sans-serif';
      g.fillText(roleLabels[i], 180, y + 40);

      g.fillStyle = '#ffffff';
      g.font = '800 30px "PingFang SC", sans-serif';
      g.fillText(`${ch.name}`, 180, y + 78);

      g.fillStyle = '#cbd5e1';
      g.font = '500 18px "PingFang SC", sans-serif';
      g.fillText(`${ch.range}  ·  ${ch.difficulty}  ·  推荐身外身：${ch.aidRec}`, 180, y + 108);
    });

    // 身外身配置栏
    const pts = totalAidPoints();
    g.fillStyle = 'rgba(15, 23, 42, 0.92)';
    g.strokeStyle = 'rgba(148, 163, 184, 0.28)';
    g.lineWidth = 1.5;
    roundRect(g, 58, 614, W - 116, 268, 16);
    g.fill();
    g.stroke();

    g.textAlign = 'left';
    g.fillStyle = '#fbbf24';
    g.font = '800 22px "PingFang SC", sans-serif';
    g.fillText(`身外身配装方案（点数 ${pts}/4 · 数量 ${selectedAids.length}/3）`, 84, 658);

    const aidsPicked = selectedAids.map((id) => AIDS.find((a) => a.id === id)).filter(Boolean);
    if (!aidsPicked.length) {
      g.fillStyle = '#94a3b8';
      g.font = '500 20px "PingFang SC", sans-serif';
      g.fillText('暂未勾选身外身配置', 84, 712);
    } else {
      aidsPicked.forEach((a, idx) => {
        const y = 708 + idx * 54;
        g.fillStyle = '#f8fafc';
        g.font = '700 21px "PingFang SC", sans-serif';
        g.fillText(`• ${a.name}（${a.tag}）`, 84, y);
        g.fillStyle = '#94a3b8';
        g.font = '500 17px "PingFang SC", sans-serif';
        g.fillText(a.desc.slice(0, 34), 102, y + 24);
      });
    }

    g.textAlign = 'center';
    g.fillStyle = '#94a3b8';
    g.font = '600 19px "PingFang SC", sans-serif';
    g.fillText('TapTap 异人之下游戏工具箱 · 选角与 3V3 身外身配队工具', W / 2, 986);

    lastExportUrl = c.toDataURL('image/png');
    exportPreviewImg.src = lastExportUrl;
    exportModal.classList.remove('hidden');
  }

  document.getElementById('exportCardBtn').addEventListener('click', exportConfigCard);
  document.getElementById('closeExportBtn').addEventListener('click', () => exportModal.classList.add('hidden'));
  exportModal.addEventListener('click', (e) => {
    if (e.target === exportModal) exportModal.classList.add('hidden');
  });
  document.getElementById('downloadCardBtn').addEventListener('click', () => {
    if (!lastExportUrl) return;
    try {
      const a = document.createElement('a');
      a.download = '异人之下_3V3配队配置单.png';
      a.href = lastExportUrl;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch {}
  });

  // 初始化
  initSelectOptions();
  renderPresets();
  renderRoster();
  syncBuilderUI();
  renderCompare();
})();
