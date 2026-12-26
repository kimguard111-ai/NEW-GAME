// 아이템 / 플레이어 / 적 관련 로직
let nextItemId = 1;

function rollRarity(bonus = 0) {
  return weighted(RARITIES.map((r, i) => [i, i === 0 ? Math.max(5, r.weight - bonus * 10) : r.weight * (1 + bonus * i * 0.5)]));
}

// 장비 종류에 붙을 수 있는 추가 옵션 목록
function affixPool(kind, key) {
  const melee = kind === 'weapon' && WEAPONS[key].melee;
  return Object.keys(AFFIXES).filter(k => {
    const sl = AFFIXES[k].slot;
    if (AFFIXES[k].weapons && !AFFIXES[k].weapons.includes(wbase(key)) && !AFFIXES[k].weapons.includes(key)) return false; // 계열 전용 옵션
    if (kind === 'belt') return sl === 'belt'; // v1.25
    return kind !== 'weapon' ? sl === 'armor' || AFFIXES[k].also === 'armor' : sl === 'weapon' || (sl === 'gun' && !melee); // 헬멧은 방어구 옵션 · v1.98.32 also
  });
}
// 옵션 하나의 수치. 높은 등급일수록 좋은 수치가 나올 확률이 높음
function rollAffix(k, rarity, ilvl) {
  const a = AFFIXES[k];
  let t = Math.random();
  if (rarity >= 3) t = Math.max(t, Math.random()); // 영웅·전설은 상위 수치 쪽으로
  let v = lerp(a.min, a.max, t);
  if (a.perLvl) v *= 1 + ilvl * a.perLvl;
  if (a.int) v = Math.round(lerp(a.min - 0.49, a.max + 0.49, t));
  return { k, v: a.int ? clamp(v, a.min, a.max) : a.pct ? Math.round(v * 100) / 100 : Math.round(v * 10) / 10 };
}
// 등급에 맞춰 추가 옵션을 굴림
function rollAffixes(kind, key, rarity, ilvl) {
  const pool = affixPool(kind, key), out = [];
  for (let i = 0; i < AFFIX_COUNT[kind][rarity] && pool.length; i++) {
    out.push(rollAffix(pool.splice(Math.floor(Math.random() * pool.length), 1)[0], rarity, ilvl));
  }
  return out;
}

function makeWeapon(key, ilvl, rarity, minLv = WEAPONS[key].lvl || 1) {
  const b = WEAPONS[key], r = RARITIES[rarity];
  ilvl = Math.max(ilvl, minLv); // v1.84.2 외부 점검: 표시 레벨(ilvl)과 능력치 계산 레벨을 같게
  const scale = r.mul * (1 + (ilvl - 1) * 0.07);
  const it = {
    id: nextItemId++, kind: 'weapon', key, rarity, ilvl, plus: 0, v2141: true, v181: true, v127: true, v1402: true, v19810: true, // v181: 근접 피해 보정이 이미 반영된 새 수치
    name: (rarity > 0 ? r.name + ' ' : '') + b.name,
    dmg: Math.round(b.dmg * scale * 10) / 10,
    affixes: rollAffixes('weapon', key, rarity, ilvl), isNew: true,
  };
  if (rarity === 4 && !b.myth) {
    const keys = Object.keys(LEGENDARY).filter(k => !LEGENDARY[k].slot && (!LEGENDARY[k].gun || !b.melee));
    it.legend = pick(keys);
  }
  if (!b.melee) it.loaded = b.mag;
  it.value = Math.round(b.price * r.mul * (1 + ilvl * 0.15) * (1 + it.affixes.length * 0.15));
  return it;
}

function makeArmor(key, ilvl, rarity) {
  const b = ARMORS[key], r = RARITIES[rarity];
  ilvl = Math.max(ilvl, b.lvl || 1); // v1.84.2 표시 레벨과 계산 레벨을 같게
  const affixes = rollAffixes('armor', key, rarity, ilvl);
  return {
    id: nextItemId++, kind: 'armor', key, rarity, ilvl: Math.max(ilvl, b.lvl), plus: 0, v2t: V2_OPEN || undefined,
    name: (rarity > 0 ? r.name + ' ' : '') + b.name,
    def: Math.round(b.def * r.mul * (1 + (ilvl - 1) * 0.06)),
    affixes, isNew: true, legend: rarity === 4 ? slotLegend('armor') : undefined, // v1.12 방어구 전설
    value: Math.round(b.price * r.mul * (1 + ilvl * 0.15) * (1 + affixes.length * 0.15)),
  };
}

function makeHelmet(key, ilvl, rarity) {
  const b = HELMETS[key], r = RARITIES[rarity];
  ilvl = Math.max(ilvl, b.lvl || 1); // v1.84.2 표시 레벨과 계산 레벨을 같게
  const affixes = rollAffixes('helmet', key, rarity, ilvl);
  return {
    id: nextItemId++, kind: 'helmet', key, rarity, ilvl: Math.max(ilvl, b.lvl), plus: 0, v2t: V2_OPEN || undefined,
    name: (rarity > 0 ? r.name + ' ' : '') + b.name,
    def: Math.round(b.def * r.mul * (1 + (ilvl - 1) * 0.06)),
    affixes, isNew: true, legend: rarity === 4 ? slotLegend('helmet') : undefined, // v1.12 헬멧 전설
    value: Math.round(b.price * r.mul * (1 + ilvl * 0.15) * (1 + affixes.length * 0.15)),
  };
}
function slotLegend(slot) { return pick(Object.keys(LEGENDARY).filter(k => LEGENDARY[k].slot === slot)); }

// v1.12 세트 조각: 그 세트의 부위 장비에 세트 표시 + 이름 앞에 세트 이름
function makeSetPiece(sid, slot, level, rarity) {
  const S = SETS[sid], it = makeGear(S.pieces[slot], level, Math.max(2, rarity));
  it.set = sid; it.name = `${it.rarity > 0 ? RARITIES[it.rarity].name + ' ' : ''}${S.name} ${GEAR_DEFS(it.key).name}`;
  it.value = Math.round(it.value * 1.4);
  return it;
}
// v1.12 보스 고유 장비: 전설 등급 · 전설 효과 대신 고유 효과
function makeUnique(uid, level) {
  const U = UNIQUES[uid], W = WEAPONS[U.key], it = W ? makeWeapon(U.key, level, 4, U.minLv || W.lvl) : makeGear(U.key, level, 4); // v2.1.141 보스의 근접 무기는 그 보스가 나오는 때에 맞춘 요구 레벨 (minLv)
  it.unique = uid; it.legend = undefined; it.name = U.name; it.value = Math.round(it.value * 1.8);
  return it;
}
// 장착한 세트 조각 수 (무기는 주·보조 중 하나만 셈)
function setCount(p, sid) {
  if (!p || !p.equip) return 0;
  const e = p.equip;
  return ((e.w1 && e.w1.set === sid) || (e.w2 && e.w2.set === sid) ? 1 : 0) + (e.armor && e.armor.set === sid ? 1 : 0) + (e.helmet && e.helmet.set === sid ? 1 : 0);
}
const setOn = (sid, n) => setCount(G.player, sid) >= n;
// 방어구·헬멧 전설 / 고유 효과
function armorLegend(id) { const e = G.player && G.player.equip; return !!e && ((e.armor && e.armor.legend === id) || (e.helmet && e.helmet.legend === id)); }
function heldUnique(id) { const p = G.player, w = p && p.equip[p.active]; return !!(w && w.unique === id); }
function wornUnique(id) { const e = G.player && G.player.equip; return !!e && ((e.armor && e.armor.unique === id) || (e.helmet && e.helmet.unique === id)); }

const GEAR_DEFS = k => WEAPONS[k] || ARMORS[k] || HELMETS[k];
// v1.24 벨트: 등급(rarity)이 곧 핫바 칸 수
function makeBelt(tier, ilvl) {
  const b = BELTS[Math.max(0, Math.min(3, tier))], r = BELTS.indexOf(b), lv = Math.max(b.lvl, ilvl || b.lvl);
  const affixes = rollAffixes('belt', 'belt', r, lv); // v1.25 벨트 옵션 (등급만큼 0~3개)
  return { id: nextItemId++, kind: 'belt', key: 'belt', rarity: r, ilvl: lv, plus: 0, name: b.name, affixes, isNew: true, value: Math.round(b.price * (1 + affixes.length * 0.2)) };
}
// v2.1.50 가방: 등급(rarity)이 곧 단계
function makeBag(tier) {
  const t = Math.max(0, Math.min(3, tier | 0)), b = BAGS[t];
  return { id: nextItemId++, kind: 'bag', key: 'bag', rarity: t, ilvl: b.lvl, plus: 0, name: b.name, affixes: [], isNew: true, value: b.price };
}
// 드랍: chances = [더플백, 군용, 전술] 확률 — 하나만 (높은 단계부터 굴림)
function rollBagDrop(chances, lvl) { // lvl: 요구 레벨이 (내 레벨 + 4) 보다 높은 단계는 안 나옴
  for (let t = 3; t >= 1; t--) if (BAGS[t].lvl <= (lvl || 99) + 4 && Math.random() < (chances[t - 1] || 0)) return makeBag(t);
  return null;
}
function beltSlots(p) { const b = p.equip.belt; return Math.max(2, b ? BELTS[b.rarity].slots : 2); }
function makeGear(k, level, r) { return WEAPONS[k] ? makeWeapon(k, level, r) : ARMORS[k] ? makeArmor(k, level, r) : makeHelmet(k, level, r); }

// 구버전(v0.1) 세이브의 아이템을 현재 구조로 보정
function normalizeItem(it) {
  if (!it || it.kind === 'cons') return it;
  if (!Array.isArray(it.affixes)) it.affixes = [];
  if (!it.plus) it.plus = 0;
  return it;
}

function makeConsumable(key, count = 1) {
  const b = CONSUMABLES[key];
  return { id: nextItemId++, kind: 'cons', key, name: b.name, count, value: b.price };
}

// 레벨에 맞는 랜덤 장비
// bias: 지역 특산 장비 키 목록 (절반 확률로 이 중에서 고름)
const smgLocked = () => !!(G.player && G.player.quest && G.player.quest.ch === 0 && G.player.quest.step < 2); // v2.0.7 1장 「성당 신호」 보상 전엔 기관단총이 드랍 · 상점에 안 나옴
// v2.0.25 드랍이 같은 것만 나오던 것 (하누라님): 이미 가진 종류(가방 · 장착 · 창고)가 나오면 최대 2번 다시 굴림 · 지역 특산 비중 50% → 35%
function ownedGearKeys() { const p = G.player; if (!p) return new Set(); const s = new Set(); for (const it of [...(p.inventory || []), ...Object.values(p.equip || {}), ...(p.stash || [])]) if (it && it.key && it.kind !== 'cons') s.add(it.key); return s; }
const ELITE_SHARE = 0.18; // v2.1.131 무기가 나왔을 때 고렙 총일 확률 → 장비 12개에 하나쯤 (종류 수대로 고르면 20%, 다른 총을 다 가진 사람은 다시 굴림 때문에 47%까지 올라갔음)
function randomGear(level, rarityBonus = 0, minRarity = 0, bias = null, elite = true) { // elite = false: 고렙 총은 빼고 (훈장 교환)
  const own = ownedGearKeys(); let g; if (LOW_MELEE.some(k => own.has(k))) LOW_MELEE.forEach(k => own.add(k)); // v2.1.141 쇠지렛대와 도끼는 한 종류로 봄 → 다시 굴려 총 · 방어구를 얻던 확률이 그대로
  for (let i = 0; i < 3; i++) { g = randomGear0(level, rarityBonus, minRarity, bias, elite && i === 0); /* 다시 굴릴 때는 고렙 총이 안 나옴 */ if (!own.has(g.key) || g.set || g.unique || (WEAPONS[g.key] && WEAPONS[g.key].elite)) break; }
  return g;
}
const LOW_MELEE = ['crowbar', 'axe'], MELEE_TIER = ['crowbar', 'axe', 'machete'];
function randomGear0(level, rarityBonus = 0, minRarity = 0, bias = null, elite = true) {
  const r = Math.max(minRarity, rollRarity(rarityBonus));
  // v1.12 세트: 출격 중 그 지역의 희귀 이상 장비 중 15%는 세트 조각
  if (r >= 2 && typeof World !== 'undefined' && World.map !== 'camp' && Math.random() < 0.15) {
    const z = World.zoneIndex(), sid = Object.keys(SETS).find(k => SETS[k].zones.includes(z));
    if (sid) { const slot = pick(['weapon', 'weapon', 'armor', 'helmet']), key = SETS[sid].pieces[slot]; if (GEAR_DEFS(key).lvl <= level + 2) return makeSetPiece(sid, slot, level, r); }
  }
  if (bias && Math.random() < 0.35) {
    const keys = bias.map(k => k === 'crowbar' && level + 2 >= WEAPONS.axe.lvl ? 'axe' : k).filter(k => (GEAR_DEFS(k).dropLv || GEAR_DEFS(k).lvl - 2) <= level && tierOK(k, level) && !(k === 'smg' && smgLocked())); // v2.0 지역 특산도 단계에 맞는 것만
    if (keys.length) return makeGear(pick(keys), level, r);
  }
  if (Math.random() < 0.7) {
    const pool = Object.keys(WEAPONS).filter(k => (WEAPONS[k].dropLv || WEAPONS[k].lvl - 2) <= level && !WEAPONS[k].myth && !(k === 'crowbar' && level + 2 >= WEAPONS.axe.lvl) /* 도끼가 나올 때부터 쇠지렛대는 안 나옴 */ && !(k === 'smg' && smgLocked())), el = pool.filter(k => WEAPONS[k].elite), keys = elite && el.length && Math.random() < ELITE_SHARE ? el : pool.filter(k => !WEAPONS[k].elite); // v1.52 불법 무기는 박 사장에게서만
    return makeWeapon(pick(keys), level, r);
  }
  // v2.0 맵 레벨에 맞는 단계: 가장 높은 단계 80% · 한 단계 아래 20% (Lv34 맵에서 방탄 조끼가 나오던 것)
  const tier = defs => { const ks = gearTier(defs, level); return ks.length > 1 && Math.random() < 0.2 ? ks[1] : ks[0]; };
  if (Math.random() < 0.4) return makeHelmet(V2_OPEN ? tier(HELMETS) : pick(Object.keys(HELMETS).filter(k => HELMETS[k].lvl <= level + 2)), level, r);
  const keys = Object.keys(ARMORS).filter(k => ARMORS[k].lvl <= level + 2);
  return makeArmor(V2_OPEN ? tier(ARMORS) : pick(keys), level, r);
}

// 강화 단계가 반영된 이름 / 수치
// v2.1.135 이름은 저장된 글(it.name)이 아니라 종류 · 등급 · 세트로 그때그때 만든다 → 언어를 바꿔도 가방 속 장비 이름이 따라 바뀜. it.name 은 옛 버전 호환용으로만 저장
function baseName(it) {
  if (!it) return '';
  const k = it.key, r = RARITIES[it.rarity], pre = it.rarity > 0 && r ? r.name + ' ' : '';
  if (it.kind === 'cons') return CONSUMABLES[k] ? CONSUMABLES[k].name : it.name;
  if (it.kind === 'att') return ATTACHMENTS[k] ? ATTACHMENTS[k].name : it.name;
  if (it.kind === 'belt') return BELTS[it.rarity] ? BELTS[it.rarity].name : it.name;
  if (it.kind === 'bag') return BAGS[it.rarity] ? BAGS[it.rarity].name : it.name;
  if (it.unique && UNIQUES[it.unique]) return UNIQUES[it.unique].name;
  const D = GEAR_DEFS(k); if (!D) return it.name;
  if (D.myth && !(k === 'katana' && it.rarity < 5)) return D.name; // 신화가 되기 전에 얻은 블레이드는 등급 이름을 그대로
  return pre + (it.set && SETS[it.set] ? SETS[it.set].name + ' ' : '') + D.name;
}
function itemName(it) { const n = baseName(it); return it.plus ? `+${it.plus} ${n}` : n; }
// v2.0.69 총기 피해를 크게 낮추고(GUN_SCALE) 대신 강화 한 단계의 효과를 키움 — 강화가 성장의 중심 (총 +10 = 기본 ×2.4 → 예전 총보다 약 1.4배) · 방어구 · 근접은 예전 곡선에 가깝게
const GUN_SCALE = 0.55, /* v2.0.117 0.6 → 0.55: 총을 약하게 (적이 한두 방에 녹지 않게 · 장비 한 칸 한 칸이 중요하게) */ ENH_STEP = { gun: 0.14, melee: 0.1, other: 0.08 };
function plusMul(it) { const k = it.kind === 'weapon' && WEAPONS[it.key] ? (WEAPONS[it.key].melee ? 'melee' : 'gun') : 'other'; return 1 + (it.plus || 0) * ENH_STEP[k]; }
function dmgComp(key) { const b = WEAPONS[key]; return (RATE_COMP[key] ?? RATE_COMP[wbase(key)] ?? 1) * (b && !b.melee ? GUN_SCALE : 1); }
function armorDef(arm) { return arm ? Math.round(arm.def * plusMul(arm)) : 0; }
function itemSellPrice(it) { return Math.max(1, Math.floor((it.value || 0) * ECON.sell * /* v1.25 0.3 → 0.2 */ (1 + (it.plus || 0) * 0.25))) * (it.count || 1); }

function enhanceCost(it) { if (!it || !(it.kind === 'weapon' || it.kind === 'armor' || it.kind === 'helmet')) return Infinity; /* v2.1.83 강화할 수 없는 물건 */ return Math.round(1.5 /* v2.1.104 강화 비용 ×1.5 · 바닥값 20 → 40 */ * (40 + it.ilvl * 6) * Math.pow(it.plus + 1, 1.3) * (1 + it.rarity * 0.25) * (1 + Math.max(0, it.plus - 6) * 0.35) /* v2.1.4 후반 비용 곡선: +7 ×1.35 · +8 ×1.7 · +9 ×2.05 */ * Camp.enhanceMul()); }
function enhanceProtectCost(it) { return it.plus >= ENHANCE.dropFrom && it.plus < ENHANCE.max ? 4 + (it.plus - ENHANCE.dropFrom) * 4 : 0; } // v2.1.4 보호 부품: 전자 부품 (+8→9 4개 · +9→10 8개) — 실패해도 단계가 안 내려감 // v1.13 작업대
function enhanceRate(it) { return Math.min(1, ENHANCE.rates[it.plus] + (it.fails || 0) * ENHANCE.failBonus + Camp.enhanceBonus()); }

function itemReqLevel(it) {
  if (typeof G !== 'undefined' && G.player && G.player.tester) return 1; // v2.1.55 테스트 계정은 뭐든 입어 봄
  if (it.kind === 'weapon' && it.unique && UNIQUES[it.unique] && UNIQUES[it.unique].minLv && it.v2141) return UNIQUES[it.unique].minLv;
  if (it.kind === 'weapon' && WEAPONS[it.key].oldLvl && !(WEAPONS[it.key].myth ? it.v2134 : it.v2141)) return WEAPONS[it.key].oldLvl; // v2.1.134 전에 얻은 신화 · v2.1.141 전에 얻은 도끼 · 신화가 되기 전의 블레이드는 예전 요구 레벨 그대로
  if (it.kind === 'weapon') return MYTH_TEST && WEAPONS[it.key].myth ? Math.min(25, WEAPONS[it.key].lvl) : WEAPONS[it.key].lvl; // v1.61.1 시험 중엔 신화도 Lv25
  if (it.reqLv) return it.reqLv; // v1.98.21 v2.0 전에 얻은 외골격
  if (it.kind === 'armor') return ARMORS[it.key].lvl;
  if (it.kind === 'helmet') return HELMETS[it.key].lvl;
  if (it.kind === 'belt') return BELTS[it.rarity].lvl;
  if (it.kind === 'bag') return BAGS[it.rarity].lvl;
  return 1;
}

function itemDesc(it) {
  if (it.kind === 'weapon') {
    const b = WEAPONS[it.key];
    let s = `피해 ${dmgRange(it.dmg * dmgComp(it.key) * plusMul(it))}${b.pellets ? ' x' + b.pellets : ''} · 공격간격 ${b.rate}s`;
    s += b.melee ? ` · 근접 · 한 번에 최대 ${meleeTargets(it, false)}마리 (3타 ${meleeTargets(it, true)})` : ` · 탄창 ${b.mag} · 사거리 ${b.range}`; // v1.50
    if (b.pierce) s += ' · 관통';
    return s + ` · 요구 Lv${itemReqLevel(it)}`;
  }
  if (it.kind === 'armor') return `방어력 ${armorDef(it)} · 요구 Lv${itemReqLevel(it)}`;
  if (it.kind === 'helmet') return `방어력 ${armorDef(it)}${HELMETS[it.key].radRes ? ` · 방사능 피해 -${HELMETS[it.key].radRes * 100}%` : ''} · 요구 Lv${itemReqLevel(it)}`;
  if (it.kind === 'bag') return `${BAGS[it.rarity].rows * 8}칸 (${BAGS[it.rarity].rows}줄) · 요구 Lv${BAGS[it.rarity].lvl}`;
  if (it.kind === 'belt') return `벨트 ${BELTS[it.rarity].slots}칸 · 구급상자와 소모품을 끼워 쓴다 · 요구 Lv${BELTS[it.rarity].lvl}`;
  if (it.kind === 'att') return ATTACHMENTS[it.key].desc;
  return CONSUMABLES[it.key].desc;
}

function affixText(a) {
  const d = AFFIXES[a.k];
  return d.pct ? `${d.name} +${Math.round(a.v * 100)}%` : `${d.name} +${a.v}${d.unit || ''}`;
}

// 아이템 설명 HTML (인벤토리·상점 공용)
function itemHtml(it, noAtt) {
  if (it.kind === 'cons') return `<span class="muted">${itemDesc(it)}</span>`;
  if (it.kind === 'att') return Attach.html(it); // v1.50
  let h = `<span class="muted">${itemDesc(it)}</span>`;
  if (it.kind === 'weapon') h += `<br><span class="role">${WEAPONS[it.key].role}</span>`;
  if (it.kind === 'weapon' && it.att && !noAtt) for (const s in it.att) if (it.att[s]) h += `<br><span class="attline">${ICON('settings')} ${it.att[s].name}: ${ATTACHMENTS[it.att[s].key].desc}</span>`; // v1.50 부품
  for (const a of it.affixes || []) h += `<br><span class="affix"><i class="af-dot"></i>${affixText(a)}</span>`;
  if (it.legend) h += `<br><span class="legend">${ICON('star')} ${LEGENDARY[it.legend].name}: ${LEGENDARY[it.legend].desc}</span>`;
  if (it.unique) h += `<br><span class="unique"><i class="af-dot"></i>고유 (${UNIQUES[it.unique].boss}): ${UNIQUES[it.unique].desc}</span>`;
  if (it.set) { // 세트 효과 (장착 수에 따라 켜짐)
    const S = SETS[it.set], n = setCount(G.player, it.set);
    h += `<br><span class="setname" style="color:${S.color}"><i class="af-dot"></i>${S.name} 세트 (${n}/3)</span>`
      + `<br><span class="setb${n >= 2 ? ' on' : ''}">(2) ${S.b2}</span><br><span class="setb${n >= 3 ? ' on' : ''}">(3) ${S.b3}</span>`;
  }
  return h;
}

// ---------------- 플레이어 ----------------
function newPlayer(name) {
  const c = World.campCenter();
  return {
    name, x: c.x, y: c.y, r: 12, aim: 0, mapV: 4, mats: { scrap: 0, chip: 0 }, stash: [], raid: null, graves: {}, axeNerf: true, // v1.72 새 게임은 도끼 하향 적용된 값
    level: 1, exp: 0, credits: 150, statPoints: 0, sp: 1, spV125: true, srank: {}, spV126: true, // v1.25 스킬 포인트
    stats: { str: 5, dex: 5, vit: 5, agi: 5 },
    hp: 1, ammo: Object.fromEntries(Object.entries(AMMO).map(([k, a]) => [k, a.start])), // v1.33 탄약 4종
    equip: { w1: makeWeapon('pistol', 1, 0), w2: makeWeapon('crowbar', 1, 0), armor: null, helmet: null, belt: makeBelt(0), bag: makeBag(0) }, // v1.24 벨트 // 방어구 없이 시작 (첫 임무 보상·상점으로 획득)
    active: 'w1',
    inventory: [makeConsumable('medkit', 3), makeConsumable('ammo', 1)],
    quest: { ch: 0, step: 0, active: false, progress: 0 }, // v0.7 챕터
    skillCd: [0, 0, 0, 0, 0],
    hotbar: ['medkit', null, null, null, null, null], skillbar: [null, null, null, null], hb150: true, // v1.50 벨트 = 소모품 (구급상자 하나) · 스킬 퀵바는 따로 (처음엔 비움)
    buffs: { rapid: 0, adren: 0, regen: 0, shield: 0 },
    perks: [], skillMods: {}, camp: {}, skills: {}, smodOwned: {}, stree: {}, passive: {}, skillsV120: true, // v1.16 배운 스킬 · 산 갈래 · v1.20 새 규칙 적용됨 // v1.13 캠프 시설 단계
    // v1.11 특성 (단계별 id) · 스킬 갈래 (스킬 id → 'a'|'b')
    atkT: 0, reloadT: 0, hurtT: 0, swingT: 0, dead: false,
    look: { head: '', trace: '' }, /* v2.0.30 외형 */ bossKills: 0, totalKills: 0, pity: 0, respecs: 0, found: [], radT: 0,
  };
}

// 장착 장비의 옵션 합계. 무기 옵션은 들고 있는 무기만, 방어구 옵션은 항상 적용
function gearBonus(p, k, w = p.equip[p.active]) {
  let v = 0;
  for (const arm of [p.equip.armor, p.equip.helmet, p.equip.belt]) if (arm && arm.affixes) for (const a of arm.affixes) if (a.k === k) v += a.v; // v1.25 벨트 옵션도
  if (w && w.affixes) for (const a of w.affixes) if (a.k === k) v += a.v;
  return v;
}
function hasLegend(p, id) { const w = p.equip[p.active]; return !!(w && w.legend === id); }

// 스탯 설계 (기본값 5에서 올린 만큼 효과)
//  근력: 근접 피해 +6%, 방어력 +1   → 근접형, 맞으면서 싸움
//  사격: 총기 피해 +4%, 재장전 +1.5% → 총잡이
//  체력: 최대 체력 +15, 재생 +0.25/초 → 생존형
//  민첩: 공격속도 +0.6%, 치명타 +0.8% → 기동형 (v2.1.70 이동속도는 뺌)
// v1.11 특성 · 스킬 갈래 확인
const perk = id => !!(G.player && G.player.perks && G.player.perks.includes(id));
const passivePoints = p => Math.floor((p.level || 1) / 5); // v2.1.43 패시브 단련 포인트: 레벨 5마다 1점 (Lv40 = 8점 · 15개 중 고르기)
const passiveUsed = p => Object.keys(p.passive || {}).filter(k => p.passive[k]).length;
const pas = id => !!(G.player && G.player.passive && G.player.passive[id]); // v1.23 패시브 트리 단련
const branchOn = b => !!(G.player && G.player.perks && G.player.perks.filter(id => id && PERK_BRANCH[id] === b).length >= 3); // 같은 갈래 특성 3개 → 갈래 보너스
const smod = sid => (G.player && G.player.skillMods && G.player.skillMods[sid]) || null;
const PlayerStats = {
  maxHp: p => Math.round((100 + p.stats.vit * 15 + p.level * 10) * (1 + gearBonus(p, 'hp')) * (perk('thickSkin') ? 1.12 : 1) * (pas('s1') ? 1.05 : 1) * (branchOn('sur') ? 1.1 : 1) * (setOn('rad', 2) ? 1.08 : 1) * (1 + (p.jb ? p.jb.hp : 0)) /* v1.98.22 업적 */ * Camp.raidHpMul()),
  def: p => Math.round((armorDef(p.equip.armor) + armorDef(p.equip.helmet) + Math.max(0, p.stats.str - 5)) * (setOn('steel', 2) ? 1.15 : 1) * (pas('s2') ? 1.08 : 1)),
  dmgReduce: p => { const d = PlayerStats.def(p); return d / (d + 40 + 8 * p.level); }, // v1.0: 고레벨일수록 같은 방어력의 효과 감소 (Lv5 기존과 동일)
  gunMul: p => (1 + (p.stats.dex - 5) * 0.04) * (pas('a2') ? 1.06 : 1),
  meleeMul: p => (1 + (p.stats.str - 5) * 0.06) * (pas('a1') ? 1.06 : 1),
  crit: (p, w) => 0.05 + (p.jb ? p.jb.crit : 0) /* v1.98.22 도감 */ + (p.stats.agi - 5) * 0.008 + gearBonus(p, 'crit', w) + (w && WEAPONS[w.key] && WEAPONS[w.key].critBonus || 0) /* v1.98.10 권총 */ + (p.buffs.rapid > 0 && smod('rapid') === 'a' ? 0.2 : 0) + (setOn('blacksun', 2) ? 0.08 : 0) + (pas('a3') ? 0.03 : 0),
  critMul: (p, w) => ((w && WEAPONS[w.key].critMul) || 1.8) + gearBonus(p, 'critDmg', w) + (armorLegend('hunterEye') ? 0.35 : 0) + ((p.bsT || 0) > G.time ? 0.5 : 0) + (pas('a4') ? 0.15 : 0),
  agiMul: p => Math.min(0.3, (p.stats.agi - 5) * 0.008),
  speed: p => {
    const w = p.equip[p.active];
    return 99 /* v2.0.24 88 → 99 (+12.5%) */ /* v1.30 175 → 150 · v1.32 → 125 · v1.33 → 88 (-30% · 초속 약 4.4m) */ * (1 + gearBonus(p, 'move')) /* v2.1.70 민첩의 이동속도 뺌 (너무 빨라지던 것) — 공격속도 · 치명타만 */ * (w ? WEAPONS[w.key].move || 1 : 1) * (p.buffs.adren > 0 ? 1.35 : 1) * (perk('runner') ? 1.08 : 1) * (pas('t4') ? 1.04 : 1) * (setOn('vigil', 2) ? 1.06 : 1) * (p.buffs.stim > 0 ? 1.2 : 1) * (parched(p) ? 0.9 : 1) * (meal(p, 'energy') ? 1.1 : 1) /* v2.1.23 목마름 0 · 에너지 음료 */ * (wornUnique('shade') && G.time - ((p.lastRoll || -9) + 0.28) < 1.5 ? 1.4 : 1);
  },
  // 공격 간격 배율 (작을수록 빠름)
  rateMul: (p, w) => (G.time < (p.ocT || 0) ? 1 / 1.2 : 1) /* v2.x 과부하 */ * (p.buffs.rapid > 0 ? 0.72 : 1) /* v1.50.7 집중 사격 ×2 → ×1.4 (+ 총 피해 20%) */ / (1 + PlayerStats.agiMul(p) * 0.75 + gearBonus(p, 'rate', w)) / (perk('killStreak') && (G.combo || 0) >= 5 && G.time - (G.comboT || -9) < 3 ? 1.15 : 1) / ((p.vigilT || 0) > G.time ? 1.15 : 1) / (p.buffs.stim > 0 ? 1.15 : 1) / (meal(p, 'coffee') ? 1.08 : 1) /* v2.1.24 캔커피 */,
  reloadMul: (p, w) => (p.buffs.adren > 0 ? 0.7 : 1) / (1 + Math.max(0, p.stats.dex - 5) * 0.015 + gearBonus(p, 'reload', w)) / (perk('bulletStorm') ? 1.2 : 1) / (pas('t1') ? 1.1 : 1) / (meal(p, 'snack') ? 1.15 : 1) /* v2.1.24 새우 과자 */,
  regen: p => (starving(p) ? 0 : 1) /* v2.1.23 허기 0: 재생 멈춤 */ * (Math.max(0, p.stats.vit - 5) * 0.25 + (pas('s3') ? 1 : 0) + gearBonus(p, 'regen') + (armorLegend('filter') ? 2 : 0) + (wornUnique('chimera') ? (p.hp < PlayerStats.maxHp(p) * 0.5 ? 9 : 3) : 0) + (meal(p, 'bento') ? PlayerStats.maxHp(p) * 0.0042 : 0) /* v2.1.24 도시락 */),
  expMul: p => 1 + gearBonus(p, 'exp') + (pas('t5') ? 0.05 : 0),
  // v1.0: 처치 템포(v0.16)에 맞춰 상향 (45·lvl^1.65 → 70·lvl²)
  // v1.7: 밸런스 봇 측정 결과 Lv30까지 너무 빠름 → Lv5부터 점점 더 많이 (Lv10 ×1.65 · Lv20 ×2.4 · Lv30 ×3.0)
  expNext: lvl => Math.floor((lvl >= 2 && lvl <= 4 ? [1.5, 1.6, 1.6][lvl - 2] : 1) /* v2.1.34 Lv2~4 필요 경험치 ×2.2~2.4 (한 번 출격에 Lv5 가 되던 것 → 약 3번) · v2.1.97 ×1.5~1.6 (Lv5 까지 봇 34분 → 마이작 평균 플레이 17분 안팎에 종로 이야기가 닿게) */ * 1.45 * 70 * lvl * lvl * Math.max(1, Math.pow(lvl / 4, 0.55)) * (lvl >= 3 ? 1.5 : 1) * (1 + Math.max(0, lvl - 14) * 0.04) * (1 + Math.min(Math.max(0, lvl - 6), 18) * 0.067) * (1 + Math.min(1, Math.max(0, (lvl - 9) / 21)) * 0.8)) /* v2.1.4 Lv10 부터 필요 경험치가 점점 늘어 Lv30 이상은 ×1.8 (초반은 그대로) */, // v1.98.19 늘어나는 건 Lv24까지 (×2.21 · 25→30 벽) · v1.98.14 Lv7부터 점점 더 (Lv10 ×1.27 · Lv20 ×1.94 · Lv30+ ×2.6 — 봇 측정 Lv30 까지 출격 182분 → 약 320분 · 「30렙까지 너무 빨리 오름」) // v1.51 Lv15부터 조금씩 더 (Lv20 ×1.24 · Lv29 ×1.6) // v1.25 Lv3부터 ×1.5
};

// 스킬 수치: 각 스킬은 연동 능력치 하나를 따라 강해짐
const STAT_NAMES = { str: '근력', dex: '사격', vit: '체력', agi: '민첩' };
const statUp = (p, k) => Math.max(0, p.stats[k] - 5);
const SkillCalc = {
  rapidDur: p => (4 + Math.min(4, statUp(p, 'agi') * 0.1) + (stree('rapid', 'r1') ? 1.5 : 0)) * (smod('rapid') === 'b' ? 1.25 : 1) * rankMul('rapid'), // v1.98.10 갈래 b = 사냥 본능 (지속 +25%)
  grenadeR: p => (130 /* v2.1.43 110→130 */ + Math.min(50, statUp(p, 'dex') * 2)) * (perk('demolition') ? 1.3 : 1) * (stree('grenade', 'r1') ? 1.15 : 1),
  grenadeDmg: p => (60 + p.level * 12) /* v2.1.43 30+6L → 60+12L: 단일 대상 주무기의 약 7% → 17% · 뭉친 적엔 주무기보다 큼 */ * (1 + (PlayerStats.gunMul(p) - 1) * 0.5) * rankMul('grenade'), // v1.16 너프: 45+레벨×9 · 사격 능력치 전부 → 30+레벨×6 · 절반만
  healPct: p => Math.min(0.6, 0.35 + statUp(p, 'vit') * 0.006) * rankMul('heal') + (stree('heal', 'r1') ? 0.1 : 0),
  adrenDur: p => 10 + (stree('adren', 'r1') ? 2 : 0), // v1.22 · v1.98.10 8 → 10
  turretDmg: p => (8 + p.level * 3.4) /* v1.98.10 ×1.4 */ * (1 + (PlayerStats.gunMul(p) - 1) * 0.5) * Camp.dmgMul() * rankMul('turret'), // v1.26 포탑 한 발
  turretDur: p => 22 /* v2.1.43 18→22 */ + (stree('turret', 'r1') ? 6 : 0), // v1.98.10 14 → 18
  cdMul: id => (1 - gearBonus(G.player, 'cdr')) * (stree(id, 'r2') ? 0.85 : 1) * (pas('t3') ? 0.94 : 1) * (branchOn('tac') ? 0.9 : 1), // v1.22 숙달 · v1.23 전술 단련·갈래 보너스
  // v2.1.65 새 스킬 3종
  smokeDur: p => (6 + (stree('smoke', 'r1') ? 2 : 0)) * (1 + Math.min(0.3, statUp(p, 'agi') * 0.01)),
  smokeR: p => 110 * (stree('smoke', 'r1') ? 1.15 : 1),
  smokePoison: p => (8 + p.level * 2.2) * (1 + (PlayerStats.gunMul(p) - 1) * 0.5) * rankMul('smoke'), // 초당
  trapDmg: p => (45 + p.level * 9) * (1 + (PlayerStats.gunMul(p) - 1) * 0.5) * (stree('trap', 'r1') ? 1.3 : 1) * rankMul('trap'),
  trapR: p => 110 + Math.min(40, statUp(p, 'dex') * 1.5),
  artyDmg: p => (55 + p.level * 11) * (1 + (PlayerStats.gunMul(p) - 1) * 0.5) * (perk('demolition') ? 1.3 : 1) * rankMul('arty'), // 한 발
  artyR: p => 95 * (perk('demolition') ? 1.3 : 1),
  adrenDmg: p => Math.min(0.6, 0.3 + statUp(p, 'str') * 0.01) * (smod('adren') === 'b' ? 0.75 : 1) * rankMul('adren'), // v1.98.10 진통제 피해 증가 절반 → 3/4
};
const srank = id => { const p = G.player; return p && p.skills && p.skills[id] ? Math.max(1, (p.srank && p.srank[id]) || 1) : 0; }; // v1.26 스킬 등급
const rankMul = id => 1 + RANK_BONUS * Math.max(0, srank(id) - 1);
function spSpent(p) { // 쓴 스킬 포인트 (등급 + 트리 노드)
  let n = 0;
  for (const s of SKILLS) { if (p.skills[s.id]) n += Math.max(1, (p.srank && p.srank[s.id]) || 1) * SKILL_SP.root; for (const k of ['a', 'b']) if (p.smodOwned[s.id + '_' + k]) n += SKILL_SP[k]; for (const k of ['r1', 'r2', 'cap']) if (p.stree && p.stree[s.id + '_' + k]) n += SKILL_SP[k]; }
  return n;
}
const stree = (id, k) => !!(G.player && G.player.stree && G.player.stree[id + '_' + k]); // v1.22 스킬 트리
function skillDesc(s, p) {
  const m = smod(s.id), base = skillBaseDesc(s, p);
  return m ? `<b class="r2">[${SKILL_MODS[s.id][m].name}]</b> ${base} · ${SKILL_MODS[s.id][m].desc}` : base;
}
function skillBaseDesc(s, p) {
  const pc = v => Math.round(v * 100) + '%';
  switch (s.id) {
    case 'rapid': return `${SkillCalc.rapidDur(p).toFixed(1)}초간 연사 +40% · 총 피해 +20%`;
    case 'grenade': return `반경 ${SkillCalc.grenadeR(p)} 폭발, 피해 ${Math.round(SkillCalc.grenadeDmg(p))}`;
    case 'heal': return `즉시 최대 체력 ${pc(SkillCalc.healPct(p))} 회복`;
    case 'turret': return `${SkillCalc.turretDur(p)}초 동안 자동 포탑 (한 발 ${Math.round(SkillCalc.turretDmg(p))} · 사거리 ${TURRET.range}) · 맞은 적은 3초 동안 표적 지정 (받는 피해 +15% · 둔화 20%) · 커서 근처에 설치`;
    case 'smoke': return `던진 자리에 ${SkillCalc.smokeDur(p).toFixed(1)}초 연막 (반경 ${Math.round(SkillCalc.smokeR(p))}) · 안의 적은 느려지고 총을 못 쏨 · 내가 안에 있으면 밖에서도 못 쏨`;
    case 'trap': return `덫 설치 · 적이 밟으면 반경 ${SkillCalc.trapR(p)} 감전 (피해 ${Math.round(SkillCalc.trapDmg(p))} · 2초 기절, 보스 0.5초) · 이어서 3번 더 지짐 (35%)`;
    case 'arty': return `조준한 곳에 1.2초 뒤 포탄 ${5 + (stree('arty', 'r1') ? 2 : 0)}발 (한 발 ${Math.round(SkillCalc.artyDmg(p))} · 반경 ${Math.round(SkillCalc.artyR(p))})`;
    case 'adren': return `${SkillCalc.adrenDur(p)}초간 이동속도 +35%, 피해 +${pc(SkillCalc.adrenDmg(p))}, 재장전 +30%, 받는 피해 -20%`;
  }
  return '';
}

// 능력치 초기화 비용 (첫 1회 무료)
function respecCost(p) { return p.respecs ? p.level * 80 : 0; }

// 계열 전용 옵션이 반영된 무기 수치
function pelletCount(w) { return (WEAPONS[w.key].pellets || 1) + gearBonus(G.player, 'pellets', w) + (w.unique === 'viper' ? 3 : 0); }
function meleeReach(w) { const b = WEAPONS[w.key], r = gearBonus(G.player, 'reach', w) + (w.unique === 'babel' ? 0.3 : 0); return { range: b.range * (1 + r), arc: b.arc * (1 + r) }; }

function magSize(w) { const b = WEAPONS[w.key]; return Math.round(b.mag * (1 + gearBonus(G.player, 'mag', w)) * (perk('bulletStorm') ? 1.3 : 1) * attMul(w, 'mag')); } // v1.50 탄창 부품
// v1.50.7 연사가 너무 빨라 감당이 안 되던 것: 연사 간격을 늘린 만큼 한 발 피해를 올림 (초당 피해 유지 · 저장된 총에도 적용)
const RATE_COMP = { smg: 1.32, esmg: 1.27, shotgun: 1.1, eshot: 1, blaster: 1.35, rifle: 1.1, erifle: 1.15, f20: 1.2, ox20: 1.2, lmg: 1.18 }; // v2.1.143 lmg 1.28 → 1.18 · blaster 1 → 1.35 // v2.1.139 소총이 코앞에서도 기관단총 · 산탄총보다 빨라 소총만 쓰던 것 (전엔 smg · rifle 1.2 · 산탄 1) — 총마다 따로 적어 신화는 그대로 · // 재장전 비중이 줄어든 만큼 덜 올림 → 초당 피해가 전과 같게
const DMG_VAR = 0.12; // v2.1.121 주는 피해의 폭 (±12%)
function dmgRange(v) { const a = Math.max(1, Math.round(v * (1 - DMG_VAR))), b = Math.max(1, Math.round(v * (1 + DMG_VAR))); return a === b ? `${a}` : `${a}~${b}`; } // 설명에 쓰는 「74~94」
function weaponDmg(w) { return w.dmg * dmgComp(w.key) * plusMul(w) * (1 + gearBonus(G.player, 'dmg', w)); }

// 현재 능력치 기준 무기의 실제 초당 피해 (재장전 시간 포함). 장비 비교와 HUD에 사용
function weaponDps(p, w) {
  if (!w) return 0;
  const b = WEAPONS[w.key];
  const mul = (b.melee ? PlayerStats.meleeMul(p) : PlayerStats.gunMul(p)) * plusMul(w) * (1 + gearBonus(p, 'dmg', w));
  const cc = Math.min(1, PlayerStats.crit(p, w));
  const interval = Math.max(b.melee ? 0 : MIN_FIRE, b.rate * PlayerStats.rateMul(p, w)); // v1.50.7 (예전 rapid ×2 는 rateMul 과 겹쳐 있던 것)
  let dps = w.dmg * dmgComp(w.key) * ((b.pellets || 1) + gearBonus(p, 'pellets', w)) * mul * (1 + cc * (PlayerStats.critMul(p, w) - 1)) / interval;
  if (!b.melee) {
    const mag = Math.round(b.mag * (1 + gearBonus(p, 'mag', w)));
    const rl = b.reload / (1 + Math.max(0, p.stats.dex - 5) * 0.015 + gearBonus(p, 'reload', w));
    dps *= (mag * interval) / (mag * interval + rl);
  }
  if (b.melee && MELEE_FINISH[w.key]) { // v1.9 3타 콤보를 이어 휘두른다고 가정
    const F = MELEE_FINISH[w.key], C = MELEE_COMBO;
    dps *= (2 * C.dmg + F.dmg) / (2 * C.rate + F.rate);
  }
  if (w.legend === 'boom') dps *= 1.1;
  return dps;
}

// 방어구·헬멧 가치: 버틸 수 있는 실질 체력. it 을 그 칸에 장착했다고 가정 (null/생략 = 현재 장비)
function armorEhp(p, it) {
  const base = (100 + p.stats.vit * 15 + p.level * 10);
  const arm = it && it.kind === 'armor' ? it : p.equip.armor, hel = it && it.kind === 'helmet' ? it : p.equip.helmet;
  let hp = 0;
  for (const g of [arm, hel]) if (g) for (const a of g.affixes || []) if (a.k === 'hp') hp += a.v;
  const def = armorDef(arm) + armorDef(hel) + Math.max(0, p.stats.str - 5);
  return base * (1 + hp) / (1 - def / (def + 40 + 8 * p.level)); // PlayerStats.dmgReduce 와 같은 식
}

// 현재 장착 장비보다 좋은지 (인벤토리 ▲ 표시)
// v2.1.15 주운 장비 알림에 「▲ +12%」: 지금 장비보다 몇 % 좋은지 (무기 DPS · 방어구 유효 체력). 비교 대상이 없으면 0
function upgradePct(p, it) {
  try {
    if (it.kind === 'weapon') {
      const equipped = ['w1', 'w2'].map(s => p.equip[s]).filter(Boolean), sameKey = equipped.filter(w => w.key === it.key), melee = WEAPONS[it.key].melee;
      const same = sameKey.length ? sameKey : equipped.filter(w => WEAPONS[w.key].melee === melee), best = same.length ? Math.max(...same.map(w => weaponDps(p, w))) : 0;
      return best > 0 ? Math.round((weaponDps(p, it) / best - 1) * 100) : 0;
    }
    if (it.kind === 'armor' || it.kind === 'helmet') { const cur = armorEhp(p); return cur > 0 ? Math.round((armorEhp(p, it) / cur - 1) * 100) : 0; }
  } catch (e) { /* 비교 불가 */ }
  return 0;
}
function isUpgrade(p, it) {
  if (it.kind === 'weapon') {
    // 같은 무기를 장착 중이면 그것과만 비교 (역할이 다른 무기끼리 DPS만으로 ▲ 표시하지 않도록)
    const equipped = ['w1', 'w2'].map(s => p.equip[s]).filter(Boolean);
    const sameKey = equipped.filter(w => w.key === it.key);
    const melee = WEAPONS[it.key].melee;
    const same = sameKey.length ? sameKey : equipped.filter(w => WEAPONS[w.key].melee === melee);
    const best = same.length ? Math.max(...same.map(w => weaponDps(p, w))) : 0;
    return weaponDps(p, it) > best * 1.02;
  }
  if (it.kind === 'bag') { const cur = p.equip.bag; return !cur || it.rarity > cur.rarity; } // v2.1.50
  if (it.kind === 'belt') { const cur = p.equip.belt; return BELTS[it.rarity].slots > beltSlots(p) || (!!cur && it.rarity === cur.rarity && it.affixes.length > cur.affixes.length); } // v1.24 · v1.25 옵션
  if (it.kind === 'armor' || it.kind === 'helmet') {
    const cur = p.equip[it.kind];
    return armorEhp(p, it) > armorEhp(p) * 1.02 || (!!cur && it.affixes.length > cur.affixes.length && armorDef(it) >= armorDef(cur));
  }
  return false;
}

// ---------------- 적 ----------------
function makeEnemy(type, x, y, level) {
  const d = ENEMIES[type], D = curDiff(); // v1.66 잠실 하드·헬
  if (D) level += diffLv(D, World.map);
  const lt = Math.max(0, level - 10); // v1.51 후반 점검: 봇이 Lv8 이후 사망 0% → Lv11부터 점점 단단하고 아프게 (Lv20 체력 +15%·피해 +8% · Lv30 +42%·+12%)
  const hpMul = 1 + (level - 1) * 0.38 + lt * lt * 0.012, dmgMul = 1 + (level - 1) * 0.26 + lt * 0.05;
  const hp = Math.round(d.hp * (d.boss ? 1 : hpMul));
  const DG = dunMul(), hpD = Math.round(hp * (D ? D.hp : 1) * (DG ? DG.hp : 1)); // v1.81 도전 던전 배율
  return {
    type, def: d, x, y, r: d.r, level,
    hp: hpD, maxHp: hpD, dmg: d.dmg * (d.boss ? 1 : dmgMul) * (D ? D.dmg : 1) * (DG ? DG.dmg : 1),
    speed: d.speed * ENEMY_SPEED * rand(0.92, 1.08), // v1.32 적 이동 전체 ×0.85 (플레이어 감속만큼)
    atkT: rand(0, 1), fireT: rand(0.5, 1.5), state: 'idle', stunT: 0,
    wanderA: rand(0, TAU), wanderT: 0, hitT: 0, stuckT: 0, sideDir: Math.random() < 0.5 ? 1 : -1,
    bossT1: 3, bossT2: 7, bossT3: 5, charge: 0, chargeA: 0,
  };
}

// v1.33 탄약 4종 도우미
function ammoOf(w) { return w && WEAPONS[w.key] && WEAPONS[w.key].ammo || null; }
function gunAmmoTypes(p) { return [...new Set(['w1', 'w2'].map(k => ammoOf(p.equip[k])).filter(Boolean))]; }
// v1.98 탄약 최대 소지량 (테스터: 후반엔 탄이 9천 발 남아돌아 재장전 · 탄 관리 의미가 없음) — 종류마다 기본값, 큰 탄창 총을 들면 탄창 4개분까지
const AMMO_CAP = { pistol: 360, auto: 1080, shell: 330 }; // v1.98.10 산탄 150 → 220 · v1.98.37 ×1.5 (240/720/220 → 360/1080/330 · 너무 빠듯하다는 의견)
function ammoCap(p, t) { let m = 0; for (const k of ['w1', 'w2']) { const w = p.equip && p.equip[k], b = w && WEAPONS[w.key]; if (b && b.ammo === t && !b.melee) m = Math.max(m, magSize(w)); } return Math.max(AMMO_CAP[t] || 450, m * 6); } // v1.98.37 탄창 4배 → 6배
function addAmmo(p, t, n) { const room = Math.max(0, ammoCap(p, t) - (p.ammo[t] || 0)), a = Math.min(room, Math.max(1, Math.round(n))); p.ammo[t] = (p.ammo[t] || 0) + a; return a; }
// v1.98 소모품 한 묶음 최대 (CONSUMABLES.stack — 있었지만 안 쓰이던 것: 구급상자 20 · 탄약 상자 20 · 나머지 10)
const medRoom = () => Math.max(0, consCap('medkit') - ((G.player.inventory.find(i => i && i.kind === 'cons' && i.key === 'medkit') || {}).count || 0)); // v2.0.37 구급상자 최대 5개
// v2.1.23 허기 · 목마름 0 (출격 중에만)
const meal = (p, id) => !!(p.meal && p.meal.id === id && p.meal.end > G.time); // v2.1.24 식사 효과
const starving = p => p.hunger !== undefined && p.hunger <= 0 && Raid.inRaid();
const parched = p => p.thirst !== undefined && p.thirst <= 0 && Raid.inRaid();
const consCap = k => (CONSUMABLES[k] && CONSUMABLES[k].stack) || 10;
// 기관총탄 u발어치를 들고 있는 총(없으면 장착한 총, 그것도 없으면 권총탄)에 맞춰 줌
function giveAmmoUnits(p, u, t) { t = t || ammoOf(curWeapon()) || gunAmmoTypes(p)[0] || 'pistol'; return [t, addAmmo(p, t, u * AMMO[t].k)]; }
