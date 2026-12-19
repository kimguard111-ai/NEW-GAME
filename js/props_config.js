// v2.1.33 전 맵 소품 크기 기준표 — 한 곳만 고치면 모든 맵에 반영됨
// m  = 화면에서 보이는 높이 (미터 · 사람 키 1.75m · 1m = 20px) · 쿼터뷰라 상자 모양은 윗면이 포함돼 실제 키보다 크게 보임
// va = 그림의 「보이는 높이 ÷ 가로 폭」 (그림에서 한 번 재서 적어 둠 · 바꿀 필요 없음)
// → 가로 폭 w = m × 20 ÷ va 로 정해 ART.propFit 에 덮어씀. 목록에 없는 소품은 assets.js 의 propFit 그대로.
// 점검표: docs/PROP_AUDIT.md (전 소품의 지금 크기 · 사람 대비 비율 · 판정)
const PROP_SIZE = {
  signal: { m: 3.3, va: 0.7094 },
  br_lamp2: { m: 4.0, va: 1.369 },
  br_lamp: { m: 4.0, va: 1.68 },
  br_post: { m: 4.2, va: 2.32 },
  pole: { m: 5.6, va: 4.3433 },
  tent_medic: { m: 2.8, va: 0.7 },
  trash: { m: 1.0, va: 0.7971 },
  trashpile: { m: 1.15, va: 0.7175 },
  scooter: { m: 1.35, va: 0.9633 },
  mailbox: { m: 1.25, va: 1.9714 },
  barrel: { m: 1.25, va: 1.7375 },
  recycle: { m: 1.15, va: 0.695 },
  crates: { m: 1.5, va: 0.7687 },
  generator: { m: 1.5, va: 0.9375 },
  bench: { m: 1.55, va: 0.975 },
  barricades: { m: 1.8, va: 0.8679 },
  workbench: { m: 2.4, va: 1.0125 },
  fp_rd_barricade: { m: 1.5, va: 0.8026 },
  fp_rd_lookout: { m: 4.2, va: 1.3419 },
  fp_rd_stall: { m: 2.8, va: 1.0141 },
  fp_mil_checkpoint: { m: 1.5, va: 0.8028 },
  fp_mil_sentry: { m: 1.6, va: 1.1961 },
  fp_mil_crates: { m: 1.5, va: 0.8143 },
  fp_bs_container: { m: 3.0, va: 0.8947 },
  fp_bs_cart: { m: 1.6, va: 1.1111 },
  fp_bs_cases: { m: 1.3, va: 0.9275 },
};
function applyPropSizes() {
  if (typeof ART === 'undefined' || !ART.propFit) return;
  for (const [k, c] of Object.entries(PROP_SIZE)) { const f = ART.propFit[k]; if (f) f.w = Math.round(c.m * 20 / c.va * 10) / 10; }
}
applyPropSizes();
