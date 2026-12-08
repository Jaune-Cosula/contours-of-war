import {terrain} from './terrain.mjs';
// Fictional game-balance parameters, not a physical sensor model.
export const settings={range:650,reconRange:900,expiry:60,step:50};
export function visibility(a,b,sample=terrain){
 const d=Math.hypot(a.x-b.x,a.y-b.y),range=a.type==='Recon Squad'?settings.reconRange:settings.range;
 if(d>range)return 0;
 const start=sample(a.x,a.y),end=sample(b.x,b.y);
 let opacity=0; const n=Math.max(1,Math.ceil(d/settings.step));
 for(let i=1;i<n;i++){const f=i/n,t=sample(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f);
 if(t.elevation>start.elevation+(end.elevation-start.elevation)*f+3)return 0;
 opacity+=({Forest:.12,Built:.18,Marsh:.03}[t.type]||0);}
 return Math.max(0,1-d/range*.65-opacity-(end.cover||0)*.35);
}
export function updateContacts(game,minute,sample=terrain){
 game.contacts??={Finland:{},'Soviet Union':{}};
 for(const side of ['Finland','Soviet Union']){
 const own=game.units.filter(u=>u.side===side),book=game.contacts[side];
 for(const target of game.units.filter(u=>u.side!==side)){
 const old=book[target.id],score=Math.max(0,...own.map(u=>visibility(u,target,sample)));
 if(score>.16){
 const confidence=Math.min(3,(old?.active?old.confidence:0)+1);
 const status=confidence===3?'Confirmed Contact':confidence===2?'Unidentified Contact':'Suspected Contact';
 const cell=confidence===3?25:confidence===2?100:200;
 book[target.id]={id:target.id,side:target.side,x:Math.round(target.x/cell)*cell,y:Math.round(target.y/cell)*cell,confidence,status,active:true,minute,type:confidence===3?target.type:null};
 if(side==='Finland'&&old?.status!==status)game.log.push('T'+game.turn+' · '+status+'.');
 }else if(old){
 if(minute-old.minute>=settings.expiry)delete book[target.id];
 else {if(old.active&&side==='Finland')game.log.push('T'+game.turn+' · Contact lost.');book[target.id]={...old,active:false,status:'Last Known Position'};}
 }
 }
 }
}
export function contactFrame(game,side='Finland'){return Object.values(game.contacts?.[side]||{}).map(c=>({...c}));}
