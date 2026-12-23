/* 「AI解剖」(teardown.html) の人型ロボットの模型。全身・腕・手・指の駆動部の4段階。
 * 材料と形の道具は teardown-scene.js から受け取る。teardown-scene.js より先に読み込む。 */
window.buildTeardownRobot = K => {
const {T,V,mat,steel,dark,black,copper,gold,white,blueP,redP,ledG,ledB,add,box,cyl,rbox,tube,inst,tex,face,pcb,label,make}=K;
const alu=mat(0xc2c9d4,.85,.32),shell=mat(0xeef1f6,.12,.3),rub=mat(0x1b1f27,.2,.7),skin=mat(0x20242d,.55,.42),gun=mat(0x5a6475,.8,.34),glossy=mat(0x05070c,.5,.06),cyanRing=mat(0x0,0,1,{emissive:0x00d5ff,emissiveIntensity:1.3}),pad=mat(0x1f8fa8,.1,.55);
/* 断面を高さ順に並べてつなぎ、引き締まった体や装甲を作る。
   secs: [高さ, 横の半径, 前後の半径, 中心x, 中心z]。o.a: 覆う角度（度。0=+x、90=正面）を渡すと厚みのある装甲になる。
   o.v: [下端, 上端] の折れ（中央をV字に下げる量）。o.e: 断面の角ばり（2=楕円、大きいほど四角い） */
const loft=(g,secs,m,o={})=>{const e=2/(o.e||2.7),N=o.a?30:44,M=22,D=Math.PI/180,A0=o.a?o.a[0]*D:0,A1=o.a?o.a[1]*D:Math.PI*2,mid=(A0+A1)/2,hw=(A1-A0)/2,v=o.v||[0,0];
 const col=k=>new T.CatmullRomCurve3(secs.map(q=>V(q[k]||0,q[0],0)),false,'catmullrom',.5),cw=col(1),cd=col(2),cx=col(3),cz=col(4);
 const sg=(c,q)=>Math.sign(c)*Math.pow(Math.abs(c),e)*q,P=(i,j,t)=>{const u=j/M,a=A0+(A1-A0)*i/N,w=cw.getPoint(u),d=cd.getPoint(u),f=1-Math.abs(a-mid)/hw,y=w.y+(o.a?(v[0]*(1-u)+v[1]*u)*f:0);return[cx.getPoint(u).x+sg(Math.cos(a),Math.max(.001,w.x-t)),y,cz.getPoint(u).x+sg(Math.sin(a),Math.max(.001,d.x-t))]};
 const pos=[],idx=[],sheet=(U,W,f,flip)=>{const b=pos.length/3;for(let j=0;j<=W;j++)for(let i=0;i<=U;i++)pos.push(...f(i,j));for(let j=0;j<W;j++)for(let i=0;i<U;i++){const p=b+j*(U+1)+i,q=p+1,r=p+U+1,s=r+1;flip?idx.push(p,q,r,q,s,r):idx.push(p,r,q,q,r,s)}};
 const h=o.th||.09;sheet(N,M,(i,j)=>P(i,j,0));
 if(o.a){sheet(N,M,(i,j)=>P(i,j,h),1);sheet(N,1,(i,j)=>P(i,0,j?0:h));sheet(N,1,(i,j)=>P(i,M,j?h:0));sheet(1,M,(i,j)=>P(0,j,i?0:h));sheet(1,M,(i,j)=>P(N,j,i?h:0))}
 else for(const [j,f] of [[0,0],[M,1]]){const c=[cx.getPoint(f).x,secs[f?secs.length-1:0][0],cz.getPoint(f).x];sheet(N,1,(i,k)=>k?P(i,j,0):c,f)}
 const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(pos,3));q.setIndex(idx);q.computeVertexNormals();return add(g,q,m)};
const grow=(secs,k,lo,hi)=>{ // 体の断面から、少し外側の装甲の断面を取り出す
 const at=y=>{let i=0;while(i<secs.length-2&&secs[i+1][0]<y)i++;const a=secs[i],b=secs[i+1],t=Math.min(1,Math.max(0,(y-a[0])/(b[0]-a[0])));return[y,...[1,2,3,4].map(n=>(a[n]||0)*(1-t)+(b[n]||0)*t+(n<3?k:0))]};return[0,.25,.5,.75,1].map(t=>at(lo+(hi-lo)*t))};
const disc=(g,x,y,z,r,w,s=1)=>{cyl(g,r,w,skin,x,y,z,'x',36);const q=x+s*(w/2+.02);cyl(g,r*.8,.08,gun,q,y,z,'x',36);cyl(g,r*.42,.1,black,q+s*.02,y,z,'x',6);const t=add(g,new T.TorusGeometry(r*.62,r*.035,8,40),cyanRing,q+s*.045,y,z);t.rotation.y=Math.PI/2};
const side=(g,w,pts,m,x,y,z)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));s.closePath();const e=new T.ExtrudeGeometry(s,{depth:w-.12,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2});e.translate(0,0,-(w-.12)/2);e.rotateY(-Math.PI/2);return add(g,e,m,x,y,z)};
const stand=(g,r)=>{cyl(g,r,.3,mat(0x10141d,.55,.38),0,-.15,0,null,72).castShadow=false;const t=add(g,new T.TorusGeometry(r*.93,.035,6,96),cyanRing,0,.02,0);t.rotation.x=Math.PI/2;t.castShadow=false};
// なめらかな筒。prof は [半径, 高さの割合] の並び
const lathe=(g,prof,h,m,x,y,z,sz=1)=>{const c=new T.CatmullRomCurve3(prof.map(p=>V(p[0],p[1]*h,0)),false,'catmullrom',.35).getPoints(28).map(p=>new T.Vector2(Math.max(p.x,.0001),p.y));const o=add(g,new T.LatheGeometry(c,36),m,x,y,z);o.scale.z=sz;return o};
const limb=(g,x,yb,yt,rb,rt,m,z=0,b=1.12)=>lathe(g,[[.001,0],[rb*.8,.0],[rb,.08],[(rb+rt)/2*b,.55],[rt,.92],[rt*.8,1],[.001,1]],yt-yb,m,x,yb,z);
const joint=(g,x,y,z,r,w,ax='x')=>{cyl(g,r,w,dark,x,y,z,ax,32);const d=ax==='x'?[1,0,0]:ax==='z'?[0,0,1]:[0,1,0];[-1,1].forEach(s=>{const p=k=>[x+d[0]*s*k,y+d[1]*s*k,z+d[2]*s*k];cyl(g,r*.78,.06,alu,...p(w/2+.02),ax,32);const t=add(g,new T.TorusGeometry(r*.88,r*.05,8,36),cyanRing,...p(w/2+.02));if(ax==='x')t.rotation.y=Math.PI/2;if(ax==='y')t.rotation.x=Math.PI/2;cyl(g,r*.16,.1,black,...p(w/2+.05),ax,6)})};
const ball=(g,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=add(g,new T.SphereGeometry(r,32,24),m,x,y,z);o.scale.set(sx,sy,sz);return o};
/* +x へ伸びる指。bone と pad を別の部品に分けて、同じ姿勢で2回作れる */
const digit=(g,x,y,z,rot,ls,r,curl,o)=>{let c=new T.Group();c.position.set(x,y,z);c.rotation.set(...rot);g.add(c);ls.forEach((l,i)=>{const n=new T.Group();c.add(n);n.rotation.y=-curl*(i?1:.6);const q=r*(1-i*.09);
 if(o.bone){cyl(n,q*.92,q*2.1,dark,0,0,0,'y',20);cyl(n,q*.5,q*2.24,alu,0,0,0,'y',16);rbox(n,l-q*1.4,q*1.3,q*1.25,skin,l/2,0,0,q*.35,q*.1);rbox(n,(l-q*1.5)*.92,q*1.42,q*.5,shell,l/2,0,-q*.62,q*.4,q*.1);if(i===ls.length-1)ball(n,q*.8,rub,l-q*.6,0,0,1.15,.95,.95)}
 if(o.pad){rbox(n,(l-q*1.6)*.8,q*1.2,q*.28,pad,l/2,0,q*.86,q*.3,.03);if(i===ls.length-1)ball(n,q*.7,pad,l-q*.5,0,q*.35,1,1,.8)}
 const e=new T.Group();e.position.x=l;n.add(e);c=e})};
const gearGeo=(n,r,h,t,hole)=>{const s=new T.Shape();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,w=Math.PI*2/n;[[r-t,0],[r-t,.22],[r+t*.7,.36],[r+t*.7,.64],[r-t,.78]].forEach(([q,f],k)=>{const u=a+w*f;(i||k)?s.lineTo(Math.cos(u)*q,Math.sin(u)*q):s.moveTo(Math.cos(u)*q,Math.sin(u)*q)})}s.closePath();if(hole){const p=new T.Path();p.absarc(0,0,hole,0,Math.PI*2,true);s.holes.push(p)}const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:24});e.translate(0,0,-h/2);e.rotateY(Math.PI/2);return e};
const ringGeo=(ro,ri,h,teeth,t)=>{const s=new T.Shape();s.absarc(0,0,ro,0,Math.PI*2,false);const p=new T.Path();if(teeth)for(let i=0;i<teeth;i++){const a=-i/teeth*Math.PI*2,w=-Math.PI*2/teeth;[[ri+t,0],[ri+t,.22],[ri-t*.7,.36],[ri-t*.7,.64],[ri+t,.78]].forEach(([q,f],k)=>{const u=a+w*f;(i||k)?p.lineTo(Math.cos(u)*q,Math.sin(u)*q):p.moveTo(Math.cos(u)*q,Math.sin(u)*q)})}else p.absarc(0,0,ri,0,Math.PI*2,true);s.holes.push(p);const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:48});e.translate(0,0,-h/2);e.rotateY(Math.PI/2);return e};
const half=(g,r0,r1,l,m,x,y,z,a)=>{const q=new T.CylinderGeometry(r1,r0,l,40,1,true,a,Math.PI);const o=add(g,q,m,x,y,z);o.rotation.z=-Math.PI/2;return o};

return [
/* 1 全身（単位10cm） */
()=>make((L,g)=>{
 stand(g,8.2);const U=1.6;
 const leg=L.mv_('leg',[0,0,0],[0,0,.8],[1.75,3.4,.6]);
 [-1,1].forEach(s=>{const f=s>0?.45:-.35, // 片足を前に出して立つ
  th=[[5.1,.4,.44,s*1.2,f*.55],[6.3,.5,.58,s*1.14,f*.35+.05],[7.8,.64,.76,s*1.02,f*.12+.05],[8.9,.66,.74,s*.95,0],[9.5,.42,.5,s*.9,0]],
  sh=[[1.1,.22,.26,s*1.42,f-.05],[2,.27,.34,s*1.38,f*.95-.1],[3.3,.42,.54,s*1.32,f*.8-.16],[4.3,.44,.5,s*1.26,f*.65-.06],[4.95,.34,.38,s*1.21,f*.56]];
  loft(leg,th,skin);loft(leg,sh,skin);
  loft(leg,grow(th,.11,5.95,9.05),shell,{a:[28,152],v:[-.45,.3]});loft(leg,grow(th,.1,6.5,9),gun,{a:s>0?[-52,20]:[160,232],v:[.35,-.3]});loft(leg,grow(th,.09,6.3,8.6),shell,{a:[222,318],v:[.3,.25]});
  loft(leg,grow(sh,.12,1.55,4.35),shell,{a:[22,158],v:[-.25,.5]});loft(leg,grow(sh,.1,2.5,4.45),shell,{a:[212,328],v:[-.6,.1]});
  loft(leg,[[4.45,.3,.36,s*1.24,f*.62+.2],[4.95,.42,.44,s*1.22,f*.58+.26],[5.5,.36,.36,s*1.18,f*.5+.22]],gun,{a:[25,155],v:[-.35,.3],th:.12});
  disc(leg,s*1.2+s*.38,4.98,f*.56,.4,.16,s);disc(leg,s*.95+s*.66,9.05,0,.52,.2,s);disc(leg,s*1.42+s*.2,1.15,f-.05,.26,.1,s);
  loft(leg,[[2.1,.05,.02,s*1.38,f*.95+.36],[3.4,.05,.02,s*1.31,f*.8+.505]],cyanRing);
  side(leg,.74,[[-.62,.16],[1.45,.16],[1.5,.3],[.95,.52],[.35,1.02],[-.28,1.08],[-.62,.6]],skin,s*1.44,0,f);side(leg,.84,[[-.72,0],[1.62,0],[1.66,.14],[-.72,.2]],rub,s*1.44,0,f);side(leg,.8,[[.5,.62],[1.05,.34],[1.56,.24],[1.5,.42],[1,.6],[.45,.98]],shell,s*1.44,0,f);side(leg,.8,[[-.76,.26],[-.4,.26],[-.34,.8],[-.62,.72]],gun,s*1.44,0,f)});
 const fr=L.mv_(null,[0,U,0]);
 loft(fr,[[8.75,.42,.5],[9.3,1,.68],[9.95,1.02,.66],[10.35,.72,.5]],skin);loft(fr,[[9,.62,.72],[9.5,1.08,.78],[10.15,1.1,.76]],shell,{a:[30,85],v:[-.35,.1]});loft(fr,[[9,.62,.72],[9.5,1.08,.78],[10.15,1.1,.76]],shell,{a:[95,150],v:[-.35,.1]});loft(fr,[[9.1,.75,.72],[10.1,1.08,.76]],gun,{a:[205,335],v:[-.3,0]});
 [[10.35,.74,.52],[10.8,.76,.54],[11.25,.84,.58]].forEach(([y,w,d])=>{loft(fr,[[y,w*.93,d*.93],[y+.2,w,d],[y+.38,w*.95,d*.95]],gun);loft(fr,[[y+.3,w*.82,d*.8],[y+.5,w*.84,d*.82]],black)});
 loft(fr,[[11.65,.85,.5],[12.6,1.1,.5],[13.8,1.35,.5],[14.5,1.2,.45],[14.8,.6,.38]],skin,{e:3.2});[12.1,12.8,13.5].forEach((y,i)=>[-1,1].forEach(k=>tube(fr,[[0,y,-.42],[k*(1+i*.12),y+.1,-.25],[k*(1.08+i*.12),y+.05,.12],[k*(.8+i*.1),y-.05,.42]],.06,alu,24)));
 [-1,1].forEach(k=>{cyl(fr,.34,1,gun,k*1.5,14.05,0,'x',28);loft(fr,[[14.35,.6,.5,k*.85,-.02],[14.85,.34,.36,k*.6,-.02]],shell,{e:3})});
 cyl(fr,.32,.95,skin,0,15.2,-.05);[-.24,.24].forEach(x=>tube(fr,[[x*1.5,14.75,.3],[x,15.5,.2]],.05,alu,4));
 const ch=[[11.75,.92,.72],[12.5,1.22,.92,0,.04],[13.4,1.6,1.08,0,.08],[14.1,1.66,1.02,0,.06],[14.65,1.25,.78]];
 const cv=L.mv_(null,[-.6,U-.6,6]);
 loft(cv,ch,shell,{a:[14,84],v:[-.5,.25],e:3,th:.13});loft(cv,ch,shell,{a:[96,166],v:[-.5,.25],e:3,th:.13});loft(cv,grow(ch,-.05,11.9,14.5),glossy,{a:[80,100],e:3});loft(cv,grow(ch,.015,12.5,14.1),cyanRing,{a:[88.6,91.4],e:3,th:.05});
 loft(cv,grow(ch,.07,12.9,13.9),gun,{a:[24,58],v:[-.22,.22],e:3,th:.1});loft(cv,grow(ch,.07,12.9,13.9),gun,{a:[122,156],v:[-.22,.22],e:3,th:.1});
 const br=L.mv_('brain',[0,U,1.9],[0,0,1],[.75,13.2,.9]);rbox(br,1.9,1.95,.16,mat(0x0f2a3a,.2,.5),0,13.1,.58,.12,.03);face(br,1.8,1.85,pcb('#0e2433','#2aa7c9'),0,13.1,.672,0);
 rbox(br,.98,.2,.98,gun,0,13.25,.76,.08,.03).rotation.x=Math.PI/2;for(let i=0;i<9;i++)box(br,.045,.86,.24,alu,-.4+i*.1,13.25,.94);[[-.72,13.75],[-.72,13.3],[-.72,12.85],[.72,13.75],[.72,13.3],[.72,12.85]].forEach(([x,y])=>box(br,.24,.3,.1,black,x,y,.71));box(br,1.2,.16,.14,black,0,12.42,.7);[-.3,0,.3].forEach(x=>box(br,.07,.07,.05,ledB,x,13.92,.69));
 const bt=L.mv_('batt',[0,U+1.5,-3.6],[0,0,-.8],[-.5,13.6,-1.05]),bk=[[11.7,.8,.5,0,-.5],[12.7,1.12,.62,0,-.52],[13.9,1.4,.62,0,-.5],[14.6,1.05,.46,0,-.46]];
 loft(bt,bk,skin,{e:4});loft(bt,grow(bk,.08,12,14.4),shell,{a:[200,262],v:[-.35,.2],e:4});loft(bt,grow(bk,.08,12,14.4),shell,{a:[278,340],v:[-.35,.2],e:4});for(let i=0;i<6;i++)box(bt,.26,.12,.1,i<4?cyanRing:gun,0,12.4+i*.28,-1.14);
 const eye=L.mv_('eye',[0,U+1.9,0],[0,.8,0],[.42,16.75,.86]),hd=[[15.55,.36,.42,0,.1],[15.95,.54,.7,0,.1],[16.6,.66,.86,0,.02],[17.2,.64,.84,0,-.04],[17.62,.44,.6,0,-.08],[17.8,.16,.22,0,-.1]];
 loft(eye,hd,skin,{e:2.5});loft(eye,grow(hd,.13,16.15,17.66),shell,{a:[158,382],v:[-.35,0],e:2.5});loft(eye,grow(hd,.14,17.2,17.66),shell,{a:[18,162],v:[-.16,0],e:2.5});
 loft(eye,grow(hd,.045,15.98,17.12),glossy,{a:[24,156],v:[-.12,-.16],e:2.5,th:.06});loft(eye,grow(hd,.065,16.68,16.76),cyanRing,{a:[36,144],e:2.5,th:.04});loft(eye,grow(hd,.09,15.56,15.98),gun,{a:[38,142],v:[-.1,-.12],e:2.5});
 [-.26,.26].forEach(x=>{cyl(eye,.075,.08,black,x,16.72,.92,'z');cyl(eye,.04,.1,white,x,16.72,.93,'z')});
 [-1,1].forEach(k=>{disc(eye,k*.69,16.55,-.05,.26,.1,k);side(eye,.12,[[-.1,0],[.12,.05],[-.42,.95],[-.52,.9]],shell,k*.76,16.6,-.12)});
 [-1,1].forEach(k=>{const a=L.mv_('arm',[k*2.3,U,0],[k*.7,0,0],k>0?[3,12.6,.35]:null),p=new T.Group();p.position.set(k*2.05,14.05,0);p.rotation.set(k>0?-.1:.12,0,k*.1);a.add(p);
  const ua=[[-2.5,.29,.31],[-1.7,.36,.4],[-.8,.42,.46],[.1,.36,.4]];loft(p,ua,skin);cyl(p,.4,.7,skin,-k*.1,0,0,'x',32);
  const out=k>0?[-88,88]:[92,268],o2=k>0?[-70,100]:[80,250];
  loft(p,[[-.72,.62,.64,k*.05],[-.1,.74,.78,k*.03],[.42,.62,.66,-k*.04],[.72,.28,.32,-k*.1]],shell,{a:out,v:[-.4,0],th:.1});loft(p,[[-1.05,.56,.58,k*.04],[-.55,.66,.7,k*.04]],gun,{a:out,v:[-.4,-.4]});loft(p,grow(ua,.1,-2.2,-1.15),shell,{a:o2,v:[-.2,-.3]});
  disc(p,k*.32,-2.6,0,.34,.14,k);cyl(p,.3,.62,skin,0,-2.6,0,'x',28);
  const q=new T.Group();q.position.set(0,-2.6,0);q.rotation.set(k>0?-.62:-.22,0,-k*.06);p.add(q);
  const fa=[[-2.75,.2,.24],[-2,.28,.33],[-1.1,.38,.44],[-.35,.33,.36],[.05,.24,.26]];loft(q,fa,skin);loft(q,grow(fa,.1,-2.5,-.35),shell,{a:k>0?[-75,62]:[118,255],v:[-.2,.4]});loft(q,grow(fa,.09,-2.3,-.5),gun,{a:k>0?[108,205]:[-25,72],v:[.2,.3]});loft(q,[[-2.1,.02,.05,k*.415,0],[-.9,.02,.05,k*.505,0]],cyanRing);
  cyl(q,.2,.24,gun,0,-2.88,0);rbox(q,.3,.72,.62,skin,0,-3.32,0,.12,.05);rbox(q,.12,.6,.56,shell,k*.17,-3.3,0,.08,.03);
  [-.23,-.08,.08,.23].forEach((z,i)=>digit(q,0,-3.68,z,[0,-Math.PI/2*k,-Math.PI/2],[.32,.24,.2].map(l=>l*[.88,1,.98,.84][i]),.075,.28+i*.05,{bone:1}));digit(q,-k*.05,-3.15,.34,[0,-Math.PI/2*k,-Math.PI/2+.5*k],[.3,.24],.085,.2,{bone:1})});
},{r:37,th:.62,ph:1.36,t:[0,10,0],ex:.62,tall:1.2}),

/* 2 腕（単位5cm。+x が手先） */
()=>make((L,g)=>{
 stand(g,13);const Y=5;
 [[-9,2.6],[1.2,2]].forEach(([x,w])=>{cyl(g,.18,Y-1.2,steel,x+1.6,(Y-1.2)/2,0);box(g,.5,.18,w,dark,x+1.6,Y-1.15,0);cyl(g,.9,.2,dark,x+1.6,.1,0)});
 const bone=L.mv_('bone',[0,0,0],[0,.7,0],[-5,Y+.55,.5]);
 [[-7.4,-2.3,1],[.3,5,.78]].forEach(([a,b,s])=>{[[.55,.5],[.55,-.5],[-.55,.5],[-.55,-.5]].forEach(([y,z])=>cyl(bone,.13*s,b-a,alu,(a+b)/2,Y+y*s,z*s,'x',14));for(let x=a+.2;x<b;x+=1.15)rbox(bone,.14,1.5*s,1.4*s,alu,x,Y,0,.05,.02);for(let x=a+.2,k=0;x<b-1.2;x+=1.15,k++)tube(bone,[[x,Y+(k%2?.55:-.55)*s,.5*s],[x+1.15,Y+(k%2?-.55:.55)*s,.5*s]],.055,alu,4)});
 const jt=L.mv_('joint',[0,0,3.4],[0,0,.9],[-.9,Y+.2,1.9]);
 joint(jt,-8.8,Y,0,1.75,2.7,'z');joint(jt,-1,Y,0,1.32,2.3,'z');joint(jt,5.9,Y,0,.82,1.5,'z');
 for(const [x,r,w] of [[-8.8,1.75,2.7],[-1,1.32,2.3],[5.9,.82,1.5]]){for(let i=0;i<10;i++){const a=i/10*Math.PI*2;cyl(jt,r*.055,.1,black,x+Math.cos(a)*r*.62,Y+Math.sin(a)*r*.62,w/2+.06,'z',6)}[-1,1].forEach(k=>cyl(jt,r*1.04,w*.16,gun,x,Y,k*w*.3,'z',48))}
 const up=L.mv_('cover',[0,3.4,0],[0,.8,0],[-5,Y+1.7,.4]),dn=L.mv_('cover',[0,-1.5,3],[0,0,.8]);
 // 体の軸を+xに寝かせてから、同じ装甲の道具で上下の殻を作る
 const lie=p=>{const q=new T.Group();q.position.set(0,Y,0);q.rotation.z=-Math.PI/2;p.add(q);return q},A=[[-7.3,1.35,1.35],[-6,1.55,1.5],[-4,1.42,1.4],[-2.5,1.15,1.2]],F=[[.4,1.15,1.2],[1.6,1.36,1.32],[3.4,1.1,1.08],[4.9,.82,.86]],a=lie(up),b=lie(dn);
 for(const q of [A,F]){const lo=q[0][0],hi=q[3][0],n=hi-lo;loft(a,grow(q,0,lo,hi),shell,{a:[98,262],v:[.5,-.5],e:3.2,th:.12});loft(a,grow(q,.09,lo+n*.3,hi-n*.22),gun,{a:[140,220],v:[.4,-.4],e:3.2});loft(a,grow(q,.13,lo+n*.38,hi-n*.3),cyanRing,{a:[178.4,181.6],e:3.2,th:.05});loft(b,grow(q,0,lo,hi),shell,{a:[-82,82],v:[.5,-.5],e:3.2,th:.12})}
 const wr=L.mv_('wire',[0,1.7,-1.2],[0,.6,0],[2.3,Y+.95,-.2]);
 [[blueP,-.22],[mat(0xe0a53a,.1,.5),0],[redP,.22]].forEach(([c,z],i)=>tube(wr,[[-8.8,Y+1.5,z],[-7,Y+.9,z],[-3,Y+.85,z],[-1.8,Y+1.35,z],[-.2,Y+1.4,z],[1,Y+.78,z],[4.6,Y+.72,z],[6.6,Y+.55,z]],.1,c,90));[-6,-3.8,2,4].forEach(x=>box(wr,.18,.3,.85,black,x,Y+.86,0));
 const h=L.mv_('hand',[2.4,0,0],[.7,0,0],[8.6,Y+.6,.6]);cyl(h,.5,.7,dark,6.75,Y,0,'x');rbox(h,2,.56,2,skin,8,Y,0,.35,.08);rbox(h,1.7,.2,1.8,shell,7.95,Y+.33,0,.4,.07);rbox(h,1.4,.16,1.5,rub,8.05,Y-.36,0,.2,.04);
 [-.78,-.26,.26,.78].forEach((z,i)=>digit(h,9.05,Y,z,[Math.PI/2,0,0],[1.05,.75,.6].map(q=>q*[.86,1,1.04,.95][i]),.21,.24,{bone:1,pad:1}));digit(h,7.5,Y-.1,1.05,[Math.PI/2,0,.75],[.9,.7,.55],.23,.18,{bone:1,pad:1});
},{r:37,th:.3,ph:1.1,t:[.9,5.8,0],ex:.75}),

/* 3 手（単位1cm。+y が指先、+z が手のひら側） */
()=>make((L,g)=>{
 stand(g,11);const Y=14,R=Math.PI/2,fx=[-3.3,-1.1,1.1,3.3],LL=[.88,1,1.03,.84];
 rbox(g,8.8,.7,8.4,mat(0x39404d,.6,.45),0,Y,-.55,1.2,.12).rotation.x=R;for(let i=0;i<4;i++)box(g,.5,7.4,.2,alu,fx[i],Y,-.12);
 [-3,0,3].forEach(y=>box(g,7.6,.3,.22,alu,0,Y+y,-.1));cyl(g,2.5,1,dark,0,Y-4.9,-.2,null,40);
 {const t=add(g,new T.TorusGeometry(2.52,.07,8,48),cyanRing,0,Y-4.9,-.2);t.rotation.x=R}
 [[-2.7,1],[2.7,1],[-2.7,-1],[2.7,-1]].forEach(([x,z])=>cyl(g,.2,8.8,alu,x*.8,Y-9.5,z*1.6-.2));rbox(g,6.2,.4,5,dark,0,.35,-.2,1,.08);
 const pose={rot:[0,0,R],ls:[3.5,2.3,1.9],curl:.16};
 const thumb=[-4.3,Y-1.6,.3,[0,.35,R+.72],[3,2.2,1.8],.8,.18];
 const fg=L.mv_('finger',[0,1.4,0],[0,.8,0],[3.9,Y+9,.4]);
 const tc=L.mv_('touch',[0,1.4,3.2],[0,0,1],[-1.1,Y+11,1.6]);
 fx.forEach((x,i)=>{for(const [p,o] of [[fg,{bone:1}],[tc,{pad:1}]])digit(p,x,Y+5,0,pose.rot,pose.ls.map(l=>l*LL[i]),.74,pose.curl,o)});
 digit(fg,...thumb,{bone:1});digit(tc,...thumb,{pad:1});
 [[-2.3,2.6],[0,2.6],[2.3,2.6],[-2,-1.8],[1.4,-1.8]].forEach(([x,y],i)=>rbox(tc,i<3?2:3,.3,i<3?1.8:3.2,pad,x,Y+y,.75,.4,.06).rotation.x=R);
 const pl=L.mv_(null,[0,0,5.6]);{const c=rbox(pl,8.6,.35,8.2,mat(0xe9edf3,.08,.38,{transparent:true,opacity:.22,depthWrite:false}),0,Y,.45,1.2,.1);c.rotation.x=R;c.castShadow=false}
 const td=L.mv_('tendon',[0,0,1.2],[0,0,.8],[1.75,Y-2.6,.4]);
 fx.concat(-4.2).forEach((x,i)=>{const bx=(i-2)*1.05,e=i<4?[x,Y+4.9,.55]:[x,Y-1.4,.75];[-.18,.18].forEach(d=>tube(td,[[bx+d,Y-8,.5],[bx+d,Y-5.4,.5],[(bx+x)/2+d,Y-2.6,.4],[i<4?x+d:x*.8+d,i<4?Y+1.5:Y-2,.4],[e[0]+d,e[1],e[2]]],.075,gold,50));if(i<4){cyl(td,.34,.7,steel,x,Y+3.4,.4,'x',20)}});
 const dr=L.mv_('drive',[0,-1.6,3.2],[0,0,1],[2.6,Y-10,1.4]);
 for(let i=0;i<5;i++){const x=(i-2)*1.12,z=i%2?-.7:.75;cyl(dr,.5,3.6,mat(0x3a4150,.75,.35),x,Y-10.4,z);cyl(dr,.52,.5,copper,x,Y-9.6,z);cyl(dr,.44,.9,alu,x,Y-8.2,z);cyl(dr,.13,1,steel,x,Y-7.5,z);cyl(dr,.4,.35,mat(0x1d5a35,.1,.5),x,Y-12.35,z);box(dr,.12,.12,.06,ledG,x,Y-12.3,z+.42)}
},{r:58,th:-.5,ph:1.2,t:[0,14.6,0],ex:.72,tall:1.12}),

/* 4 駆動部（単位2mm。左から組み立て順） */
()=>make((L,g)=>{
 stand(g,13);const Y=6;[-9,9].forEach(x=>{cyl(g,.15,2,steel,x,1,0)});box(g,18.4,.25,.7,dark,0,2,0);
 const hs=L.mv_(null,[0,-3,-3.4]);{const m=mat(0x7d8798,.85,.35);m.side=T.DoubleSide;const o=add(hs,new T.CylinderGeometry(3.25,3.25,9.6,56,1,true,Math.PI*.0,Math.PI),m,.6,Y,0);o.rotation.set(0,0,-Math.PI/2);o.rotateY(Math.PI/2);[-4.2,5.4].forEach(x=>{const t=add(hs,new T.TorusGeometry(3.25,.1,8,40,Math.PI),alu,x,Y,0);t.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ')})}
 const en=L.mv_('encoder',[-5.4,0,0],[0,1,0],[-4,Y+1.9,.3]);
 {const dt=tex(1024,1024,(c,w)=>{const q=w/2;c.fillStyle='#d9e2ee';c.fillRect(0,0,w,w);c.translate(q,q);for(const [n,a,b,col] of [[96,.78,.95,'#10131c'],[24,.56,.72,'#10131c'],[1,.44,.5,'#00a9cc']])for(let i=0;i<n;i++){const u=i/n*Math.PI*2;c.beginPath();c.arc(0,0,q*b,u,u+Math.PI/n);c.arc(0,0,q*a,u+Math.PI/n,u,true);c.closePath();c.fillStyle=col;c.fill()}});
  const fm=mat(0xffffff,.4,.35,{map:dt});const d=add(en,new T.CylinderGeometry(2,2,.12,64),[alu,fm,fm],-3.9,Y,0);d.rotation.z=Math.PI/2;cyl(en,.5,.4,steel,-3.9,Y,0,'x');
  const b=add(en,ringGeo(2.35,.75,.14),mat(0x17512f,.1,.5),-4.8,Y,0);box(en,.3,.9,.9,black,-4.6,Y+1.5,0);cyl(en,.12,.1,ledG,-4.42,Y+1.5,0,'x');[[-.8,-1.3],[.2,-1.7],[1.1,-1.2]].forEach(([z,y])=>box(en,.22,.35,.5,black,-4.65,Y+y,z))}
 const ro=L.mv_('rotor',[-1.9,0,0],[0,1,0],[-2.3,Y+1.2,.4]);cyl(ro,.36,6.2,steel,-.9,Y,0,'x');cyl(ro,1.05,2.7,dark,-1,Y,0,'x',40);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2,s=new T.Shape(),w=.33;s.absarc(0,0,1.42,-w,w,false);s.absarc(0,0,1.05,w,-w,true);const q=new T.ExtrudeGeometry(s,{depth:2.6,bevelEnabled:false,curveSegments:8});q.translate(0,0,-1.3);q.rotateY(Math.PI/2);const o=add(ro,q,i%2?mat(0xc4483e,.55,.35):mat(0x3f74d1,.55,.35),-1,Y,0);o.rotation.x=a}
 const st=L.mv_('stator',[1.5,0,0],[0,1,0],[-1,Y+2.95,.4]);add(st,ringGeo(3,2.55,2.6),mat(0x59616f,.8,.4),-1,Y,0);
 for(let i=0;i<9;i++){const p=new T.Group();p.position.set(-1,Y,0);p.rotation.x=i/9*Math.PI*2;st.add(p);box(p,2.5,1,.42,mat(0x6b7484,.8,.4),0,2.1,0);box(p,2.5,.14,.95,mat(0x6b7484,.8,.4),0,1.6,0);for(let k=0;k<5;k++)rbox(p,3.05-k*.02,.13,.98-(4-k)*.05,copper,0,1.79+k*.155,0,.2,.05)}
 [redP,blueP,mat(0xe0a53a,.1,.5)].forEach((m,i)=>tube(st,[[.2,Y+2.6,-.3+i*.3],[1,Y+3.1,-.3+i*.3],[1.6,Y+3.9,-.5+i*.4],[1.5,Y+4.8,-.6+i*.5]],.09,m));
 const ge=L.mv_('gear',[4.4,0,0],[0,1,0],[2.7,Y+2.9,.3]);add(ge,ringGeo(3,2.3,1.5,42,.12),mat(0x8792a3,.85,.35),2.7,Y,0);add(ge,gearGeo(14,.78,1.4,.12,.3),gold,2.7,Y,0);
 for(let i=0;i<3;i++){const a=i/3*Math.PI*2+Math.PI/2,o=add(ge,gearGeo(14,.76,1.3,.12,.24),alu,2.7,Y+Math.sin(a)*1.54,Math.cos(a)*1.54);o.rotation.x=.12;cyl(ge,.22,1.7,steel,2.7,Y+Math.sin(a)*1.54,Math.cos(a)*1.54,'x')}add(ge,ringGeo(2.05,.45,.18),mat(0x4a5262,.8,.4),3.6,Y,0);
 const sc=L.mv_('screw',[7.2,0,0],[0,1,0],[5.6,Y+1.2,.3]);cyl(sc,.42,6,steel,6.4,Y,0,'x');{const p=[];for(let i=0;i<=260;i++){const a=i/260*Math.PI*2*13;p.push(V(3.9+i/260*5,Math.sin(a)*.44+Y,Math.cos(a)*.44))}add(sc,new T.TubeGeometry(new T.CatmullRomCurve3(p),700,.075,6),alu)}
 cyl(sc,1.1,1.8,mat(0xa9b2c0,.9,.28),5.6,Y,0,'x',40);cyl(sc,1.5,.35,mat(0xa9b2c0,.9,.28),4.8,Y,0,'x',40);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cyl(sc,.13,.38,black,4.8,Y+Math.sin(a)*1.29,Math.cos(a)*1.29,'x',6)}for(let i=0;i<9;i++){const a=i/9*Math.PI*2;ball(sc,.13,gold,6.55,Y+Math.sin(a)*.66,Math.cos(a)*.66)}
 [-.3,.3].forEach(z=>tube(sc,[[5.9,Y+1,z],[7.6,Y+1.15,z],[9.6,Y+1.15,z]],.08,gold));
},{r:44,th:-.42,ph:1.12,t:[1.2,5.8,0],ex:.85})
];};
