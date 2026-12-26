# 스토브 등록 페이지 만들기: python3 docs/stove/make_kit.py → docs/stove/stove_kit.html (그림까지 한 파일)
import base64, html, io, os, sys
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D)
from texts import *
n = 0


def box(t, cap=''):
    global n; n += 1
    return f'<div class="pr"><div class="bar"><span>{html.escape(cap)}</span><button type="button" onclick="cp({n},this)">복사</button></div><pre id="p{n}">{html.escape(t)}</pre></div>'


def jpg(f, size=None, q=93):  # 등록 페이지에는 JPG 로 바꿔 넣음 (원본 PNG 는 images/ 에)
    im = Image.open(f'{D}/images/{f}').convert('RGB')
    if size: im.thumbnail(size)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=q); return base64.b64encode(b.getvalue()).decode()


def img(f, cap):
    ico = f.endswith('.ico'); m = 'image/x-icon' if ico else 'image/jpeg'; name = f if ico else f.rsplit('.', 1)[0] + '.jpg'
    b = base64.b64encode(open(f'{D}/images/{f}', 'rb').read()).decode() if ico else jpg(f)
    return f'<a class="im" href="data:{m};base64,{b}" download="{name}"><img src="data:image/jpeg;base64,{jpg(f, (420, 340), 82)}" alt="{html.escape(cap)}"><span>{html.escape(cap)} · 저장</span></a>'


IM = [('01_square_500x500.png', '1:1 이미지'), ('02_wide_757x426.png', '16:9 이미지'), ('03_client_thumb_500x500.png', 'PC클라이언트 썸네일'), ('04_icon_256.ico', '실행 아이콘 (ico)'), ('05_store_bg_1920x520.png', '상점 배경 (선택)'), ('06_client_feature_1950x630.png', '클라이언트 추천 (선택)')]
SH = sorted(f for f in os.listdir(D + '/images') if f.startswith('shot_'))
tabs = ''.join(f'<button type="button" class="tb{" on" if i == 0 else ""}" onclick="tab(\'{k}\',this)">{v}</button>' for i, (k, v) in enumerate(LANGS))
secs = ''.join(f'<div class="lg" id="lg-{k}"{"" if i == 0 else " hidden"}>{box(TITLE[k], "상품명")}{box(LINE[k], "한 줄 소개글")}{box(BODY[k], "상품 설명")}</div>' for i, (k, v) in enumerate(LANGS))
h = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>스토브 등록 자료</title><style>
:root{{color-scheme:dark}}*{{box-sizing:border-box}}body{{margin:0 auto;max-width:900px;padding:16px;background:#14151a;color:#e8e4d8;font:15px/1.65 system-ui,'Malgun Gothic',sans-serif;word-break:keep-all;overflow-wrap:anywhere}}
h1{{font-size:21px;margin:0 0 4px}}h2{{font-size:18px;color:#e0a040;border-top:1px solid #3a3b42;padding-top:20px;margin:28px 0 8px}}p{{margin:8px 0}}.dim{{color:#a9a69b;font-size:13.5px}}
table{{border-collapse:collapse;width:100%;font-size:14px}}td,th{{border:1px solid #3a3b42;padding:7px 9px;text-align:left;vertical-align:top}}th{{background:#1f2027}}
.pr{{background:#20212a;border:1px solid #3a3b42;border-radius:6px;margin:10px 0;overflow:hidden}}.bar{{display:flex;justify-content:space-between;align-items:center;padding:7px 8px 7px 12px;background:#292a34;font-size:13.5px}}pre{{margin:0;padding:12px;white-space:pre-wrap;font:14px/1.6 inherit;font-family:inherit}}
button{{font:600 13.5px/1 inherit;font-family:inherit;border:0;border-radius:5px;padding:9px 14px;background:#e0a040;color:#17140c;cursor:pointer;min-height:36px}}button:focus-visible,a:focus-visible{{outline:2px solid #fff;outline-offset:2px}}
.tb{{background:#292a34;color:#e8e4d8;margin:0 6px 6px 0}}.tb.on{{background:#e0a040;color:#17140c}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;align-items:end}}.im{{color:#e0a040;text-decoration:none;font-size:13px;text-align:center}}.im img{{width:100%;max-height:170px;object-fit:contain;display:block;margin-bottom:4px}}
</style></head><body><h1>스토브 등록 자료</h1><p class="dim">스토브 스튜디오 화면 순서대로입니다. 규격은 스토브 공식 가이드(2026-12-26 확인) 기준입니다.</p>
<h2>1. 상품 페이지 글</h2><p>한국어, 영어, 일본어, 중국어 둘이 <b>모두 필수</b>입니다. 언어를 고르고 칸마다 복사하세요.</p><div>{tabs}</div>{secs}
<h2>2. 이미지</h2><p>눌러서 저장한 뒤 같은 이름의 칸에 올립니다.</p><div class="g">{''.join(img(*x) for x in IM)}</div>
<p style="margin-top:18px"><b>스크린샷 {len(SH)}장</b> <span class="dim">임시본입니다. 새 주인공이 들어간 뒤 다시 찍어 바꿉니다.</span></p><div class="g">{''.join(img(f, f'스크린샷 {i + 1}') for i, f in enumerate(SH))}</div>
<h2>3. 부가 정보</h2>{box(TAGS, '태그 (10개까지)')}{box(SPEC, '최소 사양 (영어로만 · 저장 공간만 실측, 나머지는 예상값)')}
<table><tr><th>지원 언어</th><td>한국어, 영어. 음성과 자막 체크는 <b>해제</b></td></tr><tr><th>지원 기능</th><td>싱글플레이, 게임패드만. 도전과제와 클라우드는 체크하지 않음</td></tr><tr><th>관련 링크</th><td>문의받을 곳 하나 필수 (디스코드나 오픈채팅). 스팀 · 구글 플레이 링크는 넣으면 반려</td></tr><tr><th>가격</th><td>나중에 스팀과 같은 값이어야 함</td></tr></table>
<h2>4. 빌드와 실행 설정</h2><p>업로더에서 <code>desktop\\dist\\win-unpacked</code> 폴더를 고릅니다. 올린 뒤 DRM Maker가 적용됐는지 확인합니다.</p>
{box('City of Ruins - Extraction.exe', '실행 파일')}{box('City of Ruins', '설치 폴더명')}{box(ARGS, '인수값 (없으면 게임이 켜지자마자 꺼짐)')}
<h2>5. 등급 심사 자료</h2><table><tr><th>자료</th><th>상태</th></tr>
<tr><td>게임 설명서</td><td>Claude 문서로 준비됨</td></tr><tr><td>언어 파일</td><td>엑셀로 준비됨</td></tr><tr><td>일러스트 파일</td><td>압축 파일로 준비됨</td></tr><tr><td>영상: 초반 · 중반 · 후반 각 7분 이상</td><td>최종 빌드로 녹화</td></tr><tr><td>영상: 엔딩 2개, 피가 나오는 전투</td><td>최종 빌드로 녹화</td></tr></table>
<h2>6. 스토브에 보낼 문의</h2><p>받는 곳 <code>store.support@smilegate.com</code></p>{box(MAIL_T, '제목')}{box(MAIL, '내용')}
<script>function cp(n,b){{const e=document.getElementById('p'+n),t=e.textContent,ok=()=>{{b.textContent='복사됨';setTimeout(()=>b.textContent='복사',1500)}},sel=()=>{{const r=document.createRange();r.selectNodeContents(e);const s=getSelection();s.removeAllRanges();s.addRange(r);try{{document.execCommand('copy')?ok():b.textContent='선택됨 · Ctrl+C'}}catch(x){{b.textContent='선택됨 · Ctrl+C'}}}};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,sel);else sel()}}
function tab(k,b){{document.querySelectorAll('.lg').forEach(e=>e.hidden=e.id!=='lg-'+k);document.querySelectorAll('.tb').forEach(e=>e.classList.toggle('on',e===b))}}</script></body></html>'''
open(D + '/stove_kit.html', 'w', encoding='utf-8').write(h); print(len(h) // 1024, 'KB')
