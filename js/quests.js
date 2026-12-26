// 메인 퀘스트 · 챕터 (v0.7)
// 장 시작만 캠프의 한 대장에게 받고, 장 안의 단계는 완료하면 무전으로 보상 → 바로 다음 단계
// 단계 종류: kill(처치) · reach(랜드마크 도착) · collect(처치 시 확률로 회수) · hunt(네임드 적 사냥)

// 네임드 적: 랜드마크 근처에 나타나는 강한 개체
const ELITES = {
  glutton: { name: '거대 감염체 「먹보」', base: 'zombie', level: 5, at: 'cathedral', hpMul: 8, dmgMul: 1.35, scale: 1.45, speedMul: 0.85 }, // v1.94.2 첫 보스가 빡세다는 피드백 2건: 체력 ×9 → ×8 · 피해 ×1.6 → ×1.35
  panther: { name: '약탈자 두목 「흑표」', base: 'raider', level: 10, at: 'bosingak', hpMul: 8, dmgMul: 1.25, scale: 1.25, fireMul: 0.45 }, // v1.95 피해 ×1.4 → ×1.25 (「1장부터 보스들이 너무 셈」)
  argos:   { name: '자율 전투 드론 「아르고스」', base: 'drone', level: 13, at: 'base', hpMul: 9, dmgMul: 1.3, scale: 1.7, fireMul: 0.65 }, // v1.62 Lv15 → 13 (3장에 오는 Lv10~12가 봇 기준 8번 연속 사망) · v1.63 쏘는 간격 ×0.4 → ×0.65 (Lv12 봇 6연속 사망)
  raven:   { name: '블랙선 용병대장 「레이븐」', base: 'merc', level: 25, at: 'coex', hpMul: 12, dmgMul: 1.3, scale: 1.3, fireMul: 0.5 }, // v1.6
  sumun:   { name: '한강 수문장', base: 'brute', art: 'sumun', level: 34, at: 'pump', hpMul: 16, dmgMul: 1.35, scale: 1.7, speedMul: 1.05, patterns: ['quake', 'dash', 'glutton', 'quake'] }, // v2.0 7장 보스 (그림 키 sumun · 지금은 파수꾼 그림을 물빛으로 · GEMINI_PROMPTS 51절)
  babel:   { name: '변이 군주 「바벨」', base: 'brute', level: 30, at: 'lotte', hpMul: 20, dmgMul: 1.4, scale: 1.8, speedMul: 1.15 }, // v1.63 체력 ×16 → ×20 (봇 완주 2번 모두 Lv26~28 첫 시도에 쓰러짐 — 최종 보스답게)
};

const CHAPTERS = [
  { title: '제1장 · 첫 발걸음', story: '캠프에서 가장 가까운 폐허, 명동. 언덕 위 성당으로 간 정찰조가 사흘째 돌아오지 않았다.', minLevel: 1,
    intro: '명동은 캠프에서 가장 가까운 폐허지. 먼저 감염자를 정리하고, 언덕 위 성당에서 끊긴 정찰조 신호를 확인해 주게.',
    outro: '먹보를 쓰러뜨렸다고? 명동이 숨을 돌리겠군. …그런데 성당에서 나온 보급 상자에 「블랙선」이라는 마크가 찍혀 있었어. 민간 군사 회사가 왜 여기에… 다음은 종로야. 준비되면 캠프로 오게.',
    steps: [
      { type: 'kill', target: 'zombie', count: 8, text: '캠프 밖 명동 잔해의 감염자를 정리하라.',
        reward: { exp: 90, credits: 410 } },
      { type: 'reach', landmark: 'cathedral', text: '정찰조의 마지막 신호가 잡힌 언덕 위 성당으로 가라.',
        reward: { exp: 150, credits: 350 } }, // v1.30 정찰조가 남긴 기관단총 — 권총만으로 버티는 초반을 짧게
      { type: 'hunt', elite: 'glutton', text: '성당에 둥지를 튼 거대 감염체 「먹보」를 처치하라.',
        reward: { exp: 400, credits: 560 } },
    ] },
  { title: '제2장 · 약탈자의 거리', story: '종로는 사람이 사람을 막는 곳이 됐다. 보급로가 끊기자 캠프 창고가 눈에 띄게 비어 갔다.', minLevel: 5,
    intro: '종로의 약탈자들이 우리 보급로를 끊었네. 같은 사람이라 마음이 편치는 않지만, 놈들은 길목마다 사냥개를 풀어 놓고 있어. 길을 열고, 빼앗긴 보급품을 되찾아 오게.',
    outro: '흑표가 쓰러지기 전에 그러더군. 「우린 변이체가 시장으로 못 들어오게 길목을 막았을 뿐이야. 노린 건 블랙선 수송차뿐이었어.」 …믿을지는 자네 몫이야. 어쨌든 종로 보급로가 다시 열렸어. 용산 쪽에서 이상한 기계음이 들린다더군.',
    steps: [
      { type: 'kill', target: 'dog', count: 8, text: '보급로를 막고 있는 변이견 무리를 처치하라.',
        reward: { exp: 300, credits: 560 } }, // v1.46 개떼엔 산탄총 — Lv1~10 무기 흐름: 권총 → 기관단총(1장) → 산탄총(2장) → 소총(Lv8 상점·드랍)
      { type: 'collect', from: 'raider', item: '약탈당한 보급품', count: 6, chance: 0.4, text: '종로의 약탈자에게서 빼앗긴 보급품을 되찾아라.',
        reward: { exp: 700, credits: 600 } },
      { type: 'reach', landmark: 'bosingak', text: '약탈자들의 거점, 보신각으로 가라.',
        reward: { exp: 600, credits: 300 } },
      { type: 'hunt', elite: 'panther', text: '약탈자 두목 「흑표」를 처치하라.',
        reward: { exp: 1500, credits: 1680 } },
    ] },
  { title: '제3장 · 기계의 눈', story: '군이 떠난 뒤에도 용산 기지는 혼자 깨어 있다. 주인 없는 드론이 아직 하늘을 돈다.', minLevel: 10,
    intro: '용산 기지의 경비 시스템이 아직 살아 있어. 군이 남긴 드론은 사람이든 변이체든 가리지 않고 쏘네. 근처에는 어디선가 탈주한 변이 거한도 돌아다녀. 드론을 움직이는 중앙 기체를 찾아 꺼 주게.',
    outro: '아르고스의 데이터에 「바벨 프로젝트」라는 이름과 「탈주 실험체」 기록이 있었네. 여의도 지하 시설... 방사능 지대에 모든 원흉이 있어.',
    steps: [
      { type: 'kill', target: 'brute', count: 6, text: '용산 진입로를 막는 변이 거한을 처치하라.',
        reward: { exp: 3000, credits: 1500 } },
      { type: 'collect', from: 'drone', item: '드론 데이터칩', count: 5, chance: 0.45, text: '경비 드론을 격추해 데이터칩을 회수하라.',
        reward: { exp: 3500, credits: 1500 } },
      { type: 'reach', landmark: 'base', text: '신호가 모이는 버려진 용산 기지로 가라.',
        reward: { exp: 2000, credits: 800 } },
      { type: 'hunt', elite: 'argos', text: '기지를 지키는 자율 전투 드론 「아르고스」를 격추하라.',
        reward: { exp: 6000, credits: 4200 } },
    ] },
  { title: '제4장 · 방사능 지대', story: '여의도에는 20년 전 그날의 독이 아직 고여 있다. 웅덩이 한가운데서 커다란 것이 움직인다는 말이 돌았다.', minLevel: 15,
    intro: '여의도는 방사능 웅덩이투성이야. 방독면 헬멧 없이는 오래 못 버티니 꼭 챙기게. 그리고... 타이탄을 끝내 주게.',
    outro: '해냈군. 타이탄은 실험체가 방사능 폐기장에 버려져서 변해 버린 놈이었어. 여의도 지하에서 연구소 입구가 나왔고, 그 기록에 강남의 「블랙선」이라는 이름이 또 나오네. 아직 끝이 아니야.',
    steps: [
      { type: 'reach', landmark: 'tower63', text: '여의도의 금빛타워 잔해로 가라. (방독면 헬멧 권장)',
        reward: { exp: 5000, credits: 2000 } },
      { type: 'collect', from: 'brute', zone: 4, item: '방사능 시료', count: 5, chance: 0.5, text: '여의도의 변이 거한에게서 방사능 시료를 채취하라.',
        reward: { exp: 8000, credits: 3000 } },
      { type: 'kill', target: 'boss', count: 1, text: '방사능 군주 타이탄을 처치하라.',
        reward: { exp: 20000, credits: 14000 } },
    ] },
  // v1.6 강남 · 잠실
  { title: '제5장 · 강남의 그림자', story: '강남의 불빛은 생존자들 것이 아니다. 돈만 주면 무엇이든 옮기는 사람들, 블랙선의 불빛이다.', minLevel: 20,
    intro: '연구소 기록에 나온 민간 군사 회사 「블랙선」이 강남을 틀어쥐고 있네. 놈들이 실험체를 실어 나르고 있었어. 방패병은 정면으로 상대하지 말고 뒤로 돌거나 수류탄을 쓰게.',
    outro: '레이븐의 단말기에 잠실 좌표가 찍혀 있었네. 블랙선은 실험체를 잠실로 옮기는 중이었고, 레이븐은 증거를 지우려고 남아 있던 거야. 스카이타워 꼭대기에서 신호가 나와. 모든 변이의 근원이 거기 있어.',
    steps: [
      { type: 'kill', target: 'merc', count: 12, text: '강남 업무지구의 블랙선 용병을 처치하라.',
        reward: { exp: 9000, credits: 4060 } },
      { type: 'collect', from: 'merc', item: '블랙선 반출 기록', count: 6, chance: 0.4, text: '용병에게서 실험체 반출 기록을 회수하라.',
        reward: { exp: 12000, credits: 5000 } },
      { type: 'reach', landmark: 'coex', text: '블랙선 본부가 있는 무너진 무역센터로 가라.',
        reward: { exp: 8000, credits: 3000 } },
      { type: 'hunt', elite: 'raven', text: '블랙선 용병대장 「레이븐」을 처치하라.',
        reward: { exp: 25000, credits: 16800 } },
    ] },
  { title: '제6장 · 바벨의 탑', story: '잠실 타워 꼭대기에서 신호가 끊이지 않는다. 서울의 실험체들이 모두 그쪽으로 걸어가고 있다.', minLevel: 25, ending: true, // v2.0 첫 엔딩은 6장 끝 (7장이 생겨도)
    intro: '블랙선 기록에 따르면 바벨은 원래 감염을 되돌리려던 치료제 연구의 시험체들이 한곳에 엉겨 붙은 덩어리라네. 사고였던 거야. 잠실은 변이체 소굴이야. 눈에 안 보이는 놈들도 있다더군. 공기가 일렁이면 바로 몸을 날려 피하게. 석촌호수 물가에선 발이 느려지니 조심하고.',
    outro: '바벨이 쓰러졌다. 탑의 신호도 끊겼어. 이제 정말로 끝이야... 서울은 다시 우리 것이네.',
    steps: [
      { type: 'kill', target: 'stalker', count: 10, text: '잠실의 은신 변이체를 처치하라. (일렁임을 보라)',
        reward: { exp: 15000, credits: 6000 } },
      { type: 'collect', from: 'brute', zone: 7, item: '변이 핵', count: 6, chance: 0.45, text: '잠실의 변이 거한에게서 변이 핵을 채취하라.',
        reward: { exp: 20000, credits: 8000 } },
      { type: 'reach', landmark: 'lotte', text: '신호가 나오는 스카이타워 잔해로 가라.',
        reward: { exp: 12000, credits: 5000 } },
      { type: 'hunt', elite: 'babel', text: '모든 변이의 근원, 변이 군주 「바벨」을 처치하라.',
        reward: { exp: 40000, credits: 28000 } },
    ] },
  // v2.0 7장 · 한강 (Lv30~) — 바벨이 쓰러진 뒤에도 강 건너에서 신호가 남음
  { title: '제7장 · 강을 건너는 것들', story: '바벨이 쓰러진 뒤에도 강은 조용하지 않았다. 한강 교각 밑에서 뭔가 올라온다는 보고가 사흘 연속 들어왔다.', minLevel: 30, finale: true,
    intro: '바벨이 쓰러졌는데도 한강 쪽에서 신호가 하나 더 잡히네. 바벨의 부산물이 강으로 흘러 물속에서도 변이가 일어난 모양이야. 배수 펌프장이야. 다리는 거의 다 끊겼다니 남은 다리로만 건너게. 물가는 조심하게. 물속에서 뭔가 올라온다는 말이 있어.',
    outro: '수문장이 쓰러지자 펌프장이 다시 돌기 시작했네. …잠깐, 펌프장 통신기에 뭔가 잡히는군. 서쪽, 바다 쪽이야.',
    steps: [
      { type: 'kill', target: 'drowned', count: 15, text: '한강 둔치에서 물귀신 변이체를 처치하라.',
        reward: { exp: 60000, credits: 9000 } },
      { type: 'collect', from: 'merc', zone: 9, item: '펌프장 출입 코드', count: 4, chance: 0.4, text: '한강에 남은 블랙선 용병에게서 펌프장 출입 코드를 회수하라.',
        reward: { exp: 70000, credits: 10000 } },
      { type: 'reach', landmark: 'pump', text: '신호가 나오는 한강 배수 펌프장으로 가라.',
        reward: { exp: 50000, credits: 8000 } },
      { type: 'hunt', elite: 'sumun', text: '펌프장을 틀어막은 「한강 수문장」을 처치하라.',
        reward: { exp: 150000, credits: 42000 } },
    ] },
];
if (!V2_OPEN) CHAPTERS.length = 6; // v2.0 잠금 (7장)
// v3.0 인천 편 8장 (V3_OPEN 일 때만 · 서울 편 끝 = quest.ch 7 → 이 장이 이어서 열림)
if (V3_OPEN) {
  ELITES.cook = { name: '주방장 「철솥」', base: 'brute', art: 'butcher', level: 48, at: 'paifang', hpMul: 20, dmgMul: 1.4, scale: 1.5, speedMul: 1.0, patterns: ['dash', 'glutton', 'quake', 'glutton'] }; // 9장 보스 · 그림은 도살자(butcher)를 빌림 (전용 그림이 오면 교체)
  ELITES.sludge = { name: '폐수 군주', base: 'brute', art: 'sumun', level: 44, at: 'soraebridge', hpMul: 18, dmgMul: 1.4, scale: 1.8, speedMul: 1.0, patterns: ['quake', 'dash', 'glutton', 'brood'] }; // 그림은 수문장을 빌림 (인천 편 보스 그림이 오면 교체)
  CHAPTERS.push({ title: '제8장 · 서쪽으로 가는 길', story: '펌프장 통신기에 잡힌 목소리는 바다를 말했다. 서울 밖으로 나가는 건 20년 만에 처음이다.', minLevel: 40,
    intro: '펌프장 통신기에 잡힌 신호, 서쪽이라 했지. 한강을 건너 인천 남동공단으로 가 보게. 공장들이 20년째 오염수를 뿜고 있어서 웅덩이가 널렸네. 방독면이 없으면 피해서 걷게. 블랙선 잔당이 공장에서 부품을 빼돌린다는 소문도 있어.',
    outro: '폐수 군주가 쓰러지자 소래포구 쪽 해저 케이블이 드러났네. 신호는 바다 밑 케이블을 타고 오고 있었어. 다음은 항구 앞 골목이야. 거기 사람이 살고 있다더군.',
    steps: [
      { type: 'kill', target: 'zombie', count: 15, text: '남동공단의 오염된 감염자를 처치하라.',
        reward: { exp: 80000, credits: 12000 } },
      { type: 'collect', from: 'merc', zone: 10, item: '빼돌린 공장 부품', count: 5, chance: 0.4, text: '공장에서 부품을 빼돌리는 블랙선 잔당에게서 부품을 회수하라.',
        reward: { exp: 90000, credits: 14000 } },
      { type: 'reach', landmark: 'soraebridge', text: '소래포구의 낡은 철교로 가라. (해저 케이블 단서)',
        reward: { exp: 70000, credits: 10000 } },
      { type: 'hunt', elite: 'sludge', text: '철교 아래 오염수를 뒤집어쓴 「폐수 군주」를 처치하라.',
        reward: { exp: 200000, credits: 55000 } },
    ] });
  CHAPTERS.push({ title: '제9장 · 붉은 등불 골목', story: '항구 앞 골목에는 아직 불이 켜져 있다. 배를 얻으려면 그 골목 사람들의 부탁부터 들어줘야 한다.', minLevel: 44,
    intro: '항구 앞 오래된 골목에 사람이 살고 있다더군. 차이나타운이야. 상인들이 배를 내줄 수 있다는데, 그러려면 먼저 그들의 부탁부터 들어줘야 해. 식량과 약품이 바닥났다네. 골목이 좁아서 근접전이 많을 거야. 산탄총을 챙겨 가게.',
    outro: '주방장이 쓰러지자 골목에 불이 다시 켜졌네. 상인들이 약속대로 항구의 배 위치를 알려 줬어. 다음은 인천항 부두야. 크레인이 서 있는 곳이지.',
    steps: [
      { type: 'kill', target: 'zombie', count: 18, text: '차이나타운 골목의 감염자를 처치하라.',
        reward: { exp: 300000, credits: 20000 } },
      { type: 'collect', from: 'zombie', zone: 11, item: '골목 상점의 식량', count: 8, chance: 0.35, text: '골목을 헤매는 감염자(옛 상인 · 요리사)에게서 식량을 되찾아라.',
        reward: { exp: 330000, credits: 22000 } },
      { type: 'collect', from: 'raider', zone: 11, item: '약탈당한 약품', count: 5, chance: 0.4, text: '골목을 점령한 약탈자에게서 약품을 되찾아라.',
        reward: { exp: 350000, credits: 24000 } },
      { type: 'reach', landmark: 'paifang', text: '생존자 공동체가 지키는 골목 한가운데, 패루로 가라.',
        reward: { exp: 280000, credits: 18000 } },
      { type: 'hunt', elite: 'cook', text: '골목의 주방을 차지한 「주방장 철솥」을 처치하라.',
        reward: { exp: 800000, credits: 90000 } },
    ] });
}

function radio(msg) { log(`${ICON('radio')} 한 대장: "${msg}"`, '#8cf'); }

const Story = {
  chapter(p) { return this.demoEnd(p) ? undefined : CHAPTERS[p.quest.ch]; },
  demoEnd: p => DEMO && p.quest.ch >= DEMO_CH, // v2.1.151 체험판 끝: 임무는 멈춰 두고 기록(장 · 단계)은 그대로
  step(p) { const c = this.chapter(p); return c && p.quest.active ? c.steps[p.quest.step] : null; },
  count(st) { return st.type === 'reach' || st.type === 'hunt' ? 1 : st.count; },
  done(p) { return p.quest.ch >= CHAPTERS.length; },

  // v0.6 이전 세이브: 6개 단일 임무 번호 → 장·단계
  migrate(q) {
    if (q && 'ch' in q) { // v1.84.4 외부 점검: 장·단계 번호를 범위 안으로 (깨진 세이브 대비)
      q.ch = clamp(Math.floor(+q.ch || 0), 0, CHAPTERS.length);
      const ch = CHAPTERS[q.ch]; q.step = ch ? clamp(Math.floor(+q.step || 0), 0, ch.steps.length - 1) : 0;
      q.active = !!q.active && q.ch < CHAPTERS.length; q.progress = Math.max(0, +q.progress || 0);
      return q;
    }
    const map = [[0, 0], [1, 0], [1, 1], [2, 0], [2, 1], [3, 2], [4, 0]];
    const [ch, step] = map[Math.min(q ? q.idx || 0 : 0, 6)];
    return { ch, step, active: !!(q && q.active) && ch < CHAPTERS.length, progress: 0 };
  },

  objective(st) {
    if (st.type === 'kill') return `${ENEMIES[st.target].name} 처치`;
    if (st.type === 'reach') return `${LANDMARKS.find(l => l.id === st.landmark).name}에 도착`;
    if (st.type === 'collect') return `${st.item} 회수 (${ENEMIES[st.from].name})`;
    return `${ELITES[st.elite].name} 처치`;
  },

  // 목표 위치 (방향 화살표·미니맵). 없으면 null
  target(p) {
    const st = this.step(p);
    if (!st) return null;
    const lmId = st.type === 'reach' ? st.landmark : st.type === 'hunt' ? ELITES[st.elite].at : null;
    if (lmId) { const l = World.landmarks.find(x => x.id === lmId); return l ? { x: l.x, y: l.y } : null; } // 다른 맵이면 없음
    if (st.type === 'kill' && st.target === 'boss') return World.bossTile ? { x: World.bossTile.x * TILE, y: World.bossTile.y * TILE } : null;
    return null;
  },

  start(p, noCard) { // noCard: 프롤로그 바로 뒤 — 마지막 장면과 1장 카드가 같은 말이라 카드는 건너뜀 (v2.1.138)
    const c = this.chapter(p);
    p.quest.active = true; p.quest.progress = 0;
    radio(c.intro);
    UI.toast(c.title, this.objective(c.steps[p.quest.step]));
    if (!noCard) StoryCard.chapterStart(p.quest.ch, c, this.objective(c.steps[p.quest.step])); // v2.1.30 · v2.1.66 이야기 카드 (눌러서 닫음)
    UI.refreshQuest(); saveGame();
  },

  onKill(e) {
    const p = G.player, st = this.step(p);
    if (!st) return;
    if (st.type === 'kill' && st.target === e.type) p.quest.progress++;
    else if (st.type === 'hunt' && e.elite === st.elite) p.quest.progress = 1;
    else if (st.type === 'collect' && st.from === e.type && (!st.zone || World.zoneIndex(e.x, e.y) === st.zone) && Math.random() < st.chance) {
      p.quest.progress++;
      floatText(e.x, e.y - 20, `+${st.item}`, '#8cf', 14);
    } else return;
    UI.refreshQuest();
  },

  update() {
    const p = G.player, c0 = this.chapter(p);
    if (!c0 && this.demoEnd(p) && !p.demoEnd && World.map === 'camp' && !p.dead && !G.story && !G.fade && !G.paused && !UI.anyOpen() && $('raid-summary').classList.contains('hidden')) { p.demoEnd = true; saveGame(); Pause.ending('demo'); return; } // 캠프로 돌아와 정산 창을 닫은 뒤 한 번
    // v1.0: 다음 장은 레벨이 되면 무전으로 바로 시작 (캠프 왕복 없음)
    if (c0 && !p.quest.active && p.level >= c0.minLevel && !p.dead && World.map === CHAPTER_MAP[p.quest.ch] && G.time - (this.autoT || -99) > 5) { this.autoT = G.time; this.start(p); }
    const st = this.step(p);
    if (!st || p.dead) return;
    if (st.type === 'reach') {
      const l = World.landmarks.find(x => x.id === st.landmark);
      if (l && dist(p, l) < l.size * TILE / 2 + 170) p.quest.progress = 1;
    }
    if (st.type === 'hunt' && !G.elite && p.quest.progress < 1) { // 처치 후 다시 생기지 않게
      const def = ELITES[st.elite], l = World.landmarks.find(x => x.id === def.at);
      if (l && dist(p, l) < 950) this.spawnElite(st.elite, l);
    }
    if (p.quest.progress >= this.count(st)) this.completeStep();
  },

  spawnElite(id, l) {
    const def = ELITES[id];
    for (let i = 0; i < 24; i++) { // 랜드마크 주변 빈 자리
      const a = i / 24 * TAU, r = l.size * TILE / 2 + 70;
      const x = l.x + Math.cos(a) * r, y = l.y + Math.sin(a) * r;
      if (World.circleBlocked(x, y, ENEMIES[def.base].r * def.scale) || World.buildingAt(x, y)) continue;
      const e = makeEnemy(def.base, x, y, def.level);
      e.elite = id; e.scale = def.scale; e.art = def.art || id; // 전용 그림 키 (assets.js) · v2.0 다른 그림을 빌려 쓸 수 있게
      e.hp = e.maxHp = Math.round(e.maxHp * def.hpMul); e.dmg *= def.dmgMul;
      e.r = Math.round(e.r * def.scale); e.speed *= def.speedMul || 1; e.fireMul = def.fireMul || 1;
      e.weight = e.def.weight * 4; // 잘 밀리지 않음
      if (def.patterns) e.patterns = def.patterns; // v2.0 장 보스도 패턴 목록으로 (수문장)
      G.enemies.push(e); G.elite = e;
      log(`${ICON('warn')} ${def.name} 출현!`, '#ffa53a');
      return;
    }
  },

  expOf: (r, level) => Math.round(r.exp * (1 + Math.min(Math.max(0, (level || 1) - 6), 18) * 0.067) * 2), // v1.98.19 이야기 경험치도 레벨 곡선만큼 (곡선을 늦춘 뒤 6장 보상이 Lv25 한 칸의 15%뿐 → 장 사이 레벨 벽)
  grant(r, level) {
    const p = G.player;
    const cr = Math.round(r.credits * ECON.cr); p.credits += cr; // v1.25 이야기 보상 크레딧도 절반
    const give = it => { if (!addItem(it)) G.drops.push({ x: p.x, y: p.y + 20, kind: 'item', item: it, t: 0 }); return it; };
    if (r.items) for (const [k, n] of r.items) give(makeConsumable(k, n)); // v1.84.4 외부 점검: 가방이 차면 아이템 보상이 사라지던 것 → 발밑에
    G.shopLevel = -1; // v2.0.22 상점 목록 다시 (기관단총은 성당 도착 뒤부터 상점에 나옴)
    if (r.equip) { const it = give(makeGear(r.equip, Math.max(p.level, 1), 0)); log(`보상 장비: ${itemName(it)}. 인벤토리(I)에서 장착`, '#8cf'); }
    if (r.gear) { let g = null; for (let k = 0; k < 8 && (!g || (g.kind === 'weapon' && WEAPONS[g.key].melee) || [...p.inventory, ...Object.values(p.equip)].some(o => o && o.key === g.key && o.rarity >= g.rarity)); k++) g = randomGear(Math.max(p.level, level), r.gear); // v1.57 이미 가진 것(도끼 등)·근접은 피해서
      const it = give(g); log(`보상 장비: ${itemName(it)}`, RARITIES[it.rarity].color); }
    const ex = this.expOf(r, level);
    log(`보상: EXP ${fmt(ex)}, ${fmt(cr)}₵`, '#8cf');
    gainExp(ex);
  },

  completeStep() {
    const p = G.player, c = this.chapter(p), st = c.steps[p.quest.step];
    SFX.play('quest');
    radio(`좋아, "${this.objective(st)}" 확인했네. 보상을 보내지.`);
    this.grant(st.reward, c.minLevel);
    p.quest.step++; p.quest.progress = 0;
    if (p.quest.step >= c.steps.length) {
      radio(c.outro);
      if (!c.finale && !c.ending) StoryCard.chapterEnd(p.quest.ch, c, DEMO && p.quest.ch + 1 >= DEMO_CH ? '' : CHAPTERS[p.quest.ch + 1] ? `다음 · ${CHAPTERS[p.quest.ch + 1].title} (Lv${CHAPTERS[p.quest.ch + 1].minLevel}부터 · 캠프의 한 대장)` : ''); // v2.1.66 장 끝 카드
      UI.toast(`${c.title} 완료`, DEMO && p.quest.ch + 1 >= DEMO_CH ? '캠프로 돌아가자' : CHAPTERS[p.quest.ch + 1] ? `다음 장: Lv${CHAPTERS[p.quest.ch + 1].minLevel} 이상 · 캠프의 한 대장` : '모든 장을 마쳤다');
      p.quest.ch++; p.quest.step = 0; p.quest.active = false;
      p.sp = (p.sp || 0) + 1; log('장 완료 보상: 스킬 포인트 +1', '#7fd'); // v1.25
      if (c.finale && !p.seoulEnd) { p.seoulEnd = true; setTimeout(() => Pause.ending('seoul'), 2500); } // v2.x 7장 끝 = 서울 편 마지막 엔딩
      if (c.ending && !p.finalEnd) { p.ended = p.finalEnd = true; setTimeout(() => Pause.ending(), 2500); } // v1.0 엔딩 · v1.6 제6장 뒤로 (4장에서 본 사람도 다시 봄)
    } else {
      const next = c.steps[p.quest.step];
      radio(next.text);
      UI.toast('다음 목표', this.objective(next));
    }
    UI.refreshQuest(); saveGame();
  },
};
