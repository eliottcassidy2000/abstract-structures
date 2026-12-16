# Exact intermediate Collatz center budgets for mask 9

In the grouped-center model of length 888D and distance 192D, let K be the optimal extra-center count, Q=S+B the original cut credit, and ε=4K+Q−1872D. Write F for the full mask-9 stock at mandatory centers or centers of original price exceeding four. For D=4,16,64,256,1024, on **both** rails, and for every surplus budget k≥0, the exact maximum mask-9 quota **up to the reference quota 34D** is

    min(34D, F + ε/2 + 2k).

This fills the intermediate budgets between the [minimum-center maximum-mask-9 bank](https://github.com/eliottcassidy2000/math/blob/b588edad45c6d81017135d3f5abc207676c2c46b/research/weil-collatz-all-powers-four-optimal-mask9-six-phase-clock.md) and full recovery of the reference quota. At D=256, for example, ten extra centers retain 8,683 on plus and 8,682 on minus; the last reference reads are recovered with 21 extra centers. The construction actually returns to the entire reference vector once the ceiling hits 34D. This theorem covers the listed widths, not every power of four or the unrestricted quota beyond 34D.

## Cut and fill

For the secondary price p/2+1_(mask=9), the cut credit is Q/2+F: there are no mask-9 products at a price-four center at these widths, while an extra price-two center carrying mask 9 has one such product and exactly meets secondary price two. A center of price greater than four contributes its original bonus divided by two plus all its mask-9 reads. This gives x_9≤2(K+k)+Q/2+F−936D=F+ε/2+2k, exactly. The stock absence is asserted in the replay.

To attain it start with all forced and premium centers. Buy t=min(34D−F, ε/2+2k) price-two centers that each carry one new mask-9 product, prioritizing zero-price masks 96 and 530. Then apply the six-mask exchange to the remaining deficit against the reference vector and fill the price-four shapes in the same priority order. The distance follows because both one-unit endpoints of the six-mask segment satisfy all distance cuts; the integer position is inside that segment. The inventory test checks all zero-price quotas at the same bought centers and uses whole counts of distinct products, not a relaxed fractional argument. Once the reference is feasible, any larger surplus budget needs no new witness.

The floor-sum census and price-four template are adapted from the [all-width minimum-center proof](https://github.com/eliottcassidy2000/math/blob/7255cae986a3b8def990943c3161d9126257c698/research/collatz-widened-center-cut-attained-at-every-power-of-four.md), which gives the K values and the base construction; the additional price-two purchases are the new check. The certificate tests every intermediate integer budget before saturation. It makes no claim about Collatz convergence, physical factor aperture, or a different fault model.

```js

const Z=[[1,1,0],[21,11,102],[26,11,153],[27,22,51],[126,121,51],[156,121,357],[216,121,969],[336,121,2193],[16,11,51],[36,11,255]];
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,lcm=(a,b)=>a/gcd(a,b)*b;
const mod=(x,y)=>(x%y+y)%y, ceil=(x,y)=>x>=0n?(x+y-1n)/y:x/y;
const divs=n=>{let v=[];for(let d=1;d*d<=n;d++)if(n%d===0){v.push(d);if(d*d!==n)v.push(n/d);}return v};
const mu=n=>{let s=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0}return n>1?-s:s;};
const P=new Map();
for(let i=0;i<10;i++)for(let j=1;j<=30;j++){
 const [a,b]=Z[i],n=j*a*242/b;if(!Number.isInteger(n))throw Error("phase");
 if(n===7502)throw Error("cap boundary");if(n>7502)continue;
 P.set(n,[...(P.get(n)??[]),i]);
}
const H=new Map(), W=new Map([[3,4],[5,4],[9,2],[36,2],[48,4],[72,4],[208,4],[260,2],[386,4],[768,2]]);
for(const [n,L] of P)for(const d of divs(n)) H.set(d,[...(H.get(d)??[]),[n,L]]);
const Q=Z.reduce((u,[a])=>lcm(u,242n*BigInt(a)),1n);
const cmp=([a,b],[c,d])=>a<c?-1:a>c?1:b<d?-1:b>d?1:0;

const A=[1,2,3,4,5,8,9,10,16,18,32,36,48,64,72,80,96,128,144,208,256,257,258,260,386,512,520,530,584,768];
const X=[34,24,48,0,62,14,34,24,0,0,0,96,72,0,24,0,24,24,24,72,0,14,0,34,72,0,24,24,72,72];
const F=new Map(), base=Array(A.length).fill(0n);
const ep=Z.flatMap(([a,b,d])=>{const h=Q/(242n*BigInt(a)),x=h*BigInt(d-b);return [x,x+12n*BigInt(b)*h]});
const E=[...new Set(ep)].sort((a,b)=>a<b?-1:1);
for(let i=0;i+1<E.length;i++){
 const L=E[i],R=E[i+1], I=Z.reduce((s,_,j)=>s|((ep[2*j]<=L&&L<ep[2*j+1])?1<<j:0),0);
 for(const [d,rows] of H){
  const v=A.map(()=>0);let seed=false;
  for(const [n,J] of rows){const a=J.reduce((s,j)=>s|(I&(1<<j)),0);if(!a)continue;if(!A.includes(a))throw Error("new mask "+a);v[A.indexOf(a)]++;seed||=n===4752&&a===584;}
  if(v.every(x=>!x))continue;
  const phi=divs(d).reduce((s,e)=>s+mu(d/e)*e,0),c=(R-L)*BigInt(phi);
  if(seed){v.forEach((x,j)=>base[j]+=BigInt(x)*c);continue;}
  const k=v.join();F.set(k,(F.get(k)??0n)+c);
 }
}
const cost=v=>v.reduce((s,x,j)=>s+x*(W.get(A[j])??0),0), opts=[];
const pos=base.slice();
for(const [k,n] of F){const v=k.split(',').map(Number),w=cost(v);
 if(w>4)v.forEach((x,j)=>pos[j]+=BigInt(x)*n);
 if(w===4)opts.push([v,n]);
}
const dot=(a,b)=>{let x=a&b,t=0;for(;x;x&=x-1)t^=1;return t};
const priced=v=>v.flatMap((x,j)=>W.has(A[j])&&x?[[A[j],x]]:[]).join(':');
const y=X.map((x,j)=>x+([5,8,257].includes(A[j])?1:[1,9,260].includes(A[j])?-1:0));
for(const z of [X,y]){
 if(z.reduce((a,b)=>a+b)!==888||z[A.indexOf(584)]!==72||z.some(v=>v<0))throw Error('base vector');
 for(let i=1;i<1024;i++)if(z.reduce((s,x,j)=>s+dot(A[j],i)*x,0)<192)throw Error('distance');
}
const T=Number(Q);
const stockTemplate=(neg)=>{
 const s=neg?-1n:1n,M=neg?1536n*242n*2000n-373421865n-12n:373421865n,r=M%242n;
 const ep=Z.flatMap(([a,b,d])=>{const h=Q/(242n*BigInt(a)),u=h*(r*BigInt(a)+BigInt(neg?12*(a-b)-d:d)-s*BigInt(b)),v=h*s*BigInt(b);return [[u,v],[u+12n*BigInt(b)*h,v]]});
 const E=[...new Map(ep.map(x=>[x.join(),x])).values()].sort(cmp),toId=new Map(E.map((p,i)=>[p.join(),i]));
 if(E.some((p,i)=>i&&4n*p[0]+p[1]<4n*E[i-1][0]+E[i-1][1]))throw Error('unstable');
 const atoms=new Map(),types=[],idx=new Map(),work=[];
 function atom(i,e){
  const key=[i,e].join();if(!atoms.has(key)){
   const [x,y]=E[i].map(n=>BigInt(e)*n),a=mod(x,Q),b=mod(y,Q);
   atoms.set(key,[atoms.size,Number((x-a)/Q),Number((y-b)/Q),Number(a),Number(b)]);
  }
  return atoms.get(key)[0];
 }
 for(let i=0;i+1<E.length;i++){
  const m=Z.reduce((s,_,j)=>s|((toId.get(ep[2*j].join())<=i&&i<toId.get(ep[2*j+1].join()))?1<<j:0),0);
  for(const [d,rows] of H){
   const v=A.map(()=>0);let seed=false;
   for(const [n,J] of rows){const a=J.reduce((s,j)=>s|(m&(1<<j)),0);if(!a)continue;const k=A.indexOf(a);if(k<0)throw Error('unexpected mask');v[k]++;seed||=n===4752&&a===584;}
   if(v.every(x=>!x))continue;
   const key=[Number(seed),...v].join();
   if(!idx.has(key)){idx.set(key,types.length);types.push({v,seed,p:cost(v),shape:priced(v)})}
   const id=idx.get(key);
   for(const e of divs(d)){let u=mu(d/e);if(u)work.push([id,atom(i,e),atom(i+1,e),u]);}
  }
 }
 const med=types.map((t,i)=>i).filter(i=>!types[i].seed&&types[i].p===4).sort((a,b)=>types[b].v[A.indexOf(96)]-types[a].v[A.indexOf(96)]||types[b].v[A.indexOf(530)]-types[a].v[A.indexOf(530)]);
 return (D,extra)=>{
  if(!Number.isSafeInteger(D)||D<4||D>T+3)throw Error('representative');
  const val=[...atoms.values()].map(([i,l,c,a,b])=>{
   const y=a*D+b;if(!Number.isSafeInteger(y))throw Error('unsafe');
   const rem=y%T;return l*D+c+(y-rem)/T+Number(rem>0);
  });
  const N=types.map(()=>0);
  for(const [id,l,r,u] of work){N[id]+=u*(val[r]-val[l]);if(!Number.isSafeInteger(N[id]))throw Error('unsafe stock sum');}
  for(let i=0;i<N.length;i++)if(N[i]&&!types[i].seed&&types[i].p===4&&types[i].v[A.indexOf(9)])throw Error("medium has mask 9");
  let S=0,B=0,chosen=0;const cap=A.map(()=>0),seed=A.indexOf(584);
  for(let i=0;i<N.length;i++){
   const n=N[i],t=types[i];if(n<0)throw Error('stock');
   if(t.seed){S+=t.p*n;t.v.forEach((x,j)=>cap[j]+=x*n);}
   else if(t.p>4){B+=(t.p-4)*n;chosen+=n;t.v.forEach((x,j)=>cap[j]+=x*n);}
  }
  if(cap[seed]!==72*D)throw Error('forced stock');
  const slack=((S+B-1872*D)%4+4)%4, j9=A.indexOf(9), j96=A.indexOf(96), j530=A.indexOf(530);
  let delta=34*D-cap[j9], toBuy=Math.min(delta,slack/2+2*extra), t=toBuy;
  if(toBuy>0){
    const ii=types.map((v,i)=>i).filter(i=>N[i]>0&&!types[i].seed&&types[i].p===2&&types[i].v[j9]===1).sort((a,b)=>types[b].v[j96]-types[a].v[j96]||types[b].v[j530]-types[a].v[j530]);
    for(const i of ii){const k=Math.min(t,N[i]);chosen+=k;types[i].v.forEach((x,j)=>cap[j]+=k*x);delta-=k;t-=k;if(!t)break;}
    if(t)throw Error('lack low centers');
  }
  const tgt=X.map((x,j)=>x*D+delta*([5,8,257].includes(A[j])?1:[1,9,260].includes(A[j])?-1:0));
  if(delta<0||delta>D)throw Error('distance region');
  const need=a=>tgt[A.indexOf(a)]-cap[A.indexOf(a)],req=new Map();
  for(const a of [48,72,3,5,386,208])req.set(a+',1',need(a));
  req.set('36,1:260,1',need(260));req.set('36,2',Math.ceil((need(36)-need(260))/2));req.set('768,2',Math.ceil(need(768)/2));
  for(const i of med){
   const {v,shape}=types[i],q=req.get(shape),n=N[i];
   if(q===undefined||q<0)throw Error('shape');const m=Math.min(q,n);chosen+=m;req.set(shape,q-m);
   for(let j=0;j<A.length;j++)cap[j]+=m*v[j];
  }
  if([...req.values()].some(Boolean))throw Error('missing priced shape');
  return {D,neg,extra,toBuy,delta,chosen,lower:Math.ceil((1872*D-S-B)/4),miss:A.map((a,j)=>[a,tgt[j]-cap[j]]).filter(([a,d])=>d>0)};
 };
};
const plus=stockTemplate(false),minus=stockTemplate(true);


let checked=0;
for(const D of [4,16,64,256,1024])for(const bank of [plus,minus])for(let k=0;k<=Math.ceil(D*15/182)+2;k++){
 const v=bank(D,k);if(v.chosen>v.lower+k||v.miss.length)throw Error(JSON.stringify(v));checked++;
}
if(checked!==262)throw Error("count");

```
