// v2.1.16 영어 사전 1단계: 장비 · 적 · 지역 · 스킬 · 특성 이름 + 메뉴 · 설정 · 기본 화면 글. 없는 글은 한국어로 남음 (Lang.coverage 참고)
const EN_DICT = {
  // 등급 · 탄약 · 무기
  '일반': 'Common', '고급': 'Uncommon', '희귀': 'Rare', '영웅': 'Epic', '전설': 'Legendary', '신화': 'Mythic',
  '권총탄': 'Pistol Rounds', '기관총탄': 'Rifle Rounds', '산탄': 'Shells', '저격탄': 'Sniper Rounds',
  'P-45 권총': 'P-45 Pistol', '소방 도끼': 'Fire Axe', 'SP-9 기관단총': 'SP-9 SMG', 'R-12 산탄총': 'R-12 Shotgun', 'KR-49 돌격소총': 'KR-49 Assault Rifle', '고주파 블레이드': 'HF Blade', 'LM-49 기관총': 'LM-49 LMG',
  '래피드 블래스터': 'Rapid Blaster', 'F-20 불펍 소총': 'F-20 Bullpup', 'OX-20 복합소총': 'OX-20 Combi Rifle', 'HP-50 대구경 권총': 'HP-50 Heavy Pistol', 'SP-11 소음 기관단총': 'SP-11 Suppressed SMG', 'R-20 전투 산탄총': 'R-20 Combat Shotgun', 'BR-7 전투소총': 'BR-7 Battle Rifle', 'RV-44 리볼버': 'RV-44 Revolver',
  '하드': 'Hard', '강타': 'Smash', '회전 베기': 'Spin Slash', '돌진 찌르기': 'Lunge',
  // 능력 · 옵션
  '공격력': 'Attack', '공격 속도': 'Attack Speed', '치명타 확률': 'Crit Chance', '치명타 피해': 'Crit Damage', '탄창 용량': 'Magazine Size', '재장전 속도': 'Reload Speed', '산탄 펠릿': 'Shotgun Pellets', '관통': 'Pierce', '공격 범위': 'Attack Range', '정확도': 'Accuracy',
  '최대 체력': 'Max HP', '이동 속도': 'Move Speed', '체력 재생': 'HP Regen', '경험치 획득': 'EXP Gain', '받는 피해 감소': 'Damage Reduction', '구급상자 회복': 'Medkit Healing', '투척물 피해': 'Throwable Damage', '스킬 재사용 단축': 'Skill Cooldown', '회피 재사용 감소': 'Dodge Cooldown', '소모품 절약 확률': 'Consumable Save Chance',
  '폭발탄': 'Explosive Rounds', '흡혈': 'Leech', '처형자': 'Executioner', '보급 장인': 'Supply Master', '속사 장전': 'Quick Draw', '연쇄 타격': 'Chain Strike', '반응 장갑': 'Reactive Armor', '가시 갑옷': 'Thorn Armor', '잔상': 'Afterimage', '생존 본능': 'Survival Instinct', '야간 투시': 'Night Vision', '사냥꾼의 눈': "Hunter's Eye", '집중 장치': 'Focus Module', '정화 필터': 'Purifying Filter',
  // 세트 · 고유
  '자경단': 'Vigilantes', '강철 부대': 'Steel Squad', '방사능 사냥꾼': 'Rad Hunter', '블랙선': 'Blacksun',
  '「붉은 이빨」 송곳니 도끼': "Redfang's Fang Axe", '「독사」의 독니 산탄총': "Viper's Venom Shotgun", '「골리앗」의 팔': "Goliath's Arm", '「매」의 눈 정찰소총': "Hawk's Eye Scout Rifle", '「그림자」 은신 외피': "Shade's Cloak Shell", '「키메라」 재생 조직 갑옷': "Chimera's Regen Tissue Armor", '「타이탄」 방사능 심장포': "Titan's Radiant Heart Cannon", '「레이븐」 지휘 소총': "Raven's Command Rifle", '「바벨」 촉수 칼날': "Babel's Tentacle Blade",
  // 방어구 · 헬멧
  '방탄 조끼': 'Ballistic Vest', '전술 조끼': 'Tactical Vest', '군용 강화복': 'Military Combat Suit', '외골격 슈트': 'Exoskeleton Suit', '방탄모': 'Ballistic Cap', '전술 헬멧': 'Tactical Helmet', '방독면 헬멧': 'Gas Mask Helmet', '외골격 헬멧': 'Exo Helmet', '방호 강화복': 'Hazmat Combat Suit', '블랙선 전투복': 'Blacksun Combat Suit', '처리반 강화복': 'EOD Combat Suit', '군용 전투 헬멧': 'Military Combat Helmet', '방호 후드 헬멧': 'Hazmat Hood', '블랙선 바이저': 'Blacksun Visor', '처리반 헬멧': 'EOD Helmet',
  '낡은 허리띠': 'Worn Belt', '전술 벨트': 'Tactical Belt', '전투 장구 벨트': 'Combat Gear Belt', '특수부대 장구류': 'Special Forces Rig',
  // 소모품
  '구급상자': 'Medkit', '탄약 상자': 'Ammo Box', '화염병': 'Molotov', '섬광탄': 'Flashbang', '지뢰': 'Mine', '전투 자극제': 'Combat Stim', '방탄판': 'Armor Plate',
  // 적
  '감염자': 'Infected', '변이견': 'Mutant Hound', '약탈자': 'Raider', '변이 거한': 'Mutant Brute', '경비 드론': 'Security Drone', '탈주 실험체': 'Escaped Subject', '산성 실험체': 'Acid Subject', '보안 포탑': 'Security Turret', '블랙선 용병': 'Blacksun Mercenary', '방패 돌격병': 'Shield Trooper', '변이 연구원': 'Mutant Researcher', '경비 로봇': 'Guard Robot', '물귀신 변이체': 'Drowned Mutant', '은신 변이체': 'Stalker Mutant', '방사능 군주 타이탄': 'Radiation Lord Titan',
  // 지역 · 랜드마크
  '시청역 생존자 캠프': 'City Hall Station Camp', '명동 잔해': 'Myeongdong Ruins', '종로 폐허': 'Jongno Wasteland', '용산 군사구역': 'Yongsan Military Zone', '여의도 방사능 지대': 'Yeouido Radiation Zone', '여의도 지하 연구소': 'Yeouido Underground Lab', '강남 업무지구': 'Gangnam Business District', '잠실 변이 지대': 'Jamsil Mutant Zone', '스카이타워': 'Skytower', '한강 다리': 'Han River Bridge', '남동공단 · 소래포구': 'Namdong Industrial Park · Sorae Port', '인천 차이나타운': 'Incheon Chinatown',
  '무너진 언덕 성당': 'Collapsed Hill Cathedral', '보신각': 'Bosingak Bell Pavilion', '버려진 용산 기지': 'Abandoned Yongsan Base', '금빛타워 잔해': 'Golden Tower Wreck', '무너진 무역센터': 'Collapsed Trade Center', '스카이타워 잔해': 'Skytower Wreck', '한강 배수 펌프장': 'Han River Pump Station', '차이나타운 패루': 'Chinatown Paifang Gate', '소래철교': 'Sorae Railway Bridge', '서울': 'Seoul', '인천': 'Incheon',
  // 스킬
  '집중 사격': 'Focus Fire', '수류탄': 'Grenade', '응급 처치': 'First Aid', '아드레날린': 'Adrenaline', '포탑 설치': 'Deploy Turret', '회피 공격': 'Dodge Attack',
  // 특성
  '청소부': 'Scavenger', '강인함': 'Toughness', '마지막 탄': 'Last Round', '싸움꾼': 'Brawler', '질주': 'Sprint', '처형 일격': 'Execution Strike', '침착함': 'Composure', '응급 요원': 'Medic', '투쟁 본능': 'Fighting Instinct', '폭파 전문가': 'Demolition Expert', '연쇄 사냥': 'Chain Hunt', '두 번째 숨': 'Second Wind', '보물 사냥꾼': 'Treasure Hunter', '탄막': 'Barrage', '정점 포식자': 'Apex Predator', '그림자 걸음': 'Shadow Step', '전쟁군주': 'Warlord', '사신의 연쇄': "Reaper's Chain", '보급선': 'Supply Line', '강철 의지': 'Iron Will', '명사수': 'Marksman', '과부하': 'Overload', '불굴': 'Resolve',
  '공격': 'Offense', '전술': 'Tactics', '생존': 'Survival', '근접 단련': 'Melee Training', '사격 단련': 'Marksmanship Training', '급소 노리기': 'Vital Strike', '치명상': 'Lethal Wound', '살육': 'Slaughter', '빠른 손': 'Quick Hands', '호흡 조절': 'Breath Control', '전술 훈련': 'Tactical Training', '경량 장비': 'Light Gear', '현장 감각': 'Field Sense', '강골': 'Tough Bones', '보호대': 'Guards', '회복력': 'Recovery', '응급 훈련': 'First Aid Training', '철벽': 'Ironwall', '정밀 사격': 'Precision Fire', '사냥 본능': 'Hunting Instinct', '집속탄': 'Cluster Grenade', '소이탄': 'Incendiary', '재생 주사': 'Regen Injector', '방어막': 'Barrier', '화염 포탑': 'Flame Turret', '박격 포탑': 'Mortar Turret', '광폭': 'Frenzy', '진통제': 'Painkiller', '숙련 사격': 'Skilled Fire', '사격 숙달': 'Fire Mastery', '탄약 보급': 'Ammo Resupply', '파편 증량': 'More Shrapnel', '투척 숙달': 'Throwing Mastery', '연쇄 폭발': 'Chain Blast', '지혈대': 'Tourniquet', '처치 숙달': 'Treatment Mastery', '보강 장갑': 'Reinforced Plating', '이중 설치': 'Dual Deploy', '자폭 프로토콜': 'Self-Destruct Protocol', '분노 조절': 'Rage Control', '투지 숙달': 'Spirit Mastery', '전장의 함성': 'Battle Cry',
  // 타이틀 · 메뉴 · 공통
  '새로 시작': 'New Game', '계속하기': 'Continue', '계속 플레이': 'Continue', '이어서': 'Resume', '설정': 'Settings', '설정 ': 'Settings ', '닫기': 'Close', '일시정지': 'Pause', '사망': 'Dead', '도시': 'City', '마우스': 'Mouse',
  '가방': 'Bag', '가방 ': 'Bag ', '미션': 'Missions', '능력치': 'Stats', '능력치 ': 'Stats ', '스킬': 'Skills', '스킬 ': 'Skills ', '강화': 'Enhance', '분해 · 제작': 'Salvage · Craft', '분해': 'Salvage', '제작': 'Craft', '옵션 재조정': 'Reroll Options', '방어구': 'Armor', '보조무기': 'Sidearm', '벨트 (핫바 칸)': 'Belt (Hotbar Slots)', '연속 처치': 'Kill Streak', '재장전': 'Reload', '상호작용': 'Interact',
  '장비 · 가방 ': 'Equipment · Bag ', '임무 ': 'Mission ', '암시장 상인 ': 'Black Market Dealer ', '일반·고급 장비 일괄 판매': 'Sell All Common/Uncommon Gear', '새 이름을 여기에…': 'Enter a new name…', '세이브 코드 붙여넣기': 'Paste save code', '설정 · 세이브 백업': 'Settings · Save Backup',
  '개인정보처리방침': 'Privacy Policy', '이용약관': 'Terms of Service', '긴급재난문자': 'Emergency Alert', '만렙 테스트 계정': 'Max-Level Test Account', '화면을 가로로 돌려 주세요': 'Please rotate your screen to landscape', '확대': 'Zoom',
  '· 칸 위에 올리면 정보': '· Hover a slot for info', '· 길게 누르면 정보': '· Long-press a slot for info', '왼쪽을 끌어 이동 · 오른쪽을 끌어 조준·사격 · ': 'Drag left to move · drag right to aim & fire · ',
  ' 가방 · ': ' Bag · ', ' 능력치 · ': ' Stats · ', ' 무기 교체 · ': ' Swap Weapon · ', ' 미션 · ': ' Missions · ', ' 설정 (키 바꾸기) · ': ' Settings (rebind keys) · ', ' 스킬 · ': ' Skills · ', ' 이동 · ': ' Move · ', ' 재장전 · ': ' Reload · ', ' 조준·사격 · ': ' Aim & Fire · ', ' 회피 · ': ' Dodge · ', ' 회피 · E 상호작용': ' Dodge · E Interact', ' 확대': ' Zoom',
  '서울, 붕괴 후 20년. 시청역 지하의 마지막 캠프에서 오늘도 누군가는 지상으로 나간다.': 'Seoul, twenty years after the collapse. In the last camp beneath City Hall station, someone still heads to the surface today.',
  '당신은 쓰러졌다... 크레딧 일부를 잃었다.': 'You collapsed... and lost some of your credits.',
  // 설정 · 화면
  '화면': 'Display', '전투': 'Combat', '소리': 'Sound', '조작': 'Controls', '저장 · 기타': 'Save · Other', '글자 크기': 'Text Size', '화면 · 창 글씨': 'Screen & window text', '보통': 'Normal', '크게': 'Large', '아주 크게': 'Extra Large', '화면 확대': 'Zoom', '화면 해상도': 'Resolution', '자동': 'Auto', '높음': 'High', '낮음': 'Low', '화면 모드': 'Window Mode', '조명 효과': 'Lighting', '끄면 가벼움': 'Turn off for better performance', '언어': 'Language',
};
// v2.1.135 값이 끼는 문장 (쓰는 법은 lang.js 의 tpl). 숫자 형식처럼 까다로운 것만 아래 EN_PATTERNS 에
const EN_TPL = {
  '+{} 강화': '+{} Enhanced',
  '획득: {}': 'Picked up: {}', '{} (장착 장비보다 좋음)': '{} (better than equipped)', '무기 교체: {}': 'Switched to {}',
  '구매: {}': 'Bought: {}', '{} 판매: {}': 'Sold {1}: {2}', '보상 장비: {}': 'Reward: {}', '보상 장비: {}. 인벤토리(I)에서 장착': 'Reward: {}. Equip it from the inventory (I)',
};
const EN_PATTERNS = [
  [/^Lv ?(\d+)$/, 'Lv $1'],
  [/^(\d+(?:\.\d)?)배$/, '$1x'],
  [/^지금 (높음|보통|낮음)$/, (a) => 'Now: ' + ({ 높음: 'High', 보통: 'Normal', 낮음: 'Low' }[a])],
  [/^(\d+) \/ (\d+)칸$/, '$1 / $2 slots'],
  [/^레벨 업! Lv(\d+)\. 능력치 포인트 \+3, 스킬 포인트 \+1 \(C\)$/, 'Level up! Lv$1. +3 stat points, +1 skill point (C)'],
  [/^강화 성공! (.+)$/, 'Enhancement success! $1'], [/^강화 실패\.\.\. (.+)$/, 'Enhancement failed... $1'],
  [/^탈출 성공! 이번 출격: 장비 (\d+)개, 크레딧 ([\d,]+) 확보\.$/, 'Extraction successful! This raid: $1 gear, $2 credits secured.'],
  [/^사망했습니다\. (.+)$/, 'You died. $1'],
];
Lang.coverage = function () { return { dict: Object.keys(EN_DICT).length, patterns: EN_PATTERNS.length + Object.keys(EN_TPL).length }; };
