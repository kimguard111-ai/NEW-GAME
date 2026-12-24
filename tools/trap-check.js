// 갇힘 검사: 모든 맵 · 위험 건물 내부 · 던전 층의 바닥을 2px 간격으로 (플레이어 몸 크기 그대로) 칠해 보고
// 걸어서 못 가는 출구 · 상자 · 사건 · 적 자리와, 외따로 떨어진 빈 자리를 찾는다. 맵 생성이나 충돌을 고친 뒤 돌릴 것
// 실행: NODE_PATH=$(npm root -g) node tools/trap-check.js [맵,맵…]   → 마지막 줄 「문제 0」 이면 통과
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const maps=(process.argv[2]||'myeongdong,jongno,yongsan,yeouido,gangnam,jamsil,hangang,lab,tower').split(',');let total=0;
await Promise.all(maps.map(async id=>{const pg=await b.newPage({locale:'ko-KR',viewport:{width:640,height:360}});pg.setDefaultTimeout(300000);
pg.on('dialog',d=>d.accept());
try{await pg.goto('file://'+require('path').resolve(__dirname,'../index.html')+'?v2');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.click('#btn-new');await pg.waitForTimeout(800);
const r=await pg.evaluate(([id])=>{const out=[];const p=G.player;G.running=false;p.level=30;p.quest={ch:6,step:0,active:false,progress:0};
 const chk=(label,sx,sy,x0,y0,x1,y1,pts)=>{const w=(x1-x0)*16,h=(y1-y0)*16,c=new Int8Array(w*h).fill(-2);const free=i=>{if(c[i]===-2)c[i]=World.circleBlocked(x0*32+(i%w)*2+1,y0*32+Math.floor(i/w)*2+1,p.r)?-1:0;return c[i]===0;};
 const q=new Int32Array(w*h);const X=v=>Math.floor((v-x0*32)/2),Y=v=>Math.floor((v-y0*32)/2);let s=Y(sy)*w+X(sx);const ok=free(s);let a=0,m=0;q[m++]=s;c[s]=1;while(a<m){const i=q[a++],x=i%w;for(const j of [x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<w*h&&free(j)){c[j]=1;q[m++]=j;}}
 let pk=0,pe=[];for(let i=0;i<w*h;i++)if(free(i)){let z=0,a=0,m=0;q[m++]=i;c[i]=2;while(a<m){const u=q[a++],x=u%w;for(const j of [x?u-1:-1,x<w-1?u+1:-1,u-w,u+w])if(j>=0&&j<w*h&&free(j)){c[j]=2;q[m++]=j;}}pk++;pe.push([m,x0+Math.floor(i%w/16),y0+Math.floor(i/w/16)]);}
 const bad=[];for(const [nm,px,py,d] of pts){let g=false;const e=Math.ceil(d/2);for(let dy=-e;dy<=e&&!g;dy++)for(let dx=-e;dx<=e;dx++)if(dx*dx+dy*dy<=e*e){const xx=X(px)+dx,yy=Y(py)+dy;if(xx>=0&&yy>=0&&xx<w&&yy<h&&c[yy*w+xx]===1){g=true;break;}}if(!g)bad.push([nm,Math.round(px/32),Math.round(py/32)]);}
 return {label,ok,main:m0(c),pockets:pe.filter(x=>x[0]>3).sort((a,b)=>b[0]-a[0]).slice(0,99),bad};};
 const m0=c=>{let n=0;for(const v of c)if(v===1)n++;return n;};
 if(MAPS[id].lab){const D=DUNGEONS[id];for(let t=0;t<3;t++){Raid.deploy(id,0);for(let f=1;f<=D.floors;f++){const pts=[...G.exits.map(e=>['exit',e.x,e.y,40]),...World.edgePts.map(e=>['edge',e.x,e.y,10]),...Scavenge.list.map(e=>['box',e.x,e.y,44]),...RaidEvents.list.filter(e=>e.x!=null).map(e=>['ev '+e.kind,e.ax??e.x,e.ay??e.y,50])];out.push(chk(id+' f'+f,p.x,p.y,0,0,World.W,World.H,pts));if(f<D.floors)Raid.descend();}}}
 else{Raid.deploy(id,0);
  { const c=chk(id+' 바깥',p.x,p.y,0,0,World.W,World.H,[...G.exits.map(e=>['exit',e.x,e.y,40]),...World.edgePts.map(e=>['edge',e.x,e.y,10]),...Scavenge.list.map(e=>['box',e.x,e.y,44]),...RaidEvents.list.filter(e=>e.x!=null).map(e=>['ev '+e.kind,e.x,e.y,50])]);
    c.pockets=c.pockets.filter(q=>{const b=World.buildings.find(b=>q[1]>=b.x0-1&&q[1]<=b.x1+1&&q[2]>=b.y0-1&&q[2]<=b.y1+1);return !(b&&b.sealed)&&q[0]>300;}); out.push(c); } // 잠긴 건물 속([E] 로 따로 들어감)과 차 사이 한두 칸 틈(들어갈 수 없음)은 뺌
for(const b of [...World.buildings].filter(b=>b.sealed)){p.hp=1e9;p.x=b.outX;p.y=b.outY;Interiors.update();if(World.circleBlocked(p.x,p.y,p.r))out.push({label:'OUT blocked '+b.name});Interiors.useGate({b});const ib=b.inst;if(!ib){out.push({label:'no inst '+b.name});continue;}
  const pts=[...ib.crates.map(c=>['crate',c.x,c.y,46]),['door',ib.doorX,ib.doorY,78],...(ib.keyAt?[['key',ib.keyAt.x,ib.keyAt.y,40]]:[]),...G.enemies.filter(e=>e.y/32>=ib.y0&&e.y/32<=ib.y1&&World.buildingAt(e.x,e.y)===ib).map(e=>['en',e.x,e.y,30]),...Scavenge.list.filter(q=>q.y/32>=ib.y0-2&&q.y/32<=ib.y1+2).map(q=>['box',q.x,q.y,44])];
  out.push(chk(id+' '+b.name+(b.dg?'*':''),p.x,p.y,ib.x0-2,ib.y0-2,ib.x1+3,ib.y1+3,pts));const g=Interiors.gate();if(!g||!g.out)out.push({label:'NO OUT GATE '+b.name});else Interiors.useGate(g);}
  // 걸어서 들어가는 가게: 지도 전체 검사는 trap.js 에서 했음
 }
 return out;},[id]);
 let g=0;for(const x of r){if(x.ok&&!x.pockets.length&&!x.bad.length)g++;else console.log(id,JSON.stringify(x));}total+=r.length-g;console.log(id,'이상 없음',g+'/'+r.length);}catch(e){total++;console.log(id,'ERR',e.message.slice(0,300));}
}));console.log('문제',total);await b.close();})();