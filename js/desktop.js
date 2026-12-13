// v2.0.39 PC 앱(스팀) 전용: 세이브를 파일에도 복사해 두고, 브라우저 저장소가 비어 있으면 파일에서 되살림
// 웹 · 폰에서는 window.desktop 이 없어 아무 일도 하지 않음. 다른 스크립트보다 먼저 불려야 함 (게임이 켜질 때 저장소를 읽으므로)
(function () {
  const D = window.desktop; if (!D) return;
  document.documentElement.classList.add('is-desktop');
  try {
    const saved = D.saved || {};
    for (const k of Object.keys(saved)) if (localStorage.getItem(k) === null) localStorage.setItem(k, saved[k]); // 파일 → 저장소 (비어 있는 것만)
    const mirror = k => /^seoul2049-/.test(k);
    const pend = {}; let timer = 0;
    const flush = () => { timer = 0; const o = Object.assign({}, pend); for (const k in pend) delete pend[k]; D.write(o); };
    const put = (k, v) => { if (!mirror(k)) return; pend[k] = v; if (!timer) timer = setTimeout(flush, 1500); };
    const orig = Storage.prototype.setItem, rm = Storage.prototype.removeItem;
    Storage.prototype.setItem = function (k, v) { orig.call(this, k, v); if (this === localStorage) put(String(k), String(v)); };
    Storage.prototype.removeItem = function (k) { rm.call(this, k); if (this === localStorage && mirror(String(k))) put(String(k), null); };
    window.addEventListener('beforeunload', () => { if (timer) { clearTimeout(timer); flush(); } });
  } catch (e) { /* 저장 복사 실패해도 게임은 그대로 */ }
  // v2.0.48 앱 창 상태가 바뀌면(Alt+Enter · F11 · 설정) 설정에 기억
  if (D.onDisplay) D.onDisplay(o => { if (typeof Settings === 'undefined') return; Settings.pcFull = !!o.full; if (o.w) Settings.winW = o.w; Settings.save(); try { if (typeof UI !== 'undefined' && UI.isOpen && UI.isOpen('settings')) UI.refreshSettings(); } catch (e) { /* 무시 */ } });
})();
