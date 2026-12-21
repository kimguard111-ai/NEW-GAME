// v2.1.66 이야기 카드: 새 게임 프롤로그 (5장면) · 장 시작 · 장 끝 표지 — 화면 가득 그림 + 글, 눌러서 넘김 · 떠 있는 동안 월드 정지 (G.story)
const PROLOGUE = [
  { img: 'prol_1', alt: ['title2.webp', 'bg_load1.webp'], text: '2029년 여름, 서울 지하 연구소의 격리벽이 터졌다.<br>캠프에선 그날을 그냥 대붕괴라고 한다.' },
  { img: 'prol_2', alt: ['bg_load3.webp', 'ch_7.webp'], text: '도시는 사흘 만에 무너졌다. 물린 사람은 다시 일어났고,<br>군은 한강 다리를 끊고 떠났다.' },
  { img: 'prol_3', alt: ['bg_load2.webp', 'ch_1.webp'], text: '20년이 지났다. 살아남은 사람들은 지하철역에 모여 산다.<br>시청역 캠프도 그런 곳 중 하나다.' },
  { img: 'prol_4', alt: ['ch_1.webp', 'bg_load1.webp'], text: '나는 지상에 나가는 사람이다. 폐허를 뒤져 먹을 것과 약을 가져온다.<br>들고 돌아오면 내 것이고, 쓰러지면 거기서 끝이다.' },
  { img: 'prol_5', alt: ['bg_load2.webp', 'ch_2.webp'], text: '그날 아침, 한 대장이 나를 불렀다.<br>"명동 정찰조, 무전 끊긴 지 사흘일세. 자네가 가 보게."' },
];
const StoryCard = {
  el: null,
  open(html, img, alts, onClose, opts = {}) {
    this.close(true);
    const el = this.el = document.createElement('div'); el.id = 'ch-cover'; el.className = opts.cls || '';
    el.innerHTML = `<img alt=""><div class="chc-txt">${html}</div><div class="chc-skip">${opts.skipText || (IS_TOUCH ? '화면을 눌러 계속' : '클릭해서 계속')}</div>${opts.skipAll ? `<button class="chc-all">건너뛰기 ▶▶</button>` : ''}`;
    const im = el.querySelector('img'), list = [img, ...(alts || [])].filter(Boolean); let k = 0;
    im.onerror = () => { k++; if (k < list.length) im.src = artURL(list[k]); else im.style.visibility = 'hidden'; };
    im.src = artURL(list[0]);
    G.story = true; input.down = false;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('on'));
    const t0 = performance.now(), next = e => { if (e) e.stopPropagation(); if (performance.now() - t0 < 700) return; this.close(); if (onClose) onClose(); }; // 0.7초 안에는 안 넘어감 (사격 클릭이 바로 넘기지 않게)
    el.onclick = next; this.key = e => { if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); next(); } }; window.addEventListener('keydown', this.key, true);
    if (opts.skipAll) el.querySelector('.chc-all').onclick = e => { e.stopPropagation(); this.close(); if (opts.skipAll) opts.skipAll(); };
  },
  close(now) {
    if (this.key) { window.removeEventListener('keydown', this.key, true); this.key = null; }
    const el = this.el; this.el = null; G.story = false; if (!el) return;
    if (now) el.remove(); else { el.classList.remove('on'); setTimeout(() => el.remove(), 700); }
  },
  prologue(done) {
    let i = 0;
    const show = () => {
      if (i >= PROLOGUE.length) return done && done();
      const s = PROLOGUE[i++];
      this.open(`<div class="chc-no">프롤로그 · ${i} / ${PROLOGUE.length}</div><div class="chc-story big">${s.text}</div>`, s.img + '.png', s.alt, show, { cls: 'prol', skipAll: () => done && done() });
    };
    show();
  },
  chapterStart(idx, c, objective) {
    const [no, name] = String(c.title).split(' · ');
    this.open(`<div class="chc-no">${no}</div><div class="chc-name">${name || ''}</div>${c.story ? `<div class="chc-story">${c.story}</div>` : ''}<div class="chc-quote">한 대장: "${c.intro}"</div><div class="chc-sub">목표 · ${objective}</div>`, 'ch_' + (idx + 1) + '.webp', ['bg_load1.webp'], null);
  },
  chapterEnd(idx, c, nextTxt) {
    const [no, name] = String(c.title).split(' · ');
    this.open(`<div class="chc-no">${no} · 끝</div><div class="chc-name">${name || ''}</div><div class="chc-quote">한 대장: "${c.outro}"</div>${nextTxt ? `<div class="chc-sub">${nextTxt}</div>` : ''}`, 'ch_' + (idx + 1) + '.webp', ['bg_load2.webp'], null, { cls: 'done' });
  },
};
