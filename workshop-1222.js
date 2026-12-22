'use strict';
const {caps, perks, HP, MAX, maxHP, start, roll, intent, predict, upgrade}=Workshop;
const $=id=>document.getElementById(id), slots=[...document.querySelectorAll('.slot')];
const sprite=name=>'<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const useOrb=(i,detailed=true)=>{const p=caps[i];return '<div aria-hidden="true" class="orb" style="--l:'+p.light+';--c:'+p.c+';--m:'+p.mid+';--d:'+p.dark+'">'+(detailed?'<u>'+sprite(p.key)+'</u>':'')+'</div>';};
const low=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const delay=n=>new Promise(resolve=>setTimeout(resolve,low()?Math.max(55,n*.6):n));
const animate=(node,frames,n,e='ease-in-out',delay=0)=>{try{return node.animate(low()?[{opacity:.8},{opacity:1}]:frames,{duration:low()?n*.55:n,easing:e,delay:low()?delay*.55:delay,fill:'backwards'});}catch{}};
function scenery(){
 let r=1701,random=()=>((r=Math.imul(r,1103515245)+12345>>>0)/4294967296);
 let pic='<svg viewBox="0 0 610 460" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="aura"><stop stop-color="#bdfbff" stop-opacity=".88"/><stop offset=".47" stop-color="#53d9f5" stop-opacity=".35"/><stop offset="1" stop-color="#34baf0" stop-opacity="0"/></radialGradient><radialGradient id="lamp"><stop stop-color="#fff8ac"/><stop offset=".18" stop-color="#ffc36e" stop-opacity=".9"/><stop offset="1" stop-color="#ff9630" stop-opacity="0"/></radialGradient></defs>';
 const circle=(x,y,z,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+z+'" fill="'+c+'"/>';
 const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
 for(let i=0;i<91;i++)pic+=circle(Math.floor(random()*610),Math.floor(random()*310),random()*1.5,'#bdfbff');
 pic+=circle(153,182,116,'url(#aura)')+circle(153,182,35,'#dffbff')+circle(137,186,6,'#c5eaf5')+circle(154,161,4,'#bbecf5');
 for(let i=0;i<11;i++){let x=random()*600,y=170+random()*150;pic+='<path d="M'+(x-100)+' '+y+'q13 -8 32 -7q14 -13 37 -4q15 -12 50 0q38 -4 76 11Z" fill="#a2bde6" opacity=".15"/>';}
 for(let j=0;j<3;j++){let x=-18;while(x<616){let w=25+Math.floor(random()*58),y=217+j*55+Math.round(random()*73),col=['#485386','#253765','#142848'][j],trim=['#7787bd','#5c77a6','#3c547c'][j];
 if(random()<.72){let h=15+random()*47;pic+=rect(x+w*.22,y-h,12,h,col)+rect(x+w*.22-3,y-h,18,5,trim)+circle(x+w*.22+6,y-h-4,2,'#fd8b64');}
 pic+=rect(x,y,w,445-y,col)+rect(x-2,y,w+4,5,trim)+rect(x+w*.62,y+5,w*.38,445-y,'#14254340');
 for(let px=x+6;px<x+w-6;px+=11)for(let yy=y+12;yy<395;yy+=15){if(random()<.5)pic+=rect(px,yy,5,8,random()>.5?'#fac073':'#a3e0e7');}
 x+=w+1;}}
 for(let z=0;z<2;z++){pic+='<g transform="'+(z?'translate(610 0) scale(-1 1)':'translate(0 28)')+'"><path d="M-5 273H68V235H107V321H150V404H-5Z" fill="#142440"/><rect x="54" y="233" width="66" height="10" rx="4" fill="#182947" stroke="#44668a" stroke-width="3"/><path d="M23 334V183Q23 170 39 170H78" fill="none" stroke="#0e203d" stroke-width="15"/><path d="M26 334V185Q26 172 40 172H74" fill="none" stroke="#586891" stroke-width="4"/><path d="M78 169V193M59 195H94" stroke="#16233a" stroke-width="6"/><circle cx="76" cy="205" r="48" fill="url(#lamp)"/><rect x="69" y="195" width="14" height="22" fill="#ffda92" stroke="#653633" stroke-width="2" rx="5"/><path d="M44 307H76V269H94V347H105V368H48Z" fill="#172d49" stroke="#3a5975" stroke-width="5"/><path d="M43 313H137V374H178V442H26Z" fill="#101931" stroke="#36607d" stroke-width="4"/><rect x="60" y="328" width="57" height="16" fill="#df7c45"/><path d="M68 328V345M81 328V345M94 328V345M107 328V345" stroke="#101931" stroke-width="4"/><path d="M0 182Q71 301 222 218M0 152Q61 261 224 203" stroke="#121f3b" stroke-width="3" fill="none"/></g>';}
 // Mantle of pipes and illuminated gantries behind the ring.
 let art='<defs><linearGradient id="pipe" x2="1" y2="0"><stop stop-color="#18203c"/><stop offset=".55" stop-color="#4e6192"/><stop offset=".66" stop-color="#96beff"/><stop offset=".73" stop-color="#465690"/><stop offset="1" stop-color="#161e44"/></linearGradient></defs>';
 for(let k=0;k<2;k++){
  art+='<g transform="'+(k?'translate(610 -28) scale(-1 1)':'translate(0 12)')+'">';
  art+='<path d="M-3 103Q70 241 214 191M-8 78Q51 233 214 191" stroke="#131739" stroke-width="3" fill="none"/>';
  for(let i=0;i<6;i++){
   let x=34+i*16,y=153+13*i-i*i;
   art+=circle(x,y,12,'url(#lamp)')+circle(x,y,2.5,'#ffdfa1');
  }
  art+=rect(4,172,16,200,'url(#pipe)')+rect(39,264,22,156,'url(#pipe)');
  for(let i=0;i<5;i++)art+=rect(1,177+36*i,22,7,'#151d3c')+rect(2,177+36*i,20,2,'#779ad9');
  art+='<path d="M-5 352H52V323L65 310H129L144 323V365H175V430H-5Z" stroke="#3c5088" stroke-width="5" fill="#0e142e"/>';
  art+=rect(64,323,61,22,'#030c21');
  for(let i=0;i<6;i++)art+=rect(67+i*10,326,5,16,'#ff9852');
  art+=circle(95,336,53,'url(#lamp)')+'<path d="M-3 363H121L139 381H197" stroke="#37deff" stroke-width="4" fill="none"/>';
  art+='</g>';
 }
 $('city').innerHTML=pic+art+'</svg>';
 $('motes').innerHTML=Array.from({length:23},(_,i)=>'<i style="left:'+random()*100+'%;bottom:'+random()*46+'%;animation-delay:-'+random()*5+'s"></i>').join('');
 $('balls').innerHTML=Array.from({length:23},(_,i)=>useOrb((i*5+(i%2?2:4)+Math.floor(i/6))%6,false)).join('');
 [...$('balls').children].forEach((n,i)=>{n.style.left=(-9+(i%8)*15+((i/8|0)%2)*8)+'%';n.style.top=(-27+((i/8)|0)*44+random()*12)+'%';n.style.transform='rotate('+Math.floor(random()*180)+'deg)';n.style.animationDelay=(-random()*3)+'s';});
}
scenery();
let state=start(),mode='idle',audio=null,muted=false,view=null,firstReserve=null;
try{muted=localStorage.getItem('impact.mute')==='yes';}catch{}
const vibrationAvailable=typeof navigator.vibrate==='function';
let vibration=!low();
try{const saved=localStorage.getItem('impact.haptic');if(saved==='yes'||saved==='no')vibration=saved==='yes';}catch{}
function syncVibration(){
 const b=$('hapticBtn');b.hidden=!vibrationAvailable;b.setAttribute('aria-pressed',String(vibration));b.title=vibration?'진동 켜짐':'진동 꺼짐';
}
function pulse(received, heavy=false){
 if(!vibrationAvailable||!vibration||document.visibilityState==='hidden')return;
 try{navigator.vibrate(low()?(received?30:12):received?[42,34,52]:heavy?[24,34,46]:17);}catch{}
}
syncVibration();
$('hapticBtn').onclick=()=>{
 if(!vibrationAvailable)return;vibration=!vibration;
 try{localStorage.setItem('impact.haptic',vibration?'yes':'no');}catch{}
 syncVibration();if(!vibration)try{navigator.vibrate(0);}catch{}
};
let noise=null;
function syncSound(){$('soundBtn').innerHTML=sprite(muted?'mute':'sound');$('soundBtn').setAttribute('aria-label',muted?'소리 켜기':'소리 끄기');}
function unlock(){try{if(!muted){audio??=new (window.AudioContext||window.webkitAudioContext)();if(audio.state==='suspended')audio.resume().catch(()=>{});}}catch{}}
function tone(start,end,n=.11,wave='sine',gain=.042,after=0){
 if(muted||!audio)return;
 try{const a=audio.currentTime+after,o=audio.createOscillator(),g=audio.createGain();
 o.type=wave;o.frequency.setValueAtTime(start,a);o.frequency.exponentialRampToValueAtTime(end,a+n);
 g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(gain,a+.009);g.gain.exponentialRampToValueAtTime(.0001,a+n);
 o.connect(g);g.connect(audio.destination);o.start(a);o.stop(a+n+.01);}catch{}
}
// Short, filtered transients. Audio never advances the battle or consumes game RNG.
function hiss(freq,end,n,volume,delay=0){
 if(muted||!audio)return;
 try{
  if(!noise){
   noise=audio.createBuffer(1,Math.ceil(audio.sampleRate*.6),audio.sampleRate);
   const b=noise.getChannelData(0);let seed=59;
   for(let i=0;i<b.length;i++)b[i]=((seed=Math.imul(16807,seed)>>>0)/2147483648)-1;
  }
  const t=audio.currentTime+delay,src=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain();
  src.buffer=noise;filter.type='bandpass';filter.Q.value=.86;
  filter.frequency.setValueAtTime(freq,t);filter.frequency.exponentialRampToValueAtTime(end,t+n);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(volume,t+.009);
  g.gain.exponentialRampToValueAtTime(.0001,t+n);
  src.connect(filter);filter.connect(g);g.connect(audio.destination);src.start(t);src.stop(t+n);
 }catch{}
}
function soundCue(cue,p){
 if(cue==='launch'){
  tone(363,112,.11,'triangle',.082);hiss(2200,460,.13,.1);
  if(p.flare){hiss(270,3950,.4,.36);tone(82,311,.28,'triangle',.077);}
  if(p.life)[523,659,784].forEach((f,i)=>tone(f,f,.28,'sine',.054,.052*i));
 }else if(cue==='ice'){
  hiss(7400,3600,.14,.23);
  [1380,1820,2350].forEach((f,i)=>tone(f,f*.94,.18,'sine',.05,.025*i));
 }else if(cue==='hit'){
  if(p.frost){
   for(let i=0;i<3;i++){hiss(5800,820,.085,.48,i*.047);tone(670,65,.075,'sawtooth',.055,.046*i);}
   tone(152,32,.25,'sine',.23);tone(1920,1750,.29,'sine',.04,.072);
  }
  if(p.flare||p.won){
   tone(164,31,.46,'sine',.41);tone(89,42,.35,'triangle',.21,.018);
   hiss(3200,92,.46,.47);hiss(1750,130,.29,.27,.07);
  }else if(p.life){tone(202,58,.19,'triangle',.15);tone(1046,1046,.35,'sine',.07);}
  else if(!p.frost){tone(186,43,.14,'sine',.18);hiss(2300,240,.09,.22);}
  if(p.won)tone(230,38,.41,'triangle',.20,.092);
 }else if(cue==='guard'){
  tone(641,1020,.13,'triangle',.11);tone(1244,1244,.3,'sine',.056,.047);hiss(1600,4800,.13,.115);
 }else if(cue==='hurt'){
  tone(138,41,.17,'triangle',.23);hiss(1100,180,.2,.26);
 }
}
function previewIntent(cancel){
 const a=intent(state);$('foe').dataset.blocked=+cancel;
 $('foe').firstElementChild.innerHTML='<use href="#'+(cancel?'snow':'clash')+'"/>';
 $('move').textContent=cancel?'반격 차단':a.amount?a.name+' '+a.amount:a.name+(state.exposed?'':' · 공격 없음');
}
syncSound();
$('soundBtn').onclick=()=>{muted=!muted;try{localStorage.setItem('impact.mute',muted?'yes':'no');}catch{}syncSound();unlock();tone(640,970,.14);};
const capDetails=(p)=>'공격 '+p.a+(p.b?' · 방어 '+p.b:p.h?' · 회복 '+p.h:'');
function heatHud(s,seeded=false){
 const toad=s.kind==='toad';
 $('furnaceHud').hidden=!toad;
 $('game').dataset.boss=s.kind;
 $('bunny').style.display=toad?'none':'';
 $('toadArt').style.display=toad?'':'none';
 $('bossName').textContent=toad?'용광로 두꺼비':'태엽 토끼';
 $('game').dataset.exposed=+s.exposed;
 if(toad)heatSignal(s,null,seeded);
}
function heatSignal(s,p=null,seeded=false){
 const vent=!!p?.vent, opened=s.exposed, maxed=opened||vent;
 const hud=$('furnaceHud'), cells=$('heatCells');
 hud.dataset.signal=opened?(seeded?'vented':'open'):vent?'ready':'closed';
 $('heatText').textContent='열 '+s.heat+' / 3';
 $('heatFlag').textContent=opened?(seeded?'과열 완료':'노심 열림'):vent?'과열 예고':'노심 닫힘';
 $('heatHint').textContent=opened?(seeded?'반격 취소 · 다음 턴 피해 +60%':'이번 턴만 피해 +60% · 반격 없음')
  :maxed?'이 발사로 반격 취소 · 다음 턴 피해 +60%'
  :p?.fuel?'발사하면 열 '+p.heat+' / 3':s.heat===2?'불꽃 1개로 과열':'불꽃으로 열 올리기';
 cells.dataset.heat=s.heat;
 [...cells.children].forEach((cell,i)=>cell.dataset.next=String(i>=s.heat&&i<(p?.heat??s.heat)));
}
function numbers(s){
 heatHud(s);
 const max=maxHP(s);
 $('bh').textContent=s.boss+' / '+max;$('bbar').style.width=100*s.boss/max+'%';
 $('ph').textContent=s.hp+' / '+MAX;$('pbar').style.width=100*s.hp/MAX+'%';
 $('clock').textContent=s.turn+'턴';$('stage').textContent=(s.stage+1)+'단계';$('game').dataset.phase=s.stage+1;
 const a=intent(s);$('move').textContent=a.amount?a.name+' '+a.amount:a.name+(state.exposed?'':' · 공격 없음');$('foe').dataset.weak=+!a.amount;
 $('foe').dataset.blocked='0';$('foe').firstElementChild.innerHTML='<use href="#clash"/>';
 const mult=s.items.includes('focus')?3:2;
 $('bank').querySelector('span').textContent=(s.reserve!==null?caps[s.reserve].name:'보관')+' ×'+mult;
 $('stored').innerHTML=s.reserve!==null?useOrb(s.reserve):'';
 $('bankStatus').textContent=s.reserve!==null?'이번 발사에 합류':'이전 보관 없음';
 $('bank').setAttribute('aria-label',s.reserve!==null?'지난 턴에 보관한 '+caps[s.reserve].name+' '+mult+'배 이번 발사에 합류':'이전 턴에 보관한 캡슐 없음');
 $('bank').classList.remove('paired');$('bank').classList.toggle('full',s.reserve!==null);
}
function lock(m){
 if(m!=='select'){
  $('lifeRead').hidden=$('lifeSlice').hidden=$('riskAdvice').hidden=true;
  for(const id of ['game','go','arena','foe']) delete $(id).dataset.plan;
  if(m==='fire')previewIntent(false);
 }
 mode=m; $('game').dataset.mode=m; $('loadout').hidden=m!=='select';
 if(m!=='select')$('go').classList.remove('loaded');
 $('go').disabled=!['idle','select'].includes(m);
 $('crank').disabled=m!=='idle';
 $('go').classList.toggle('armed',m==='idle');$('go').classList.remove('danger');
 $('how').disabled=!['idle','select'].includes(m);
 slots.forEach(n=>n.disabled=m!=='select');
}
const pairs=['빙결 감전','화염 폭풍','회복 장벽'];
let battleLog=[];
function comboRecap(){
 if(!battleLog.length)return '';
 const used=new Map();for(const turn of battleLog)for(const name of turn.labels)used.set(name,(used.get(name)||0)+1);
 const last=battleLog[battleLog.length-1], best=battleLog.reduce((a,b)=>b.damage>a.damage?b:a);
 return '<section class="comboRecap" aria-label="전투 조합 기록"><h3>이번 전투 조합</h3><p>'+
 (used.size?[...used].map(([name,n])=>name+' '+n+'회').join(' · '):'속성 조합을 사용하지 않았어요.')+
 '</p><p>최고 '+best.damage+' 피해 · '+best.turn+'턴'+(best.labels.length?' · '+best.labels.join(' + '):'')+
 '</p><p>마지막 발사: '+last.fired.join(' + ')+'</p></section>';
}
function reset(kind='rabbit'){
 state=start(kind);firstReserve=null;battleLog=[];$('surge').replaceChildren();numbers(state);lock('idle');
 $('go').innerHTML=sprite('pill')+'손잡이 돌리기';
 $('combo').textContent='캡슐 3개를 뽑으세요';
 $('tip').textContent='한 알을 보관하면 다음 턴에 2배로 합류해요';
 $('hint').textContent='';$('healthNote').textContent='';
 slots.forEach((n,i)=>{
  n.className='slot recipe';n.style.removeProperty('--c');
  n.innerHTML='<div class="sample">'+useOrb(2*i)+useOrb(2*i+1)+'</div><strong>'+pairs[i]+'</strong><small>'+['+22 · 반격 차단','+30 피해','+12 · 회복 6'][i]+'</small>';
  n.setAttribute('aria-pressed','false');n.setAttribute('aria-label',caps[i*2].name+' + '+caps[i*2+1].name+' '+pairs[i]);
 });
}
function updateSlot(n,i){
 const c=caps[state.hand[i]],hold=state.hold===i;
 n.className='slot';n.style.setProperty('--c',c.c);n.setAttribute('aria-pressed',String(hold));
 n.setAttribute('aria-label',c.name+' '+capDetails(c)+(hold?' 보관 취소':' 다음 턴 보관'));
 const stat=hold?'다음 턴 ×'+(state.items.includes('focus')?'3':'2'):capDetails(c);
 n.innerHTML=useOrb(state.hand[i])+'<strong>'+c.name+'</strong><small'+(hold?' class="mark"':'')+'>'+stat+'</small>';
}

function showSurvival(hp,p){
 const bar=$('lifeSlice'),note=$('lifeRead'),target=p.next.hp;
 const change=target-hp;
 bar.hidden=change===0;
 bar.dataset.gain=String(change>0);
 bar.style.left=(100*Math.min(hp,target)/MAX)+'%';
 bar.style.width=(100*Math.abs(change)/MAX)+'%';
 note.hidden=false;
 note.dataset.tone=p.lost?'alert':change<0?'cost':'safe';
 note.textContent=p.lost?'발사 후 쓰러짐':'발사 후 '+target;
 note.setAttribute('aria-label','발사 후 내 체력 '+target+' / '+MAX+(p.lost?' · 패배':''));
}
// Only evaluate the exact same current-turn rules; no RNG and no mutation.
function showOptions(s,p){
 const risk=p.lost?'lethal':p.taken&&(p.next.hp<=18||p.taken>=16)?'caution':p.hit&&!p.taken?'blocked':null;
 if(risk){for(const id of ['game','go','arena','foe'])$(id).dataset.plan=risk;}
 else{for(const id of ['game','go','arena','foe'])delete $(id).dataset.plan;}
 const a=intent(s);
 $('foe').firstElementChild.innerHTML='<use href="#'+(risk==='blocked'?'guard':'clash')+'"/>';
 const stopped=p.won?'격파로 반격 없음':p.frost?'빙결로 반격 차단':p.vent?'과열로 반격 취소':'완전 방어';
 $('move').textContent=a.amount?a.name+' '+a.amount+' · '+(risk==='blocked'?stopped:'실제 피격 '+p.taken):a.name;
 const choices=[-1,0,1,2].filter(i=>i!==s.hold).map(i=>({i,p:predict({...s,hold:i})})).filter(x=>!x.p.lost&&x.p.next.hp>p.next.hp);
 choices.sort((a,b)=>b.p.next.hp-a.p.next.hp||b.p.dealt-a.p.dealt);
 const best=choices[0], note=$('riskAdvice');
 note.hidden=!risk;
 const label=i=>i<0?'보관 취소':caps[s.hand[i]].name+' 보관';
 note.textContent=risk==='blocked'?stopped:risk&&(best?label(best.i)+' → 발사 후 체력 '+best.p.next.hp:p.lost?'현재 조합으로는 버틸 수 없어요.':'반격 후 체력이 낮아져요.');
}
function summary(){
 const p=predict(state),mult=state.items.includes('focus')?3:2;
 showSurvival(state.hp,p);
 showOptions(state,p);
 if(p.toad)heatSignal(state,p);
 const active=p.shots.map(o=>o.type);
 const loaded=p.shots.filter(o=>o.from!==3).map(o=>caps[o.type].name).join(' · ');
 const reserve=p.shots.find(o=>o.from===3);
 $('loadout').replaceChildren();
 const line=document.createElement('span');
 line.textContent='이번 발사: '+loaded;
 $('loadout').append(line);
 if(reserve){
  const carry=document.createElement('b');
  carry.textContent='+ '+caps[reserve.type].name+' ×'+reserve.weight+' (보관)';
  $('loadout').append(carry);
 }
 const next=state.hold>=0?caps[state.hand[state.hold]].name+' ×'+mult:'없음';
 const paired=c=>active.includes(c^1)||active.filter(v=>v===c).length>1;
 slots.forEach((n,i)=>n.classList.toggle('paired',i!==state.hold&&paired(state.hand[i])));
 $('bank').classList.toggle('paired',state.reserve!==null&&paired(state.reserve));
 $('go').classList.toggle('loaded',p.effects.length>0);
 $('go').classList.toggle('danger',p.lost);
 const warn=p.vent?'과열 · 반격 취소':p.exposed?'노심 타격':p.fuel?'불꽃 흡수 +'+p.fuel:p.won?'마무리':p.lost?'위험':p.hit?(p.frost?'반격 차단':!p.taken?'완전 방어':''):'';
 // Two different pairs can each award the same bonus. Keep the count visible once.
 const effects=[...new Set(p.effects)];
 $('combo').innerHTML=effects.map(t=>{
  const name=p.effects.indexOf(t)===p.effects.lastIndexOf(t)?t:'같은 색 2쌍';
  return '<b class="skill s'+pairs.indexOf(t)+'">'+name+'</b>';
 }).join('<span class="plus"> + </span>')||'일반 발사';
 if(warn)$('combo').insertAdjacentHTML('beforeend','<em>'+warn+'</em>');
 $('tip').innerHTML='<span>예상 피해 <b>'+p.dealt+'</b></span><span>피격 <b>'+p.taken+'</b></span><span>다음 턴 보관 <b>'+next+'</b></span>';
 $('hint').textContent=p.toad?(p.exposed?'지금이 약점!':p.vent?'발사하면 과열':state.turn===1?'불꽃 발사 = 열 +1':''):state.turn!==1?'':state.hold===-1?'불꽃 탭 → 다음 턴 ×2':state.hold===2?'다음 턴 바람과 조합':'다시 탭해 취소';
 $('go').innerHTML=sprite('clash')+(p.lost?'위험한 발사':'발사')+' <small>피해 '+p.dealt+(p.actualHeal?' · 회복 +'+p.actualHeal:'')+'</small>';
}
slots.forEach((n,i)=>n.onclick=()=>{if(mode!=='select')return;unlock();state.hold=state.hold===i?-1:i;
 slots.forEach(updateSlot);summary();tone(350,560,.12,'triangle',.07);animate(n,[{transform:'scale(.95)'},{transform:'scale(1.04)'},{transform:'none'}],180);});
async function draw(){
 if(mode!=='idle')return;unlock();lock('drop');state.hand=roll(state);state.hold=-1;numbers(state);
 $('go').textContent='캡슐 나오는 중';$('combo').textContent='세 가지를 조합하세요';$('tip').textContent=state.reserve===null?'같은 색과 특별 조합에 추가 피해!':caps[state.reserve].name+' 보관 효과 합류';
 animate($('handle'),[{transform:'rotate(-39deg)'},{transform:'rotate(335deg)',offset:.89},{transform:'rotate(321deg)'}],615,'cubic-bezier(.2,.65,.3,1)');
 for(let j=0;j<7;j++)tone(350+j*27,66,.058,'triangle',.066,j*.054);
 [...$('balls').children].forEach((b,i)=>animate(b,[{translate:'0 0'},{translate:((i%3-1)*19)+'px '+(-13-(i%4)*5)+'px',rotate:'110deg'},{translate:'0 0',rotate:'220deg'}],460+(i%5)*45,'ease-out'));
 slots.forEach(n=>{n.className='slot';n.setAttribute('aria-pressed','false');n.innerHTML='<div class="empty"></div>';});
 await delay(90);
 for(let i=0;i<3;i++){const n=slots[i]; updateSlot(n,i);
 animate(n.querySelector('.orb'),[{transform:'translateY(-160%) rotate(-105deg)'},{transform:'translateY(10%) scaleY(.83)',offset:.57},{transform:'translateY(-12%)',offset:.76},{transform:'translateY(0)'}],320,'ease-out');
 tone(240+65*i,58,.081,'triangle',.099,.12);tone(622+130*i,642+130*i,.16,'sine',.03,.15);await delay(58);}
 await delay(99); lock('select');summary();
}
function showPlayerHP(hp){
 $('ph').textContent=hp+' / '+MAX;$('pbar').style.width=100*hp/MAX+'%';
}
function chargeLauncher(){
 animate($('gun'),[{transform:'none'},{transform:'translate(-5px,3px) rotate(-5deg)'}],108,'ease-in');
 if(!low())animate($('muzzle'),[{opacity:0,scale:.25},{opacity:.9,scale:1}],108,'ease-in');
}
function kickLauncher(){
 animate($('gun'),[{transform:'translate(-5px,3px) rotate(-5deg)'},{transform:'translate(-22px,9px) rotate(-19deg)',offset:.12},{transform:'translate(3px,-2px) rotate(5deg)',offset:.58},{transform:'none'}],279,'ease-out');
 if(!low())animate($('muzzle'),[{opacity:1,scale:1.4},{opacity:.93,scale:2.15,offset:.2},{opacity:0,scale:1}],148,'ease-out');
}
async function shoot(){
 if(mode!=='select')return;
 unlock();lock('fire');
 const p=predict(state),reduced=low();
 const fired=state.hand.filter((_,i)=>i!==state.hold).map(i=>caps[i].name);if(state.reserve!==null)fired.push(caps[state.reserve].name+'(보관)');
 $('go').textContent='발사 중';$('hint').textContent='';
 chargeLauncher();
 // Keep the fired set visible until the next draw. Held capsules travel to the reservoir.
 slots.forEach((n,i)=>{
  const ball=n.querySelector('.orb');
  if(i!==state.hold){animate(ball,[{scale:1},{scale:1.11,filter:'brightness(1.6)'},{scale:.95}],180);return;}
  if(reduced)return;
  const r=ball.getBoundingClientRect(),b=$('stored').getBoundingClientRect();
  const ghost=ball.cloneNode(true);
  Object.assign(ghost.style,{position:'fixed',pointerEvents:'none',width:r.width+'px',left:r.left+'px',top:r.top+'px',zIndex:20});
  document.body.append(ghost);
  animate(ghost,[{transform:'scale(1)'},{transform:'translate('+(b.left+b.width*.5-r.left-r.width*.5)+'px,'+(b.top+b.height*.5-r.top-r.height*.5)+'px) scale(.55)'}],180);
  setTimeout(()=>ghost.remove(),180);
 });
 const contact=()=>{
  const max=maxHP(state);
  $('bh').textContent=p.next.boss+' / '+max;$('bbar').style.width=100*p.next.boss/max+'%';
  if(p.toad&&!p.exposed)heatHud(p.next,true);
  if(p.vent){
   $('move').textContent='과열로 반격 취소';
   $('foe').dataset.blocked='1';
   tone(138,31,.32,'sine',.15);hiss(3900,360,.22,.23);
  }else if(p.fuel)tone(184,71,.18,'triangle',.10);
  if(p.actualHeal)showPlayerHP(state.hp+p.actualHeal);
  if(p.actualHeal||p.life){
   $('healthNote').textContent=p.actualHeal?'회복 +'+p.actualHeal:'체력 가득';
   animate($('healthNote'),[{scale:.82},{scale:1.04},{scale:1}],225);
  }
  if(p.frost&&p.hit&&!p.won)previewIntent(true);
  if(p.won)$('move').textContent='격파!';
  pulse(false,p.won||!!p.effects.length);
  $('go').textContent=(p.won?'마무리 일격':p.vent?'과열 폭발':p.exposed?'노심 명중':p.fuel?'불꽃 흡수':p.frost&&p.hit?'반격 차단':'명중')+'  ·  피해 '+p.dealt;
 };
 const counter=()=>{
  showPlayerHP(p.next.hp);
  $('go').textContent=(p.taken?'피격 '+p.taken:'완전 방어')+(p.block?'  ·  방어 '+Math.min(p.block,p.hit):'');
  if(p.taken){
   pulse(true);animate($('instrument'),[{backgroundColor:'#ff394f99'},{backgroundColor:'transparent'}],270);
  }
 };
 await Overdrive.play(p,reduced,cue=>{
  soundCue(cue,p);
  if(cue==='launch')kickLauncher();
  if(cue==='hit')contact();
  if(cue==='counter')counter();
 });
 $('healthNote').textContent='';
 // This is the sole turn commit. Independent reactions share this prediction.
 if(state.turn===1)firstReserve=p.next.reserve;
 battleLog.push({turn:state.turn,damage:p.dealt,fired,labels:pairs.filter((_,i)=>[p.frost,p.flare,p.life][i])});
 state=p.next;
 if(p.won||p.lost){result(p.won);return;}if(p.level){choose();return;}
 lock('idle');await draw();
}
$('go').onclick=()=>mode==='idle'?draw():shoot();$('crank').onclick=draw;
function modal(path,content){view=path;$('panel').dataset.view=path;$('insides').innerHTML=content;if(!$('panel').open)$('panel').showModal();$('panel').scrollTop=0;}
function closeDlg(){view=null;$('panel').close();}
$('panel').addEventListener('cancel',e=>{if(view!=='help')e.preventDefault();else view=null;});
function choose(){
 lock('choice');numbers(state);tone(440,880,.2);tone(660,1320,.3,'sine',.046,.12);
 let opts=perks.slice(2*state.stage-2,2*state.stage);modal('upgrade','<span class="tag">'+(state.stage+1)+'단계 진입</span><h2 id="paneTitle">부품 하나를 고르세요</h2><p>이번 전투가 끝날 때까지 적용돼요.</p><div class="perks">'+opts.map(o=>'<button class="chip" data-id="'+o.id+'">'+useOrb(o.icon)+'<div><b>'+o.name+'</b><span>'+o.desc+'</span></div></button>').join('')+'</div>');
 document.querySelectorAll('.chip').forEach(n=>n.onclick=()=>{if(mode!=='choice')return;state=upgrade(state,n.dataset.id);closeDlg();lock('idle');draw();});
}
function result(win){
 lock('result');[330,415,494,660].forEach((f,i)=>tone(win?f:f*.6,win?f:f*.38,.36,'triangle',.066,i*.09));
 let total=state.turn-1;
 const toad=state.kind==='toad', next=win&&!toad;
 const title=win?(toad?'용광로 냉각 완료!':'태엽 토끼 격파!'):'공방이 멈췄어요';
 const idea=toad?'불꽃을 모아 보내면 열이 빨리 차요. 노심이 열린 턴에 강한 조합을 쏘세요.':'두 번째 보스는 불꽃을 먹어요. 열을 3칸 채우면 다음 턴에 약점이 열립니다.';
 const name=toad?'용광로 두꺼비':'태엽 토끼';
 modal('result','<div class="report"><span class="tag">야간조 · 작업 일지</span><img src="'+(toad?'toad-closed.png':'bunny.svg')+'" alt=""><h2 id="paneTitle">'+title+'</h2><p>'+name+(win?' · 격파':' · 남은 체력 '+state.boss)+'</p><div class="session"><div><strong>'+total+'</strong>사용한 턴</div><div><strong>'+state.combos+'</strong>콤보 턴</div><div><strong>'+state.record+'</strong>최고 위력</div></div><p class="idea">'+idea+'</p>'+(next?'<button class="primary" id="nextBoss">02 · 용광로 두꺼비</button>':'')+'<button class="'+(next?'aux':'primary')+'" id="retry">이 보스 다시</button>'+(toad?'<button class="aux" id="returnRabbit">01 · 태엽 토끼</button>':'')+'</div>'+comboRecap());
 $('retry').onclick=()=>{const kind=state.kind;closeDlg();reset(kind);draw();};
 if(next)$('nextBoss').onclick=()=>{closeDlg();reset('toad');draw();};
 if(toad)$('returnRabbit').onclick=()=>{closeDlg();reset();};

}
$('how').onclick=()=>{
 const buffs=perks.filter(p=>state.items.includes(p.id)).map(o=>o.name);
 const recipes=['빙결 감전 +22 · 반격 차단','화염 폭풍 +30','회복 장벽 +12 · 회복 +6'];
 const multiplier=state.items.includes('focus')?3:2;
 const controls=vibrationAvailable?'상단에서 소리와 진동을 따로 켜고 끌 수 있어요.':'이 브라우저는 진동을 지원하지 않아요.';
 modal('help',`
  <h2 id="paneTitle">한 발 먼저, 한 알 나중에</h2>
  <div class="help-grid">
   <section>
    <p><b>손잡이</b>를 돌려 3개를 뽑고 <b>발사</b>하세요. 다음 턴부터는 자동으로 뽑아요.</p>
    <p><b>캡슐 한 개를 탭</b>하면 이번 공격에서 빠지고 다음 턴에 ${multiplier}배로 합류해요. 다시 탭하면 취소돼요.</p>
    <p>회복 후 반격을 받아요. 방어는 한 턴만 유지돼요.</p>
    ${state.kind==='toad'?'<p><b>용광로 두꺼비:</b> 닫힌 노심은 불꽃 피해를 흡수해요. 불꽃 효과 배율만큼 열이 오르며, 3칸이 차면 반격이 취소되고 다음 턴 피해가 60% 늘어요.</p>':''}
    ${buffs.length?'<p><b>장착 부품</b> '+buffs.join(', ')+'</p>':''}
   </section>
   <section>
    <h3>특별 조합</h3>
    ${recipes.map((text,i)=>'<div class="pair">'+useOrb(i*2)+useOrb(i*2+1)+'<span>'+text+'</span></div>').join('')}
    <p>같은 색 2개는 +10, 3개는 +34, 4개는 +72 피해를 더해요. 특별 조합과 중첩돼요.</p>
   </section>
  </div>
  <p class="device-note">${controls}</p>
  <div class="help-actions"><button class="primary" id="resume">계속하기</button><button class="aux" id="reset">처음부터 다시</button></div>`);
 $('resume').onclick=closeDlg;$('reset').onclick=()=>{modal('confirm','<h2 id="paneTitle">다시 시작할까요?</h2><p>이 판의 진행 기록과 부품이 사라져요.</p><button class="primary" id="doReset">새 게임</button><button class="aux" id="cancel">취소</button>');$('doReset').onclick=()=>{closeDlg();reset(state.kind);};$('cancel').onclick=closeDlg;};
};
document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.repeat&&!$('panel').open&&document.activeElement.tagName!=='BUTTON'){e.preventDefault();$('go').click();}});
reset();
