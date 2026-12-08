/* ============================================================
 * 懒人与猫 陈 · 盗贼时间轴 — 应用逻辑 v2
 * 数据：foreverchanges.pro（Forever 客户端 1.60.1.71139）
 * 依赖 data.js：ABILITIES(name中文/en英文键) / TALENTS / WEAPON_PRESETS
 *   / RACES / TARGET_RACES / talentMods / computeStats / abilityDamage
 *   / bestRank / ccInfo / ccDurationMul / targetMitigation / targetHitPct
 * ============================================================ */

const ICON = n => `https://render.worldofwarcraft.com/us/icons/56/${n}.jpg`;
const CELL_W = 68;
const CURVE_H = 108;

/* 可拖入时间轴的战斗技能（按英文名匹配）；其余显示为灰色 */
const CASTABLE = new Set([
  'Sinister Strike','Backstab','Gouge','Evasion','Sprint','Kick','Feint',
  'Riposte','Blade Flurry','Adrenaline Rush','Stealth','Sap','Distract',
  'Vanish','Blind','Hemorrhage','Ghostly Strike','Premeditation','Preparation',
  'Eviscerate','Slice and Dice','Expose Armor','Garrote','Ambush','Rupture',
  'Cheap Shot','Kidney Shot','Cold Blood','Mutilate','Shank','Death Mark',
]);
const STEALTHED = new Set(['Ambush','Garrote','Cheap Shot','Sap','Premeditation']);
const FINISHERS = new Set(['Eviscerate','Rupture','Slice and Dice','Expose Armor','Kidney Shot','Death Mark']);
/* 无公共冷却的技能：可与常规技能在同一秒内叠加施放 */
const NO_GCD = new Set(['Cold Blood','Adrenaline Rush','Blade Flurry','Evasion','Sprint','Vanish','Preparation','Stealth','Premeditation']);

/* ---------------- 状态 ---------------- */
const state = {
  level: 60, race: 'human', regen: 10, startEnergy: 100,
  poised: true,                      // 蓄势待发：满能量脱战起手减耗
  ruthlessOn: false,                 // 无情返点：终结技按几率返还连击点（期望值，默认关闭求稳）
  baseAp: 700, baseCrit: 20, baseHit: 6,   // 用户直接输入的最终攻强 / 暴击% / 命中%
  talents: {},                       // 天赋中文名 -> 已点数
  target: { level: 60, armor: 3000, race: 'none', type: 'humanoid' },
  weapons: {
    mh: { ...WEAPON_PRESETS[8] },   // 多彩之剑
    oh: { ...WEAPON_PRESETS[6] },   // 魔击者
  },
  poisoned: false, instPoison: true,
  releaseEnd: false,                // 按最后一次技能释放结算战斗结束时间
  timelines: [{ id: 'tl-1', name: '时间轴 1', casts: {} }],
  activeTl: 0,
  showCasts: false,                 // 释放明细是否展开
  _tlSeq: 1,
};

/* 活动时间轴；casts 通过 getter/setter 映射到当前时间轴，旧代码无需改动 */
Object.defineProperty(state, 'casts', {
  get() { return state.timelines[state.activeTl].casts; },
  set(v) {
    // 原地清空并合并，保持对象引用不变（避免事件处理器里闭包持有的 casts 引用失效）
    const c = state.timelines[state.activeTl].casts;
    for (const k of Object.keys(c)) delete c[k];
    Object.assign(c, v);
  },
});
const curTl = () => state.timelines[state.activeTl];

function totalTalentPts() { return Math.min(TALENT_RULES.maxPoints, Math.max(0, state.level - 9)); }
function spentTalentPts() { return Object.values(state.talents).reduce((s, v) => s + v, 0); }
function talentRank(name) { return state.talents[name] || 0; }
function findTalentById(tree, id) { return tree.talents.find(x => x.id === id); }

/* ---------------- 工具 ---------------- */
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
};
const fmt = n => n == null ? '—' : Math.round(n).toLocaleString();
const fmt1 = n => n == null ? '—' : (Math.round(n * 10) / 10).toLocaleString();

function findAbility(id) { return ABILITIES.find(a => a.id === id || a.en === id || a.name === id); }

/** 当前等级与天赋下该技能的可施放信息（含天赋能量减免） */
function castableInfo(a) {
  let rank = bestRank(a, state.level);
  if (!rank) return null;
  let cost = rank.costNum || 0;
  let cdSec = rank.cooldownSec || 0;
  // 天赋能量减免
  if (cost) {
    const m = talentMods(state);
    if (a.en === 'Sinister Strike' || a.en === 'Hemorrhage') cost -= m.ssCost;
    else if (a.en === 'Eviscerate') cost -= m.eviscCost;
    else if (a.en === 'Expose Armor') cost -= m.eaCost;
    else if (a.en === 'Cheap Shot' || a.en === 'Garrote') cost -= m.cheapGarrote;
    else if (a.en === 'Sap' || a.en === 'Blind') cost = Math.round(cost * m.sapBlindMul);
  }
  if (a.en === 'Shank') cdSec = Math.max(1, cdSec - talentMods(state).shankCd);
  let learned = state.level >= (rank.level ?? a.level ?? 1);
  // 天赋习得的技能必须先点出同名天赋
  if (a.talentOnly) learned = learned && talentRank(a.name) > 0;
  return { rank, cost: Math.max(0, Math.round(cost)), cdSec, cast: rank.cast, learned };
}

/* ---------------- Tooltip ---------------- */
const tip = $('#tooltip');
function showTip(e, build) {
  tip.innerHTML = build();
  tip.style.display = 'block';
  moveTip(e);
}
function moveTip(e) {
  const pad = 14;
  let x = e.clientX + pad, y = e.clientY + pad;
  const r = tip.getBoundingClientRect();
  if (x + r.width > innerWidth - 8)  x = e.clientX - r.width - pad;
  if (y + r.height > innerHeight - 8) y = e.clientY - r.height - pad;
  tip.style.left = x + 'px'; tip.style.top = y + 'px';
}
function hideTip() { tip.style.display = 'none'; }
document.addEventListener('mousemove', e => { if (tip.style.display === 'block') moveTip(e); });

function abilityTip(a) {
  const info = castableInfo(a);
  const stats = computeStats(state);
  let dmgLine = '';
  if (info) {
    const d = abilityDamage(a, info.rank, state, stats, 3);
    // 连击点只影响终结技：非终结技不显示「3 连击点」字样
    const dmgTag = FINISHERS.has(a.en)
      ? `，3 连击点时期望 ≈ <b class="mono" style="color:var(--green)">${fmt(d.dmg)}</b>`
      : `，期望伤害 ≈ <b class="mono" style="color:var(--green)">${fmt(d.dmg)}</b>`;
    if (d) dmgLine = `<div class="tt-note">本模拟器估算：${d.note}${d.dmg ? dmgTag : ''}</div>`;
  }
  return () => `
    <div class="tt-head"><img src="${ICON(a.icon)}" alt="">
      <div><div class="tt-name">${a.name}</div>
      <div class="tt-sub">${info ? (info.cost ? info.cost + ' 能量 · ' : '') + (info.cast || '瞬发') + (info.cdSec ? ` · CD ${fmt1(info.cdSec)}s` : '') : '数据缺失'}${a.en ? ` · ${a.en}` : ''}</div></div>
    </div>
    <div class="tt-text">${info ? (info.rank?.text || '') : '该技能暂无 Forever 数据。'}</div>
    ${dmgLine}
    ${info && !info.learned ? `<div class="tt-note" style="color:var(--red)">${a.talentOnly ? `需天赋「${a.name}」` : `需要等级 ${info.rank?.level ?? '?'}，当前 ${state.level} 级未学会。`}</div>` : ''}`;
}

/* ---------------- Tab 1: 人物 ---------------- */
function renderCharBase() {
  $('#brand-icon').src = ICON('class_rogue');
  $('#char-icon').src = ICON('ability_rogue_eviscerate');
  $('#lv-num').textContent = state.level;

  // 攻强 / 暴击 / 命中：用户直接输入最终值（天赋加成仍会叠加）
  const bindNum = (id, key, min, max) => {
    const inp = $(id);
    inp.value = state[key];
    inp.oninput = () => {
      state[key] = Math.max(min, Math.min(max, +inp.value || 0));
      renderStats(); renderTimelineStack();
    };
  };
  bindNum('#ap-input', 'baseAp', 0, 9999);
  bindNum('#crit-input', 'baseCrit', 0, 100);
  bindNum('#hit-input', 'baseHit', 0, 100);

  $('#level').oninput = e => { state.level = +e.target.value; renderAll(); };
  $('#level').value = state.level;
  $('#level-val').textContent = state.level;
  const regenSel = $('#regen');
  regenSel.value = String(state.regen);
  regenSel.onchange = e => { state.regen = +e.target.value; renderTimelineStack(); };
  const seInput = $('#start-energy');
  seInput.value = state.startEnergy;
  seInput.oninput = e => { state.startEnergy = Math.max(0, Math.min(120, +e.target.value || 0)); renderTimelineStack(); };
  const poisedSel = $('#poised');
  poisedSel.value = state.poised ? 'on' : 'off';
  poisedSel.onchange = e => { state.poised = e.target.value === 'on'; renderTimelineStack(); };
  const ruthlessSel = $('#ruthless');
  if (ruthlessSel) {
    ruthlessSel.value = state.ruthlessOn ? 'on' : 'off';
    ruthlessSel.onchange = e => { state.ruthlessOn = e.target.value === 'on'; renderTimelineStack(); };
  }
  $('#poisoned').onchange = e => { state.poisoned = e.target.checked; renderTimelineStack(); };
}

/* 武器：仅类型 / 伤害区间 / 速度（不考虑特殊武器的额外效果） */
function renderWeapons() {
  for (const hand of ['mh', 'oh']) {
    const w = state.weapons[hand];
    const bind = (id, key) => {
      const inp = $(`#${id}`);
      inp.value = w[key];
      inp.oninput = () => {
        w[key] = key === 'speed' ? Math.max(0.1, Math.min(4, +inp.value || 1.8)) : Math.max(0, +inp.value || 0);
        renderStats(); renderTimelineStack();
      };
    };
    bind(`${hand}-min`, 'min'); bind(`${hand}-max`, 'max'); bind(`${hand}-speed`, 'speed');
    const t = $(`#${hand}-type`);
    t.value = w.type;
    t.onchange = () => { w.type = t.value; renderStats(); renderTimelineStack(); };
  }
}

function renderStats() {
  const s = computeStats(state);
  const mods = talentMods(state);
  const mit = targetMitigation(state, mods);
  const hit = targetHitPct(state, mods);
  const mh = state.weapons.mh, oh = state.weapons.oh;
  const mhHit = weaponHit(mh, s.ap), ohHit = weaponHit(oh, s.ap) * (1 + mods.dwSpec);
  const instP = state.instPoison ? bestInstantPoison(state.level, s.ap) : 0;   // 含 AP 1% 加成（1.60.1.71309）
  let whiteDps = mhHit / mh.speed + ohHit * 0.5 / oh.speed;
  whiteDps *= (1 + s.critPct / 100) * (1 - mit) * (hit / 100);
  if (state.instPoison) whiteDps += (1 / mh.speed + 0.5 / oh.speed) * 0.2 * instP;
  const cards = [
    ['攻击强度', fmt(s.ap)],
    ['近战暴击', fmt1(s.critPct) + '<small>%</small>'],
    ['最大能量', fmt(mods.maxEnergy) + (mods.vigor ? '<small>精力+' + mods.vigor + '</small>' : '')],
    ['主手均伤', fmt(mhHit)],
    ['副手均伤', fmt(ohHit)],
    ['白字 DPS', fmt1(whiteDps)],
    ['目标物理减伤', fmt1(mit * 100) + '<small>%</small>'],
    ['命中率(目标)', fmt1(hit) + '<small>%</small>'],
  ];
  $('#stats-summary').innerHTML = cards.map(([k, v]) =>
    `<div class="stat-card${k === '白字 DPS' ? ' hl' : ''}"><div class="k">${k}</div><div class="v">${v}</div></div>`).join('');
  state._whiteDps = whiteDps;
  state._stats = s;
}

/* ---------------- Tab 2: 目标 ---------------- */
function renderTarget() {
  const sel = $('#target-race');
  sel.innerHTML = TARGET_RACES.map(r => `<option value="${r.id}">${r.name}</option>`).join('');
  sel.value = state.target.race;
  sel.onchange = () => { state.target.race = sel.value; renderTarget(); renderStats(); renderTimelineStack(); };

  $('#tlv-num').textContent = state.target.level;
  $('#target-level-val').textContent = state.target.level;
  $('#target-level').oninput = e => { state.target.level = +e.target.value; renderTarget(); renderStats(); renderTimelineStack(); };
  $('#target-armor').value = state.target.armor;
  $('#target-armor').oninput = e => { state.target.armor = Math.max(0, +e.target.value || 0); renderTarget(); renderStats(); renderTimelineStack(); };
  $('#target-armor-preset').onchange = e => {
    state.target.armor = +e.target.value;
    $('#target-armor').value = state.target.armor;
    renderTarget(); renderStats(); renderTimelineStack();
  };
  $('#target-type').value = state.target.type;
  $('#target-type').onchange = e => { state.target.type = e.target.value; renderStats(); renderTimelineStack(); };

  const mods = talentMods(state);
  const mit = targetMitigation(state, mods);
  const hit = targetHitPct(state, mods);
  const diff = state.target.level - state.level;
  const race = TARGET_RACES.find(r => r.id === state.target.race) || TARGET_RACES[0];
  const ccNote = race.id === 'none' ? '无控制抗性' :
    `昏迷时长 ×${race.stun}（5 点肾击 6s → ${(6 * race.stun).toFixed(1)}s）`;
  $('#target-readout').innerHTML = `
    <div class="tr-card"><div class="k">物理伤害减免</div><div class="v">${fmt1(mit * 100)}<small>%</small></div></div>
    <div class="tr-card"><div class="k">你的命中率</div><div class="v">${fmt1(hit)}<small>%</small></div></div>
    <div class="tr-card"><div class="k">等级差</div><div class="v">${diff > 0 ? '+' + diff : diff}<small>${diff > 3 ? ' · 首领级' : ''}</small></div></div>
    <div class="tr-card"><div class="k">控制抗性</div><div class="v" style="font-size:11.5px">${ccNote}</div></div>
    ${mods.ignoreArmor ? `<div class="tr-card"><div class="k">锯齿利刃破甲</div><div class="v">忽略 ${fmt1(mods.ignoreArmor * 100)}<small>% 护甲</small></div></div>` : ''}`;
}

/* ---------------- Tab 3: 天赋 ---------------- */
function talentTooltip(tree, talent) {
  const pts = talentRank(talent.name);
  const cur = talent.rankTexts[Math.max(0, pts - 1)] || talent.rankTexts[0];
  return () => `
    <div class="tt-head"><img src="${ICON(talent.icon)}" alt="">
      <div><div class="tt-name">${talent.name}</div>
      <div class="tt-sub">${tree.name} · 第 ${talent.tier + 1} 层 · 最高 ${talent.maxRank} 点${talent.en ? '' : ''}</div></div>
    </div>
    <div class="tt-text">${cur}</div>
    ${talent.cost || talent.cooldownSec ? `<div class="tt-sub">${talent.cost || ''}${talent.cooldownSec ? ' · CD ' + fmt1(talent.cooldownSec) + 's' : ''}</div>` : ''}
    ${pts > 0 ? `<div class="tt-note">当前已点 ${pts}/${talent.maxRank}。</div>` : `<div class="tt-note">未加点。本树投入 ${talent.tier * 5} 点解锁本层${talent.prereqName ? `，前置：${talent.prereqName} ≥1 点` : ''}。</div>`}
    ${talent.changes?.length ? `<div class="tt-note">Forever 改动：${talent.changes.join('；')}</div>` : ''}`;
}

function talentUnlocked(tree, talent) {
  const spent = tree.talents.reduce((s, x) => s + talentRank(x.name), 0);
  if (spent < talent.tier * 5) return false;
  if (talent.prereqId) {
    const dep = findTalentById(tree, talent.prereqId);
    if (dep && talentRank(dep.name) < 1) return false;
  }
  return true;
}

/**
 * 天赋状态修复：按「层级从浅到深」重放加点，只保留每一步都合法的部分。
 * 用于清洗历史遗留的非法状态（旧版本退点 bug 期间保存的 localStorage / 方案）。
 */
function sanitizeTalents() {
  const total = totalTalentPts();
  for (const tr of TALENTS) {
    const ordered = [...tr.talents].sort((a, b) => a.tier - b.tier);
    for (const t of ordered) {
      const saved = talentRank(t.name);
      if (saved <= 0) continue;
      delete state.talents[t.name];
      for (let i = 0; i < saved; i++) {
        if (!talentUnlocked(tr, t) || spentTalentPts() >= total) break;
        state.talents[t.name] = i + 1;
      }
    }
  }
}

function renderTalents() {
  const box = $('#talent-trees');
  box.innerHTML = '';
  const total = totalTalentPts(), spent = spentTalentPts();
  $('#talent-pts').textContent = `天赋点：${spent} / ${total}（等级 ${state.level}）`;
  $('#tab-points').textContent = `天赋 ${spent}/${total}`;
  $('#btn-talent-reset').onclick = () => { state.talents = {}; renderTalents(); renderSkillList(); renderStats(); renderTimelineStack(); };

  for (const tree of TALENTS) {
    const treeBox = el('div', 'talent-tree');
    const treeSpent = tree.talents.reduce((s, x) => s + talentRank(x.name), 0);
    treeBox.appendChild(el('div', 'talent-tree-head',
      `<img src="${ICON(tree.icon)}" alt=""><span>${tree.name}</span><span class="tp">${treeSpent}</span>`));
    const grid = el('div', 'talent-grid');
    const maxTier = Math.max(...tree.talents.map(x => x.tier));
    const rows = maxTier + 1;
    grid.style.gridTemplateRows = `repeat(${rows}, var(--node))`;
    // 前置连线（SVG 覆盖在网格上，坐标以「格」为单位）
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'talent-links');
    svg.setAttribute('viewBox', `0 0 4 ${rows}`);
    svg.setAttribute('preserveAspectRatio', 'none');
    for (const t of tree.talents) {
      if (!t.prereqId) continue;
      const dep = tree.talents.find(x => x.id === t.prereqId);
      if (!dep) continue;
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', dep.col + 0.5);
      line.setAttribute('y1', dep.tier + 0.5);
      line.setAttribute('x2', t.col + 0.5);
      line.setAttribute('y2', t.tier + 0.5);
      line.setAttribute('class', `lk${talentRank(dep.name) > 0 ? ' on' : ''}`);
      svg.appendChild(line);
    }
    grid.appendChild(svg);
    for (let row = 0; row <= maxTier; row++) {
      for (let col = 0; col < 4; col++) {
        const talent = tree.talents.find(x => x.tier === row && x.col === col);
        if (!talent) { grid.appendChild(el('div', 'talent-node empty')); continue; }
        const pts = talentRank(talent.name);
        const unlocked = talentUnlocked(tree, talent);
        const node = el('div', `talent-node${pts > 0 ? ' has' : ''}${pts >= talent.maxRank ? ' maxed' : ''}${unlocked ? '' : ' locked'}`);
        const btn = el('button');
        btn.innerHTML = `<img src="${ICON(talent.icon)}" alt="">`;
        const canAdd = unlocked && pts < talent.maxRank && spent < total;
        btn.onclick = () => {
          if (!canAdd) return;
          state.talents[talent.name] = pts + 1;
          renderTalents(); renderSkillList(); renderStats(); renderTimelineStack();
        };
        btn.oncontextmenu = e => {
          e.preventDefault();
          if (pts === 0) return;
          // 层级门槛：每个已加点天赋所在层 N 的解锁点数（N*5），
          // 退点后必须仍由「更浅层」的点数满足 —— 保证永远可以从最深往浅退点，不会卡死。
          const lower = tier => tree.talents.reduce((s, y) => s + (y.tier < tier ? talentRank(y.name) : 0), 0);
          for (const x of tree.talents) {
            const eff = (x === talent) ? pts - 1 : talentRank(x.name);
            if (eff <= 0) continue;
            if (x.tier > talent.tier && lower(x.tier) - 1 < x.tier * 5) return;
            // 前置门槛：不得把已加点的下游天赋的前置清空
            if (x.prereqId === talent.id && pts - 1 < 1) return;
          }
          state.talents[talent.name] = pts - 1;
          renderTalents(); renderSkillList(); renderStats(); renderTimelineStack();
        };
        node.appendChild(btn);
        node.appendChild(el('span', 'tn-rank', `${pts}/${talent.maxRank}`));
        node.addEventListener('mouseenter', e => showTip(e, talentTooltip(tree, talent)));
        node.addEventListener('mouseleave', hideTip);
        grid.appendChild(node);
      }
    }
    treeBox.appendChild(grid);
    box.appendChild(treeBox);
  }
  fitTalentNodes();
  renderBuildSide();
}

/* 天赋格保持正方形，整棵树按可用高度缩放（经典天赋树的窄长比例，无滚动条） */
function fitTalentNodes() {
  const trees = $('#talent-trees');
  if (!trees || !trees.clientHeight) return;
  const tree = trees.querySelector('.talent-tree');
  const grid = trees.querySelector('.talent-grid');
  if (!tree || !grid) return;
  const head = tree.querySelector('.talent-tree-head');
  const rows = (grid.style.gridTemplateRows.match(/repeat\((\d+)/) || [0, 7])[1] | 0;
  const GAP = 7, PAD_V = 22;
  const avail = trees.clientHeight - head.offsetHeight - PAD_V - (rows - 1) * GAP;
  let n = Math.floor(avail / rows);
  n = Math.max(34, Math.min(58, n));
  trees.style.setProperty('--node', `${n}px`);
}
window.addEventListener('resize', fitTalentNodes);

/* ---------------- 本地持久化（localStorage） ---------------- */
const LS_KEY = 'rcd-rogue-designer-v2';
const LS_FIELDS = ['level','race','regen','startEnergy','poised','ruthlessOn',
                   'baseAp','baseCrit','baseHit','talents','target','weapons','poisoned','instPoison','releaseEnd',
                   'timelines','activeTl'];

function saveState() {
  try {
    const snap = {};
    for (const k of LS_FIELDS) snap[k] = state[k];
    // 剥离派生数据 _sim（体积大，且可重算），避免撑爆 localStorage 导致保存失败/丢失
    snap.timelines = state.timelines.map(t => {
      const { _sim, ...rest } = t;
      return rest;
    });
    snap.savedAt = Date.now();
    localStorage.setItem(LS_KEY, JSON.stringify(snap));
  } catch (e) { /* 存储不可用时静默降级 */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw);
    if (!s || typeof s !== 'object') return false;
    for (const k of LS_FIELDS) {
      if (s[k] === undefined || s[k] === null) continue;
      if (typeof state[k] === 'object' && state[k] !== null) {
        Object.assign(state[k], s[k]);
      } else {
        state[k] = s[k];
      }
    }
    // 旧版单时间轴数据迁移
    if (s.casts && !s.timelines) {
      state.timelines = [{ id: 'tl-1', name: '时间轴 1', casts: s.casts }];
      state.activeTl = 0;
    }
    // 旧版装备栏口径迁移：按旧公式折算为最终 攻强/暴击/命中
    if (s.baseAp === undefined) {
      const race = RACES.find(r => r.id === state.race) || RACES[0];
      const lv = state.level;
      const g = Object.values(s.gear || {}).reduce((acc, x) => {
        acc.str += x.str || 0; acc.agi += x.agi || 0; acc.sta += x.sta || 0;
        acc.ap += x.ap || 0; acc.crit += x.crit || 0; acc.hit += x.hit || 0;
        return acc;
      }, { str: 0, agi: 0, sta: 0, ap: 0, crit: 0, hit: 0 });
      const str = race.str + LEVEL_GROWTH.str * (lv - 1) + g.str;
      const agi = race.agi + LEVEL_GROWTH.agi * (lv - 1) + g.agi;
      state.baseAp = Math.max(0, Math.round(str + agi + 2 * lv - 20 + g.ap));
      state.baseCrit = Math.max(0, Math.round(agi / (0.4833 * lv) + g.crit));
      state.baseHit = Math.max(0, Math.round(g.hit));
    }
    // 时间轴数据规范化
    if (!Array.isArray(state.timelines) || !state.timelines.length) {
      state.timelines = [{ id: 'tl-1', name: '时间轴 1', casts: {} }];
    }
    state.timelines.forEach(t => { if (!t.casts) t.casts = {}; if (!t.id) t.id = 'tl-' + (++state._tlSeq); if (t.showCasts === undefined) t.showCasts = false; });
    state.activeTl = Math.max(0, Math.min(state.timelines.length - 1, +state.activeTl || 0));
    state._tlSeq = state.timelines.reduce((m, t) => {
      const n = parseInt((t.id || '').replace(/\D/g, ''));
      return Math.max(m, isNaN(n) ? 0 : n);
    }, 1);
    // 基本合法性约束
    state.level = Math.max(1, Math.min(60, +state.level || 60));
    // 旧快照中的 tlLen 字段已废弃（时长现由技能推导），读入时忽略
    state.regen = [10,20,30,40].includes(+state.regen) ? +state.regen : 10;
    state.startEnergy = Math.max(0, Math.min(120, +state.startEnergy || 100));
    state.race = RACES.some(r => r.id === state.race) ? state.race : 'human';
    state.target.level = Math.max(1, Math.min(63, +state.target.level || 60));
    state.target.armor = Math.max(0, Math.min(20000, +state.target.armor || 0));
    state.target.race = TARGET_RACES.some(r => r.id === state.target.race) ? state.target.race : 'none';
    state.target.type = ['humanoid','other'].includes(state.target.type) ? state.target.type : 'humanoid';
    for (const hand of ['mh','oh']) {
      const w = state.weapons[hand];
      w.min = Math.max(0, +w.min || 0);
      w.max = Math.max(0, +w.max || 0);
      w.speed = Math.max(0.1, Math.min(4, +w.speed || 1.8));
      if (!['sword','dagger','mace','fist'].includes(w.type)) w.type = 'sword';
      if (!w.presetId) w.presetId = 'custom';
    }
    for (const tl of state.timelines) {
      for (const t of Object.values(tl.casts)) {
        if (!findAbility(t)) delete tl.casts[Object.keys(tl.casts).find(k => tl.casts[k] === t)];
      }
    }
    // 排除未知天赋
    const known = new Set(TALENTS.flatMap(tr => tr.talents.map(x => x.name)));
    for (const k of Object.keys(state.talents)) if (!known.has(k)) delete state.talents[k];
    sanitizeTalents();   // 清洗历史遗留的非法加点（旧版退点 bug 期间保存的状态）
    return true;
  } catch (e) { return false; }
}

/* ---------------- Tab 切换 ---------------- */
function initTabs() {
  document.querySelectorAll('.tab').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.tab-page').forEach(p => p.classList.toggle('active', p.id === `tab-${btn.dataset.tab}`));
      if (btn.dataset.tab === 'talents') fitTalentNodes();
    };
  });
}

/* ---------------- 技能栏 ---------------- */
function renderSkillList() {
  const list = $('#skill-list');
  list.innerHTML = '';
  const q = ($('#skill-search').value || '').trim().toLowerCase();
  $('#skill-search').oninput = renderSkillList;

  for (const cat of CATEGORIES) {
    const items = ABILITIES.filter(a => cat.match(a) &&
      (!q || a.name.toLowerCase().includes(q) || (a.en || '').toLowerCase().includes(q)));
    if (!items.length) continue;
    list.appendChild(el('div', 'skill-cat-title', cat.label));
    for (const a of items) {
      const info = castableInfo(a);
      const canCast = CASTABLE.has(a.en) && info && info.learned;
      const row = el('div', 'skill-item' + (canCast ? '' : ' locked'));
      row.draggable = !!canCast;
      const costHtml = info
        ? (info.cost ? `<span class="sk-cost">${info.cost}<span style="font-size:8px">⚡</span></span>` : `<span class="sk-cost nonumber">${info.cdSec ? 'CD' : '—'}</span>`)
        : '';
      const badges = (STEALTHED.has(a.en) ? '<span class="sk-badge stealth">潜</span>' : '') +
        (FINISHERS.has(a.en) ? '<span class="sk-badge">终结</span>' : '');
      row.innerHTML = `
        <img src="${ICON(a.icon)}" alt="" loading="lazy">
        <div>
          <div class="sk-name">${a.name}${badges}</div>
          <div class="sk-meta">${a.en || ''} · ${a.ranks.length || 1} 级${a.talentOnly ? ' · 天赋' : ''}</div>
        </div>
        ${costHtml}`;
      if (canCast) {
        row.addEventListener('dragstart', e => {
          e.dataTransfer.setData('text/ability', a.en);
          e.dataTransfer.effectAllowed = 'copyMove';
          hideTip();
        });
        // 双击：放到当前时间轴「最近一次可释放」的秒位（能量够、不在冷却、公CD不冲突）
        row.ondblclick = () => smartPlace(a);
        row.title = '拖入时间轴 · 双击自动放到最近可释放的秒位';
      }
      row.addEventListener('mouseenter', e => showTip(e, abilityTip(a)));
      row.addEventListener('mouseleave', hideTip);
      list.appendChild(row);
    }
  }
}

/** 双击技能：放入当前时间轴「最近一次可释放」的秒位
 *  从最后一个技能之后开始向后逐秒试探（模拟整个时间轴），
 *  该次施放判定 ok（能量够、CD 转好、连击点足够、武器需求满足、公CD不冲突）即采纳。 */
function smartPlace(a) {
  const tl = state.timelines[state.activeTl];
  const keys = Object.keys(tl.casts).map(Number).filter(x => !isNaN(x));
  const start = keys.length ? Math.max(...keys) + 1 : 0;
  const HORIZON = 180;
  for (let t = start; t <= HORIZON; t++) {
    const cur = Array.isArray(tl.casts[t]) ? tl.casts[t] : (tl.casts[t] != null ? [tl.casts[t]] : []);
    // 本技能占用公CD，而目标秒已有公CD技能 → 看下一秒
    if (!NO_GCD.has(a.en) && cur.some(id => { const x = findAbility(id); return x && !NO_GCD.has(x.en); })) continue;
    // 试放并整体模拟
    const trial = {};
    for (const k of Object.keys(tl.casts)) trial[k] = Array.isArray(tl.casts[k]) ? [...tl.casts[k]] : [tl.casts[k]];
    const list = [...cur, a.en];
    trial[t] = list;
    const sim = simulate(trial);
    const r = (sim.results[t] || [])[list.length - 1];
    if (r && r.ok) {
      tl.casts[t] = list;
      renderTimelineStack();   // 渲染 + 持久化
      return;
    }
  }
  alert(`「${a.name}」在 ${HORIZON} 秒内找不到可释放的秒位（检查能量 / 冷却 / 连击点 / 武器需求）。`);
}

/* ---------------- 模拟 ---------------- */
function abilityCritBonus(en, mods) {
  if (en === 'Backstab') return mods.critBS * 100;
  if (en === 'Mutilate') return mods.critMutilate * 100;
  if (en === 'Ambush') return mods.critAmbush * 100;
  return 0;
}

/** 武器需求（匕首系技能）：不满足时返回原因，满足返回 null */
function abilityRequirement(en, state) {
  const mh = state.weapons.mh, oh = state.weapons.oh;
  if (en === 'Backstab' || en === 'Ambush') return mh.type !== 'dagger' ? '需主手匕首' : null;
  if (en === 'Mutilate') return (mh.type !== 'dagger' || oh.type !== 'dagger') ? '需双持匕首' : null;
  return null;
}

/* 流血类 DoT：无视护甲、不暴击 */
const BLEED = new Set(['Rupture', 'Garrote']);

/** 持续性技能（DoT）在时间轴上的区间信息；非 DoT 返回 null */
function dotInfo(en, rank, cp, mods) {
  const t = rank?.text || '';
  if (en === 'Rupture') {
    const mm = t.match(new RegExp(cp + '点：\\s*\\d+点伤害，持续(\\d+)秒'));
    const dur = (mm ? +mm[1] : 12) + 6 * (mods.bloodSpatter || 0);
    return { label: '割裂', dur, color: 'dot-bleed', note: '流血 DoT（无视护甲、不暴击）' };
  }
  if (en === 'Garrote') {
    const m = t.match(/在(\d+)秒内/);
    const dur = (m ? +m[1] : 18) + 9 * (mods.bloodSpatter || 0);
    return { label: '绞喉', dur, color: 'dot-bleed', note: '流血 DoT（无视护甲、不暴击）' };
  }
  if (en === 'Death Mark') {
    return { label: '死亡印记', dur: 6, color: 'dot-mark', burst: true, note: '储存 6 秒后爆发结算' };
  }
  return null;
}

/** 蓄势待发（Poised）：非战斗满能量时，下一个技能能量消耗 −10（沉着再 −5/−10） */
/** 起手能量：输入 ≥100 视为「满能量」，等于当前能量上限（含精力加成） */
function startEnergyOf(maxE) {
  return state.startEnergy >= 100 ? maxE : Math.min(state.startEnergy, maxE);
}

function poisedReduction() {
  if (!state.poised) return 0;
  const a = findAbility('Poised');
  const learned = a && state.level >= (a.level ?? 18);
  if (!learned) return 0;
  const maxE = talentMods(state).maxEnergy;
  if (startEnergyOf(maxE) < maxE) return 0;   // 蓄势待发需满能量脱战
  return 10 + talentMods(state).poisedExtra;
}

function simulate(casts) {
  // 战斗窗口始终由拖入的技能决定：模拟到最后一次施放 + 30s 余量（覆盖 DoT 与死亡印记结算）
  const castKeys = Object.keys(casts).map(Number).filter(x => !isNaN(x));
  const lastCast = castKeys.length ? Math.max(...castKeys) : -1;
  const n = lastCast < 0 ? 0 : lastCast + 31;
  const perTick = state.regen * 0.1;
  const energyAt = [], cpAt = [], results = [];
  const stats = computeStats(state);
  const mods = talentMods(state);
  const maxE = mods.maxEnergy;
  state._mods = mods; state._stats = stats;
  const hitPct = targetHitPct(state, mods);
  const poised = poisedReduction();
  const firstCastT = Math.min(...Object.keys(casts).map(Number).filter(x => !isNaN(x)), Infinity);
  let energy = startEnergyOf(maxE), cp = 0;   // 起手能量（满能量时 = 当前上限）
  let arUntil = -1, cbReady = false, ksUntil = -1;
  let eaUntil = -1, eaArmor = 0, hemoUntil = -1;   // 破甲 / 出血减益
  let sndUntil = -1, bfUntil = -1;                 // 切割 / 剑刃乱舞 攻速增益
  const cdMap = {}, series = [];
  let totalDmg = 0, totalCasts = 0, badCasts = 0;
  const ccWindows = [], dotWindows = [], deathMarks = [], buffWindows = [];
  let csLastEnd = null;
  let bootDiscount = false;                 // 靴中剑：刺击触发后，下一个终结技 −10 能量

  // 破甲生效期间的物理减免（减甲 + 锯齿利刃忽略护甲）
  const mitAt = t => {
    const armor = Math.max(0, (state.target.armor || 0) - (t < eaUntil ? eaArmor : 0));
    const eff = armor * (1 - Math.min(0.6, mods.ignoreArmor || 0));
    const K = 400 + 85 * state.level;
    return Math.min(0.75, eff / (eff + K));
  };

  for (let k = 0; k <= n * 10; k++) {
    const t = k / 10;
    if (Number.isInteger(t) && casts[t] != null) {
      // 同一秒可放置多个技能（无公CD 的技能可与常规技能叠加）
      const castList = Array.isArray(casts[t]) ? casts[t] : [casts[t]];
      const resList = [];
      let gcdUsed = false, poisedUsed = false;
      for (const castId of castList) {
      const a = findAbility(castId);
      const info = a && castableInfo(a);
      let res = { ok: false, why: '', dmg: 0, cpAfter: cp, energyAfter: energy };
      if (!a || !info || !info.learned) {
        res.why = info ? (info.learned ? '数据缺失' : (a?.talentOnly ? '未点天赋' : '未学会')) : '数据缺失';
        badCasts++;
      } else if (!NO_GCD.has(a.en) && gcdUsed) {
        // 公共冷却：同一秒内只能有一个占用公CD的技能
        res.why = '公CD冲突（同秒已有技能）';
        badCasts++;
      } else {
        let cost = info.cost;
        if (t === firstCastT && poised && !poisedUsed) cost = Math.max(0, cost - poised);
        if (FINISHERS.has(a.en) && bootDiscount) { cost = Math.max(0, cost - 10); bootDiscount = false; }   // 靴中剑减耗
        res.costPaid = cost;
        const cd = Math.max(info.cdSec, 1);
        const req = abilityRequirement(a.en, state);
        if ((cdMap[a.en] ?? -1) > t) { res.why = `冷却中（剩 ${fmt1(cdMap[a.en] - t)}s）`; badCasts++; }
        else if (energy < cost) { res.why = `能量不足（差 ${fmt1(cost - energy)}）`; badCasts++; }
        else if (FINISHERS.has(a.en) && cp === 0) { res.why = '无连击点'; badCasts++; }
        else if (req) { res.why = req; badCasts++; }
        else {
          energy -= cost;
          const cpBefore = cp;
          const d = abilityDamage(a, info.rank, state, stats, cp);
          let dmg = d ? d.dmg : 0;
          const bleed = BLEED.has(a.en);
          // 出血减益：割裂/绞喉伤害 +15%（快照）
          if ((a.en === 'Rupture' || a.en === 'Garrote') && t < hemoUntil) dmg *= 1.4;   // 出血易伤 +40%（1.60.1.71309）
          let targetMul = (1 - (bleed ? 0 : mitAt(t))) * (d?.noMiss ? 1 : hitPct / 100);
          if (t < ksUntil) targetMul *= (1 + mods.impKidney);
          if (dmg > 0) dmg *= targetMul;
          let critPct = stats.critPct + abilityCritBonus(a.en, mods);
          if (cbReady && dmg > 0) { critPct = 100; cbReady = false; }
          const critMul = 2 + (LETHALITY_SET.has(a.en) ? mods.lethality : 0);
          if (dmg > 0 && !bleed) dmg *= 1 + (critPct / 100) * (critMul - 1);
          let eaRefundNote = '';
          if (d) {
            let dcp = d.cp;
            if (dcp > 0) {
              const critHappens = Math.min(100, critPct) / 100;
              dcp += critHappens * mods.sealFate;
              if (['Ambush','Garrote','Cheap Shot'].includes(a.en)) dcp += mods.initiative;
            } else if (dcp < 0) {
              dcp += state.ruthlessOn ? mods.ruthless : 0;   // 无情返点默认不触发
            }
            cp = Math.round(Math.max(0, Math.min(5, cp + dcp)));
            // 强化破甲：以 5 个连击点施放时返还 1/2 个连击点
            if (a.en === 'Expose Armor' && cpBefore === 5 && mods.eaRefund) {
              cp = Math.min(5, cp + mods.eaRefund);
              eaRefundNote = ` · 强化破甲返还 ${mods.eaRefund} 连击点`;
            }
            if (d.buff?.ar) arUntil = t + d.buff.ar;
            if (d.buff?.cb) cbReady = true;
            if (d.buff?.hemoDur) hemoUntil = t + d.buff.hemoDur;
            if (d.buff?.eaArmor != null) { eaUntil = t + d.buff.eaDur; eaArmor = d.buff.eaArmor; }
          }
          if (a.en === 'Shank' && d) {
            energy = Math.min(maxE, energy + (d.energyBack || 25));
            if (mods.shankCp) bootDiscount = true;   // 靴中剑：下一终结技 −10 能量
          }
          if (FINISHERS.has(a.en) && mods.relentless) {
            energy = Math.min(maxE, energy + mods.relentless * cpBefore * 25);
          }
          if (d?.buff?.deathMark) {
            deathMarks.push({ start: t, end: t + 6, storePct: d.buff.deathMark.storePct, cap: d.buff.deathMark.cap, accumulated: 0, burst: 0, done: false });
          }
          cdMap[a.en] = info.cdSec ? t + cd : t + 1;
          if (!NO_GCD.has(a.en)) gcdUsed = true;
          const isFirstOfBattle = t === firstCastT && !poisedUsed;
          if (t === firstCastT) poisedUsed = true;
          totalDmg += dmg; totalCasts++;
          res = { ok: true, dmg, doT: bleed, costPaid: cost, cpAfter: cp, energyAfter: energy, note: (d ? d.note : '') + eaRefundNote, opener: isFirstOfBattle && poised > 0 };
          const cc = ccInfo(a.en, info.rank, cpBefore);
          if (cc) {
            let dur = cc.dur;
            if (a.en === 'Gouge') dur += mods.gougeDur;
            let dr = false;
            if (a.en === 'Cheap Shot') {
              if (csLastEnd != null && t < csLastEnd + 16) { dur = Math.round(dur / 2 * 10) / 10; dr = true; }
              csLastEnd = t + dur;
            }
            dur = Math.round(dur * ccDurationMul(cc.type, state.target) * 10) / 10;
            res.cc = { ...cc, dur, dr };
            ccWindows.push({ start: t, ...cc, dur, dr, name: a.name, icon: a.icon });
            if (a.en === 'Kidney Shot') ksUntil = t + dur;
          }
          const dot = dotInfo(a.en, info.rank, cpBefore, mods);
          if (dot && d) {
            dotWindows.push({ start: t, dur: dot.dur, name: a.name, label: dot.label, color: dot.color, dmg, note: dot.note });
          }
          // 增益/减益窗口（破甲、出血、切割、剑刃乱舞、冲动）
          if (d?.buff?.eaArmor != null) {
            eaUntil = t + d.buff.eaDur; eaArmor = d.buff.eaArmor;
            buffWindows.push({ start: t, dur: d.buff.eaDur, name: a.name, label: `破甲 ${d.buff.eaArmor}`, color: 'buff-ea', note: '目标护甲降低' });
          }
          if (d?.buff?.hemoDur) {
            hemoUntil = t + d.buff.hemoDur;
            buffWindows.push({ start: t, dur: d.buff.hemoDur, name: a.name, label: '出血', color: 'buff-hemo', note: '割裂/绞喉伤害 +40%' });
          }
          if (d?.buff?.sndDur) {
            sndUntil = t + d.buff.sndDur;
            buffWindows.push({ start: t, dur: d.buff.sndDur, name: a.name, label: '切割 攻速+30%', color: 'buff-snd', note: `近战攻击速度 +30%，持续 ${Math.round(d.buff.sndDur)} 秒（影响白字伤害）` });
          }
          if (d?.buff?.bf) {
            bfUntil = t + d.buff.bf;
            buffWindows.push({ start: t, dur: d.buff.bf, name: a.name, label: '乱舞 攻速+20%', color: 'buff-bf', note: '近战攻击速度 +20%（影响白字伤害）' });
          }
          if (d?.buff?.ar) {
            arUntil = t + d.buff.ar;
            buffWindows.push({ start: t, dur: d.buff.ar, name: a.name, label: '冲动 能量×2', color: 'buff-ar', note: '能量回复速度 +100%' });
          }
        }
      }
      resList.push(res);
      }
      results[t] = resList;
    }
    if (Number.isInteger(t)) { energyAt[t] = energy; cpAt[t] = cp; }
    series.push(energy);
    energy = Math.min(maxE, energy + perTick * (t < arUntil ? 2 : 1));
  }

  for (let i = 0; i < n; i++) {
    for (const r of (results[i] || [])) {
      if (r && r.ok && r.dmg > 0) {
        for (const w of ccWindows) {
          if (w.breakable && !w.brokenAt && i > w.start && i < w.start + w.dur) {
            w.brokenAt = i;
            r.breaksCc = w.name;
          }
        }
      }
    }
  }
  // 死亡印记：结算储存伤害（含流血 DoT 在 6 秒窗口内的按比例贡献，绞喉/割裂 ×2）
  for (const dm of deathMarks) {
    let stored = 0;
    // 1) 窗口内瞬时伤害（排除流血 DoT，因其按占比单独计算）
    for (let tt = Math.floor(dm.start) + 1; tt < dm.end; tt++) {
      for (const r of (results[tt] || [])) {
        if (r && r.ok && r.dmg > 0 && !r.doT) stored += r.dmg;
      }
    }
    // 2) 窗口内流血 DoT 的按比例贡献（绞喉/割裂 ×2）
    for (const w of dotWindows) {
      if (!(w.dmg > 0)) continue;
      const s = Math.max(dm.start, w.start);
      const e = Math.min(dm.end, w.start + w.dur);
      if (e > s) {
        const mult = (w.name === '绞喉' || w.name === '割裂') ? 2 : 1;
        stored += w.dmg * ((e - s) / w.dur) * mult;
      }
    }
    dm.accumulated = stored * (dm.storePct / 100);
    dm.burst = Math.min(dm.cap, dm.accumulated);
    dm.done = true;
    totalDmg += dm.burst;
  }
  // 战斗结束时间
  let endTime;
  if (state.releaseEnd) {
    // 按最后一次技能释放结算：死亡印记 6 秒后结束，其余释放完即结束
    if (lastCast < 0) endTime = 0;
    else {
      const lastList = Array.isArray(casts[lastCast]) ? casts[lastCast] : [casts[lastCast]];
      const a = findAbility(lastList[lastList.length - 1]);
      endTime = (a && a.en === 'Death Mark') ? lastCast + 6 : lastCast + 1;
    }
  } else {
    // 按最后一次伤害产生时间（瞬时伤害按秒末、DoT 按结束、死亡印记按爆发）
    let t2 = 0;
    for (let i = 0; i < n; i++) {
      for (const r of (results[i] || [])) {
        if (r && r.ok && r.dmg > 0) t2 = Math.max(t2, i + 1);
      }
    }
    for (const w of dotWindows) if (w.dmg > 0) t2 = Math.max(t2, Math.round(w.start + w.dur));
    for (const dm of deathMarks) if (dm.burst > 0) t2 = Math.max(t2, dm.end);
    endTime = t2;
  }

  // 白字伤害：按每秒攻速状态（切割 +30% / 剑刃乱舞 +20%）积分到战斗结束
  const whiteDps = state._whiteDps || 0;
  let whiteDmg = 0;
  for (let i = 0; i < Math.ceil(endTime); i++) {
    whiteDmg += whiteDps * (1 + (i < sndUntil ? 0.3 : 0) + (i < bfUntil ? 0.2 : 0));
  }

  // 显示长度：结算时长（或最后一次施放 +1s）再加 10s 拖放缓冲区
  const dispLen = Math.max(endTime, lastCast + 1) + 10;

  return { series, results, energyAt, cpAt, totalDmg, totalCasts, badCasts, cpEnd: cp, energyEnd: energy, ccWindows, dotWindows, deathMarks, buffWindows, maxE, hitPct, poised, endTime, lastCast, dispLen, whiteDmg, sndUntil, bfUntil, arUntil };
}

const LEGEND_HTML = `<span class="legend-item"><i class="sw sw-curve"></i>能量曲线</span>` +
  `<span class="legend-item"><i class="sw sw-stun"></i>昏迷</span>` +
  `<span class="legend-item"><i class="sw sw-incap"></i>瘫痪</span>` +
  `<span class="legend-item"><i class="sw sw-blind"></i>致盲</span>` +
  `<span class="legend-item"><i class="sw sw-dot"></i>持续伤害（流血 DoT）</span>` +
  `<span class="legend-item"><i class="sw sw-buff"></i>增益/减益（破甲·出血·切割·乱舞·冲动）</span>` +
  `<span class="legend-item"><i class="sw sw-burst"></i>死亡印记爆发点</span>` +
  `<span class="legend-item"><i class="sw sw-bad"></i>能量/冷却不足</span>` +
  `<span class="legend-item"><i class="sw sw-stealth"></i>需潜行</span>` +
  `<span class="legend-item">点击窗口中的技能可移除</span>` +
  `<span class="legend-item">横向滚动：使用底部滚动条</span>`;

/* ---------------- 时间轴横向滚动（共享单一滚动条） ---------------- */
function initStackScroll() {
  const sc = $('#tl-scroll');
  if (!sc) return;
  // 拖拽技能经过左右边缘时自动横向滚动（唯一需要程序化滚动的地方；滚轮交由浏览器纵向滚动）
  sc.addEventListener('dragover', e => {
    const r = sc.getBoundingClientRect(), edge = 60;
    if (e.clientX - r.left < edge) sc.scrollLeft -= 14;
    else if (r.right - e.clientX < edge) sc.scrollLeft += 14;
  });
}

/* ---------------- 时间轴堆栈 ---------------- */
function renderTimelineStack() {
  const stack = $('#tl-stack');
  const sc = $('#tl-scroll');
  const prevLeft = sc ? sc.scrollLeft : 0;   // 保留横向滚动位置，避免拖技能后回最左
  stack.innerHTML = '';
  state.timelines.forEach((tl, idx) => stack.appendChild(buildTimelineRow(idx)));
  // 统一宽度：最长时间轴 + 右侧结算 264px，保证单一横向滚动条
  const maxLen = Math.max(0, ...state.timelines.map(t => t._sim ? t._sim.dispLen : 0));
  stack.style.width = (maxLen * CELL_W + 264) + 'px';
  if (sc) sc.scrollLeft = prevLeft;
  saveState();   // 任何渲染都持久化（含拖拽/移除技能等操作）
}

function buildTimelineRow(idx) {
  const tl = state.timelines[idx];
  const casts = tl.casts;
  const sim = simulate(casts);
  tl._sim = sim;
  const n = sim.dispLen;              // 画布长度 = 结算时长 + 拖放缓冲（时长始终由技能推导）
  const W = n * CELL_W, H = CURVE_H;
  const maxE = sim.maxE || 100;
  const yOf = e => H - 6 - (e / maxE) * (H - 12);

  const row = el('div', 'tl-row' + (idx === state.activeTl ? ' active' : ''));

  // 行工具栏
  const toolbar = el('div', 'tl-toolbar');
  const nameEl = el('span', 'tl-name', tl.name);
  nameEl.title = '点击选中 · 双击重命名';
  nameEl.onclick = () => { state.activeTl = idx; renderTimelineStack(); };
  nameEl.ondblclick = () => { const nn = prompt('重命名时间轴：', tl.name); if (nn && nn.trim()) { tl.name = nn.trim(); renderTimelineStack(); saveState(); } };
  toolbar.appendChild(nameEl);
  toolbar.appendChild(el('span', 'tl-meta mono', `${sim.totalCasts} 次 · ${fmt(sim.totalDmg)} 伤`));
  const saveBtn = el('button', 'tl-chip tl-action', '💾');
  saveBtn.title = '保存此时间轴（时间轴 + 当前天赋）';
  saveBtn.onclick = () => saveCombo(casts, tl.name);
  toolbar.appendChild(saveBtn);
  const dup = el('button', 'tl-chip tl-action', '⧉');
  dup.title = '在下方复制此时间轴';
  dup.onclick = () => {
    state.timelines.splice(idx + 1, 0, { id: 'tl-' + (++state._tlSeq), name: tl.name + ' 副本', casts: JSON.parse(JSON.stringify(casts)) });
    state.activeTl = idx + 1; renderTimelineStack(); saveState();
  };
  toolbar.appendChild(dup);
  if (state.timelines.length > 1) {
    const del = el('button', 'tl-chip tl-action tl-del', '✕');
    del.title = '删除此时间轴';
    del.onclick = () => {
      if (!confirm('删除时间轴「' + tl.name + '」？')) return;
      state.timelines.splice(idx, 1);
      if (state.activeTl >= state.timelines.length) state.activeTl = state.timelines.length - 1;
      renderTimelineStack(); saveState();
    };
    toolbar.appendChild(del);
  }
  row.appendChild(toolbar);

  // 主体：时间轴 + 结算
  const body = el('div', 'tl-row-body');
  const tz = el('section', 'timeline-zone');
  const rr = el('aside', 'report-rail');

  const canvas = el('div', 'tl-canvas');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('class', 'energy-svg');
  const ruler = el('div', 'tl-ruler');
  const effectsEl = el('div', 'tl-effects');
  const cells = el('div', 'tl-cells');
  const cpRow = el('div', 'tl-cp');
  canvas.appendChild(svg); canvas.appendChild(ruler); canvas.appendChild(effectsEl); canvas.appendChild(cells); canvas.appendChild(cpRow);
  tz.appendChild(canvas);
  tz.appendChild(el('div', 'tl-legend', LEGEND_HTML));
  body.appendChild(tz);

  const head = el('div', 'report-head');
  head.appendChild(el('h2', '', tl.name));
  const toggle = el('button', 'cast-toggle', tl.showCasts ? '释放明细 ▾' : '释放明细 ▸');
  toggle.onclick = () => { tl.showCasts = !tl.showCasts; toggle.textContent = tl.showCasts ? '释放明细 ▾' : '释放明细 ▸'; reportCasts.style.display = tl.showCasts ? '' : 'none'; saveState(); };
  head.appendChild(toggle);
  const reportMain = el('div', 'report-block');
  const reportCasts = el('div', 'report-block report-casts');
  reportCasts.style.display = tl.showCasts ? '' : 'none';
  rr.appendChild(head); rr.appendChild(reportMain); rr.appendChild(reportCasts);
  body.appendChild(rr);
  row.appendChild(body);

  // ---- 标尺 ----
  for (let i = 0; i < n; i++) {
    const ev = sim.energyAt[i] ?? sim.series[i * 10] ?? 0;
    ruler.appendChild(el('div', 'tl-tick' + (i % 5 === 0 ? ' major' : ''),
      `<span class="tk-s">${i}s</span><span class="tk-e" title="第 ${i}s 能量">${fmt1(ev)}</span>`));
  }

  // ---- 能量曲线 ----
  svg.setAttribute('width', W); svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const sArr = sim.series.slice(0, n * 10 + 1);   // 只画到画布长度
  const pts = sArr.map((e, k) => [(k / 10 / n) * W, yOf(e)]);
  const line = pts.map(p => p.join(',')).join(' ');
  const area = `0,${H} ` + line + ` ${W},${H}`;
  let gridLines = '';
  for (const lv of [maxE * .25, maxE * .5, maxE * .75, maxE]) {
    const y = yOf(lv);
    gridLines += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="rgba(138,116,51,.28)" stroke-dasharray="3 5"/>` +
      `<text x="4" y="${y - 3}" fill="rgba(169,159,136,.55)" font-size="8" font-family="JetBrains Mono">${Math.round(lv)}</text>`;
  }
  let castMarks = '';
  for (let i = 0; i < n; i++) {
    if (casts[i] == null) continue;
    const list = Array.isArray(casts[i]) ? casts[i] : [casts[i]];
    const rs = sim.results[i] || [];
    list.forEach((castId, ai) => {
      const r = rs[ai];
      const x = i * CELL_W + CELL_W * (ai + 0.5) / list.length;
      const color = r && r.ok ? 'rgba(200,169,81,.6)' : 'rgba(213,84,74,.55)';
      castMarks += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${color}" stroke-width="1" stroke-dasharray="2 3"/>`;
      if (r) castMarks += `<circle cx="${x}" cy="${yOf(r.energyAfter)}" r="2.6" fill="${r.ok ? '#f0d47c' : '#d5544a'}"/>`;
    });
  }
  svg.innerHTML = `
    <defs>
      <linearGradient id="efill-${idx}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="rgba(217,166,33,.35)"/>
        <stop offset="1" stop-color="rgba(217,166,33,0)"/>
      </linearGradient>
    </defs>
    ${gridLines}
    <polygon points="${area}" fill="url(#efill-${idx})"/>
    <polyline points="${line}" fill="none" stroke="#d9a621" stroke-width="1.6"
      style="filter: drop-shadow(0 0 4px rgba(217,166,33,.5))"/>
    ${castMarks}
    <g class="hover-g" style="display:none" pointer-events="none">
      <line class="hv-line" y1="0" y2="${H}" stroke="rgba(240,212,124,.7)" stroke-width="1" stroke-dasharray="3 3"/>
      <circle class="hv-dot" r="3.4" fill="#ffe9a3" stroke="#d9a621" stroke-width="1.2"/>
      <text class="hv-txt" fill="#ffe9a3" font-size="10.5" font-family="JetBrains Mono"
        paint-order="stroke" stroke="#0b0a08" stroke-width="3.5" font-weight="600"/>
    </g>`;
  svg.style.cursor = 'crosshair';
  const hvG = svg.querySelector('.hover-g'), hvLine = svg.querySelector('.hv-line'), hvDot = svg.querySelector('.hv-dot'), hvTxt = svg.querySelector('.hv-txt');
  svg.onmousemove = e => {
    const rect = svg.getBoundingClientRect();
    const xPx = Math.max(0, Math.min(W, e.clientX - rect.left));
    const kk = Math.max(0, Math.min(sArr.length - 1, Math.round((xPx / CELL_W) * 10)));
    const t = kk / 10, ev = sArr[kk], x = (t / n) * W, y = yOf(ev);
    hvG.style.display = '';
    hvLine.setAttribute('x1', x); hvLine.setAttribute('x2', x);
    hvDot.setAttribute('cx', x); hvDot.setAttribute('cy', y);
    const castT = Math.round(t);
    const castName = casts[castT] ? (findAbility(casts[castT])?.name || casts[castT]) : null;
    hvTxt.textContent = `${t.toFixed(1)}s · ${fmt1(ev)} 能量${castName ? ` · ${castName}` : ''}`;
    const tw = hvTxt.getComputedTextLength ? hvTxt.getComputedTextLength() : 90;
    hvTxt.setAttribute('x', (x + 8 + tw > W) ? x - 8 - tw : x + 8);
    hvTxt.setAttribute('y', Math.max(12, y - 8));
  };
  svg.onmouseleave = () => { hvG.style.display = 'none'; };

  // ---- 持续时间效果（细线条，按类型分行：同类共享一行、不同类型不重叠） ----
  const effects = [];
  for (const w of sim.ccWindows) {
    effects.push({
      group: w.label,                                 // 昏迷/瘫痪/致盲
      label: w.label + (w.dr ? '·递减' : ''),
      color: 'line-' + w.type,
      start: w.start, dur: w.brokenAt ? (w.brokenAt - w.start) : w.dur,
      title: `${w.name}：${w.label} ${fmt1(w.dur)}s${w.brokenAt ? `（第 ${w.brokenAt}s 被打断）` : ''}`,
    });
  }
  for (const w of sim.dotWindows) {
    effects.push({
      group: w.label,                                 // 割裂/绞喉/死亡印记
      label: w.label,
      color: w.color === 'dot-mark' ? 'line-mark' : 'line-bleed',
      start: w.start, dur: w.dur, dmg: w.dmg,
      title: `${w.name}：${w.label} ${fmt1(w.dur)}s${w.dmg ? `，总伤害 ${fmt(w.dmg)}` : ''} · ${w.note}`,
    });
  }
  for (const w of sim.buffWindows) {
    effects.push({
      group: w.name,                                  // 破甲/出血
      label: w.label,
      color: ({ 'buff-ea': 'line-ea', 'buff-hemo': 'line-hemo', 'buff-snd': 'line-snd', 'buff-bf': 'line-bf', 'buff-ar': 'line-ar' })[w.color] || 'line-hemo',
      start: w.start, dur: w.dur,
      title: `${w.name}：${w.label} 持续 ${fmt1(w.dur)}s · ${w.note}`,
    });
  }
  const groups = [];
  for (const e of effects) if (!groups.includes(e.group)) groups.push(e.group);
  const laneOf = Object.fromEntries(groups.map((g, i) => [g, i]));
  effectsEl.style.width = W + 'px';
  effectsEl.innerHTML = '';
  for (let li = 0; li < groups.length; li++) effectsEl.appendChild(el('div', 'tl-lane'));
  for (const e of effects) {
    const lane = effectsEl.children[laneOf[e.group]];
    const line = el('div', 'effect-line ' + e.color);
    line.style.left = (e.start * CELL_W + 1) + 'px';
    line.style.width = Math.max(8, e.dur * CELL_W - 2) + 'px';
    line.title = e.title;
    const label = el('span', 'effect-label', `${e.label} ${fmt1(e.dur)}s`);
    label.style.left = (e.start * CELL_W + 2) + 'px';
    lane.appendChild(line);
    lane.appendChild(label);
  }
  // 死亡印记爆发点标记
  for (const dm of sim.deathMarks) {
    const lane = effectsEl.children[laneOf['死亡印记']];
    if (!lane) continue;
    const burst = el('span', 'effect-burst', '⚡' + (dm.burst ? fmt(dm.burst) : ''));
    burst.style.left = (dm.end * CELL_W - 5) + 'px';
    burst.title = `死亡印记爆发：第 ${fmt1(dm.end)}s · 储存 ${fmt(dm.accumulated)} / 上限 ${fmt(dm.cap)} · 实际 ${fmt(dm.burst)}`;
    lane.appendChild(burst);
  }

  // ---- 技能窗口 + 连击点 ----
  for (let i = 0; i < n; i++) {
    const cell = el('div', 'cell');
    cell.style.width = CELL_W + 'px';
    const castList = Array.isArray(casts[i]) ? casts[i] : (casts[i] != null ? [casts[i]] : []);
    if (castList.length > 1) cell.classList.add('multi');
    const rs = sim.results[i] || [];
    castList.forEach((castId, ai) => {
      const a = findAbility(castId);
      const info = a && castableInfo(a);
      const r = rs[ai];
      const fill = el('div', 'cell-fill' + (r && !r.ok ? ' bad' : '') + (a && STEALTHED.has(a.en) ? ' stealth' : '') + (r && r.breaksCc ? ' ccbreak' : ''));
      fill.draggable = true;
      fill.innerHTML = `
        <span class="c-x">✕</span>
        ${a ? `<img src="${ICON(a.icon)}" alt="">` : ''}
        <span class="c-cost">${r && r.ok ? (r.costPaid ?? info?.cost ?? '—') : (info ? (info.cost || '—') : '?')}${r && r.opener ? '<span title="蓄势待发：满能量脱战减耗">↓</span>' : ''}</span>
        ${r && r.ok && r.dmg ? `<span class="c-dmg">${fmt(r.dmg)}</span>` : (r && !r.ok ? `<span class="c-dmg" style="color:var(--red)">${r.why.slice(0, 7)}</span>` : '')}
        ${r && r.ok && r.cc ? `<span class="c-dmg" style="color:${r.cc.type === 'stun' ? 'var(--red)' : r.cc.type === 'incap' ? 'var(--stealth)' : '#b3a6e8'}">${r.cc.label}${r.cc.dur}s${r.cc.dr ? '·递减' : ''}</span>` : ''}
        ${r && r.breaksCc ? `<span class="c-dmg" style="color:var(--energy)">⚠打断${r.breaksCc}</span>` : ''}`;
      // 图标加载失败时回退为首字母占位，避免“图标消失”
      const img = fill.querySelector('img');
      if (img) img.onerror = () => {
        const fb = el('span', 'cell-icon-fb', (a ? (a.name || a.en || '?') : '?').charAt(0));
        img.replaceWith(fb);
      };
      fill.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/from-idx', i + ':' + idx + ':' + ai);
        e.dataTransfer.effectAllowed = 'move';
        hideTip();
      });
      fill.addEventListener('click', () => {
        const list = Array.isArray(casts[i]) ? casts[i] : (casts[i] != null ? [casts[i]] : []);
        list.splice(ai, 1);
        if (!list.length) delete casts[i]; else casts[i] = list;
        renderTimelineStack();
      });
      fill.addEventListener('mouseenter', e => {
        const dw = (a && BLEED.has(a.en)) ? sim.dotWindows.find(w => w.start === i) : null;
        const dm = (a && a.en === 'Death Mark') ? sim.deathMarks.find(x => x.start === i) : null;
        if (a) showTip(e, () => abilityTip(a)() +
          (r ? `<div class="tt-note">第 ${i}s 施放：${r.ok ? `期望伤害 <b class="mono" style="color:var(--green)">${fmt(r.dmg)}</b>，消耗能量 ${r.costPaid}${r.opener ? '（蓄势待发减耗）' : ''}，施放后能量 ${fmt1(r.energyAfter)}、连击点 ${r.cpAfter}` : `<span style="color:var(--red)">${r.why}</span>`}</div>` : '') +
          (r && r.ok && r.cc ? `<div class="tt-note">控制效果：目标 <b style="color:var(--gold-hi)">${r.cc.label} ${r.cc.dur}s</b>${r.cc.dr ? '（偷袭递减，已减半）' : ''}（第 ${i}–${i + r.cc.dur}s 区域高亮${r.cc.breakable ? '，受伤害打断' : ''}）</div>` : '') +
          (dw ? `<div class="tt-note" style="color:var(--green)">持续效果：<b>${dw.label} ${fmt1(dw.dur)}s</b>${dw.dmg ? `，总伤害 ${fmt(dw.dmg)}` : ''}</div>` : '') +
          (dm ? `<div class="tt-note" style="color:var(--gold-hi)">死亡印记：储存 6 秒（绞喉/割裂 ×2），第 ${fmt1(dm.end)}s 结算 <b>${fmt(dm.burst)}</b>（上限 ${fmt(dm.cap)}）</div>` : '') +
          (r && r.breaksCc ? `<div class="tt-note" style="color:var(--energy)">⚠ 该次伤害打断了 ${r.breaksCc} 的控制效果。</div>` : ''));
      });
      fill.addEventListener('mouseleave', hideTip);
      cell.appendChild(fill);
    });
    cell.addEventListener('dragover', e => { e.preventDefault(); cell.classList.add('dragover'); });
    cell.addEventListener('dragleave', () => cell.classList.remove('dragover'));
    cell.addEventListener('drop', e => {
      e.preventDefault();
      cell.classList.remove('dragover');
      const from = e.dataTransfer.getData('text/from-idx');
      const abilityId = e.dataTransfer.getData('text/ability');
      if (from !== '') {
        const [fi, fIdx, fAi] = from.split(':').map(Number);
        const srcCasts = state.timelines[fIdx].casts;
        const srcList = Array.isArray(srcCasts[fi]) ? srcCasts[fi] : (srcCasts[fi] != null ? [srcCasts[fi]] : []);
        const v = srcList.splice(Number.isInteger(fAi) ? fAi : srcList.length - 1, 1)[0];
        if (!srcList.length) delete srcCasts[fi]; else srcCasts[fi] = srcList;
        if (fIdx === idx && fi === i) {             // 同一格内拖动 = 放回原位
          srcList.splice(Number.isInteger(fAi) ? fAi : srcList.length, 0, v);
          casts[i] = srcList;
        } else {
          const dstList = Array.isArray(casts[i]) ? casts[i] : (casts[i] != null ? [casts[i]] : []);
          dstList.push(v);
          casts[i] = dstList;
        }
      } else if (abilityId) {
        const dstList = Array.isArray(casts[i]) ? casts[i] : (casts[i] != null ? [casts[i]] : []);
        dstList.push(abilityId);
        casts[i] = dstList;
      }
      renderTimelineStack();
    });
    cells.appendChild(cell);

    const cpCell = el('div', 'cp-cell');
    const cpNow = sim.cpAt[i] ?? 0;
    for (let p = 0; p < 5; p++) cpCell.appendChild(el('span', 'cp-pip' + (p < cpNow ? ' on' : '')));
    cpRow.appendChild(cpCell);
  }

  canvas.style.width = W + 'px';
  renderReportFor(sim, casts, reportMain, reportCasts);
  return row;
}

/* ---------------- 结算 ---------------- */
function renderReportFor(sim, casts, reportMain, reportCasts) {
  const abilityDmg = sim.totalDmg;
  const white = sim.whiteDmg || 0;                 // 已按切割/剑刃乱舞攻速增益逐秒积分
  const total = abilityDmg + white;
  const dur = Math.max(1, sim.endTime);
  // 控制链：以「时间轴开始 → 最后一次释放技能」为计算窗口（非整个时间轴长度）
  const castKeys = Object.keys(casts).map(Number).filter(x => !isNaN(x));
  const lastCast = castKeys.length ? Math.max(...castKeys) : -1;
  const windowEnd = lastCast + 1;   // 无技能时 = 0
  const ccTotals = {};
  for (const w of sim.ccWindows) {
    const s = Math.max(0, w.start);
    const e = Math.min(windowEnd, w.brokenAt ? w.brokenAt : w.start + w.dur);
    if (e > s) ccTotals[w.label] = (ccTotals[w.label] || 0) + (e - s);
  }
  const ivs = sim.ccWindows
    .map(w => [Math.max(0, w.start), Math.min(windowEnd, w.brokenAt ? w.brokenAt : w.start + w.dur)])
    .filter(([s, e]) => e > s).sort((a, b) => a[0] - b[0]);
  let controlled = 0;
  if (ivs.length) {
    let cur = ivs[0]; const merged = [cur];
    for (let i = 1; i < ivs.length; i++) { if (ivs[i][0] <= cur[1]) cur[1] = Math.max(cur[1], ivs[i][1]); else { merged.push(ivs[i]); cur = ivs[i]; } }
    controlled = merged.reduce((s, [a, b]) => s + (b - a), 0);
  }
  const nonControlled = Math.max(0, windowEnd - controlled);
  const ccParts = Object.entries(ccTotals).map(([k, v]) => `${k} ${fmt1(v)}s`);
  if (windowEnd > 0) ccParts.push(`<span style="color:var(--ink-faint)">非控制 ${fmt1(nonControlled)}s</span>`);
  const ccLine = ccParts.join(' · ');
  reportMain.innerHTML = `
    <label class="release-end-toggle" title="勾选后：战斗结束时间 = 最后一次技能释放时间（死亡印记为释放后 6 秒）">
      <input type="checkbox" class="release-end-check" ${state.releaseEnd ? 'checked' : ''}> 按最后一次技能释放结算结束
    </label>
    <div class="report-big">${fmt(total)}<small> 总期望伤害 / ${fmt1(dur)}s</small></div>
    <div class="report-big" style="font-size:17px;color:var(--green)">${fmt(total / dur)}<small> 综合 DPS（含白字）</small></div>
    <div class="report-line"><span class="rk">技能伤害（期望·含暴击）</span><span class="rv">${fmt(abilityDmg)}</span></div>
    <div class="report-line"><span class="rk">白字伤害（含攻速增益）</span><span class="rv">${fmt(white)}</span></div>
    <div class="report-line"><span class="rk">控制链覆盖</span><span class="rv">${ccLine || '—'}</span></div>
    <div class="report-line"><span class="rk">有效施放</span><span class="rv">${sim.totalCasts} 次</span></div>
    <div class="report-line"><span class="rk">无效施放</span><span class="rv" style="color:${sim.badCasts ? 'var(--red)' : 'inherit'}">${sim.badCasts} 次</span></div>
    ${sim.poised ? `<div class="report-line"><span class="rk">蓄势待发</span><span class="rv">首技能 −${sim.poised} 能量</span></div>` : ''}`;
  const reCheck = reportMain.querySelector('.release-end-check');
  if (reCheck) reCheck.onchange = () => { state.releaseEnd = reCheck.checked; renderTimelineStack(); };
  reportCasts.innerHTML = '<div class="skill-cat-title">释放明细</div>';
  let any = false;
  for (const i of Object.keys(casts).map(Number).filter(x => !isNaN(x)).sort((a, b) => a - b)) {
    const list = Array.isArray(casts[i]) ? casts[i] : (casts[i] != null ? [casts[i]] : []);
    const rs = sim.results[i] || [];
    list.forEach((castId, ai) => {
      any = true;
      const a = findAbility(castId);
      const r = rs[ai];
      const ccTag = r && r.ok && r.cc ? ` <span style="color:var(--gold)">${r.cc.label}${r.cc.dur}s</span>` : '';
      reportCasts.appendChild(el('div', 'cast-row' + (r && !r.ok ? ' bad' : ''), `
        <img src="${a ? ICON(a.icon) : ''}" alt="">
        <div><div>${a ? a.name : '?'}${ccTag}${r && r.breaksCc ? ` <span style="color:var(--energy)">⚠打断${r.breaksCc}</span>` : ''}</div></div>
        <div><span class="t">${i}s</span> <span class="d">${r ? (r.ok ? fmt(r.dmg) : '✕ ' + r.why) : '—'}</span></div>`));
    });
  }
  if (!any) reportCasts.appendChild(el('div', 'tt-text', '时间轴为空——从左侧拖入技能开始构建时间轴。'));
}

/* ---------------- 顶栏动作 ---------------- */
function activateTab(name) {
  document.querySelectorAll('.tab').forEach(b => b.classList.toggle('active', b.dataset.tab === name));
  document.querySelectorAll('.tab-page').forEach(p => p.classList.toggle('active', p.id === `tab-${name}`));
}
$('#btn-clear').onclick = () => { state.casts = {}; renderTimelineStack(); activateTab('timeline'); };
$('#btn-reset').onclick = () => {
  if (!confirm('清空本地保存的全部设置并恢复默认？')) return;
  try { localStorage.removeItem(LS_KEY); } catch (e) {}
  location.reload();
};
$('#btn-demo').onclick = () => { renderPresetModal(); };

/* ---------------- 时间轴示例弹窗 ---------------- */
// 用「参考构建」渲染预设：补齐预设所需天赋 + 匕首，避免示例因当前未点天赋而显示无效
function simulatePreset(casts) {
  const saved = { talents: state.talents, mh: state.weapons.mh, oh: state.weapons.oh, mods: state._mods, stats: state._stats };
  state.talents = { ...state.talents,
    '预谋': 1, '冷血': 1, '死亡印记': 1, '剑刃乱舞': 1, '冲动': 1, '出血': 1, '鬼魅攻击': 1,
    '靴中剑': 5, '无情': 3, '致命一击': 3, '致命偷袭': 2, '恶意': 5,
  };
  state.weapons.mh = { ...state.weapons.mh, type: 'dagger' };
  state.weapons.oh = { ...state.weapons.oh, type: 'dagger' };
  const sim = simulate(casts);
  state.talents = saved.talents;
  state.weapons.mh = saved.mh;
  state.weapons.oh = saved.oh;
  state._mods = saved.mods;
  state._stats = saved.stats;
  return sim;
}

function renderMiniTimeline(casts, container) {
  const sim = simulatePreset(casts);
  const n = sim.dispLen;              // 时长同样由技能推导
  const CW = 40, H = 46;
  const W = n * CW;
  const maxE = sim.maxE || 100;
  const yOf = e => H - 3 - (e / maxE) * (H - 6);

  const wrap = el('div', 'mini-tl');
  wrap.style.width = W + 'px';

  // 标尺
  const ruler = el('div', 'mini-ruler');
  for (let i = 0; i < n; i++) ruler.appendChild(el('div', 'mini-tick' + (i % 5 === 0 ? ' major' : ''), i % 5 === 0 ? i + 's' : ''));
  wrap.appendChild(ruler);

  // 能量曲线
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', W); svg.setAttribute('height', H);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const sArr = sim.series.slice(0, n * 10 + 1);
  const pts = sArr.map((e, k) => [(k / 10 / n) * W, yOf(e)]);
  const line = pts.map(p => p.join(',')).join(' ');
  svg.innerHTML = `<polyline points="${line}" fill="none" stroke="#d9a621" stroke-width="1.3"/>`;
  wrap.appendChild(svg);

  // 技能窗口
  const cells = el('div', 'mini-cells');
  for (let i = 0; i < n; i++) {
    const cell = el('div', 'mini-cell');
    const list = Array.isArray(casts[i]) ? casts[i] : (casts[i] != null ? [casts[i]] : []);
    const rs = sim.results[i] || [];
    list.forEach((id, ai) => {
      const a = findAbility(id);
      const r = rs[ai];
      if (a) cell.innerHTML += `<img src="${ICON(a.icon)}" alt="">`;
      if (r && !r.ok) cell.classList.add('bad');
      cell.title = `${i}s ${a ? a.name : '?'}${r && !r.ok ? ' · ' + r.why : ''}`;
    });
    cells.appendChild(cell);
  }
  wrap.appendChild(cells);

  // 连击点
  const cp = el('div', 'mini-cp');
  for (let i = 0; i < n; i++) {
    const c = el('div', 'mini-cp-cell');
    const ncp = sim.cpAt[i] ?? 0;
    for (let p = 0; p < 5; p++) c.appendChild(el('span', 'mini-pip' + (p < ncp ? ' on' : '')));
    cp.appendChild(c);
  }
  wrap.appendChild(cp);

  container.appendChild(wrap);
}

function renderPresetModal() {
  const body = $('#preset-body');
  body.innerHTML = '';
  for (const p of PRESET_COMBOS) {
    const sec = el('div', 'preset-section');
    sec.appendChild(el('div', 'preset-title', `<span class="preset-cat">${p.cat}</span><b>${p.name}</b>`));
    sec.appendChild(el('div', 'preset-desc', p.desc));
    sec.appendChild(el('div', 'preset-talents', `需求：${p.talents}`));
    const tlBox = el('div', 'preset-tl-box');
    renderMiniTimeline(p.casts, tlBox);
    sec.appendChild(tlBox);
    const actions = el('div', 'preset-actions');
    const apply = el('button', 'btn ghost', '应用到当前时间轴');
    apply.onclick = () => {
      state.casts = JSON.parse(JSON.stringify(p.casts));
      renderTimelineStack();
      activateTab('timeline');
      closePresetModal();
    };
    actions.appendChild(apply);
    sec.appendChild(actions);
    body.appendChild(sec);
  }
  $('#preset-modal').style.display = 'flex';
}
function closePresetModal() { $('#preset-modal').style.display = 'none'; }
$('#preset-close').onclick = closePresetModal;
$('#preset-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closePresetModal(); });

/* ---------------- 保存 / 加载时间轴 ---------------- */
const COMBO_KEY_PREFIX = 'rcd-combo:';

function saveCombo(casts, defaultName) {
  const name = prompt('为当前时间轴名（保存到本地）：', defaultName || '时间轴');
  if (!name || !name.trim()) return;
  const n = name.trim();
  const key = COMBO_KEY_PREFIX + n;
  if (localStorage.getItem(key) && !confirm(`已存在「${n}」，覆盖保存？`)) return;
  const data = {
    name: n,
    casts: JSON.parse(JSON.stringify(casts)),
    talents: JSON.parse(JSON.stringify(state.talents || {})),
    savedAt: Date.now(),
  };
  localStorage.setItem(key, JSON.stringify(data));
  alert(`已保存时间轴「${n}」（含当前天赋）`);
}

function listSavedCombos() {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(COMBO_KEY_PREFIX)) {
      try {
        const d = JSON.parse(localStorage.getItem(k));
        out.push({ name: d.name || k.slice(COMBO_KEY_PREFIX.length), casts: d.casts || {}, talents: d.talents || {}, savedAt: d.savedAt || 0 });
      } catch (e) { /* 跳过损坏项 */ }
    }
  }
  out.sort((a, b) => b.savedAt - a.savedAt);
  return out;
}

function renderLoadModal() {
  const body = $('#load-body');
  body.innerHTML = '';
  const list = listSavedCombos();
  if (!list.length) {
    body.appendChild(el('div', 'tt-text', '还没有保存的时间轴。在时间轴标题栏点「💾」即可保存（时间轴 + 天赋）。'));
  }
  for (const c of list) {
    const row = el('div', 'saved-row');
    const cnt = Object.keys(c.casts).length;
    const tcnt = Object.keys(c.talents).length;
    const when = c.savedAt ? new Date(c.savedAt).toLocaleString() : '';
    row.appendChild(el('div', 'saved-info', `<b>${c.name}</b><span class="saved-meta">${cnt} 个技能${tcnt ? ` · ${tcnt} 个天赋` : ''}${when ? ' · ' + when : ''}</span>`));
    const loadBtn = el('button', 'btn ghost', '加载');
    loadBtn.onclick = () => {
      state.casts = JSON.parse(JSON.stringify(c.casts));
      if (c.talents && Object.keys(c.talents).length) {
        state.talents = JSON.parse(JSON.stringify(c.talents));
        sanitizeTalents();
        renderTalents(); renderSkillList(); renderStats();
      }
      renderTimelineStack();
      activateTab('timeline');
      closeLoadModal();
    };
    row.appendChild(loadBtn);
    const delBtn = el('button', 'btn ghost saved-del', '删除');
    delBtn.onclick = () => {
      if (!confirm(`删除已保存时间轴「${c.name}」？`)) return;
      localStorage.removeItem(COMBO_KEY_PREFIX + c.name);
      renderLoadModal();
    };
    row.appendChild(delBtn);
    body.appendChild(row);
  }
  $('#load-modal').style.display = 'flex';
}
function closeLoadModal() { $('#load-modal').style.display = 'none'; }

$('#btn-load-combo').onclick = renderLoadModal;
$('#load-close').onclick = closeLoadModal;
$('#load-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeLoadModal(); });

/* ---------------- 保存 / 加载天赋方案 ---------------- */
const BUILD_KEY_PREFIX = 'rcd-build:';

function saveTalentBuild() {
  const spent = spentTalentPts();
  if (!spent) { alert('当前没有投入任何天赋点，先加点再保存。'); return; }
  const name = prompt('为当前天赋方案命名（保存到本地）：', `天赋方案 ${new Date().toLocaleDateString()}`);
  if (!name || !name.trim()) return;
  const n = name.trim();
  const key = BUILD_KEY_PREFIX + n;
  if (localStorage.getItem(key) && !confirm(`已存在「${n}」，覆盖保存？`)) return;
  const dist = TALENTS.map(tr => tr.talents.reduce((s, x) => s + talentRank(x.name), 0));
  localStorage.setItem(key, JSON.stringify({
    name: n,
    level: state.level,
    spent,
    dist,
    talents: JSON.parse(JSON.stringify(state.talents)),
    savedAt: Date.now(),
  }));
  alert(`已保存天赋方案「${n}」（${spent} 点 · ${dist.join('/')}）`);
  renderBuildSide();
}

function listSavedBuilds() {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(BUILD_KEY_PREFIX)) {
      try {
        const d = JSON.parse(localStorage.getItem(k));
        out.push({
          name: d.name || k.slice(BUILD_KEY_PREFIX.length),
          level: d.level || null,
          spent: d.spent || 0,
          dist: Array.isArray(d.dist) ? d.dist : [],
          talents: d.talents || {},
          savedAt: d.savedAt || 0,
        });
      } catch (e) { /* 跳过损坏项 */ }
    }
  }
  out.sort((a, b) => b.savedAt - a.savedAt);
  return out;
}

function renderBuildModal() {
  const body = $('#build-body');
  body.innerHTML = '';
  const list = listSavedBuilds();
  if (!list.length) {
    body.appendChild(el('div', 'tt-text', '还没有保存的天赋方案。在天赋页点「保存方案」即可保存当前加点。'));
  }
  for (const b of list) {
    const row = el('div', 'saved-row');
    const when = b.savedAt ? new Date(b.savedAt).toLocaleString() : '';
    const dist = b.dist.length ? ` · ${b.dist.join('/')}` : '';
    row.appendChild(el('div', 'saved-info',
      `<b>${b.name}</b><span class="saved-meta">${b.spent} 点${dist}${b.level ? ` · ${b.level} 级` : ''}${when ? ' · ' + when : ''}</span>`));
    const loadBtn = el('button', 'btn ghost', '加载');
    loadBtn.onclick = () => {
      state.talents = JSON.parse(JSON.stringify(b.talents));
      sanitizeTalents();
      renderTalents(); renderSkillList(); renderStats(); renderTimelineStack(); saveState();
      closeBuildModal();
    };
    row.appendChild(loadBtn);
    const delBtn = el('button', 'btn ghost saved-del', '删除');
    delBtn.onclick = () => {
      if (!confirm(`删除天赋方案「${b.name}」？`)) return;
      localStorage.removeItem(BUILD_KEY_PREFIX + b.name);
      renderBuildModal();
    };
    row.appendChild(delBtn);
    body.appendChild(row);
  }
  $('#build-modal').style.display = 'flex';
}
function closeBuildModal() { $('#build-modal').style.display = 'none'; }

/* 天赋 Tab 左侧：已保存方案列表，点击直接切换 */
function renderBuildSide() {
  const side = $('#build-side');
  if (!side) return;
  side.innerHTML = '';
  side.appendChild(el('div', 'build-side-head', '已保存方案'));
  const list = listSavedBuilds();
  const cur = JSON.stringify(state.talents || {});
  const listBox = el('div', 'build-side-list');
  if (!list.length) {
    listBox.appendChild(el('div', 'build-side-empty', '暂无方案。点工具栏「保存方案」存下当前加点。'));
  }
  for (const b of list) {
    const item = el('div', 'build-item' + (JSON.stringify(b.talents) === cur ? ' cur' : ''));
    const dist = b.dist.length ? ` · ${b.dist.join('/')}` : '';
    item.title = `${b.spent} 点${dist}${b.level ? ` · ${b.level} 级` : ''}${b.savedAt ? ` · ${new Date(b.savedAt).toLocaleString()}` : ''}`;
    const main = el('div', 'bi-main');
    main.appendChild(el('b', null, b.name));
    main.appendChild(el('span', 'bi-meta', `${b.spent} 点${dist}`));
    item.appendChild(main);
    item.onclick = () => {
      state.talents = JSON.parse(JSON.stringify(b.talents));
      sanitizeTalents();
      renderTalents(); renderSkillList(); renderStats(); renderTimelineStack(); saveState();
    };
    const del = el('button', 'bi-del', '✕');
    del.title = '删除此方案';
    del.onclick = e => {
      e.stopPropagation();
      if (!confirm(`删除天赋方案「${b.name}」？`)) return;
      localStorage.removeItem(BUILD_KEY_PREFIX + b.name);
      renderBuildSide();
    };
    item.appendChild(del);
    listBox.appendChild(item);
  }
  side.appendChild(listBox);
}

$('#btn-build-save').onclick = saveTalentBuild;
$('#btn-build-load').onclick = renderBuildModal;
$('#build-close').onclick = closeBuildModal;
$('#build-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeBuildModal(); });

$('#btn-add-tl').onclick = () => {
  state.timelines.push({ id: 'tl-' + (++state._tlSeq), name: '时间轴 ' + (state.timelines.length + 1), casts: {} });
  state.activeTl = state.timelines.length - 1;
  renderTimelineStack(); saveState();
};

initStackScroll();


/* ---------------- 启动 ---------------- */
function renderAll() {
  $('#level-val').textContent = state.level;
  $('#lv-num').textContent = state.level;
  renderTarget(); renderTalents(); renderStats(); renderSkillList(); renderTimelineStack();
}

loadState();                       // 恢复上次保存的全部设置
renderCharBase();
initTabs();
renderWeapons();
renderAll();

/* 调试/扩展入口 */
window.__state = state;
