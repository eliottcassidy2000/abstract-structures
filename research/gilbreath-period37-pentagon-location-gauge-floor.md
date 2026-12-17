# Period-37 pentagon location: exact gauge floor

With the exact signed period-37 comparison cover, the best fixed choice of upper sheets leaves **315 colliding pentagon pairs** when the report is an unordered bag of signed colors. There are exactly two minimizing choices modulo global reversal, masks **70844 and 105457**. These are the two *perfect quadrilateral* bag gauges; they are not perfect for pentagons. If cyclic color order is retained in addition to the signed bag, **714** gauges eliminate all pentagon collisions. The two quadrilateral bag gauges leave 108 in that ordered pentagon test.

Inputs: [signed cover and colors](https://github.com/eliottcassidy2000/math/blob/b2c9d5aa08d2b32ddc49b43bf29a32684c2317f6/research/gilbreath-37-clock-antipodal-color-switches-and-three-42-prisms.md), [pentagon fiber enumeration](https://github.com/eliottcassidy2000/math/blob/017f6c026d14d10c517931f61ed7df0e546c5cb6/research/gilbreath-period37-pentagon-lift-types-and-two-sign-bottleneck.md), [fixed XOR for lift type, not location](https://github.com/eliottcassidy2000/math/blob/b12942a10e0551aef7c8f003a9cf80e4f54bf99b/research/gilbreath-period37-pentagon-fixed-xor-mask.md), [quadrilateral calibration and Frobenius](https://github.com/eliottcassidy2000/math/blob/f8b687fee1c2a6eb9227db07d3303b773c71391e/research/heraclitus-period37-quadrilateral-sheet-gauge-location.md). The two minimizing bag frames are therefore exchanged by Frobenius even though the optimal score is invariant.

## Counting argument

Once a bare color bag or cyclic word is fixed, compare each unordered pair of physical cycles in that fiber. Opposite lift types cannot collide because the full calibrated sign XOR is gauge invariant. For a same-type pair, a matching of equally colored occurrences gives one affine GF(2) equation per edge: XOR the four endpoint gauge bits and require the XOR of the two native signs. With distinct colors there is one matching; with repeats take the union of all matching systems and count each gauge only once per pair. This is equivalent to equality of the signed multisets: it neither pairs repeated colors by fiat nor assumes their signs have any fixed order. In the cyclic mode only the *bare colors* carry cyclic order.

The table counts physical pairs, not ambiguous reports; a report with three coinciding cycles contributes three.

| Observer | Same-type pairs | Native collisions | Minimum | Maximum | Gauges attaining minimum |
|---|---:|---:|---:|---:|---:|
| Signed bag plus cyclic colors | 360 | 76 | 0 | 200 | 714 |
| Signed bag only | 10,368 | 2,071 | 315 | 4,604 | 2 |

Normalize vertex 18 to zero. Row reduce each system over the remaining 17 bits. A consistent system is one affine space; its free coordinates enumerate its points by Gray order, and a per-pair stamp deduplicates different matchings. The bag case has 72 same-type pairs with repeated colors. Across all gauges the total collision counts are 9,437,184 with cyclic colors and 288,423,936 without. The quadrilateral unordered replay recovers exactly 73 native collisions, maximum 163 and the claimed two perfect gauges.

## Exact JavaScript replay

```js

const q=1<<18;
function m(a,b){let c=0;while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&q)a^=262273}return c}
function M([a,b],[c,d]){const t=m(b,d);return [m(a,c)^m(t,2048),m(a,d)^m(b,c)^t]}
function P(u,n){let v=[1,0];while(n){if(n&1)v=M(v,u);u=M(u,u);n>>=1}return v}
const t=Array.from({length:37},(_,i)=>P([217303,134320],i)[1]),g=P([2,0],1533)[0],idx=new Map(Array.from({length:171},(_,i)=>[P([g,0],i)[0],i]));
const C=Array.from({length:19},()=>Array(19));for(let i=1;i<=18;i++)for(let j=i+1;j<=18;j++){const iv=P([m(t[i],t[j]),0],q-2)[0];C[i][j]=C[j][i]=[j-i,i+j].map(k=>idx.get(P([m(t[k],iv),0],511)[0]))}
const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]];
const key=(w,cyc)=>{if(!cyc)return w.slice().sort((a,b)=>a-b).reduce((h,x)=>171*h+x);let h=Infinity;for(let i=0;i<w.length;i++)for(let d of [1,-1]){let v=0;for(let z=0;z<w.length;z++)v=171*v+w[(i+d*z+w.length)%w.length];h=Math.min(h,v)}return h};
function get(n,cyc){
 const pp=perm(Array.from({length:n-1},(_,i)=>i+1)).filter(p=>p[0]<p.at(-1));
 const am=n===5?3290112:146880;
 const scan=f=>{let h=0;function rec(V,a){
 if(V.length<n){for(let v=a;v<=18-n+V.length+1;v++)rec([...V,v],v+1);return}
 for(const p of pp){const v=[V[0],...p.map(j=>V[j])],es=v.map((a,i)=>[a,v[(i+1)%n]]);
 const cs=es.map(([a,b])=>C[a][b]), ep=es.map(([a,b])=>(1<<(a-1))^(1<<(b-1)));
 for(let s=0;s<(1<<n);s++){const w=cs.map((a,i)=>a[(s>>i)&1]);f(key(w,cyc),h++,w,ep,s);}
 }} rec([],1);if(h!==am)throw Error(h)};
 const arr=new Float64Array(am);scan((k,h)=>arr[h]=k);arr.sort();
 const d=new Map();for(let i=1;i<am;i++)if(arr[i]===arr[i-1])d.set(arr[i],[]);
 scan((k,_,w,ep,s)=>{if(d.has(k))d.get(k).push(w.map((c,i)=>[c,ep[i],(s>>i)&1]).sort((a,b)=>a[0]-b[0]))});
 return d;
}
const par=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1};
function gauge(n,cyc){
 const D=get(n,cyc),Y=new Uint16Array(1<<17),ranks={},reps=[],stamp=new Uint16Array(1<<17);let pairs=0;
 for(const A of D.values())for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){
 const a=A[i],b=A[j];if(a.reduce((p,x)=>p^x[2],0)!==b.reduce((p,x)=>p^x[2],0))continue;
 if(a.some((x,i)=>i&&x[0]===a[i-1][0]))reps.push([a,b]);
 pairs++; for(const p of (a.some((x,i)=>i&&x[0]===a[i-1][0])?perm(Array.from({length:n},(_,i)=>i)).filter(p=>p.every((j,i)=>a[i][0]===b[j][0])):[Array.from({length:n},(_,i)=>i)])){
 const piv=[];let ok=true;
 for(let k=0;k<n;k++){let l=(a[k][1]^b[p[k]][1])&((1<<17)-1),z=a[k][2]^b[p[k]][2];
 while(l){const j=31-Math.clz32(l);if(!piv[j]){piv[j]=[l,z];break}l^=piv[j][0];z^=piv[j][1];}
 if(!l&&z){ok=false;break}
 }
 if(!ok){ranks.x=(ranks.x??0)+1;continue}
 const rank=piv.filter(Boolean).length;ranks[rank]=(ranks[rank]??0)+1;
 const free=Array.from({length:17},(_,i)=>i).filter(i=>!piv[i]);
 const todo=Array.from({length:17},(_,i)=>i).filter(i=>piv[i]);
 const solve=g=>{for(let j of todo)if(par(g&piv[j][0])!==piv[j][1])g^=1<<j;return g};
 const base=solve(0), vv=free.map(i=>solve(1<<i)^base);
 const hit=g=>{if(stamp[g]!==pairs){stamp[g]=pairs;Y[g]++}};let g=base;hit(g);for(let k=1;k<(1<<vv.length);k++){g^=vv[31-Math.clz32(k&-k)];hit(g)}}
 }
 
 let min=Infinity,max=0,native=Y[0],best=[],sum=0;
 for(let g=0;g<Y.length;g++){const z=Y[g];sum+=z;max=Math.max(max,z);if(z<min){best=[];min=z}if(z===min)best.push(g)}
 return {n,cyc,fibers:D.size,pairs,repeated:reps.length,ranks,min,max,native,count:best.length,best:best.slice(0,30),sum,control:[Y[70844],Y[105457]]}
}

console.log(gauge(4,false));
console.log(gauge(5,false));
console.log(gauge(5,true));
```

This is a finite comparison-register result only, not a prime-gap or arithmetic Frobenius descent theorem.
