/* 人型ロボットの模型（モック用。承認後に history/ へ移す）。道具は teardown-scene.js から受け取る */
window.ROBOT_BUILD = K => {
const {T,V,mat,steel,dark,black,copper,gold,white,blueP,redP,ledG,ledB,add,box,cyl,rbox,tube,inst,tex,face,pcb,label,make}=K;
const alu=mat(0xc2c9d4,.85,.32),shell=mat(0xe9edf3,.08,.38),rub=mat(0x2b303b,.1,.85),cyanRing=mat(0x0,0,1,{emissive:0x00d5ff,emissiveIntensity:1.3}),pad=mat(0x39c6d8,.05,.6);
const stand=(g,r)=>{cyl(g,r,.3,mat(0x2a3040,.2,.6),0,-.15,0,null,72).castShadow=false;const t=add(g,new T.TorusGeometry(r*.93,.035,6,96),cyanRing,0,.02,0);t.rotation.x=Math.PI/2;t.castShadow=false};
// なめらかな筒。prof は [半径, 高さの割合] の並び
const lathe=(g,prof,h,m,x,y,z,sz=1)=>{const c=new T.CatmullRomCurve3(prof.map(p=>V(p[0],p[1]*h,0)),false,'catmullrom',.35).getPoints(28).map(p=>new T.Vector2(Math.max(p.x,.0001),p.y));const o=add(g,new T.LatheGeometry(c,36),m,x,y,z);o.scale.z=sz;return o};
const limb=(g,x,yb,yt,rb,rt,m,z=0,b=1.12)=>lathe(g,[[.001,0],[rb*.8,.0],[rb,.08],[(rb+rt)/2*b,.55],[rt,.92],[rt*.8,1],[.001,1]],yt-yb,m,x,yb,z);
const joint=(g,x,y,z,r,w,ax='x')=>{cyl(g,r,w,dark,x,y,z,ax,32);const d=ax==='x'?[1,0,0]:ax==='z'?[0,0,1]:[0,1,0];[-1,1].forEach(s=>{const p=k=>[x+d[0]*s*k,y+d[1]*s*k,z+d[2]*s*k];cyl(g,r*.78,.06,alu,...p(w/2+.02),ax,32);const t=add(g,new T.TorusGeometry(r*.88,r*.05,8,36),cyanRing,...p(w/2+.02));if(ax==='x')t.rotation.y=Math.PI/2;if(ax==='y')t.rotation.x=Math.PI/2;cyl(g,r*.16,.1,black,...p(w/2+.05),ax,6)})};
const ball=(g,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=add(g,new T.SphereGeometry(r,32,24),m,x,y,z);o.scale.set(sx,sy,sz);return o};
/* +x へ伸びる指。bone と pad を別の部品に分けて、同じ姿勢で2回作れる */
const digit=(g,x,y,z,rot,ls,r,curl,o)=>{let c=new T.Group();c.position.set(x,y,z);c.rotation.set(...rot);g.add(c);ls.forEach((l,i)=>{const n=new T.Group();c.add(n);n.rotation.y=-curl*(i?1:.6);const q=r*(1-i*.09);
 if(o.bone){cyl(n,q*.92,q*2.1,dark,0,0,0,'y',20);cyl(n,q*.5,q*2.24,alu,0,0,0,'y',16);const b=rbox(n,l-q*1.5,q*1.55,q*1.5,o.m||shell,l/2,0,0,q*.4,q*.12);b.castShadow=true;if(i===ls.length-1)ball(n,q*.8,rub,l-q*.6,0,0,1.15,.95,.95)}
 if(o.pad){rbox(n,(l-q*1.6)*.8,q*1.2,q*.28,pad,l/2,0,q*.86,q*.3,.03);if(i===ls.length-1)ball(n,q*.7,pad,l-q*.5,0,q*.35,1,1,.8)}
 const e=new T.Group();e.position.x=l;n.add(e);c=e})};
const gearGeo=(n,r,h,t,hole)=>{const s=new T.Shape();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,w=Math.PI*2/n;[[r-t,0],[r-t,.22],[r+t*.7,.36],[r+t*.7,.64],[r-t,.78]].forEach(([q,f],k)=>{const u=a+w*f;(i||k)?s.lineTo(Math.cos(u)*q,Math.sin(u)*q):s.moveTo(Math.cos(u)*q,Math.sin(u)*q)})}s.closePath();if(hole){const p=new T.Path();p.absarc(0,0,hole,0,Math.PI*2,true);s.holes.push(p)}const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:24});e.translate(0,0,-h/2);e.rotateY(Math.PI/2);return e};
const ringGeo=(ro,ri,h,teeth,t)=>{const s=new T.Shape();s.absarc(0,0,ro,0,Math.PI*2,false);const p=new T.Path();if(teeth)for(let i=0;i<teeth;i++){const a=-i/teeth*Math.PI*2,w=-Math.PI*2/teeth;[[ri+t,0],[ri+t,.22],[ri-t*.7,.36],[ri-t*.7,.64],[ri+t,.78]].forEach(([q,f],k)=>{const u=a+w*f;(i||k)?p.lineTo(Math.cos(u)*q,Math.sin(u)*q):p.moveTo(Math.cos(u)*q,Math.sin(u)*q)})}else p.absarc(0,0,ri,0,Math.PI*2,true);s.holes.push(p);const e=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:48});e.translate(0,0,-h/2);e.rotateY(Math.PI/2);return e};
const half=(g,r0,r1,l,m,x,y,z,a)=>{const q=new T.CylinderGeometry(r1,r0,l,40,1,true,a,Math.PI);const o=add(g,q,m,x,y,z);o.rotation.z=-Math.PI/2;return o};

return [
/* 1 全身（単位10cm） */
()=>make((L,g)=>{
 stand(g,8.5);
 const U=1.7,leg=L.mv_('leg',[0,0,0],[0,0,.8],[1.5,3.6,.9]);
 [-1,1].forEach(s=>{const x=s*1.05;
  joint(leg,x,8.35,0,.72,1.3);limb(leg,x,5.15,8.1,.62,.86,shell);joint(leg,x,4.85,0,.58,1.16);rbox(leg,.7,.9,.3,shell,x,4.9,.62,.2,.06);
  limb(leg,x,1.15,4.6,.42,.62,shell,-.05,1.2);joint(leg,x,.95,-.05,.38,.8);rbox(leg,1.02,.4,2.5,shell,x,.42,.35,.35,.08);rbox(leg,1.08,.2,2.6,rub,x,.13,.35,.36,.05);rbox(leg,.9,.22,.7,dark,x,.5,1.15,.2,.05)});
 const fr=L.mv_(null,[0,U,0]);
 rbox(fr,2.5,1,1.5,dark,0,9.2,0,.4,.1);cyl(fr,.6,.9,alu,0,9.95,0);
 rbox(fr,3.2,.25,1.7,alu,0,10.5,0,.3,.06);rbox(fr,3.9,.25,1.7,alu,0,13.7,0,.3,.06);[[-1.4,.6],[1.4,.6],[-1.4,-.6],[1.4,-.6]].forEach(([x,z])=>cyl(fr,.13,3.2,alu,x,12.1,z));
 [11.3,12.9].forEach(y=>box(fr,3,.12,.12,dark,0,y,-.6));
 cyl(fr,.42,.8,dark,0,14.15,0);[0,.2,.4].forEach(d=>{const t=add(fr,new T.TorusGeometry(.43,.04,6,28),alu,0,13.98+d,0);t.rotation.x=Math.PI/2});
 const cv=L.mv_(null,[-.6,U-.6,6.2]);{const p=[[1.55,0],[1.75,.12],[2.05,.45],[2.2,.75],[2.05,.92],[1.5,1]],c=new T.CatmullRomCurve3(p.map(q=>V(q[0],q[1]*3.7,0)),false,'catmullrom',.4).getPoints(30).map(q=>new T.Vector2(q.x,q.y));const m=shell.clone();m.side=T.DoubleSide;const o=add(cv,new T.LatheGeometry(c,40,-Math.PI/2,Math.PI),m,0,10.3,.1);o.scale.z=.72;
  const r=add(cv,new T.TorusGeometry(.36,.05,8,40),cyanRing,0,12.7,1.62);r.rotation.x=-.08}
 const br=L.mv_('brain',[0,U,1.7],[0,0,1],[.9,12.5,.8]);rbox(br,2.3,2,.22,mat(0x12321f,.1,.6),0,12.1,.35,.1,.03);const pf=face(br,2.2,1.9,pcb('#12321f','#2f8a55'),0,12.1,.475,0);pf.rotation.x=0;
 rbox(br,1.05,.24,1.05,dark,0,12.25,.6,.08,.03).rotation.x=Math.PI/2;for(let i=0;i<8;i++)box(br,.05,.95,.3,alu,-.42+i*.12,12.25,.85);[[-.85,12.7],[-.85,12.25],[-.85,11.8],[.85,12.7],[.85,12.25],[.85,11.8]].forEach(([x,y])=>box(br,.32,.32,.1,black,x,y,.52));box(br,1.4,.2,.16,black,0,11.35,.52);[-.4,0,.4].forEach(x=>box(br,.08,.08,.06,ledG,x,12.95,.5));
 const bt=L.mv_('batt',[0,U+1.7,-3.6],[0,0,-.8],[-.9,12.6,-1.3]);rbox(bt,2.6,2.9,.95,mat(0x343b49,.3,.5),0,12.1,-1.05,.2,.06);for(let i=0;i<4;i++)for(let k=0;k<5;k++)cyl(bt,.2,.1,i%2?copper:steel,-.8+k*.4,11.2+i*.6,-1.56,'z',16);box(bt,1,.14,.1,ledG,0,13.35,-1.55);tube(bt,[[-.7,13.6,-1],[-.7,14.1,-1.1],[.7,14.1,-1.1],[.7,13.6,-1]],.09,black);
 const eye=L.mv_('eye',[0,U+2,0],[0,.8,0],[.55,15.65,.9]);ball(eye,1,shell,0,15.5,0,.92,1.13,1);{const v=add(eye,new T.SphereGeometry(1.03,36,24,Math.PI*.12,Math.PI*.76,Math.PI*.3,Math.PI*.36),mat(0x090b11,.4,.12),0,15.5,.0);v.scale.set(.92,1.13,1)}
 [-.34,.34].forEach(x=>{cyl(eye,.15,.12,dark,x,15.65,.98,'z');cyl(eye,.1,.14,ledB,x,15.65,1,'z')});cyl(eye,.06,.1,steel,0,15.95,.93,'z');[-1,1].forEach(s=>{cyl(eye,.32,.16,dark,s*.92,15.5,0,'x');cyl(eye,.2,.2,cyanRing,s*.93,15.5,0,'x')});cyl(eye,.36,.3,dark,0,14.45,0);
 [-1,1].forEach(s=>{const a=L.mv_('arm',[s*2.5,U,0],[s*.7,0,0],s>0?[2.9,11.4,.7]:null),x=s*2.75;
  joint(a,s*2.35,13.1,0,.75,.95);ball(a,.82,shell,x+s*.15,13.2,0,.8,.95,.95);limb(a,x+s*.1,10.55,12.6,.46,.6,shell);joint(a,x+s*.1,10.25,0,.46,.94);limb(a,x+s*.1,7.6,10,.34,.5,shell,.05,1.2);cyl(a,.27,.3,dark,x+s*.1,7.45,.05);
  rbox(a,.38,.9,.75,shell,x+s*.1,6.85,.08,.14,.05);[-.27,-.09,.09,.27].forEach((z,i)=>{const h=[.6,.72,.7,.55][i];limb(a,x+s*.1,6.4-h,6.42,.07,.085,dark,z+.08);});const th=limb(a,x+s*.1-s*.12,6.45,7.05,.08,.09,dark,.55);th.rotation.x=-.45});
},{r:43,th:.78,ph:1.25,t:[0,9.3,0],ex:.72}),

/* 2 腕（単位5cm。+x が手先） */
()=>make((L,g)=>{
 stand(g,13);const Y=5;
 [[-9,2.6],[1.2,2]].forEach(([x,w])=>{cyl(g,.18,Y-1.2,steel,x+1.6,(Y-1.2)/2,0);box(g,.5,.18,w,dark,x+1.6,Y-1.15,0);cyl(g,.9,.2,dark,x+1.6,.1,0)});
 const bone=L.mv_('bone',[0,0,0],[0,.7,0],[-5,Y+.55,.5]);
 [[-7.4,-2.3,1],[.3,5,.78]].forEach(([a,b,s])=>{[[.55,.5],[.55,-.5],[-.55,.5],[-.55,-.5]].forEach(([y,z])=>cyl(bone,.13*s,b-a,alu,(a+b)/2,Y+y*s,z*s,'x',14));for(let x=a+.2;x<b;x+=1.15)rbox(bone,.14,1.5*s,1.4*s,alu,x,Y,0,.05,.02);for(let x=a+.2,k=0;x<b-1.2;x+=1.15,k++)tube(bone,[[x,Y+(k%2?.55:-.55)*s,.5*s],[x+1.15,Y+(k%2?-.55:.55)*s,.5*s]],.055,alu,4)});
 const jt=L.mv_('joint',[0,0,3.4],[0,0,.9],[-.9,Y+.2,1.9]);
 joint(jt,-8.8,Y,0,1.75,2.7,'z');joint(jt,-1,Y,0,1.32,2.3,'z');joint(jt,5.9,Y,0,.82,1.5,'z');
 for(const [x,r,w] of [[-8.8,1.75,2.7],[-1,1.32,2.3],[5.9,.82,1.5]]){for(let i=0;i<10;i++){const a=i/10*Math.PI*2;cyl(jt,r*.055,.1,black,x+Math.cos(a)*r*.62,Y+Math.sin(a)*r*.62,w/2+.06,'z',6)}for(let i=0;i<5;i++){const t=add(jt,new T.TorusGeometry(r*1.005,.035,6,40),alu,x,Y,-w*.3+i*w*.15)}}
 const m=shell.clone();m.side=T.DoubleSide;
 const up=L.mv_('cover',[0,4,0],[0,.8,0],[-5,Y+1.6,.4]),dn=L.mv_('cover',[0,-1.7,2.8],[0,0,.8]);
 [[-4.9,4.6,1.45,1.28],[2.6,4.3,1.2,.92]].forEach(([x,l,a,b])=>{half(up,a,b,l,m,x,Y,0,Math.PI);half(dn,a,b,l,m,x,Y,0,0);[-1,1].forEach(s=>{const e=add(up,new T.TorusGeometry(s<0?a:b,.05,8,24,Math.PI),alu,x+s*l/2,Y,0);e.rotation.y=Math.PI/2;const f=add(dn,new T.TorusGeometry(s<0?a:b,.05,8,24,Math.PI),alu,x+s*l/2,Y,0);f.rotation.set(Math.PI,Math.PI/2,0)})});
 const wr=L.mv_('wire',[0,1.7,-1.2],[0,.6,0],[2.3,Y+.95,-.2]);
 [[blueP,-.22],[mat(0xe0a53a,.1,.5),0],[redP,.22]].forEach(([c,z],i)=>tube(wr,[[-8.8,Y+1.5,z],[-7,Y+.9,z],[-3,Y+.85,z],[-1.8,Y+1.35,z],[-.2,Y+1.4,z],[1,Y+.78,z],[4.6,Y+.72,z],[6.6,Y+.55,z]],.1,c,90));[-6,-3.8,2,4].forEach(x=>box(wr,.18,.3,.85,black,x,Y+.86,0));
 const h=L.mv_('hand',[2.4,0,0],[.7,0,0],[8.6,Y+.6,.6]);cyl(h,.5,.7,dark,6.75,Y,0,'x');rbox(h,2,.62,2.1,shell,8,Y,0,.35,.08);rbox(h,1.4,.16,1.5,rub,8.05,Y-.36,0,.2,.04);
 [-.78,-.26,.26,.78].forEach((z,i)=>digit(h,9.05,Y,z,[Math.PI/2,0,0],[1.05,.75,.6].map(q=>q*[.86,1,1.04,.95][i]),.21,.24,{bone:1,pad:1}));digit(h,7.5,Y-.1,1.05,[Math.PI/2,0,-.75],[.9,.7,.55],.23,.18,{bone:1,pad:1});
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
 fx.forEach((x,i)=>{for(const [p,o] of [[fg,{bone:1}],[tc,{pad:1}]])digit(p,x,Y+5,0,pose.rot,pose.ls.map(l=>l*LL[i]),.74,-pose.curl,o)});
 digit(fg,...thumb.slice(0,6),-thumb[6],{bone:1});digit(tc,...thumb.slice(0,6),-thumb[6],{pad:1});
 [[-2.3,2.6],[0,2.6],[2.3,2.6],[-2,-1.8],[1.4,-1.8]].forEach(([x,y],i)=>rbox(tc,i<3?2:3,.3,i<3?1.8:3.2,pad,x,Y+y,.75,.4,.06).rotation.x=R);
 const pl=L.mv_(null,[0,0,5.6]);{const c=rbox(pl,8.6,.35,8.2,mat(0xe9edf3,.08,.38,{transparent:true,opacity:.38,depthWrite:false}),0,Y,.45,1.2,.1);c.rotation.x=R;c.castShadow=false}
 const td=L.mv_('tendon',[0,0,1.2],[0,0,.8],[1.75,Y-2.6,.4]);
 fx.concat(-4.2).forEach((x,i)=>{const bx=(i-2)*1.05,e=i<4?[x,Y+4.9,.55]:[x,Y-1.4,.75];[-.18,.18].forEach(d=>tube(td,[[bx+d,Y-8,.5],[bx+d,Y-5.4,.5],[(bx+x)/2+d,Y-2.6,.4],[i<4?x+d:x*.8+d,i<4?Y+1.5:Y-2,.4],[e[0]+d,e[1],e[2]]],.075,gold,50));if(i<4){cyl(td,.34,.7,steel,x,Y+3.4,.4,'x',20)}});
 const dr=L.mv_('drive',[0,-1.6,3.2],[0,0,1],[2.6,Y-10,1.4]);
 for(let i=0;i<5;i++){const x=(i-2)*1.12,z=i%2?-.7:.75;cyl(dr,.5,3.6,mat(0x3a4150,.75,.35),x,Y-10.4,z);cyl(dr,.52,.5,copper,x,Y-9.6,z);cyl(dr,.44,.9,alu,x,Y-8.2,z);cyl(dr,.13,1,steel,x,Y-7.5,z);cyl(dr,.4,.35,mat(0x1d5a35,.1,.5),x,Y-12.35,z);box(dr,.12,.12,.06,ledG,x,Y-12.3,z+.42)}
},{r:58,th:-.5,ph:1.2,t:[0,14.6,0],ex:.72}),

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
