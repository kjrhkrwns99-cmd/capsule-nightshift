/* 캡슐 공방: 야간조 · deterministic core for the playable prototype */
(function (root) {
'use strict';
const caps = [
  {key:'snow',name:'얼음',a:7,b:6,h:0,c:'#82edff',light:'#ecffff',mid:'#44cfff',dark:'#0660b7'},
  {key:'bolt',name:'번개',a:15,b:0,h:0,c:'#ffdc63',light:'#fffad5',mid:'#ffc541',dark:'#be580d'},
  {key:'fire',name:'불꽃',a:19,b:0,h:0,c:'#ff8762',light:'#ffded2',mid:'#ff6747',dark:'#b6213e'},
  {key:'wind',name:'바람',a:11,b:3,h:0,c:'#75f4c3',light:'#e5fff4',mid:'#35eeb6',dark:'#03726e'},
  {key:'guard',name:'강철',a:6,b:13,h:0,c:'#bda3ff',light:'#f0e6ff',mid:'#a081fc',dark:'#5732cb'},
  {key:'heart',name:'하트',a:6,b:0,h:10,c:'#ff90bd',light:'#ffecfa',mid:'#ff79ac',dark:'#b71f68'}
];
const perks = [
  {id:'focus',name:'과충전',desc:'보관 캡슐의 다음 턴 효과가 2배에서 3배로 올라요.',icon:1},
  {id:'shell',name:'방열판',desc:'매 턴 받는 피해가 4씩 줄어요.',icon:4},
  {id:'echo',name:'메아리',desc:'조합이나 같은 색 보너스가 터지면 추가로 22 피해를 줘요.',icon:2},
  {id:'repair',name:'자가 수리',desc:'지금 체력 18을 회복하고, 매 턴 공격 전에 3씩 회복해요.',icon:5}
];
const HP=400, MAX=72;
const phases=[[9,13,17,0,16],[17,22,0,26,19],[21,29,15,0,28]];
const phase=hp=>hp<=HP/3?2:hp<=HP*2/3?1:0;
function start(){return {hp:MAX,boss:HP,turn:1,reserve:null,items:[],combos:0,damage:0,record:0,stage:0,hand:[],hold:-1};}
function roll(s,rng=Math.random){
  if (s.turn===1) return [0,1,2];
  if (s.turn===2) return [3,4,5];
  let hand=Array.from({length:3},()=>Math.floor(rng()*6));
  if (s.turn%3===0 && s.reserve!==null && rng() < .48) hand[1]=s.reserve^1;
  if (s.turn%5===0 && !hand.includes(4) && !hand.includes(5)) hand[2]=rng()>.5?4:5;
  return hand;
}
function intent(s){
  const n=phases[phase(s.boss)][(s.turn-1)%5];
  return {amount:n,name:!n?'태엽 감기':n>=24?'거대 망치':n>=13?'톱니 돌진':'주먹 공격'};
}
function predict(s) {
  const bank=s.reserve, mult=s.items.includes('focus')?3:2, hit=intent(s).amount;
  let points=0, block=s.items.includes('shell')?4:0, heal=s.items.includes('repair')?3:0;
  const counts=Array(6).fill(0), shots=[], effects=[];
  function add(type,weight,from){const p=caps[type];counts[type]++;points+=weight*p.a;block+=weight*p.b;heal+=weight*p.h;shots.push({type,weight,from});}
  s.hand.forEach((type,i)=>{if(i!==s.hold)add(type,1,i);});
  if (bank!==null) add(bank,mult,3);
  const frost=counts[0]*counts[1]>0, flare=counts[2]*counts[3]>0, life=counts[4]*counts[5]>0;
  if(frost){points+=22;effects.push('빙결 감전');}
  if(flare){points+=30;effects.push('화염 폭풍');}
  if(life){points+=12;heal+=6;effects.push('회복 장벽');}
  for(const c of counts)if(c>1){points+=[0,0,10,34,72][c];effects.push('같은 색 ×'+c);}
  if(effects.length&&s.items.includes('echo'))points+=22;
  let dealt=Math.min(points,s.boss), won=dealt>=s.boss;
  const actualHeal=Math.min(MAX-s.hp,heal), taken=(won||frost)?0:Math.max(0,hit-block);
  const newHP=Math.max(0,s.hp+actualHeal-taken);
  const next={...s,reserve:s.hold<0?null:s.hand[s.hold],hp:newHP,boss:s.boss-dealt,
    turn:s.turn+1,combos:s.combos+(effects.length?1:0),record:Math.max(s.record,points),
    damage:s.damage+dealt,hand:[],hold:-1,stage:phase(s.boss-dealt)};
  return {shots,effects,points,block,heal,actualHeal,dealt,taken,newHP,next,hit,frost,flare,life,won,lost:newHP===0,level:(!won&&newHP>0&&s.stage!==next.stage)};
}
function upgrade(s,id){const set=perks.slice(2*s.stage-2,2*s.stage);if(!set.some(x=>x.id===id)||s.items.length!==s.stage-1)return s;
return {...s,hp:Math.min(MAX,s.hp+(id==='repair'?18:0)),items:[...s.items,id]};}
const api={caps,perks,HP,MAX,start,roll,intent,predict,upgrade,phase};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.Workshop=api;
})(globalThis);

