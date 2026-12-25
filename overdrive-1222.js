// Impact is a view of a single Workshop prediction. Cues share the same animation clock.
window.Overdrive=(()=>{
 'use strict';
 const el=id=>document.getElementById(id);
 const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**3;
 const mix=(a,b,t)=>a+(b-a)*t, tau=Math.PI*2;
 const rnd=i=>{const x=Math.sin(i*73.345+0.411)*43758.54;return x-Math.floor(x)};
 const point=(x,y,a,r)=>[x+Math.cos(a)*r,y+Math.sin(a)*r];
 const canvas=el('effects'),c=canvas.getContext('2d');
 const transform=(id,v)=>{el(id).style.transform=v};
 const pose=(id,x,y,a,s=1)=>transform(id,'translate('+x+'px,'+y+'px) rotate('+a+'deg) scale('+s+')');
 const white='#fffef2',mint='#67ffdf',cyan='#5af6ff',gold='#ffcd4f';
 function path(pts,color,width=0){
  c.beginPath();for(let i=0;i<pts.length;i++)c.lineTo(...pts[i]);
  if(width){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  else{c.fillStyle=color;c.closePath();c.fill();}
 }
 function glow(x,y,r,col,alpha=1){
  if(r<=0)return;
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);g.addColorStop(.36,col+'9a');g.addColorStop(1,col+'00');
  c.save();c.globalAlpha*=alpha;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.restore();
 }
 function arc(x,y,r,color,w,start=0,end=tau,ratio=1){
  if(r<=0)return;
  c.beginPath();c.ellipse(x,y,r,r*ratio,0,start,end);c.strokeStyle=color;c.lineWidth=w;c.stroke();
 }
 function star(x,y,r,col){
  const pts=[];for(let i=0;i<8;i++)pts.push(point(x,y,i*tau/8,r*(i%2?.21:i%4?1.4:1)));
  path(pts,col);
 }
 function flare(x,y,r,col){
  glow(x,y,r,col,.95);star(x,y,r*.48,white);
 }
 // Layered, forked discharge with a white-hot core. Branches are stable within a beat.
 function bolt(x,y,X,Y,k,weight,accent){
  const pts=[[x,y]],len=Math.hypot(X-x,Y-y)||1;
  for(let i=1;i<12;i++){
   const a=i/12,off=(rnd(k+i)-.5)*Math.min(34,len*.28);
   pts.push([mix(x,X,a)+(Y-y)*off/len,mix(y,Y,a)-(X-x)*off/len]);
  }
  pts.push([X,Y]);
  path(pts,accent+'40',weight*5);path(pts,accent,weight*2.25);path(pts,'#faffff',weight);
  if(weight>1.5){
   const [px,py]=pts[4];
   bolt(px,py,px+(rnd(k+3)-.5)*77,py+51,k+53,1,accent);
  }
 }
 function shards(x,y,size,seed){
  c.save();c.translate(x,y);c.scale(size,size);
  glow(0,0,100,'#00b5ff',.88);
  for(let j=0;j<10;j++){
   c.save();c.rotate(j*.628+seed);
   const h=34+44*rnd(j+seed),w=12+10*rnd(j*13+seed);
   const pt=[-5,-h],mid=[-3,-h*.52],base=[1,-1],l=[-w,-h*.47],r=[w,-h*.54];
   path([pt,r,base,l],'#96ffff');path([pt,mid,l],'#e0fffd');path([r,pt,mid],'#62d7ff');
   path([l,mid,base],'#37a8f2');path([mid,r,base],'#286be5');
   path([l,pt,r,base],'#b7feff',1.4);path([l,mid,r],'#f0ffff',1.35);c.restore();
  }
  glow(0,0,38,'#aeffff');star(0,0,23,'#ffffff');c.restore();
 }
 function sparkField(x,y,range,t,ice,count){
  for(let i=0;i<count;i++){
   const a=rnd(i+9)*tau,l=range*(.31+.86*rnd(i+82));
   const [px,py]=point(x,y,a,l*(.35+.65*ease(t)));
   const r=(1-t*.66)*(2+7*rnd(i+11));
   const col=ice?i%2?cyan:white:i%2?gold:'#ff7326';
   if(i%5===0){star(px,py,r*1.25,white);continue;}
   const end=point(px,py,a,r*(1.2+3*rnd(i+5)));
   path([point(px,py,a+1.57,r*.35),end,point(px,py,a-1.57,r*.35),point(px,py,a+3.14,r*.56)],col);
   if(i%3===0)path([[px,py],end],white,1.45);
  }
 }
 function icestorm(L,R,ice,dt,fixed){
  const [x,y]=L,[X,Y]=R;
  const step=fixed?1:Math.floor(dt/66);
  c.save();
  shards(X,Y,ease(ice)*.98,4);shards(x,y,ease(ice*1.4-.3)*.83,13);
  if(dt>=0){
   const s=clamp(dt/510);c.globalAlpha*=1-clamp((s-.51)*2);
   if(!fixed){
    arc(X,Y,35+ease(s)*132,cyan,4*(1-s));
    arc(x,y,21+ease(s)*95,'#ffffff88',2.7*(1-s));
   }
   sparkField(X,Y,141,s,true,29);sparkField(x,y,102,s,true,24);
   bolt(X-76,-310,X-6,Y-4,step*7,4.3,'#62caff');
   bolt(x+28,-275,x,y,step*3+17,3.5,'#45adff');
   bolt(x,y,x+113,y+26,step+24,1.8,'#7ffbff');
   bolt(X,Y,X-58,Y+87,step+17,1.9,'#7ffbff');
   bolt(X+112,Y-134,X,Y,step+33,2.2,'#ffe86b');
   bolt(x-113,y-75,x,y,step+43,2,'#ffe86b');
   flare(X,Y,54,'#ccffff');flare(x,y,47,'#bdfdff');
  }
  c.restore();
 }
 // Double helix of air accelerating the ember around the barrel axis.
 function jet(A,B,f,fire,ice,healing,fixed){
  const [x,y]=A,dx=B[0]-x,dy=B[1]-y,length=Math.hypot(dx,dy);
  const r=fire?22:13,col=fire?'#ff5621':ice?cyan:healing?mint:gold;
  c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
  const d=f*length,start=Math.max(0,d-(fire?185:100));
  for(let i=0;i<5;i++){
   const off=(i-2)*r*.39;
   path([[start,off*2],[d-r,-r*.46+off],[d+4,off],[d-r,r*.46+off]],i%2?col:col+'8a');
  }
  glow(d,0,r*2.5,col);glow(d,0,r*1.7,fire?gold:white);
  if(fire){
   for(let i=0;i<3;i++){
    let pts=[];
    for(let j=0;j<=42;j++){
     const u=j/42,a=u*8-f*9+i*2.094;
     pts.push([mix(start-12,d+4,u),Math.sin(a)*(15+22*Math.sin(u*3))]);
    }
    path(pts,'#00ebd750',10);path(pts,i===1?white:mint,2.5);
   }
   if(!fixed)sparkField(d,0,54,f*.7,false,16);
  }
  star(d,0,r*.91,white);c.restore();
 }
 // Painted, tapered flame petals with separate hot cores and a swept wind ring.
 function explosion(x,y,t,fin,fixed){
  c.save();c.translate(x,y);
  const k=(fin?1.34:1)*(fixed?.86:.58+.55*ease(t*2.55));
  c.scale(k,k*(fin?1:.81));
  glow(0,0,205,'#ff3419',.92);
  const rot=fixed?0:t*.52;
  c.rotate(rot);
  for(let i=0;i<24;i++){
   c.save();c.rotate(i*tau/24);
   const len=((i%3?58:91)+rnd(i+8)*78)*(fin?1:1-.36*Math.max(0,Math.cos(i*tau/24+rot))),w=10+21*rnd(i+1);
   function flame(h,d,col){
    c.beginPath();c.moveTo(-d,-17);c.quadraticCurveTo(-d*1.3,-h*.5,d*.4,-h*.67);
    c.quadraticCurveTo(d*.86,-h*.72,d*.43,-h);c.quadraticCurveTo(d*1.62,-h*.76,d,-h*.47);
    c.quadraticCurveTo(d*.48,-h*.4,d,-h*.52);c.lineTo(d*.52,-7);c.fillStyle=col;c.fill();
   }
   flame(len,w,'#ff4817');flame(len*.83,w*.78,'#ff9a0b');flame(len*.62,w*.44,'#ffe850');
   c.restore();
  }
  for(let j=0;j<3;j++){
   let a=2.095*j+rot*3;
   arc(0,0,102+9*j,'#fff4a8',4.5,a,a+1.31);
   arc(0,0,124+9*j,mint,2.5,a-.32,a+.84);
   arc(0,0,127+8*j,'#ff581c',6,a+.2,a+.53);
  }
  glow(0,0,99,'#fffa75');star(0,0,56,white);
  star(0,0,33,'#ffffed');sparkField(0,0,208,t,false,62);
  if(!fixed)arc(0,0,80+155*ease(t),gold,5*(1-t),0,tau,.76);
  c.restore();
 }
 function shield(x,y,f,hit,partial){
  c.save();c.translate(x,y);c.rotate(.78);c.scale(f,f);
  c.beginPath();c.moveTo(0,-88);c.quadraticCurveTo(66,-68,72,-65);c.quadraticCurveTo(87,27,0,96);
  c.quadraticCurveTo(-87,27,-72,-65);c.quadraticCurveTo(-66,-68,0,-88);
  const g=c.createLinearGradient(0,-86,0,99);
  g.addColorStop(0,'#0ceabece');g.addColorStop(.52,'#0e718a9c');g.addColorStop(1,'#209ffdac');
  c.fillStyle=g;c.fill();
  for(const [w,col] of [[17,'#4effd73a'],[7,mint],[2.8,white]]){c.strokeStyle=col;c.lineWidth=w;c.stroke();}
  c.save();c.clip();
  for(let j=-4;j<=4;j++)for(let i=-2;i<=2;i++){
   let q=[];for(let a=0;a<=6;a++)q.push(point(i*35+(Math.abs(j)%2)*17.5,j*30,a*tau/6+1.571,20));
   path(q,'#bcfffe6b',1.3);
  }
  glow(0,0,66,'#3ffdda',.68);c.restore();
  c.rotate(-.78);path([[-28,0],[28,0]],'#063756',19);path([[0,-28],[0,28]],'#063756',19);
  path([[-24,0],[24,0]],white,12);path([[0,-24],[0,24]],white,12);
  if(hit>0){
   glow(26,-25,93,partial?gold:mint,1-hit);
   arc(26,-25,21+hit*97,'#d5fffe',5*(1-hit));sparkField(26,-25,95,hit,true,16);
  }
  c.restore();
 }
 function rocket(A,B,t,size){
  const [x,y]=A,X=mix(x,B[0],t),Y=mix(y,B[1],t);
  c.save();c.translate(X,Y);c.rotate(Math.atan2(B[1]-y,B[0]-x));c.scale(size,size);
  glow(-19,0,57,'#ff4135');
  path([[-90,-2],[-24,-17],[0,0],[-24,17]],'#ff5029');
  path([[-71,0],[-15,-9],[0,0],[-15,9]],'#fff95e');
  path([[-21,-14],[6,-14],[22,0],[6,14],[-21,14]],'#2a1731',6);
  path([[-21,-14],[6,-14],[22,0],[6,14],[-21,14]],'#ff552f');
  path([[-12,-9],[-12,9]],gold,6);path([[-6,-8],[5,-8],[12,0]],white,3.5);
  c.restore();
 }
 function metrics(){
  const rect=id=>el(id).getBoundingClientRect();
  const r=rect('arena'),b=rect('actor');
  const w=r.width,h=r.height,top=rect('enemy').bottom-r.top+2,D=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(w*D);canvas.height=Math.round(h*D);
  const scale=Math.min(b.width/430,b.height/322),left=b.left-r.left+b.width/2-215*scale,bottom=b.bottom-r.top;
  const ox=left,oy=bottom-322*scale;
  const A=[];
  // The muzzle flash uses a scaled sprite. Anchor to the end of the actual metal barrel.
  const base=rect('gun');A[0]=(base.left+base.width*1.38-r.left-ox)/scale;
  A[1]=(base.top-base.width*.57-r.top-oy)/scale;
  return {w,h,top,D,scale,ox,oy,A};
 }
 function toadFrost(charge,dt,reduced){
  const core=[215,248],parts=[[125,151],[305,151],[215,248]];
  shards(...core,.48*ease(charge),13);
  if(dt<0||dt>=365)return;
  const t=clamp(dt/365),step=reduced?0:Math.floor(dt/65);
  c.save();c.globalAlpha*=1-t;
  const count=reduced?1:Math.min(3,1+Math.floor(dt/45));
  for(let i=0;i<count;i++){
   const target=parts[i];
   if(i<2)bolt(...core,...target,step*13+i,1.65,i===1?'#ffe86b':cyan);
   arc(...target,reduced?22:13+ease(t)*27,i===1?gold:cyan,2.2);
   star(...target,7,white);
  }
  if(!reduced)sparkField(...core,91,t,true,12);
  c.restore();
 }
 function placeStamp(card,{top,h,w}){
  const available=h-top;
  const font=Math.min(w*.113,available*.184,82);
  // Reserve space for the outline, rotation and the entry overshoot at both edges.
  card.style.cssText='left:'+Math.max(12,w*.052)+'px;top:'+(top+Math.max(11,available*.073))+'px;font-size:'+font+'px';
 }
 function stamp(p,geo){
  const card=document.createElement('div');
  const theme=(p.vent||p.exposed)?'burn':p.won?'finish':p.flare?'burn':p.frost?'freeze':p.life?'heal':'basic';
  card.className='stamp '+theme;
  const label=p.won?'마무리 일격':p.vent?'과열 폭발':p.exposed?'노심 강타':p.fuel?'불꽃 흡수':p.frost?'빙결 감전':p.flare?'화염 폭풍':p.life?'회복 장벽':p.effects[0]||'명중';
  const sub=p.vent?'다음 턴 피해 +60%':p.exposed?'약점 피해 +60%':p.fuel?'열 +'+p.fuel:p.won?'격파!':p.frost&&p.hit?'반격 차단':p.flare&&p.life?'회복 장벽':p.life?'방패 전개':'';
  placeStamp(card,geo);
  card.innerHTML='<b>'+label+'</b><strong>−'+p.dealt+'</strong>'+(sub||p.effects.length>1?'<em>'+[sub,p.effects.length>1?'조합 ×'+p.effects.length:''].filter(Boolean).join(' · ')+'</em>':'');
  el('surge').replaceChildren(card);
 }
 async function play(p,reduced,cue){
  const actor=el('actor'),arena=el('arena'),stage=el('surge');
  const chain=p.effects.length;
  const skill=!!(p.frost||p.flare||p.life),special=skill||p.vent||p.exposed||p.won||p.effects.length>0;
  const respond=p.hit>0&&!p.frost&&!p.won&&!p.vent;
  const hit=p.frost?396:p.flare?338:p.life?267:special?203:149;
  const ice=p.frost?hit-184:0;
  const counter=hit+(special?453:278),flight=special?222:149;
  const end=p.won?hit+793:respond?counter+(special?315:215):hit+(special?583:352);
  const events=[[60,'launch']];
  if(p.frost)events.push([ice,'ice']);
  events.push([hit,'hit']);
  if(respond){
   events.push([counter-flight-105,'warn']);
   if(p.block)events.push([counter,'guard']);
   if(p.taken)events.push([counter+(p.life?64:0),'hurt']);
   events.push([counter+(p.life&&p.taken?64:0),'counter']);
  }
  let g=metrics(),dirty=false;
  const resize=()=>{dirty=true};
  window.addEventListener('resize',resize);
  const runEvent=key=>{
   if(key==='ice')arena.dataset.cue='ice';
   if(key==='hit'){
    arena.dataset.cue=p.vent?'vent':p.exposed?'core':p.won?'finish':p.frost?'frost':p.flare?'flare':p.life?'life':'normal';
    actor.classList.toggle('frozen',p.frost);
    stamp(p,g);
   }
   if(key==='guard'&&!p.taken){
    el('move').textContent='방어 성공';
    el('foe').dataset.blocked='1';
    el('foe').firstElementChild.innerHTML='<use href="#guard"/>';
   }
   if(key==='warn')arena.dataset.cue='warn';
   if(key==='counter'){
    arena.dataset.cue='counter';
    const note=document.createElement('b');note.className='returnHit'+(p.taken?' hurt':'');
    note.textContent=p.taken?'−'+p.taken:'방어!';
    stage.append(note);
   }
   cue(key);
  };
  function frame(t){
   const {w,h,top,D,scale,ox,oy,A}=g;
   const dt=t-hit,after=t-counter,hot=dt>=0,icy=p.frost&&t>=ice;
   const recover=clamp((end-t)/123);
   const recoil=hot?ease(dt/86)*(1-ease((dt-83)/(p.flare?283:177))):0;
   const prep=clamp(t/170)*(hot&&!p.frost?1-ease(dt/116):1)*recover;
   const push=reduced?0:recoil*(p.frost&&!p.won?0:p.won?42:p.flare?35:10);
   const cock=reduced?0:prep*(p.frost?1:.5);
   const punch=!reduced&&respond?ease((after+flight+63)/83)*(1-ease((after+flight-51)/170)):0;
   const squash=hot&&!reduced&&!p.frost?1-clamp(dt/74):0;
   const kick=push/5;
   pose('actor',push*scale,-.61*push*scale,kick,1-squash*.046);
   pose('helmet',-3*cock,6*cock-1.7*kick,-3*cock+kick*1.75);
   pose('antenna',0,0,8*cock-2.6*kick);
   pose('fistR',9*cock-24*punch,-53*cock-11*punch+1.2*kick,-11*cock+10*punch,1+.13*punch);
   pose('fistL',-7*cock+13*punch,-17*cock+24*punch+1.7*kick,10*cock-6*kick,1+.19*punch);
   const L=[65-7*cock,250-17*cock],R=[370+9*cock,246-53*cock];
   const B=p.toad?[215,248]:p.frost?R:p.flare?[253,254]:[207,246];
   const barrier=[A[0]+26,A[1]-9],bounce=[barrier[0]+44,barrier[1]-35];
   const u=clamp((t-60)/((p.frost?ice:hit)-60)),life=clamp((t-68)/203);
   c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,w,h);
   c.save();c.beginPath();c.rect(0,top,w,h-top);c.clip();
   c.lineJoin='round';c.lineCap='round';
   if(special){
    const v=c.createRadialGradient(w*.52,(h+top)*.5,0,w*.52,(h+top)*.5,w*.62);
    v.addColorStop(.26,'#090a2b00');v.addColorStop(1,p.flare?'#470f3588':'#05072d9e');
    c.globalAlpha=ease(t/200)*recover;c.fillStyle=v;c.fillRect(0,top,w,h-top);c.globalAlpha=1;
   }
   c.translate(ox,oy);c.scale(scale,scale);
   if(t<103)glow(...A,47,cyan,.85);
   if(u>0&&u<1)jet(A,B,reduced?.75:u,p.flare,p.frost,p.life,reduced);
   if(icy){
    c.save();c.globalAlpha*=recover;
    if(p.toad)toadFrost(clamp((t-ice)/104),dt,reduced);
     else icestorm(L,R,clamp((t-ice)/104),dt,reduced);
     c.restore();
   }
   if(hot&&chain>1&&dt<330){
    const t=clamp(dt/330);
    c.save();c.globalAlpha*=1-t;
    const col=p.frost?cyan:p.flare?gold:mint;
    for(let i=0;i<Math.min(chain,4);i++){
      const r=18+i*13+ease(t)*78;
      arc(...B,r,i%2?white:col,Math.max(1.4,4-i*.6),0,tau,.82);
    }
    c.restore();
   }
   if(!reduced&&hot&&dt<300){
    const kind=p.frost?'#98edff':p.flare?'#ff9149':p.life?'#92ffca':'#f8d392';
    const n=p.frost?3:(p.flare||p.life?2:1);
    for(let i=0;i<n;i++){
     const at=dt-i*(p.frost?64:82),u=clamp(at/170);
     if(at<=0||at>=170)continue;
     const rr=(p.frost?24:15)+u*(p.flare?98:65);
     c.save();c.globalAlpha*=Math.sin(Math.PI*u)*.68;
     if(p.frost){const x=B[0]+Math.cos(i*2.7)*rr,y=B[1]+Math.sin(i*2.7)*rr*.74;bolt(...B,x,y,i+Math.floor(at/44),2.1,kind);}
     else if(p.life)arc(...barrier,rr,kind,3,0,6.29);
     else arc(...B,rr,kind,4,2*u+i*2.4,2*u+i*2.4+2.35);
     c.restore();
    }
   }
   if(hot){
    const progress=clamp(dt/(p.won?678:p.flare?453:special?328:201));
    c.save();c.globalAlpha*=1-clamp((progress-.39)/.61);
    if((p.vent||p.exposed)&&progress<1){
     explosion(...B,progress,p.exposed,reduced);
     if(p.vent&&!reduced){
      for(let j=0;j<2;j++){const vx=j?304:133; glow(vx,35-progress*28,37+progress*34,'#ff8338',.72);sparkField(vx,47,116,progress,false,16);}
     }
    }
    else if((p.won||p.flare)&&progress<1)explosion(...(p.won?[222,205]:B),progress,p.won,reduced);
    else if(!p.frost&&progress<1){
     const col=p.life?mint:gold;
     arc(...B,reduced?61:23+ease(progress)*(special?103:48),col,4);
     flare(...B,special?98:62,col);sparkField(...B,special?149:97,progress,p.life,special?37:16);
    }
    c.restore();
   }
   // Imported MIT pixel effects are blended only after the actual contact, never during flight.
   if(!reduced&&hot&&window.GamePixelFX1225){
    if(p.frost)GamePixelFX1225.paint(c,'volt',dt/420,B[0],B[1]-15,175,.90);
    if(p.flare&&!p.fuel)GamePixelFX1225.paint(c,'flarestorm',dt/510,B[0],B[1]-16,205,.82);
    if(p.life)GamePixelFX1225.paint(c,'mend',dt/560,barrier[0]+14,barrier[1]-13,143,.85);
   }
   // Distinct silhouettes at contact; no timers, allocations of DOM nodes, or gameplay effects.
   if(!reduced&&dt>=0&&dt<370){
    const k=dt/370;
    c.save();c.globalAlpha*=1-k;
    if(p.frost){
     const from=[B[0],B[1]-7],target=[B[0]+72,B[1]-49];
     bolt(...from,...target,Math.floor(dt/55),2,cyan);
     bolt(...from,B[0]-64,B[1]-32,Math.floor(dt/60)+2,1.5,gold);
     shards(...target,.55,19);
    }
    if(p.flare&&!p.toad||p.flare&&p.exposed){
     for(let i=0;i<3;i++)arc(B[0],B[1]-10,29+k*(60+i*22),i%2===0?'#ff933f':'#fff5a3',5-i,dt*.014+i*2,dt*.014+i*2+2.2,.5);
    }
    if(p.life){
     for(let i=0;i<4;i++){
      const x=barrier[0]+Math.cos(i*1.57)*29,y=barrier[1]-k*79+Math.sin(i*1.57)*17;
      path([[x-5,y],[x+5,y]],mint,3);path([[x,y-5],[x,y+5]],mint,3);
     }
    }
    c.restore();
   }
   if(p.life&&life>0){
    c.save();c.globalAlpha*=recover;
    shield(...barrier,reduced?.69:.74*ease(life),clamp(after/291),!!p.taken);c.restore();
   }
   if(respond){
    const guarded=p.block>0,source=p.toad?[215,179]:[350,231];
    if(after< -flight&&after> -flight-119)flare(...source,55*ease(1+(after+flight)/119),'#ff5730');
    if(after>=-flight&&after<0)rocket(source,p.life?bounce:A,reduced?.56:clamp((after+flight)/flight),.87);
    if(after>=0){
     if(guarded&&after<209&&!reduced&&(p.life||!p.taken)){
      const dest=p.life?bounce:A;
      rocket(dest,[dest[0]+99,dest[1]-212],after/209,.72*(1-after/260));
      if(p.life&&p.taken&&after<64)rocket(bounce,A,after/64,.48);
     }
     if(after<183){
      c.save();c.globalAlpha*=1-clamp(after/183);
      if(guarded&&!p.life)arc(...A,56,mint,7,-1.79,.41);
      if(p.taken&&(!p.life||after>=64))flare(...A,112,'#ff5323');
      else flare(...(p.life?bounce:A),51,mint);
      c.restore();
     }
    }
   }
   c.restore();
  }
  arena.dataset.cue='prepare';
  try{
   await new Promise((resolve,reject)=>{
    let last=performance.now(),t=0,index=0;
    function tick(now){
     try{
      t+=Math.min(82,Math.max(0,now-last))*(reduced?1.14:1);last=now;
      if(dirty){
       dirty=false;g=metrics();
       const card=stage.querySelector('.stamp');
       if(card)placeStamp(card,g);
      }
      while(index<events.length&&events[index][0]<=t)runEvent(events[index++][1]);
      if(t>=end)return resolve();
      frame(t);requestAnimationFrame(tick);
     }catch(error){reject(error);}
    }
    requestAnimationFrame(tick);
   });
  }catch(error){console.error('Impact rendering',error);}
  finally{
   window.removeEventListener('resize',resize);
   c.clearRect(0,0,canvas.width,canvas.height);
   actor.classList.remove('frozen');
   for(const id of ['actor','helmet','antenna','fistL','fistR'])transform(id,'');
   stage.replaceChildren();delete arena.dataset.cue;
  }
 }
 return {play};
})();
