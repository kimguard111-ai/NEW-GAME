// 홍보용 장면 자동 촬영 (v2.0.94): PLAYWRIGHT=playwright node tools/screenshots.js [출력폴더=docs/steam/screenshots_auto]
// 이름 규칙: 장면_상황_번호.jpg (영문 소문자 · 숫자 · 밑줄) — 1920×1080 · 테스트 계정(?test) · 도움말 창 · 알림 숨김
// 필요: 로컬 서버(cd 저장소 && python3 -m http.server 8770) + Playwright
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const outd = process.argv[2] || 'docs/steam/screenshots_auto'; fs.mkdirSync(outd, { recursive: true });
// [이름, 지도, 준비 코드(문자열 · 페이지 안에서 실행), 적 수]
const SCENES = [
  ['camp_plaza_01', 'camp', `go(0,1)`, 0], ['camp_plaza_02', 'camp', `go(0,1)`, 0, 3.4], ['camp_medic_01', 'camp', `go(-8,-6)`, 0], ['camp_workshop_01', 'camp', `go(-8,7)`, 0], ['camp_supply_01', 'camp', `go(1,-6)`, 0], ['camp_station_01', 'camp', `go(8,7)`, 0],
  ['myeongdong_street_01', 'myeongdong', `street(0)`, 0], ['jongno_street_01', 'jongno', `street(0)`, 0], ['yeouido_street_01', 'yeouido', `street(1)`, 0], ['gangnam_street_01', 'gangnam', `street(2)`, 0], ['jamsil_street_01', 'jamsil', `street(1)`, 0], ['hangang_bridge_01', 'hangang', `street(0)`, 0],
  ['myeongdong_firefight_01', 'myeongdong', `street(0)`, 7], ['jongno_firefight_01', 'jongno', `street(1)`, 8], ['gangnam_firefight_01', 'gangnam', `street(3)`, 8], ['jamsil_horde_01', 'jamsil', `street(2)`, 14],
  ['myeongdong_firefight_02', 'myeongdong', `street(0)`, 7, 3.4], ['gangnam_firefight_02', 'gangnam', `street(1)`, 8, 3.4],
  ['myeongdong_danger_door_01', 'myeongdong', `dangerDoor()`, 0], ['danger_bldg_interior_01', 'myeongdong', `dangerInside()`, 0], ['danger_bldg_firefight_01', 'jongno', `dangerInside()`, 6],
];
(async () => {
  const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }); const pg = await b.newPage({locale:'ko-KR', viewport: { width: 1920, height: 1080 } }); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('http://localhost:8770/index.html?test&v3&' + Date.now()); await pg.waitForTimeout(2500); await pg.evaluate(() => document.getElementById('btn-new').click()); await pg.waitForTimeout(1500);
  await pg.evaluate(() => { // v2.1.13 홍보용 장면은 만렙 테스트 장비 풀세트로 (등급 빛 · 방어구 · 헬멧이 보이게). 새 게임 기본(Lv1 권총)이면 장비가 안 보임
    const T = makeTester(), q = G.player; q.level = T.level; q.stats = T.stats; q.equip = T.equip; q.active = 'w1'; q.god = true; q.hp = PlayerStats.maxHp(q); q.inventory.length = 0;
  });
  await pg.evaluate(() => {
    window.go = (dx, dy) => { const c = World.campCenter(); G.player.x = c.x + dx * 32; G.player.y = c.y + dy * 32; };
    window.street = (n) => { const W = World.W, o = []; for (let y = 6; y < World.H - 6; y++) for (let x = 6; x < W - 6; x++) if (World.tiles[y * W + x] === T.ROAD && World.tiles[y * W + x + 1] === T.ROAD && World.tiles[(y + 1) * W + x] === T.ROAD && World.tiles[(y + 1) * W + x + 1] === T.ROAD) o.push([x, y]); const k = o[Math.floor(o.length * [0.5, 0.35, 0.65, 0.25][n % 4])] || o[0]; G.player.x = k[0] * 32 + 32; G.player.y = k[1] * 32 + 32; };
    window.dangerDoor = () => { const ob = World.buildings.find(q => q.sealed); G.player.x = ob.outX + (ob.south ? 0 : 150); G.player.y = ob.outY + (ob.south ? 150 : 0); };
    window.dangerInside = () => { const ob = World.buildings.find(q => q.sealed); G.player.x = ob.outX; G.player.y = ob.outY; Interiors.update(); const g = Interiors.gate(); if (g) Interiors.useGate(g); };
    window.clean = () => { document.querySelectorAll('#ctl-guide,#tut,.coach,#coach,#toast').forEach(e => { e.classList.add('hidden'); e.style.display = 'none'; }); G.fade = null; const q = G.player; q.tutGuide = true; q.tips = Object.keys(TIPS); q.tutDone = true; q.hints = HINTS.map(h => h.id); Settings.tips = false; if (q.level < 40) { q.level = 40; q.hp = PlayerStats.maxHp(q); } /* 홍보용: 도움말 · 첫 할 일 안 보이게 · 레벨 40 표시 */ };
  });
  for (const [name, map, code, n, zm] of SCENES) {
    try {
      await pg.evaluate(([map, code, n, zm]) => {
        setZoom(zm || 2.6);
        if (map === 'camp') { if (World.map !== 'camp') { Raid.extractNow && Raid.extractNow(); } } else Raid.deploy(map);
        G.player.god = true; G.darkness = 0; G.enemies.length = 0; G.player.hp = PlayerStats.maxHp(G.player); window.clean(); eval(code);
        for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = 150 + Math.random() * 130, z = ZONES[World.zoneIndex()], type = weighted(z.spawns.filter(s => s[0] !== 'drone')) || 'zombie', e = makeEnemy(type, G.player.x + Math.cos(a) * d, G.player.y + Math.sin(a) * d, z.lvl[0]); if (!World.circleBlocked(e.x, e.y, e.r)) { e.state = 'chase'; G.enemies.push(e); } }
      }, [map, code, n, zm]);
      await pg.waitForTimeout(1600);
      await pg.evaluate((n) => { window.clean(); if (n) { const p = G.player; const t = G.enemies[0]; if (t) { p.aim = Math.atan2(t.y - p.y, t.x - p.x); const w = curWeapon(); if (w) Juice.shot(p, w, p.x + Math.cos(p.aim) * 22, p.y + Math.sin(p.aim) * 22, p.aim); } } }, n);
      await pg.waitForTimeout(350);
      await pg.screenshot({ path: path.join(outd, name + '.jpg'), type: 'jpeg', quality: 90 }); console.log(name);
    } catch (e) { console.log('실패', name, e.message.split('\n')[0]); }
  }
  console.log('오류:', errs.slice(0, 3)); await b.close();
})();
