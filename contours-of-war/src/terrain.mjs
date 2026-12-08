export const cellSize=50;
let real=null;
export function setTerrain(data=null){real=data;}
export function terrain(x,y){
 if(real){const i=Math.min(real.height-1,Math.max(0,Math.floor(y/10)))*real.width+Math.min(real.width-1,Math.max(0,Math.floor(x/10)));const type=real.classes[real.types[i]];return {type,elevation:real.elevation[i]/10,movementCost:{Water:Infinity,Road:.8,Field:1,Marsh:2.4,Forest:1.55,Rock:1.9,Built:1.8}[type],cover:{Water:0,Road:.1,Field:.15,Marsh:.3,Forest:.7,Rock:.5,Built:.6}[type],passable:type!=='Water'};}

 const h=82+23*Math.sin(x/650)*Math.cos(y/720)+15*Math.sin((x+y)/430)+8*Math.cos((x-2*y)/510);
 const lake=((x-850)/490)**2+((y-2800)/800)**2<1;
 const pond=((x-3250)/270)**2+((y-850)/390)**2<1;
 const road=Math.abs(y-(1850+260*Math.sin(x/650)))<28 || Math.abs(x-(2500+190*Math.sin(y/600)))<22;
 const field=((x-1650)/650)**2+((y-850)/430)**2<1 || ((x-3100)/510)**2+((y-2600)/540)**2<1;
 const wet=Math.sin(x/320)+Math.cos(y/440)<-1.25;
 const type=lake||pond?'Water':road?'Road':field?'Field':wet?'Marsh':'Forest';
 return {elevation:Math.round(h),type,movementCost:{Water:Infinity,Road:0.8,Field:1,Marsh:2.4,Forest:1.55}[type],cover:{Water:0,Road:0.1,Field:0.15,Marsh:0.3,Forest:0.7}[type],passable:!(lake||pond)};
}
export function clearSegment(a,b){const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/4));for(let i=0;i<=n;i++){const f=i/n;if(!terrain(a.x+(b.x-a.x)*f,a.y+(b.y-a.y)*f).passable)return false;}return true;}
export function nearestLand(p,size,used=[]){for(let r=0;r<=size;r+=10){for(let a=0;a<Math.max(1,Math.ceil(r/5));a++){const angle=a*2*Math.PI/Math.max(1,Math.ceil(r/5));const q={x:Math.round(p.x+r*Math.cos(angle)),y:Math.round(p.y+r*Math.sin(angle))};if(q.x>=0&&q.y>=0&&q.x<size&&q.y<size&&terrain(q.x,q.y).passable&&used.every(u=>Math.hypot(u.x-q.x,u.y-q.y)>25))return q;}}throw Error('No deployment land');}
export function route(start,end,size){
 const cellSize=real?20:50;
 const n=Math.ceil(size/cellSize), idx=(x,y)=>y*n+x, pos=i=>({x:(i%n+.5)*cellSize,y:(Math.floor(i/n)+.5)*cellSize});
 const to=p=>idx(Math.min(n-1,Math.max(0,Math.floor(p.x/cellSize))),Math.min(n-1,Math.max(0,Math.floor(p.y/cellSize))));
 const a=to(start),b=to(end); if(!terrain(end.x,end.y).passable)return null; if(clearSegment(start,end)&&Math.hypot(start.x-end.x,start.y-end.y)<cellSize)return [end];if(!clearSegment(start,pos(a))||!clearSegment(pos(b),end))return null;
 const q=[],g=new Map([[a,0]]),prev=new Map(),closed=new Set(); const heuristic=i=>Math.hypot(pos(i).x-pos(b).x,pos(i).y-pos(b).y)*.8;
 const push=i=>{const v={i,f:g.get(i)+heuristic(i)};let k=q.length;q.push(v);while(k){const p=(k-1)>>1;if(q[p].f<=v.f)break;q[k]=q[p];k=p;}q[k]=v;};const pop=()=>{const v=q[0],last=q.pop();if(q.length){let k=0;while(k*2+1<q.length){let j=k*2+1;if(j+1<q.length&&q[j+1].f<q[j].f)j++;if(q[j].f>=last.f)break;q[k]=q[j];k=j;}q[k]=last;}return v.i;};push(a);
 while(q.length){const i=pop();if(closed.has(i))continue;if(i===b){const out=[end];let k=b;while(k!==a){out.unshift(pos(k));k=prev.get(k);}if(real)out.unshift(pos(a));return out;}closed.add(i);const x=i%n,y=Math.floor(i/n),p=pos(i);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=n||yy>=n)continue;const j=idx(xx,yy),r=pos(j),t=terrain(r.x,r.y);if(!t.passable||!clearSegment(p,r))continue;const cost=g.get(i)+Math.hypot(dx,dy)*cellSize*t.movementCost*(1+Math.abs(t.elevation-terrain(p.x,p.y).elevation)/40);if(cost<(g.get(j)??Infinity)){g.set(j,cost);prev.set(j,i);push(j);}}}return null;
}
