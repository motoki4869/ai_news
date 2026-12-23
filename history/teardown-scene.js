/* 「AI解剖」(teardown.html) の3D模型と操作。three.js r128 と teardown-robot.js を先に読み込む。
 * データセンターの模型はこのファイル、人型ロボットの模型は teardown-robot.js にある。
 *
 * createTeardownScene({els, levels, onPick, onLost}) → { go(段階, 部品), select(部品), home() }
 *   els: view / tags / wires / hint / fade / ex の各要素
 *   onPick(部品 or null): 模型か名札が押されたとき。選択の状態は呼び出し側が持ち、select()で返す
 *   onLost(): 端末が3Dの描画を打ち切り、戻らなかったとき
 *   go()は模型を組み立てられなければ失敗するPromiseを返す
 *   WebGLが使えない端末では例外を投げる（呼び出し側が文字の一覧に切り替える）
 *
 * 部品は L.mv_(部品名, 分解でずれる量, 選んだときにずれる量, 名札の位置) で登録する。
 * 部品名は teardown-parts.js のキーと一致させる（test/test_teardown_parts.js で確認）。 */
(function (root) {
function createTeardownScene({els,levels,onPick,onLost}){
const view=els.view,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z);
const R=new T.WebGLRenderer({antialias:true,alpha:true});
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.88;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.setPixelRatio(Math.min(devicePixelRatio,2));
view.prepend(R.domElement);
const S=new T.Scene(),C=new T.PerspectiveCamera(32,1,.1,900);
{ // 金属の映り込み用の小部屋
 const e=new T.Scene();e.background=new T.Color(0x1a2033);
 [[0,9,0,12,.2,8,9],[-10,3,3,.2,7,8,4],[10,4,-2,.2,8,5,3],[0,3,11,9,4,.2,2.5]].forEach(([x,y,z,w,h,d,p])=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(p,p,p*1.05)}));m.position.set(x,y,z);e.add(m)});
 S.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture;
}
S.add(new T.HemisphereLight(0xcfdcff,0x20242e,.45));
const sun=new T.DirectionalLight(0xfff1dd,1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.02;S.add(sun,sun.target);

/* ===== 材料と形の道具 ===== */
const mat=(c,m=0,r=.7,o={})=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),metalness:m,roughness:r,...o});
const steel=mat(0xaab2bd,.9,.35),dark=mat(0x23272f,.6,.5),black=mat(0x14161b,.3,.55),copper=mat(0xc8763c,1,.28),gold=mat(0xd9ae55,1,.3),white=mat(0xdfe3e8,.1,.6),
 conc=mat(0x9a9da3,0,.9),blueP=mat(0x2f7be0,.2,.35),redP=mat(0xd2433a,.2,.35),ledG=mat(0x0,0,1,{emissive:0x2dff9a,emissiveIntensity:1.6}),ledB=mat(0x0,0,1,{emissive:0x37b8ff,emissiveIntensity:1.6}),glass=mat(0x9fd4ff,.1,.1,{transparent:true,opacity:.28,depthWrite:false});
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
const box=(g,w,h,d,m,x,y,z)=>add(g,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(g,r,h,m,x,y,z,ax,n=24)=>{const o=add(g,new T.CylinderGeometry(r,r,h,n),m,x,y,z);if(ax==='x')o.rotation.z=Math.PI/2;if(ax==='z')o.rotation.x=Math.PI/2;return o};
const rbox=(g,w,h,d,m,x,y,z,r=.1,b=.03)=>{ // 角を丸めた板。yは中心
 const s=new T.Shape(),a=w/2-b,c=d/2-b;r=Math.min(r,a,c);
 s.moveTo(-a+r,-c);s.lineTo(a-r,-c);s.quadraticCurveTo(a,-c,a,-c+r);s.lineTo(a,c-r);s.quadraticCurveTo(a,c,a-r,c);s.lineTo(-a+r,c);s.quadraticCurveTo(-a,c,-a,c-r);s.lineTo(-a,-c+r);s.quadraticCurveTo(-a,-c,-a+r,-c);
 const q=new T.ExtrudeGeometry(s,{depth:Math.max(h-2*b,.001),bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:5});q.rotateX(-Math.PI/2);q.translate(0,-h/2+b,0);return add(g,q,m,x,y,z)};
const tube=(g,pts,r,m,n=40)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p)),false,'catmullrom',.15),n,r,10),m);
const inst=(g,geo,m,ps)=>{const o=new T.InstancedMesh(geo,m,ps.length),k=new T.Object3D();ps.forEach((p,i)=>{k.position.set(p[0],p[1],p[2]);k.rotation.y=p[3]||0;k.scale.setScalar(p[4]||1);k.updateMatrix();o.setMatrixAt(i,k.matrix)});o.frustumCulled=false;/* r128は1個分の大きさで画面外と判定し、寄ると全部消える */o.castShadow=o.receiveShadow=true;g.add(o);return o};
const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const face=(g,w,h,t,x,y,z,rx=-Math.PI/2,m=.3,r=.5)=>{const o=add(g,new T.PlaneGeometry(w,h),mat(0xffffff,m,r,{map:t}),x,y,z);o.rotation.x=rx;o.castShadow=false;return o};
const pcb=(base,line)=>tex(1024,1024,(c,w,h)=>{c.fillStyle=base;c.fillRect(0,0,w,h);c.strokeStyle=line;c.lineWidth=2;for(let i=0;i<260;i++){let x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<3;k++){const l=20+rnd()*120,a=Math.floor(rnd()*8)*Math.PI/4;x+=Math.cos(a)*l;y+=Math.sin(a)*l;c.lineTo(x,y)}c.stroke();c.fillStyle='#c9a45a';c.beginPath();c.arc(x,y,3,0,7);c.fill()}});
const label=(s,fg='#cfd6e4',bg='#23272f')=>tex(512,128,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font='600 58px Orbitron,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2)});
const dieTex=(cols,rows,a,b)=>tex(1024,1024,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle='#10131f';c.fillRect(0,0,w,h);const W=w/cols,H=h/rows;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){c.fillStyle=g;c.globalAlpha=.75+rnd()*.25;c.fillRect(i*W+4,j*H+4,W-8,H-8);c.globalAlpha=.35;c.fillStyle='#0a0d18';for(let k=1;k<6;k++)c.fillRect(i*W+4,j*H+k*H/6,W-8,2);c.fillRect(i*W+W*.45,j*H+4,3,H-8)}c.globalAlpha=1;c.fillStyle='#0c0f1b';c.fillRect(0,h*.485,w,h*.03)});

/* 段階ごとの入れ物。mv()で動く部品を登録する */
function make(f,cam){const g=new T.Group(),L={g,mv:[],hook:[],cam};
 L.mv_=(id,out,selv,anchor)=>{const o=new T.Group();o.userData={id,out:V(...(out||[0,0,0])),sel:V(...(selv||[0,0,0])),k:0,anchor:anchor&&V(...anchor)};g.add(o);L.mv.push(o);return o};
 f(L,g);
 L.mv.forEach(o=>{const m=new Map();o.traverse(q=>{if(q.isMesh&&o.userData.id){const own=x=>{if(!m.has(x)){const n=x.clone();n.userData.e=n.emissive.getHex();n.userData.i=n.emissiveIntensity;m.set(x,n)}return m.get(x)};q.material=Array.isArray(q.material)?q.material.map(own):own(q.material)}});o.userData.mats=[...m.values()];o.userData.base=o.position.clone()});
 return L}

const fan=(g,x,y,z,r)=>{cyl(g,r,.35,dark,x,y,z);cyl(g,r*.9,.02,black,x,y+.18,z);for(let i=0;i<7;i++){const b=box(g,r*.78,.03,r*.3,steel,0,0,0),a=i/7*Math.PI*2;b.position.set(x+Math.cos(a)*r*.45,y+.22,z+Math.sin(a)*r*.45);b.rotation.set(.35,-a,0,'YXZ')}cyl(g,r*.16,.12,steel,x,y+.24,z);const t=add(g,new T.TorusGeometry(r*.95,.05,6,32),steel,x,y+.24,z);t.rotation.x=Math.PI/2};
const person=(g,x,z,c)=>{const s=mat(0xc99b7a,0,.8),p=mat(0x2b3142,0,.9),b=mat(c,0,.8);cyl(g,.09,.82,p,x-.1,.41,z);cyl(g,.09,.82,p,x+.1,.41,z);rbox(g,.44,.62,.26,b,x,1.12,z,.1,.05);cyl(g,.06,.58,b,x-.28,1.12,z);cyl(g,.06,.58,b,x+.28,1.12,z);add(g,new T.SphereGeometry(.13,16,12),s,x,1.6,z);add(g,new T.SphereGeometry(.145,16,8,0,7,0,1.6),mat(0xf2c230,0,.5),x,1.63,z)};
const tree=(g,x,z,s)=>{cyl(g,.13*s,1.8*s,mat(0x5a4332,0,1),x,.9*s,z);const m=mat(0x3d6b3a,0,1,{flatShading:true});[[0,2.5,0,1.05],[.6,2.1,.2,.75],[-.55,2.2,-.2,.8],[.1,3.2,.1,.7],[-.1,2.1,.6,.7]].forEach(([a,b,c,r])=>add(g,new T.IcosahedronGeometry(r*s,1),m,x+a*s,b*s,z+c*s))};

const BUILD=[
/* 1 建物（単位m） */
()=>make((L,g)=>{
 const ground=cyl(g,33,.6,mat(0x35503a,0,1),0,-.32,0,null,72);ground.castShadow=false;
 box(g,48,.06,30,mat(0x4c5058,0,.95),0,.01,1);box(g,34,.5,20,conc,0,.2,-1);
 for(let i=0;i<9;i++)box(g,1.6,.02,.14,white,-20+i*5,.06,14.4);
 const wall=mat(0xc3c9d2,.25,.6),stripe=mat(0x2a5fd0,.2,.5);
 box(g,32,6,.4,wall,0,3.4,-10);box(g,.4,6,18,wall,-16,3.4,-1);box(g,.4,6,18,wall,16,3.4,-1);
 box(g,32,1.3,.4,wall,0,1.05,8);box(g,32,.2,.44,stripe,0,1.5,8);
 inst(g,new T.BoxGeometry(.06,6,.5),mat(0xaab1bc,.3,.6),Array.from({length:32},(_,i)=>[-15.5+i,3.4,-10]));
 box(g,3,1.4,.5,dark,-11,1.05,8.02);
 const slab=mat(0xdfe3ea,.1,.5,{map:tex(256,256,(c,w)=>{c.fillStyle='#d5dae2';c.fillRect(0,0,w,w);c.strokeStyle='#a4adba';c.lineWidth=4;c.strokeRect(0,0,w,w)},24,14)});
 box(g,31.4,.05,17.4,slab,0,.48,-1);
 const roof=L.mv_(null,[0,11,-9]);box(roof,32.6,.5,18.8,mat(0xb4bac4,.3,.6),0,6.7,-1);box(roof,32.8,.9,.25,wall,0,7,8.4);box(roof,32.8,.9,.25,wall,0,7,-10.4);box(roof,.25,.9,18.8,wall,-16.4,7,-1);box(roof,.25,.9,18.8,wall,16.4,7,-1);
 [-9,-3,3,9].forEach(x=>{box(roof,2.6,1.1,2,white,x,7.5,-4);fan(roof,x,8.15,-4,.75)});
 const hall=L.mv_('hall',[0,0,0],[0,1.2,0],[0,3,-1]);
 const rt=tex(128,512,(c,w,h)=>{c.fillStyle='#15181f';c.fillRect(0,0,w,h);for(let i=0;i<30;i++){c.fillStyle=i%2?'#262c38':'#1c212b';c.fillRect(8,8+i*16.6,w-16,13);c.fillStyle=rnd()>.3?'#37ffa5':'#3fc2ff';c.fillRect(14,12+i*16.6,8,5);c.fillRect(28,12+i*16.6,5,5)}});
 const fr=mat(0xffffff,.3,.5,{map:rt,emissive:0xffffff,emissiveMap:rt,emissiveIntensity:.7}),rk=[fr,fr,dark,dark,fr,fr].map((m,i)=>i<4?dark:m);
 const ps=[];for(let r=0;r<6;r++)for(let i=0;i<34;i++)if(i!==16&&i!==17)ps.push([-13.2+i*.8,1.65,-7.6+r*2.7]);
 inst(hall,new T.BoxGeometry(.72,2.3,1.15),rk,ps);
 for(let r=0;r<6;r++){box(hall,27.6,.12,.4,steel,0,3.25,-7.6+r*2.7);cyl(hall,.09,27.6,blueP,0,3.5,-7.75+r*2.7,'x',10);cyl(hall,.09,27.6,redP,0,3.5,-7.45+r*2.7,'x',10)}
 const cool=L.mv_('cool',[4,0,0],[0,1.5,0],[20.5,4,-2]);
 [-7,-2.3,2.4].forEach(z=>{box(cool,5,2.2,3.7,white,20.5,1.5,z);inst(cool,new T.BoxGeometry(.05,1.7,3.3),steel,[[17.97,1.45,z],[23.03,1.45,z]]);inst(cool,new T.BoxGeometry(.06,1.7,.05),dark,Array.from({length:22},(_,i)=>[23.07,1.45,z-1.6+i*.152]));for(let i=0;i<2;i++)for(let j=0;j<2;j++)fan(cool,19.3+i*2.4,2.8,z-.88+j*1.76,.78);[0,1].forEach(k=>cyl(cool,.16,1.6,k?redP:blueP,17.3,1+k*.6,z,'x',14))});
 cyl(cool,.22,12,blueP,16.7,1,-2.3,'z');cyl(cool,.22,12,redP,16.7,1.6,-2.3,'z');
 const pw=L.mv_('power',[-4,0,0],[0,1.5,0],[-20.5,4.4,-4]);box(pw,6,.2,12,conc,-20.5,.1,-3);
 [-6.5,-1.5].forEach(z=>{rbox(pw,2.4,2.3,2.4,mat(0x7f8a94,.4,.5),-20.5,1.5,z,.2,.06);inst(pw,new T.BoxGeometry(.8,1.8,.07),mat(0x8d98a2,.4,.5),[-1,1].flatMap(s=>Array.from({length:11},(_,i)=>[-20.5+s*1.7,1.5,z-1+i*.2])));[-.7,0,.7].forEach(d=>{for(let k=0;k<5;k++)cyl(pw,.2-(k%2)*.07,.2,mat(0x8a4b32,.1,.3),-20.5,2.85+k*.2,z+d);cyl(pw,.05,.3,copper,-20.5,3.95,z+d)});cyl(pw,.32,1.9,mat(0x7f8a94,.4,.5),-20.5,3.2,z-1.5,'x')});
 [-8.4,1.6].forEach(z=>{[-22.6,-18.4].forEach(x=>box(pw,.18,5.4,.18,steel,x,2.7,z));box(pw,4.6,.2,.2,steel,-20.5,5.4,z)});
 [-1.4,0,1.4].forEach(d=>tube(pw,[[-20.5+d,5.4,-8.4],[-20.5+d,4.9,-3.4],[-20.5+d,5.4,1.6]],.035,black));
 inst(pw,new T.BoxGeometry(.05,1.7,.05),steel,Array.from({length:13},(_,i)=>[-23.4,.95,-9+i]));[.9,1.7].forEach(y=>box(pw,.04,.04,12,steel,-23.4,y,-3));
 const gen=L.mv_('gen',[0,0,3.5],[0,1.5,0],[8,3.6,11.4]);
 [3.5,8,12.5].forEach(x=>{box(gen,3.8,2.3,2,mat(0xd7b04a,.2,.5),x,1.35,11.4);box(gen,3.9,.3,2.1,dark,x,.15,11.4);inst(gen,new T.BoxGeometry(1.4,.07,.05),dark,Array.from({length:9},(_,i)=>[x-.9,.7+i*.16,12.42]));box(gen,.9,1.7,.04,mat(0xc39d3c,.2,.5),x+1,1.3,12.42);cyl(gen,.17,1.1,steel,x+1.2,3,11.4);cyl(gen,.42,1.7,steel,x-.4,2.85,11.4,'x')});
 box(g,2.2,2.2,2.2,mat(0x2a5fd0,.3,.4),-6,1.5,12);box(g,5.4,2.7,2.3,white,-10,1.9,12);box(g,.1,.8,1.9,black,-4.88,1.9,12);[-12,-10.8,-6].forEach(x=>[-1,1].forEach(s=>cyl(g,.48,.35,black,x,.5,12+s*1.05,'z')));
 person(g,-2.4,10.6,0xe2662e);person(g,-1.4,11,0x2f7be0);person(g,-17.6,5.2,0xe2662e);person(g,17.6,6.4,0xe2662e);
 [[-27,8,1.2],[-28,-3,1.4],[-25,-13,1.3],[-14,-18,1.4],[-2,-20,1.3],[10,-19,1.5],[21,-15,1.3],[28,-6,1.3],[28,6,1.2],[-22,16,1.1],[22,17,1.2]].forEach(a=>tree(g,...a));
},{r:78,th:.5,ph:.93,t:[0,1,0],ex:.62}),

/* 2 棚（単位10cm） */
()=>make((L,g)=>{
 cyl(g,15,.3,mat(0x2a3040,.2,.6),0,-.15,0,null,64).castShadow=false;
 [-3,3].forEach(x=>[-5.2,5.2].forEach(z=>box(g,.35,22.4,.35,dark,x,11.3,z)));
 box(g,6.4,.3,10.9,dark,0,22.5,0);box(g,6.4,.4,10.9,dark,0,.3,0);
 box(g,.08,21.8,10.2,mat(0x1b1f28,.7,.4),-3.1,11.3,0);
 [-2.6,2.6].forEach(x=>[-4.6,4.6].forEach(z=>cyl(g,.25,.35,black,x,.15,z,'x')));
 const holes=tex(256,64,(c,w,h)=>{c.fillStyle='#39404d';c.fillRect(0,0,w,h);c.fillStyle='#07080c';for(let x=0;x<32;x++)for(let y=0;y<8;y++){c.beginPath();c.arc(4+x*8+(y%2)*4,4+y*8,2.7,0,7);c.fill()}});
 const H=.7,shell=mat(0x8f98a6,.85,.4);
 const tray=(p,y,k)=>{box(p,5.5,H-.09,9.4,k==='s'?mat(0x59616f,.8,.4):shell,0,y,.2);face(p,3.3,.46,holes,0,y,4.92,0,.5,.5);[-2.45,2.45].forEach(x=>{box(p,.12,.5,.35,k==='s'?gold:steel,x,y,5.05);box(p,.12,.1,.6,black,x,y,5.2)});if(k==='s')for(let i=0;i<4;i++)box(p,.3,.24,.08,black,-2.1+(i>1?3.4:0)+i%2*.4,y,4.95);else{box(p,.42,.3,.06,black,-2,y,4.94);box(p,.42,.3,.06,black,2,y,4.94)}box(p,.1,.07,.05,ledG,-1.72,y+.2,4.95);box(p,.1,.07,.05,ledB,1.72,y+.2,4.95)};
 const ys=i=>2.6+i*H;
 const t1=L.mv_('tray',[0,0,6.5],[0,0,1.5],[-1.5,ys(18)+.3,3.5]);tray(t1,ys(18),'c');
 const t2=L.mv_('tray');for(let i=0;i<27;i++)if((i<8||i>16)&&i!==18)tray(t2,ys(i),'c');
 const s1=L.mv_('sw',[0,0,3.2],[0,0,1.5],[2.8,ys(12),4]);tray(s1,ys(12),'s');
 const s2=L.mv_('sw');for(let i=8;i<17;i++)if(i!==12)tray(s2,ys(i),'s');
 const psu=L.mv_('psu',[0,0,2.2],[0,0,1.5],[-2.8,21.6,4]);
 const shelf=y=>{box(psu,5.5,.62,8,dark,0,y,.9);for(let i=0;i<6;i++){box(psu,.8,.52,.1,steel,-2.25+i*.9,y,4.95);const f=cyl(psu,.19,.04,black,-2.35+i*.9,y,5.02,'z');box(psu,.08,.3,.12,black,-1.95+i*.9,y,5.06);box(psu,.07,.07,.05,ledG,-1.95+i*.9,y+.2,5.03)}};
 shelf(ys(27)+.05);shelf(ys(28)+.05);shelf(1.75);
 [-.35,.35].forEach(x=>box(psu,.12,20.5,.5,copper,x,11.6,-4.95));
 const pipe=L.mv_('pipe',[5.4,0,-1],[1.2,0,0],[2.5,16,-5.6]);
 [[2.3,blueP],[1.5,redP]].forEach(([x,m],j)=>{cyl(pipe,.27,20.4,m,x,11.6,-5.7);cyl(pipe,.33,.3,steel,x,21.8,-5.7);cyl(pipe,.33,.3,steel,x,1.4,-5.7);tube(pipe,[[x,21.9,-5.7],[x,23.2,-5.7],[x,24,-6.6+j*.4],[x,24,-9]],.27,m);for(let i=0;i<27;i++){cyl(pipe,.1,.5,steel,x,ys(i),-5.3,'z',10);cyl(pipe,.14,.14,black,x,ys(i),-5.08,'z',10)}});
},{r:52,th:.42,ph:1.24,t:[1.2,11.3,0],ex:.8}),

/* 3 トレイ（単位5cm） */
()=>make((L,g)=>{
 const shell=mat(0x9aa3b0,.85,.38);
 box(g,17,.12,9.4,shell,0,-.3,0);[-4.7,4.7].forEach(z=>box(g,17,1.1,.1,shell,0,.2,z));[-8.5,8.5].forEach(x=>box(g,.1,1.1,9.4,shell,x,.2,0));
 const board=pcb('#12321f','#2b6a42');box(g,16.6,.12,9,mat(0x12321f,.1,.6),0,-.16,0);face(g,16.6,9,board,0,-.095,0);
 const chips=[];for(let i=0;i<150;i++){const x=-8+rnd()*16,z=-4.2+rnd()*8.4;chips.push([x,-.03,z,Math.floor(rnd()*2)*1.57,.6+rnd()])}
 inst(g,new T.BoxGeometry(.2,.12,.1),mat(0xb09a7a,.3,.5),chips.slice(0,100));inst(g,new T.BoxGeometry(.26,.12,.26),black,chips.slice(100));
 const pos=[[3,-2.25],[3,2.25],[6.4,-2.25],[6.4,2.25]];
 const gpu=L.mv_('gpu',[0,1.9,0],[0,.7,0],[7.6,.3,2.6]);
 const sil=dieTex(8,10,'#5a4a9c','#2f7f9e');
 pos.forEach(([x,z])=>{rbox(gpu,2.6,.16,2.9,mat(0x1d5a35,.1,.5),x,.02,z,.08,.02);box(gpu,1.9,.06,2.2,mat(0x3a3f4c,.6,.4),x,.13,z);box(gpu,1,.1,1.7,dark,x,.21,z);face(gpu,1,1.7,sil,x,.265,z,-Math.PI/2,.7,.25);[-1,1].forEach(s=>[-.8,-.27,.27,.8].forEach(d=>box(gpu,.34,.12,.42,black,x+s*.73,.21,z+d)))});
 const cold=L.mv_('cold',[0,4.6,0],[0,.8,0],[4.7,1.1,-2.2]);
 pos.forEach(([x,z],i)=>{rbox(cold,2.5,.32,2.6,copper,x,.45,z,.12,.04);rbox(cold,1.9,.22,2,steel,x,.7,z,.12,.04);[[-.95,-1.05],[.95,-1.05],[-.95,1.05],[.95,1.05]].forEach(([a,b])=>{cyl(cold,.11,.3,steel,x+a,.72,z+b);cyl(cold,.05,.02,black,x+a,.88,z+b)});cyl(cold,.13,.2,steel,x-.45,.88,z);cyl(cold,.13,.2,steel,x+.45,.88,z)});
 [-2.25,2.25].forEach(z=>{const s=Math.sign(z);tube(cold,[[2.55,.95,z],[2.55,1.35,z],[2.55,1.4,z-s*.8],[4.7,1.4,-s*-.75],[8.1,1.3,s*.75],[9.4,1.2,s*.75]],.12,blueP);tube(cold,[[3.45,.95,z],[3.45,1.35,z],[4.6,1.45,z],[5.95,1.35,z],[5.95,.95,z]],.12,mat(0x8a5fb0,.2,.35));tube(cold,[[6.85,.95,z],[6.85,1.35,z],[7.6,1.4,z],[9.4,1.2,z-s*.5]],.12,redP)});
 const cpu=L.mv_('cpu',[0,1.5,0],[0,.8,0],[-1,.4,-2.4]);
 [-2.25,2.25].forEach(z=>{rbox(cpu,2,.18,2.2,mat(0x1d5a35,.1,.5),-1,.02,z,.08,.02);rbox(cpu,1.5,.2,1.6,mat(0xc3c8cf,.95,.25),-1,.2,z,.12,.04);face(cpu,1,.25,label('CPU','#3a404b','#c3c8cf'),-1,.305,z,-Math.PI/2,.8,.3);[-1,1].forEach(s=>[-.75,-.25,.25,.75].forEach(d=>rbox(cpu,.42,.14,.42,black,-1+s*1.32,.02,z+d,.03,.015)))});
 const ssd=L.mv_('ssd',[-2.6,.3,0],[-.8,0,0],[-6.6,.9,-2.9]);
 for(let i=0;i<8;i++){const z=-4.2+i*.42;box(ssd,3,.85,.3,mat(0x3a4150,.8,.35),-6.7,.4,z);inst(ssd,new T.BoxGeometry(2.4,.03,.34),steel,[0,1,2,3].map(k=>[-6.6,.2+k*.16,z]));box(ssd,.1,.75,.32,black,-8.25,.4,z);box(ssd,.03,.08,.08,ledG,-8.32,.68,z)}
 const nic=L.mv_('nic',[-2.6,.3,0],[-.8,0,0],[-6.4,.7,2.6]);
 [.5,1.5,2.5,3.5].forEach(z=>{box(nic,3.2,.07,.85,mat(0x163f6b,.1,.5),-6.6,.12,z);rbox(nic,.8,.16,.6,black,-5.9,.22,z,.04,.02);inst(nic,new T.BoxGeometry(.06,.3,.6),steel,Array.from({length:7},(_,k)=>[-6.2+k*.1,.44,z]));box(nic,1.2,.4,.6,steel,-7.75,.35,z);box(nic,.06,.26,.44,black,-8.36,.35,z);tube(nic,[[-8.3,.35,z],[-9.2,.35,z],[-10.2,.1,z+.3],[-11.2,-.1,z+.2]],.06,mat(0x2ac4d8,0,.4))});
},{r:33,th:-.5,ph:.88,t:[0,1.2,0],ex:.75}),

/* 4 GPUパッケージ（単位1cm×1.4） */
()=>make((L,g)=>{
 const sub=L.mv_('sub',[0,-.6,0],[0,-.8,0],[4.9,0,4.6]);
 rbox(sub,11,.42,11,mat(0x17512f,.1,.45),0,0,0,.25,.03);face(sub,10.8,10.8,pcb('#17512f','#2f8a55'),0,.214,0);
 inst(sub,new T.SphereGeometry(.13,10,8),steel,Array.from({length:784},(_,i)=>[-5.13+i%28*.38,-.27,-5.13+Math.floor(i/28)*.38]));
 const cp=[];for(let i=0;i<22;i++)for(let k=0;k<2;k++){const q=-4.6+i*.44;cp.push([q,.29,4.55-k*.4],[q,.29,-4.55+k*.4])}
 inst(sub,new T.BoxGeometry(.2,.15,.12),mat(0xb99b72,.2,.5),cp);inst(sub,new T.BoxGeometry(.05,.16,.13),steel,cp.flatMap(p=>[[p[0]-.1,p[1],p[2]],[p[0]+.1,p[1],p[2]]]));
 [[0,5.3,11,.3],[0,-5.3,11,.3],[5.3,0,.3,10.4],[-5.3,0,.3,10.4]].forEach(([x,z,w,d])=>box(sub,w,.3,d,mat(0xb9bec6,.95,.3),x,.36,z));
 const it=L.mv_('inter',[0,1.1,0],[0,.4,0],[-4.2,.35,3.6]);
 rbox(it,8.9,.14,7.8,mat(0x6b7690,.75,.25),0,.34,0,.08,.02);
 face(it,8.8,7.7,tex(1024,1024,(c,w,h)=>{c.fillStyle='#59657f';c.fillRect(0,0,w,h);c.strokeStyle='#c98a4e';c.lineWidth=1.5;for(let i=0;i<190;i++){const y=i*h/190;c.globalAlpha=.75;c.beginPath();c.moveTo(w*.12,y);c.lineTo(w*.3,y);c.moveTo(w*.7,y);c.lineTo(w*.88,y);c.stroke()}c.fillStyle='#d6a566';for(let i=0;i<40;i++)for(let j=0;j<60;j++)c.fillRect(w*.3+i*w*.01,j*h/60,3,3)}),0,.415,0,-Math.PI/2,.6,.35);
 const bs=[];for(let i=0;i<34;i++)for(let j=0;j<30;j++)bs.push([-4.2+i*.255,.24,-3.65+j*.252]);inst(it,new T.SphereGeometry(.055,6,5),copper,bs);
 const die=L.mv_('die',[0,3.7,0],[0,.8,0],[0,.75,-2]);
 [-1.9,1.9].forEach((z,i)=>{box(die,4.6,.3,3.7,mat(0x2a2d3e,.8,.25),0,.59,z);const f=face(die,4.56,3.66,dieTex(12,8,'#7a56d8','#1f9fc0'),0,.745,z,-Math.PI/2,.75,.22);if(i)f.rotation.z=Math.PI;const b=[];for(let a=0;a<30;a++)for(let c=0;c<24;c++)b.push([-2.18+a*.15,.42,z-1.73+c*.15]);inst(die,new T.SphereGeometry(.035,6,5),copper,b)});
 const lay=mat(0x3b4152,.7,.3),gap=mat(0xc98a4e,.9,.35);
 [-1,1].forEach(s=>{const h=L.mv_('hbm',[s*1.7,2.3,0],[s*.4,.5,0],s>0?[3.5,1,2.6]:null);[-2.85,-.95,.95,2.85].forEach(z=>{rbox(h,1.55,.12,1.62,mat(0x2a5fd0,.5,.35),s*3.45,.48,z,.04,.015);inst(h,new T.BoxGeometry(1.42,.03,1.5),lay,Array.from({length:12},(_,i)=>[s*3.45,.57+i*.042,z]));inst(h,new T.BoxGeometry(1.36,.012,1.44),gap,Array.from({length:12},(_,i)=>[s*3.45,.549+i*.042,z]));face(h,1.3,.42,label('HBM','#cfd6e4','#1f232e'),s*3.45,1.052,z,-Math.PI/2,.4,.4)})});
},{r:31,th:.6,ph:.98,t:[0,1.7,0],ex:.8}),

/* 5 HBM */
()=>make((L,g)=>{
 const N=12,D=.5,base=L.mv_('base',[0,-1,0],[0,-.7,0],[3.9,.2,3.6]);
 rbox(base,8.4,.55,8.4,mat(0x23407c,.6,.3),0,.2,0,.12,.03);face(base,8.2,8.2,dieTex(14,14,'#2f6fd6','#28b7c9'),0,.482,0,-Math.PI/2,.7,.28);
 const bb=[];for(let i=0;i<22;i++)for(let j=0;j<22;j++)bb.push([-3.78+i*.36,-.14,-3.78+j*.36]);inst(base,new T.SphereGeometry(.11,8,6),copper,bb);
 const top=dieTex(8,4,'#6b7596','#454d6d');
 for(let i=0;i<N;i++){const o=L.mv_('dram',[0,i*D+.25,0],[0,i===N-1?1:0,0],i===N-1?[-3.4,.95+i*.24,3.4]:null);const y=.72+i*.24;rbox(o,7.7,.15,7.7,mat(0x545d7c,.75,.28),0,y,0,.1,.02);if(i===N-1)face(o,7.55,7.55,top,0,y+.078,0,-Math.PI/2,.7,.26);const p=[];for(let a=0;a<15;a++)[-1,1].forEach(s=>{p.push([-3.5+a*.5,y-.11,s*3.5]);p.push([s*3.5,y-.11,-3.5+a*.5])});inst(o,new T.SphereGeometry(.06,6,5),copper,p)}
 const tsv=L.mv_('tsv',[0,0,0],[0,0,0],[2.6,3.2,3.72]),q=[];
 for(let a=0;a<15;a++){q.push([-3.5+a*.5,.5,3.72]);q.push([3.72,.5,-3.5+a*.5]);q.push([-3.5+a*.5,.5,0]);q.push([-3.5+a*.5,.5,.4])}
 const cg=new T.CylinderGeometry(.065,.065,1,10);cg.translate(0,.5,0);const im=inst(tsv,cg,copper,q);
 L.hook.push(e=>{const y0=-e+.45,h=.72+(N-1)*(.24+D*e)+.25*e+.08-y0;im.scale.y=h;im.position.y=y0-.5*h;tsv.userData.anchor.y=y0+h*.45});
},{r:33,th:.65,ph:1.12,t:[0,3.6,0],ex:.75})
].concat(root.buildTeardownRobot({T,V,mat,steel,dark,black,copper,gold,white,blueP,redP,ledG,ledB,add,box,cyl,rbox,tube,inst,tex,face,pcb,label,make}));

/* ===== カメラ ===== */
const cam={r:1,th:0,ph:1,t:V(0,0,0)},goal={r:1,th:0,ph:1,t:V(0,0,0)};
let ex=0,exGoal=0,fit=1,dirty=true,trip=0,lv=0,sel=null,want=null,busy=false,cur=null;const scenes=[];
const fitR=()=>{const a=view.clientWidth/view.clientHeight||1;return cur.cam.r*Math.max(1,1.32/a)*(a<1.32&&cur.cam.tall||1)}; // tall: 縦長の模型は、スマホで上下のボタンにかからないよう引く
function aim(now){const c=cur.cam;fit=fitR();Object.assign(goal,{r:fit,th:c.th,ph:c.ph});goal.t.set(...c.t);if(now){Object.assign(cam,{r:goal.r,th:goal.th,ph:goal.ph});cam.t.copy(goal.t)}dirty=true;hint()}
function hint(){const near=goal.r<fit*.55,old=els.hint.textContent;els.hint.textContent=matchMedia('(pointer:coarse)').matches?(near?'1本指で移動・2本指で回す':'1本指で回す・2本指で拡大・部品を押す'):(near?'ドラッグで移動・右ドラッグで回す':'ドラッグで回す・ホイールで拡大・部品を押す');
 // 模型に重ならないよう、案内は変わったときだけ数秒出す
 if(els.hint.textContent!==old){els.hint.classList.remove('show');void els.hint.offsetWidth;els.hint.classList.add('show')}}
function size(){const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;const z=goal.r/fit;R.setSize(w,h);C.aspect=w/h;C.updateProjectionMatrix();if(cur){fit=fitR();goal.r=cam.r=fit*z}dirty=true}
function level(i){ // 模型は初めて開くときに組み立てる
 if(cur)S.remove(cur.g);lv=i;sel=null;cur&&paint();cur=scenes[i]||(scenes[i]=BUILD[i]());S.add(cur.g);
 const r=cur.cam.r,t=V(...cur.cam.t);sun.position.copy(t).add(V(-.45*r,.95*r,.55*r));sun.target.position.copy(t);
 const s=sun.shadow.camera,k=r*.46;Object.assign(s,{left:-k,right:k,top:k,bottom:-k,near:.1,far:r*2.4});s.updateProjectionMatrix();
 C.near=r*.01;C.far=r*8;C.updateProjectionMatrix();
 els.tags.innerHTML=Object.entries(levels[i].parts).map(([k,p])=>`<button data-p="${k}" class="${p.dive?'dive':''}">${p.n}</button>`).join('');
 els.wires.innerHTML=Object.keys(levels[i].parts).map(()=>'<g><line/><circle r="3"/></g>').join('');
 exGoal=cur.cam.ex;ex=calm?exGoal:0;els.ex.value=exGoal*100;aim(true);select(want)}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function go(i,k){ // 途中で別の段階を押されたら、古い移動はやめる。kは着いてから選ぶ部品
 want=k||null;const me=++trip,cut=busy;
 if(cur&&i===lv){busy=false;els.fade.style.transition='opacity .25s';els.fade.style.opacity=0;select(want);if(cut||!want)aim();return}
 const down=cur&&levels[i].topic===levels[lv].topic&&i>lv;busy=true;
 if(cur&&!calm){const d=down&&cur.mv.find(o=>levels[lv].parts[o.userData.id]?.dive&&o.userData.anchor);
  if(d){goal.t.copy(d.userData.anchor).add(d.position);goal.r=fit*.12}else goal.r=fit*2;
  els.fade.style.transition='opacity .45s .2s';els.fade.style.opacity=1;dirty=true;await wait(660);if(me!==trip)return}
 const first=!cur;busy=false;level(i);
 if(!calm&&!first){cam.r=fit*(down?2.1:.35);els.fade.style.transition='opacity .4s';dirty=true}els.fade.style.opacity=0}
function paint(){cur.mv.forEach(o=>o.userData.mats.forEach(m=>{const on=sel&&o.userData.id===sel;m.emissive.setHex(on&&!m.userData.e?0x0b4a58:m.userData.e);m.emissiveIntensity=on&&!m.userData.e?.9:m.userData.i}))}
function select(k){want=k;if(busy||!cur)return;sel=k;paint();
 [...els.tags.children].forEach(b=>{const on=b.dataset.p===sel;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});dirty=true}
const pick=k=>{if(!busy)onPick(k)}; // 移動中は、前の段階の部品を選ばせない

/* ===== 指・マウス ===== */
const ray=new T.Raycaster(),pt=new Map();let moved=0,btn=0,multi=false;
const ndc=(x,y)=>{const b=view.getBoundingClientRect();return new T.Vector2((x-b.left)/b.width*2-1,1-(y-b.top)/b.height*2)};
function zoom(f,x,y){const r=Math.min(fit*1.8,Math.max(fit*.12,goal.r*f)),k=1-r/goal.r;ray.setFromCamera(ndc(x,y),C);
 const n=C.getWorldDirection(V(0,0,0)),p=ray.ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(n,cam.t),V(0,0,0));if(p)goal.t.addScaledVector(p.sub(cam.t),k);clampT();goal.r=r;dirty=true;hint()}
function clampT(){const c=V(...cur.cam.t),d=goal.t.clone().sub(c),m=cur.cam.r*.5;if(d.length()>m)goal.t.copy(c).add(d.setLength(m))}
function pan(dx,dy){const s=2*cam.r*Math.tan(C.fov*Math.PI/360)/view.clientHeight,e=C.matrixWorld.elements;goal.t.addScaledVector(V(e[0],e[1],e[2]),-dx*s).addScaledVector(V(e[4],e[5],e[6]),dy*s);clampT()}
const turn=(dx,dy)=>{goal.th-=dx*.007;goal.ph=Math.min(1.52,Math.max(.12,goal.ph-dy*.006))};
const cv=R.domElement;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);if(!pt.size){moved=0;multi=false}pt.set(e.pointerId,[e.clientX,e.clientY]);btn=e.button;if(pt.size>1)multi=true});
cv.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];
 if(pt.size===1){moved+=Math.abs(dx)+Math.abs(dy);if(moved>6||multi)((goal.r<fit*.55)!==(btn===2)?pan:turn)(dx,dy);p[0]=e.clientX;p[1]=e.clientY}
 else if(pt.size===2){const o=[...pt].find(q=>q[0]!==e.pointerId)[1],a=[p[0]-o[0],p[1]-o[1]],b=[e.clientX-o[0],e.clientY-o[1]];
  zoom(Math.hypot(...a)/Math.max(1,Math.hypot(...b)),(o[0]+e.clientX)/2,(o[1]+e.clientY)/2);
  let w=Math.atan2(b[1],b[0])-Math.atan2(a[1],a[0]);w=Math.atan2(Math.sin(w),Math.cos(w));goal.th+=w;pan(dx/2,dy/2);p[0]=e.clientX;p[1]=e.clientY}
 else{p[0]=e.clientX;p[1]=e.clientY}
 dirty=true});
const up=e=>{if(!pt.delete(e.pointerId))return;if(e.type==='pointerup'&&!pt.size&&!multi&&moved<=6&&e.button===0){ray.setFromCamera(ndc(e.clientX,e.clientY),C);
 const h=ray.intersectObject(cur.g,true)[0];let o=h&&h.object;while(o&&!o.userData.id)o=o.parent;const k=o?o.userData.id:null;if(k!==sel)pick(k)}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
// 通知やアプリの切り替えで指の終わりが届かないと、次の1本指が2本指に見えてしまう
cv.addEventListener('lostpointercapture',up);addEventListener('blur',()=>pt.clear());
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*(e.ctrlKey?.012:.0035)),e.clientX,e.clientY)},{passive:false});
els.ex.addEventListener('input',e=>{exGoal=e.target.value/100;dirty=true});
els.tags.onclick=e=>{const b=e.target.closest('[data-p]');if(b)pick(b.dataset.p===sel?null:b.dataset.p)};

/* ===== 名札。重なったら縦にずらし、線で部品とつなぐ ===== */
function tags(){const W=view.clientWidth,H=view.clientHeight,bs=[...els.tags.children],ls=[...els.wires.children],a=[];
 bs.forEach((b,i)=>{const o=cur.mv.find(q=>q.userData.id===b.dataset.p&&q.userData.anchor);if(!o)return;const p=o.userData.anchor.clone().add(o.position).project(C),x=(p.x+1)/2*W,y=(1-p.y)/2*H,off=x<-10||x>W+10||y<0||y>H||p.z>1;b.style.visibility=ls[i].style.visibility=off?'hidden':'visible';if(!off)a.push({b,l:ls[i],x,y,w:b.offsetWidth,h:b.offsetHeight})});
 a.sort((p,q)=>p.y-q.y);const done=[];
 a.forEach(q=>{q.X=Math.max(8,Math.min(W-q.w-8,q.x+(q.x>W/2?18:-18-q.w)));q.Y=Math.max(64,q.y-q.h/2-16);for(let n=0;n<8;n++){const c=done.find(d=>q.X<d.X+d.w+6&&d.X<q.X+q.w+6&&q.Y<d.Y+d.h+8&&d.Y<q.Y+q.h+8);if(!c)break;q.Y=c.Y+c.h+9}q.Y=Math.min(q.Y,H-62-q.h);done.push(q);
  q.b.style.transform=`translate(${q.X}px,${q.Y}px)`;const s=q.l.children;s[0].setAttribute('x1',q.x);s[0].setAttribute('y1',q.y);s[0].setAttribute('x2',Math.max(q.X+8,Math.min(q.X+q.w-8,q.x)));s[0].setAttribute('y2',q.Y+q.h/2);s[1].setAttribute('cx',q.x);s[1].setAttribute('cy',q.y)})}

let last=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(!dirty||!cur)return;
 const k=calm?1:1-Math.exp(-dt*7);let d=0;const st=(a,b)=>{const v=b-a;d=Math.max(d,Math.abs(v));return Math.abs(v)<1e-4?b:a+v*k};
 cam.r=st(cam.r/fit,goal.r/fit)*fit;cam.th=st(cam.th,goal.th);cam.ph=st(cam.ph,goal.ph);d=Math.max(d,cam.t.distanceTo(goal.t)/fit);cam.t.lerp(goal.t,k);
 ex=st(ex,exGoal);cur.mv.forEach(o=>{const u=o.userData;u.k=st(u.k,sel&&u.id===sel?1:0);o.position.copy(u.base).addScaledVector(u.out,ex).addScaledVector(u.sel,u.k)});cur.hook.forEach(f=>f(ex));
 C.position.set(cam.t.x+cam.r*Math.sin(cam.ph)*Math.sin(cam.th),cam.t.y+cam.r*Math.cos(cam.ph),cam.t.z+cam.r*Math.sin(cam.ph)*Math.cos(cam.th));C.lookAt(cam.t);C.updateMatrixWorld();
 R.render(S,C);tags();dirty=d>4e-4}
new ResizeObserver(size).observe(view);
// 端末が3Dの記憶を手放したら少し待ち、戻らなければ文字の一覧に切り替えてもらう
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>{if(R.getContext().isContextLost())onLost()},3000)});
// 端末が3Dの記憶を手放して戻したときは、映り込みの下地が失われるので読み直す（場所はURLに残る）
cv.addEventListener('webglcontextrestored',()=>location.reload());
size();requestAnimationFrame(frame);
return {go,select,home:()=>aim()};
}
root.createTeardownScene=createTeardownScene;
}(window));
