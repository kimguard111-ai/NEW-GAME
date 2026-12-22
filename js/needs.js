// v2.1.23 허기 · 목마름 (가벼운 버전)
// - 출격 중에만 줄어듦 (허기 약 18분 · 목마름 약 13분에 바닥)
// - v2.1.103 탈출해도 그대로 이어짐 (파밍할 이유) · 죽으면 50% 까지 채워 줌 · 출격 때 30% 아래면 캠프 배급으로 30% (굶은 채 악순환 방지) · 캠프에서도 먹고 마실 수 있음
// - 0 이 돼도 죽지 않음: 허기 0 → 체력 재생 멈춤 · 주는 피해 -10% / 목마름 0 → 이동 -10% · 회피 재사용 +30%
// - V (먹고 마시기) · 가방에서 누르기 · 벨트 칸 · 화면 왼쪽 위 허기/목마름 막대 누르기
const Needs = {
  // 가게 이름 → 그 가게 상자에서 나오는 먹을거리 (1~3개)
  SHOP: { 편의점: ['gimbap', 'ramen', 'water', 'bento', 'snack', 'hotbar', 'choco', 'milk', 'coffee', 'ion', 'energy'], 마트: ['can', 'ramen', 'water', 'can', 'snack', 'milk', 'ion', 'choco'], 분식집: ['gimbap', 'ramen', 'gimbap', 'hotbar', 'water'], 카페: ['coffee', 'water', 'milk', 'choco'], PC방: ['ramen', 'snack', 'coffee', 'energy', 'choco'], 노래방: ['snack', 'ion', 'water'] }, // v2.1.24 식사 효과 음식은 주로 편의점
  // 뒤지기 상자 종류별
  CACHE: { trunk: ['water', 'energy', 'can', 'ion', 'snack'], bag: ['gimbap', 'water', 'can', 'energy', 'choco', 'snack'], locker: ['ration', 'water', 'can', 'ration', 'choco'], labcase: ['water', 'energy', 'coffee'] },
  roll(src) {
    if (Array.isArray(src)) return pick(src);
    if (src && this.CACHE[src]) return pick(this.CACHE[src]);
    const r = Math.random(); if (r < 0.2) return pick(['snack', 'choco', 'hotbar', 'milk', 'coffee', 'bento', 'ion']); return r < 0.44 ? 'water' : r < 0.62 ? 'gimbap' : r < 0.76 ? 'ramen' : r < 0.9 ? 'can' : 'energy'; // v2.1.24 식사 효과 음식 20%
  },
  reset(p) { p.hunger = 100; p.thirst = 100; p.needW = 0; p.meal = null; },
  // v2.1.103 캠프로 돌아옴: 탈출이면 그대로 · 죽었으면 최소 50%
  back(p, died) {
    if (p.hunger === undefined) return this.reset(p);
    p.meal = null; p.needW = 0;
    if (died) { p.hunger = Math.max(p.hunger, 50); p.thirst = Math.max(p.thirst, 50); }
  },
  // v2.1.103 출격: 30% 아래면 캠프 배급으로 30% 까지
  ready(p) {
    if (p.hunger === undefined) return this.reset(p);
    p.needW = 0;
    const lo = p.hunger < 30 || p.thirst < 30;
    p.hunger = Math.max(p.hunger, 30); p.thirst = Math.max(p.thirst, 30);
    if (lo) log(`${ICON('can')} 캠프 배급으로 허기 · 목마름 30% 까지만 채웠다. 나머지는 현장에서 구할 것.`, '#e0b860');
  },
  tick(p, dt) {
    if (!Raid.inRaid() || World.inSafe(p.x, p.y)) return;
    if (p.hunger === undefined) this.reset(p);
    const mul = FirstRun.rookie && FirstRun.rookie() ? 0.6 : 1; // 첫 출격은 천천히
    p.hunger = Math.max(0, p.hunger - HUNGER.hDrain * mul * dt);
    p.thirst = Math.max(0, p.thirst - HUNGER.tDrain * mul * dt);
    // 경고: 25% 아래 · 0 (한 번씩)
    const w = (p.hunger <= 0 ? 8 : 0) | (p.thirst <= 0 ? 4 : 0) | (p.hunger <= HUNGER.warn ? 2 : 0) | (p.thirst <= HUNGER.warn ? 1 : 0), nw = w & ~(p.needW || 0);
    if (nw & 8) { log(`${ICON('can')} 굶주림. 체력 재생이 멈추고 주는 피해 -10%. 뭐라도 먹자 (${IS_TOUCH ? '왼쪽 위 막대 누르기' : keyLabel(keyOf('eat'))}).`, '#ffb36b'); floatText(p.x, p.y - 40, '굶주림', '#ffb36b', 14); }
    else if (nw & 2) log(`${ICON('can')} 배가 고프다. 먹을 것을 찾자 (편의점 · 마트 · 분식집).`, '#e8c88a');
    if (nw & 4) { log(`${ICON('water')} 탈수. 이동 -10% · 회피 재사용 +30%. 물부터 마시자 (${IS_TOUCH ? '왼쪽 위 막대 누르기' : keyLabel(keyOf('eat'))}).`, '#7fc8ff'); floatText(p.x, p.y - 52, '탈수', '#7fc8ff', 14); }
    else if (nw & 1) log(`${ICON('water')} 목이 마르다. 마실 것을 찾자.`, '#9fd4ff');
    p.needW = w;
  },
  // 먹기 (가방 · 벨트에서 하나 쓰기 전에 부름) — 못 먹으면 false
  eat(k) {
    const p = G.player, f = CONSUMABLES[k].food;
    const h = p.hunger ?? 100, t = p.thirst ?? 100;
    if (!f.buff && (!(f.h > 0) || h >= 97) && (!(f.t > 0) || t >= 97)) { log(f.h > 0 ? '배가 부르다.' : '목마르지 않다.', '#aaa'); return false; }
    p.hunger = clamp(h + (f.h || 0), 0, 100); p.thirst = clamp(t + (f.t || 0), 0, 100);
    if (f.buff) { const B = MEAL_BUFFS[f.buff], had = p.meal && p.meal.end > G.time && p.meal.id !== f.buff ? MEAL_BUFFS[p.meal.id].name : ''; p.meal = { id: f.buff, end: G.time + B.dur }; if (had) log(`식사 효과 바뀜: ${had} → ${B.name}`, '#cfe'); } // v2.1.24 하나만
    p.needW = (p.needW || 0) & ((p.hunger <= 0 ? 8 : 0) | (p.thirst <= 0 ? 4 : 0) | (p.hunger <= HUNGER.warn ? 2 : 0) | (p.thirst <= HUNGER.warn ? 1 : 0));
    const txt = [f.h > 0 ? `허기 +${f.h}` : '', f.t > 0 ? `목마름 +${f.t}` : '', f.buff ? `${MEAL_BUFFS[f.buff].name} ${MEAL_BUFFS[f.buff].dur}초` : ''].filter(Boolean).join(' · ');
    floatText(p.x, p.y - 34, txt, f.t > 0 && !(f.h > 0) ? '#8fd4ff' : '#ffd08a', 13);
    SFX.play('heal');
    return true;
  },
  // V: 더 급한 쪽(낮은 쪽)부터 · 모자란 만큼에 가장 가까운 것
  quick(want) {
    const p = G.player;
    const h = p.hunger ?? 100, t = p.thirst ?? 100, inv = p.inventory;
    const tryKind = kind => {
      const need = 100 - (kind === 'h' ? h : t);
      const c = FOODS.filter(k => CONSUMABLES[k].food[kind] > 0 && inv.some(i => i && i.kind === 'cons' && i.key === k));
      if (!c.length) return false;
      c.sort((a, b) => Math.abs(need - CONSUMABLES[a].food[kind]) - Math.abs(need - CONSUMABLES[b].food[kind]));
      useItem(inv.find(i => i && i.kind === 'cons' && i.key === c[0])); return true;
    };
    const first = want || (t <= h ? 't' : 'h'), second = first === 't' ? 'h' : 't';
    if ((first === 'h' ? h : t) >= 97 && (second === 'h' ? h : t) >= 97) { log('배도 부르고 목도 마르지 않다.', '#aaa'); return; }
    if (tryKind(first)) return;
    if (!want && (second === 'h' ? h : t) < 97 && tryKind(second)) return;
    log(first === 't' ? '마실 것이 없다. (편의점 · 마트 · 차 트렁크)' : '먹을 것이 없다. (편의점 · 마트 · 분식집 · 배낭)', '#aaa');
  },
  // HUD 막대 (출격 중에만)
  hud(p) {
    if (p.hunger === undefined) return ''; // v2.1.103 캠프에서도 보임 (이어지므로)
    const bar = (kind, v, ico, col, low) => `<span class="need${v <= HUNGER.warn ? ' low' : ''}${v <= 0 ? ' zero' : ''}" data-need="${kind}" title="${kind === 'h' ? '허기' : '목마름'} ${Math.ceil(v)}% · 눌러서 ${kind === 'h' ? '먹기' : '마시기'}">${ICON(ico)}<i><b style="width:${Math.ceil(v)}%;background:${v <= HUNGER.warn ? low : col}"></b></i></span>`;
    return bar('h', p.hunger, 'can', '#e0a55a', '#ff6a3a') + bar('t', p.thirst, 'water', '#5ab4e8', '#ff6a3a') + (p.meal && p.meal.end > G.time ? `<span class="need-buzz" title="식사 효과: ${MEAL_BUFFS[p.meal.id].name}">${ICON(CONSUMABLES[p.meal.id].icon)}${Math.ceil(p.meal.end - G.time)}</span>` : '');
  },
};
document.addEventListener('click', e => { const el = e.target.closest && e.target.closest('[data-need]'); if (el && G.running && !G.player.dead) Needs.quick(el.dataset.need); });
