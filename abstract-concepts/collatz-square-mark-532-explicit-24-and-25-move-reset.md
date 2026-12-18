# Three named reset budgets raise the fixed-price Collatz coefficient to 532

In the positive square-mark cycle restriction, let k count odd steps, h halvings, and m square-marked exits. Continuing [the sharp 7433 relaxation](https://github.com/eliottcassidy2000/math/blob/70fb281898c0698628e9538c67a4c3d16ec707a5/research/collatz-refine-only-one-reset-sharp-7433.md), the exact finite certificate now gives

    25k + 38h ≥ 532m.

(The preceding bound in these same units was 530+13/14.) This restricts square-mark density, not cycle periods or deterministic descent.

Retain the exact transport only from the same known low source, state 2247. Instead of retaining only (odd steps, halvings)=(10,14), retain all words costing <808: these are (10,14), (9,15), and (11,14), costing 782,795,807. Indeed length ≥26 requires at least 15 halvings because its first exponent is 4, hence costs ≥845. At total length 24 one must have g≤10, at 25 one must have g≤11, and direct substitution gives precisely those three cheaper pairs. All other reset words can use the generic price 808. The terminal incoming exponent is odd because a square-marked odd target is 2 mod 3. Retain the existing local mod-81 and mod-4096 co-root checks, exact mod-1265 transport for low destinations, the old high wildcard phases, and the mod-7 checks on named transitions.

The middle case (9,15) has 91 words after the last-odd condition. In the old slack window ≤40 only three lifted arcs survive, all from the same exponent word `411112131`, to exponent 4 at address 716. The single (11,14) word puts nothing at slack ≤40. The old 13-mark sharpness walk no longer passes at its earlier price. From the 218,133 retained arcs, the replay constructs an integer potential of maximum 37 satisfying F(v)≥F(u)+2w−s, where w is mark count and s is old reduced slack. For discarded arcs s≥41; since w≤2 and F≥0, those inequalities hold as well. Summing around the cycle proves the bound. No optimality is claimed for the new relaxation.

## Replay

Prepend the base graph and potential definitions through G and d from [Euler's 530 graph](https://github.com/eliottcassidy2000/math/blob/80636e93b264c30580ac500044fea1e78d0cec06/research/collatz-square-mark-mod7-breaks-the-530-face.md). Then replace its final lift by the following code.

```js

function calc(delta){

const V=7*G.N+2,A=V-2,B=V-1, J=Array.from({length:V},()=>[]), edge=[];
const pairs=new Set(["1442,1892","1892,1577","1577,1442"]),sq=new Set([0,1,2,4]); const add=(u,v,s,w)=>{if(s<0)throw Error([u,v,s,w]);if(s<=40){J[u].push([v,s,w]);edge.push([u,v,s,w]);}};
for(const [i,j,n,g,wrd] of G.E){const s=25*g+38*(n-g)-530+d[i]-d[j];if(s<0)throw Error("bad old potential");if(s>40)continue;
 if(s===0&&pairs.has(i+","+j)){for(let x=0;x<7;x++){let y=x;for(const e of wrd)y=(3*y+1)*[1,4,2][e%3]%7;if(sq.has((5*x+1)*4%7)&&sq.has((5*y+1)*4%7))add(7*i+x,7*j+y,s,1);}}
 else for(let x=0;x<7;x++)for(let y=0;y<7;y++)add(7*i+x,7*j+y,s,1);
}
for(let i=0;i<G.N;i++){const a=i<10120?2+2*Math.floor(i/1265):18+2*(i-10120);const g=Math.max(4,(24-a)/2),h=Math.max(24-g,a+g-1);const cap=25*g+38*h-530;
 for(let x=0;x<7;x++){add(7*i+x,A,d[i]+cap+(i===2247?delta:0),1);if(i<1265)add(7*i+x,B,d[i]+318,2);add(A,7*i+x,-d[i],0);add(B,7*i+x,-d[i],0);}}


const [M,src,R0]=[1265,2247,982],ps=[5,11,23,7],S=ps.map(p=>new Set(Array.from({length:p},(_,x)=>x*x%p)));
const inv=(v,m)=>{for(let j=1;j<m;j++)if(j*v%m===1)return j;throw Error("inverse")};
const image=(r,w,m)=>{for(const e of w)r=(3*r+1)*inv(pw(e,m),m)%m;return r};
const hit=(e,x,j)=>{const p=ps[j],b=pw(e,p);return S[j].has(((b+3)*(x%p)+1)*inv(b,p)%p)};
let stats=[];
for(let g=4;g<=20;g++)for(let h=Math.max(24-g,4+g-1);25*g+38*h<782+delta;h++){
 const cost=25*g+38*h, stat=[g,h,cost,0,0,[]];
 for(const w of comp(h-4,g-1))if(w.at(-1)&1){
  stat[3]++;const word=[4,...w],r=image(R0,word,M);
  for(let c=2;c<=70;c+=2){
  if(!local(4,w,c,81,3)||!local(4,w,c,4096,2))continue;
  if(c<18&&![0,1,2].every(j=>hit(c,r,j)))continue;
  const k=c<18?(c/2-1)*M+r:8*M+(c-18)/2;
  const s=d[src]+cost-530-d[k];
  for(let x=0;x<7;x++){const y=image(x,word,7);if(!hit(4,x,3)||!hit(c,y,3))continue;
   add(7*src+x,7*k+y,s,1);stat[4]++;if(s<=40)stat[5].push([w.join(""),c,r,x,y,s]);
  }
  }
 }stats.push(stat);
}
let R=[];
for(const [a,b] of [[1,2]]) {
 let t=new Int32Array(V),q=new Uint8Array(V).fill(1),Q=Array.from({length:V},(_,i)=>i),fail=false;
 for(let l=0;l<Q.length&&!fail;l++){
  const i=Q[l];q[i]=0;
  for(const [j,s,w] of J[i]){let z=t[i]+b*w-a*s;if(z<=t[j])continue;
   if(z>3000){fail=true;break;}t[j]=z;if(!q[j]){Q.push(j);q[j]=1;}}
 }
 const mx=Math.max(...t);R.push([a,b,fail?"fail":mx, mx+2*b<=41*a]);if(fail)break;
}
return {stats,R,edges:edge.length};}
const r=calc(26); if(JSON.stringify(r.R)!=='[[1,2,37,true]]'||r.edges!==218133)throw Error(JSON.stringify(r));
console.log(r);
```

## Stronger exact coefficient: 533

One more cost layer gives `25k + 38h ≥ 533m`. Keep the same source and additionally name the (8,16) pair at price 808; the cheapest other option is now (10,15) at price 820. The deferred pair is unchanged. The replay checks 340,099 lifted edges, retaining reduced slack at most 90. The potential has maximum 57 and verifies F(v)≥F(u)+3w−s. All omitted edges satisfy it since s≥91 and 57+6<91. A search at 13/4 did not stabilize below the test cap; that is not a sharpness proof.

Use the same base G and d, with the replacement lift below.

```js

function calc(delta){

const V=7*G.N+2,A=V-2,B=V-1, J=Array.from({length:V},()=>[]), edge=[];
const pairs=new Set(["1442,1892","1892,1577","1577,1442"]),sq=new Set([0,1,2,4]); const add=(u,v,s,w)=>{if(s<0)throw Error([u,v,s,w]);if(s<=90){J[u].push([v,s,w]);edge.push([u,v,s,w]);}};
for(const [i,j,n,g,wrd] of G.E){const s=25*g+38*(n-g)-530+d[i]-d[j];if(s<0)throw Error("bad old potential");if(s>90)continue;
 if(s===0&&pairs.has(i+","+j)){for(let x=0;x<7;x++){let y=x;for(const e of wrd)y=(3*y+1)*[1,4,2][e%3]%7;if(sq.has((5*x+1)*4%7)&&sq.has((5*y+1)*4%7))add(7*i+x,7*j+y,s,1);}}
 else for(let x=0;x<7;x++)for(let y=0;y<7;y++)add(7*i+x,7*j+y,s,1);
}
for(let i=0;i<G.N;i++){const a=i<10120?2+2*Math.floor(i/1265):18+2*(i-10120);const g=Math.max(4,(24-a)/2),h=Math.max(24-g,a+g-1);const cap=25*g+38*h-530;
 for(let x=0;x<7;x++){add(7*i+x,A,d[i]+cap+(i===2247?delta:0),1);if(i<1265)add(7*i+x,B,d[i]+318,2);add(A,7*i+x,-d[i],0);add(B,7*i+x,-d[i],0);}}


const [M,src,R0]=[1265,2247,982],ps=[5,11,23,7],S=ps.map(p=>new Set(Array.from({length:p},(_,x)=>x*x%p)));
const inv=(v,m)=>{for(let j=1;j<m;j++)if(j*v%m===1)return j;throw Error("inverse")};
const image=(r,w,m)=>{for(const e of w)r=(3*r+1)*inv(pw(e,m),m)%m;return r};
const hit=(e,x,j)=>{const p=ps[j],b=pw(e,p);return S[j].has(((b+3)*(x%p)+1)*inv(b,p)%p)};
let stats=[];
for(let g=4;g<=20;g++)for(let h=Math.max(24-g,4+g-1);25*g+38*h<782+delta;h++){
 const cost=25*g+38*h, stat=[g,h,cost,0,0,[]];
 for(const w of comp(h-4,g-1))if(w.at(-1)&1){
  stat[3]++;const word=[4,...w],r=image(R0,word,M);
  for(let c=2;c<=70;c+=2){
  if(!local(4,w,c,81,3)||!local(4,w,c,4096,2))continue;
  if(c<18&&![0,1,2].every(j=>hit(c,r,j)))continue;
  const k=c<18?(c/2-1)*M+r:8*M+(c-18)/2;
  const s=d[src]+cost-530-d[k];
  for(let x=0;x<7;x++){const y=image(x,word,7);if(!hit(4,x,3)||!hit(c,y,3))continue;
   add(7*src+x,7*k+y,s,1);stat[4]++;if(s<=90)stat[5].push([w.join(""),c,r,x,y,s]);
  }
  }
 }stats.push(stat);
}
let R=[];
for(const [a,b] of [[1,3]]) {
 let t=new Int32Array(V),q=new Uint8Array(V).fill(1),Q=Array.from({length:V},(_,i)=>i),fail=false;
 for(let l=0;l<Q.length&&!fail;l++){
  const i=Q[l];q[i]=0;
  for(const [j,s,w] of J[i]){let z=t[i]+b*w-a*s;if(z<=t[j])continue;
   if(z>3000){fail=true;break;}t[j]=z;if(!q[j]){Q.push(j);q[j]=1;}}
 }
 if(!fail&&edge.some(([i,j,s,w])=>t[j]<t[i]+b*w-a*s))throw Error('replay');
 const mx=Math.max(...t);R.push([a,b,fail?"fail":mx, mx+2*b<=91*a]);if(fail)break;
}
return {stats,R,edges:edge.length};}
const a=calc(38); if(a.edges!==340099||JSON.stringify(a.R)!=='[[1,3,57,true]]')throw Error(JSON.stringify(a));
console.log(a);
```
