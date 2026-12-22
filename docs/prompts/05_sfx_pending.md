# 효과음 프롬프트 · 새로 만들 것 (프롬프트 준비됨 · 올려 주시면 등록)

지금 녹음 파일은 총소리 4종 + 재장전 1개뿐이고, 나머지 약 50개는 코드가 즉석에서 만든 「삐 · 틱」 소리입니다 (`docs/AUDIT_AI_SLOP_2.md` A절).
> **주의 (v2.1.98)**: Gemini 의 소리 생성은 배경음악용이라 효과음이 잘 안 나오고 총 · 피 표현은 막힙니다. 이 프롬프트는 효과음 전용 도구(ElevenLabs Sound Effects 등)용입니다. ✅ 표시는 무료 녹음(Kenney CC0)으로 이미 바꾼 것.

이 문서의 회색 상자를 통째로 복사해 효과음 생성 도구에 붙여넣으면 됩니다. **프롬프트 1개 = 소리 파일 1개.**

---

## 0. 시작 전에

### 만드는 법
1. 회색 상자 하나를 통째로 복사 → Gemini 에 붙여넣기 → 소리 생성
2. 마음에 들면 내려받아 **절에 적힌 파일 이름**으로 바꿈 (확장자는 `.wav` · `.mp3` 아무거나)
3. GitHub `sound_raw/new/` 에 올림 → 「효과음 올렸어」라고 말해 주세요
4. 자르기 · 음량 맞추기 · 게임에 넣기는 제가 합니다

### 꼭 알아 둘 것
| 규칙 | 이유 |
|---|---|
| **여러 번 나오는 소리는 한 파일에 3~4번** 들어 있게 만들었습니다 (사이에 1초 쉼) | 제가 잘라서 번갈아 틀어 줌 → 같은 소리 반복 느낌이 없어짐. 한 번만 생성하면 됨 |
| 음악 · 사람 말소리 · 배경 소음 없음 | 게임이 배경음악 · 환경음을 따로 깖 |
| 울림(리버브) 없이 마른 소리 | 실내 · 도시 울림은 게임이 덧씌움. 울림이 섞이면 이중으로 웅웅거림 |
| 길이가 적힌 것보다 길게 나와도 괜찮음 | 앞뒤는 제가 자름. **짧게 끊긴 것만** 다시 만들어 주세요 |
| 소리 몇 개가 한 파일에 더 붙어 나와도 괜찮음 | 쓸 만한 것만 골라 씀 |
| 다시 만들고 싶으면 상자 맨 끝에 `Make it heavier` · `Less high-pitched` 같은 한 줄 추가 | 프롬프트 본문은 그대로 두는 게 통일감에 좋음 |

### 모든 상자에 들어 있는 공통 문장 (바꾸려면 전부 같이)
`Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.`

---

## 목차 · 진행 상태

**1차 (먼저 · 약 20개)** 만 바꿔도 체감이 큽니다. 2차 · 3차는 여유 있을 때.

| 절 | 무엇 | 파일 이름 | 상태 |
|---|---|---|---|
| **1차** | | | |
| S01 | 총알이 적에게 박힘 | `hit.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S02 | 명중 확인음 | `hitmark.wav` | ⏳ |
| S03 | 내가 맞음 | `ehit.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S04 | 발소리 · 아스팔트 | `step_asphalt.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S05 | 발소리 · 콘크리트 | `step_concrete.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S06 | 발소리 · 자갈 · 잔해 | `step_gravel.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S07 | 발소리 · 풀 · 흙 | `step_grass.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S08 | 발소리 · 물웅덩이 | `step_water.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S09 | 발소리 · 나무 바닥 | `step_wood.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S10 | 발소리 · 카펫 | `step_carpet.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S11 | 발소리 · 철판 (연구소) | `step_metal.wav` | ⏳ |
| S12 | 적 발소리 | `estep.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S13 | 처치 (쓰러짐) | `kill.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S14 | 치명타 | `crit.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S15 | 헤드샷 | `headshot.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S16 | 돈 줍기 | `coin.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S17 | 물건 줍기 | `item.wav` | ⏳ |
| S18 | 탄약 줍기 | `ammo.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S19 | 장비 착용 | `equip.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S20 | 상점 구매 | `buy.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| **2차** | | | |
| S21 | 감염체 으르렁 | `growl.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S22 | 거구 · 보스 포효 | `roar.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S23 | 약탈자 외침 (말 없이 기합) | `shout.wav` | ⏳ |
| S24 | 드론 · 기계 경보 | `beep.wav` | ⏳ |
| S25 | 저격총 | `sniper.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S26 | 기관총 (LMG) | `lmg.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S27 | 적 총소리 (멀리서) | `eshot.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S28 | 폭발 | `boom.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S29 | 빈 탄창 딸깍 | `empty.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S30 | 탄피 떨어짐 | `casing.wav` | ⏳ |
| S31 | 근접 휘두름 · 도끼 | `swing_axe.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S32 | 근접 휘두름 · 카타나 | `swing_katana.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S33 | 근접 휘두름 · 쇠파이프 | `swing_pipe.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| S34 | 근접 마무리 타격 | `heavy.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S35 | 총알이 차 · 철판에 맞음 | `metal.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S36 | 도탄 (피융) | `ricochet.wav` | ⏳ |
| S37 | 묵직한 피격 (근접 · 산탄) | `impact.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |
| **3차 (창 · 연출)** | | | |
| S38 | 버튼 누름 | `ui.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S39 | 탭 · 작은 클릭 | `click.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S40 | 창 열기 | `open.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S41 | 창 닫기 | `close.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S42 | 안 됨 (오류) | `error.wav` | ✅ v2.1.98 무료 녹음 (Kenney CC0) |
| S43 | 경고 | `warn.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S44 | 레벨 업 | `levelup.wav` | ⏳ |
| S45 | 의뢰 완료 | `quest.wav` | ⏳ |
| S46 | 전설 장비 드랍 | `legend.wav` | ⏳ |
| S47 | 회복 (붕대 · 주사) | `heal.wav` | ✅ v2.1.101 무료 녹음 (OpenGameArt CC0) |
| S48 | 스킬 사용 | `skill.wav` | ⏳ |
| S49 | 회피 구르기 | `dodge.wav` | ⏳ |
| S50 | 저체력 심장 박동 | `heart.wav` | ✅ v2.1.99 무료 녹음 (OpenGameArt CC0) |

> 「연출」 소리(S44~S46)는 음악처럼 들리기 쉬워 일부러 **실제 물건 소리**(무전기 · 금속 · 케이스)로 만들게 썼습니다. 밝은 게임 효과음 「띠링」이 되면 다시 만들어 주세요.

---

# 1차 — 맞는 소리 · 발소리 · 처치 · 줍기

## S01. 총알이 적에게 박힘 · `hit.wav` · 한 번에 0.15초 × 4

초당 수십 번 나오는 가장 중요한 소리. 짧고 둔하게.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate bullet impacts into flesh and cloth, each one short (about 0.15 seconds), a dull wet thud with a tiny snap, slightly different from each other. One second of silence between each impact.
```

## S02. 명중 확인음 · `hitmark.wav` · 0.05초 × 4

맞혔을 때 귀로 확인하는 아주 작은 「틱」. 전자음이 아니라 물건 소리로.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate very short, crisp ticks, like a fingernail flicking a hard plastic shell or a small metal latch, each under 0.05 seconds, subtle and clean. One second of silence between each tick.
```

## S03. 내가 맞음 · `ehit.wav` · 0.25초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate heavy body hits on a person wearing a tactical vest: a low punchy thump with fabric and plastic armor rattle, about 0.25 seconds each, no voice or grunt. One second of silence between each hit.
```

## S04. 발소리 · 아스팔트 · `step_asphalt.wav` · 한 발짝 × 4

발소리는 S04~S11 모두 **같은 신발(군화)** 로 맞췄습니다. 같은 대화창에서 이어서 만들면 결이 더 비슷해집니다.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on cracked asphalt with a little grit, walking pace, each step short and distinct. One second of silence between each step.
```

## S05. 발소리 · 콘크리트 · `step_concrete.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on hard concrete floor of an abandoned building, a firm heel tap with light dust scrape, each step short and distinct. One second of silence between each step.
```

## S06. 발소리 · 자갈 · 잔해 · `step_gravel.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on loose gravel and broken concrete rubble, crunchy with small debris shifting, each step short and distinct. One second of silence between each step.
```

## S07. 발소리 · 풀 · 흙 · `step_grass.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on overgrown dry grass and soft dirt, a soft swish and muted thud, each step short and distinct. One second of silence between each step.
```

## S08. 발소리 · 물웅덩이 · `step_water.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot splashing into a shallow puddle on pavement, a short wet splash, each step short and distinct. One second of silence between each step.
```

## S09. 발소리 · 나무 바닥 · `step_wood.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on old hollow wooden floorboards, a dull knock with a slight creak, each step short and distinct. One second of silence between each step.
```

## S10. 발소리 · 카펫 · `step_carpet.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on dusty office carpet, very soft muffled thud, each step short and distinct. One second of silence between each step.
```

## S11. 발소리 · 철판 (연구소) · `step_metal.wav` · 한 발짝 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a combat boot on a steel grate floor in an underground lab, a hollow metallic clank with a faint ring, each step short and distinct. One second of silence between each step.
```

## S12. 적 발소리 · `estep.wav` · 한 발짝 × 4

감염체 · 약탈자가 다가올 때. 내 발소리보다 질질 끌고 불규칙하게.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single footsteps of a shambling person dragging worn shoes on concrete with grit, uneven and heavy, slightly muffled as if a few meters away. One second of silence between each step.
```

## S13. 처치 (쓰러짐) · `kill.wav` · 0.6초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate body falls: a human body collapsing onto concrete, a heavy thud with cloth rustle and gear clatter, about 0.6 seconds each, no voice. One second of silence between each fall.
```

## S14. 치명타 · `crit.wav` · 0.2초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate hard bullet impacts that crack through bone: a sharp crunchy snap layered with a punchy thud, about 0.2 seconds each, more violent than a normal hit. One second of silence between each impact.
```

## S15. 헤드샷 · `headshot.wav` · 0.3초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate headshot impacts: a bullet striking a helmet or skull, a sharp high crack with a short metallic ping, then a dull drop, about 0.3 seconds each. One second of silence between each.
```

## S16. 돈 줍기 · `coin.wav` · 0.3초 × 3

게임 돈(₵)은 낡은 동전 · 고철 칩 느낌.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate pickups of a small handful of old coins and metal scrap tokens being scooped into a pocket, a short jingle, about 0.3 seconds each. One second of silence between each.
```

## S17. 물건 줍기 · `item.wav` · 0.3초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate item pickups: grabbing a small object and stuffing it into a nylon backpack, a quick rustle with a zipper tug, about 0.3 seconds each. One second of silence between each.
```

## S18. 탄약 줍기 · `ammo.wav` · 0.3초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate pickups of a box of rifle cartridges: brass rounds rattling inside a small cardboard box, a short shake and click, about 0.3 seconds each. One second of silence between each.
```

## S19. 장비 착용 · `equip.wav` · 0.5초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate gear equip sounds: strapping on a tactical vest, velcro rip, a buckle snapping shut, and a soft plate thump, about 0.5 seconds each. One second of silence between each.
```

## S20. 상점 구매 · `buy.wav` · 0.5초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate trade sounds at a survivor camp market: a few coins dropped onto a wooden counter, then an item slid across it, about 0.5 seconds each. One second of silence between each.
```

---

# 2차 — 적 · 무기 · 금속

## S21. 감염체 으르렁 · `growl.wav` · 0.8초 × 3

사람 목소리가 섞여도 되는 유일한 묶음(S21~S23)입니다. **말(단어)은 없게.**

```
Sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close recording. No music, no words, no background ambience, no reverb tail. Mono, starts instantly.
Three separate short growls of an infected human zombie: a raspy, wet, guttural throat sound, hungry and aggressive, about 0.8 seconds each, all different. One second of silence between each.
```

## S22. 거구 · 보스 포효 · `roar.wav` · 1.5초 × 2

```
Sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close recording. No music, no words, no background ambience, no reverb tail. Mono, starts instantly.
Two separate roars of a huge mutated human brute: deep, distorted, chest-rattling bellow with wet rasp, about 1.5 seconds each. One second of silence between each.
```

## S23. 약탈자 외침 · `shout.wav` · 0.6초 × 3

```
Sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close recording. No music, no words, no background ambience, no reverb tail. Mono, starts instantly.
Three separate short aggressive shouts from an armed male raider, wordless battle grunts like "Hah!" or "Hey!", rough and hoarse, about 0.6 seconds each. One second of silence between each.
```

## S24. 드론 · 기계 경보 · `beep.wav` · 0.5초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate alerts from a damaged military security drone: a harsh two-tone electronic chirp from a small cheap speaker with slight distortion and servo whir, about 0.5 seconds each. One second of silence between each.
```

## S25. 저격총 · `sniper.wav` · 1초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate shots of a bolt-action sniper rifle, a huge sharp crack with a deep low-end punch, about 1 second each including the short tail. One second of silence between each shot.
```

## S26. 기관총 (LMG) · `lmg.wav` · 한 발 × 4

연사는 게임이 한 발씩 이어 붙이므로 **한 발씩** 필요합니다.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate single shots of a light machine gun, each one isolated (not a burst), heavy and punchy with mechanical bolt clack, about 0.3 seconds each. One second of silence between each shot.
```

## S27. 적 총소리 (멀리서) · `eshot.wav` · 한 발 × 4

내 총소리와 헷갈리지 않게 거리감을 줍니다.

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no voice, no background ambience. Mono, starts instantly.
Four separate single rifle shots heard from about 30 meters away: thinner, slightly muffled crack with less low end, very short natural decay, about 0.4 seconds each. One second of silence between each shot.
```

## S28. 폭발 · `boom.wav` · 2초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no voice, no background ambience. Mono, starts instantly.
Two separate explosions of a grenade in a city street: a sharp blast with deep low-end thump, followed by falling concrete debris and glass, about 2 seconds each. One second of silence between each.
```

## S29. 빈 탄창 딸깍 · `empty.wav` · 0.15초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate dry-fire clicks of an empty gun: the trigger pulled and the hammer clicking on an empty chamber, a small hollow metallic click, about 0.15 seconds each. One second of silence between each.
```

## S30. 탄피 떨어짐 · `casing.wav` · 0.4초 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate spent brass shell casings dropping and bouncing on concrete, a light tinkle with two or three small bounces, about 0.4 seconds each, all different. One second of silence between each.
```

## S31. 근접 휘두름 · 도끼 · `swing_axe.wav` · 0.4초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate swings of a heavy fire axe through the air, a deep slow whoosh, about 0.4 seconds each, no impact. One second of silence between each.
```

## S32. 근접 휘두름 · 카타나 · `swing_katana.wav` · 0.3초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate fast sword slashes through the air, a thin sharp swish with a faint blade ring, about 0.3 seconds each, no impact. One second of silence between each.
```

## S33. 근접 휘두름 · 쇠파이프 · `swing_pipe.wav` · 0.3초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate swings of a steel pipe through the air, a hollow mid-pitched whoosh, about 0.3 seconds each, no impact. One second of silence between each.
```

## S34. 근접 마무리 타격 · `heavy.wav` · 0.4초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate brutal melee hits: a heavy blunt weapon smashing into a body, a deep crunchy thud, about 0.4 seconds each, no voice. One second of silence between each.
```

## S35. 총알이 차 · 철판에 맞음 · `metal.wav` · 0.3초 × 4

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Four separate bullet impacts on the steel body of an abandoned car, a sharp metallic clang with a short dent thunk, about 0.3 seconds each, all slightly different. One second of silence between each.
```

## S36. 도탄 (피융) · `ricochet.wav` · 0.5초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate bullet ricochets off concrete and metal, a quick spark crack followed by a short whining zing flying away, about 0.5 seconds each. One second of silence between each.
```

## S37. 묵직한 피격 (근접 · 산탄) · `impact.wav` · 0.3초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate heavy impacts of buckshot hitting a body at close range, a punchy wet thump with a spray of small hits, about 0.3 seconds each. One second of silence between each.
```

---

# 3차 — 창 · 연출

창 소리(S38~S43)는 **낡은 군용 장비 · 무전기 · 서류철** 결로 맞췄습니다. 전자 「삐」 소리는 피해 주세요.

## S38. 버튼 누름 · `ui.wav` · 0.1초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate presses of a chunky plastic button on old military radio equipment, a firm short click, about 0.1 seconds each. One second of silence between each.
```

## S39. 탭 · 작은 클릭 · `click.wav` · 0.05초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate very light clicks of a small toggle switch, quiet and crisp, under 0.05 seconds each. One second of silence between each.
```

## S40. 창 열기 · `open.wav` · 0.3초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate sounds of opening a canvas map case: a quick fabric flap and a paper sheet unfolding, about 0.3 seconds each. One second of silence between each.
```

## S41. 창 닫기 · `close.wav` · 0.3초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate sounds of closing a canvas map case: paper folded shut and a soft fabric flap with a snap button, about 0.3 seconds each. One second of silence between each.
```

## S42. 안 됨 (오류) · `error.wav` · 0.3초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate denied actions: a jammed metal latch that refuses to open, a dull double clunk, about 0.3 seconds each. One second of silence between each.
```

## S43. 경고 · `warn.wav` · 0.6초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate warning signals from an old handheld military radio: two short harsh squelch beeps with a burst of static, about 0.6 seconds each. One second of silence between each.
```

## S44. 레벨 업 · `levelup.wav` · 1.2초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no melody, no voice, no background ambience. Mono, starts instantly.
Two separate versions of a satisfying weapon upgrade moment: a rifle bolt racked firmly, followed by a single clean metallic ring like a struck steel plate, about 1.2 seconds each. One second of silence between each.
```

## S45. 의뢰 완료 · `quest.wav` · 1초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no melody, no voice, no background ambience. Mono, starts instantly.
Two separate versions of a mission confirmed signal: a military field radio click and short squelch, then a rubber stamp pressed firmly onto paper, about 1 second each. One second of silence between each.
```

## S46. 전설 장비 드랍 · `legend.wav` · 2초 × 1

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no melody, no voice, no background ambience. Mono, starts instantly.
A heavy armored weapon case dropping onto concrete with a deep thud, its metal latches springing open, followed by a long low metallic hum that slowly fades, about 2 seconds total.
```

## S47. 회복 (붕대 · 주사) · `heal.wav` · 0.8초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate field medical sounds: a medical bandage wrapper torn open and a quick auto-injector click with a short hiss, about 0.8 seconds each. One second of silence between each.
```

## S48. 스킬 사용 · `skill.wav` · 0.6초 × 2

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Two separate tactical gadget activations: a safety pin pulled from a device, a mechanical arming click and a short pressurized hiss, about 0.6 seconds each. One second of silence between each.
```

## S49. 회피 구르기 · `dodge.wav` · 0.5초 × 3

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic, dry close-mic foley recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
Three separate quick combat rolls on concrete: body and tactical gear tumbling, fabric swish, gear rattle and a boot scrape, about 0.5 seconds each, no voice. One second of silence between each.
```

## S50. 저체력 심장 박동 · `heart.wav` · 두 번 뛰는 것 1회

```
Single sound effect for a gritty post-apocalyptic action game set in ruined modern Seoul. Realistic recording. No music, no voice, no background ambience, no reverb tail. Mono, starts instantly.
One single heartbeat (lub-dub), deep and muffled as if heard from inside the body, about 0.5 seconds total, followed by silence.
```

---

## 다 만든 뒤 (제가 하는 일)

| 단계 | 내용 |
|---|---|
| 자르기 | 한 파일의 3~4번 소리를 `hit_1` · `hit_2` … 로 나눔 · 앞뒤 무음 제거 |
| 음량 | 지금 총소리 크기에 맞춰 하나씩 맞춤 (`SOUND_GAIN`) |
| 등록 | `js/sfx.js` 의 `SOUND_FILES` 에 추가 → 파일이 있으면 녹음 소리, 없으면 지금 합성음 그대로 |
| 정리 | 원본은 `sound_raw/done/`, 이 문서 목차를 ✅ 로 바꿈 |
