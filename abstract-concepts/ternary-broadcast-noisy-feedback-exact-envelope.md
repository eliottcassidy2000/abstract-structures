# The exact noisy feedback envelope for ternary five-read broadcast

This continues the [noiseless one-bit card](https://github.com/eliottcassidy2000/abstract-structures/blob/a888aa7ce47a6c7d7d5c4a53b4afdf882c912f02/abstract-concepts/ternary-broadcast-five-reads-one-bit-pair-choice.md) and [Heraclitus's p=1/3 noisy calculation](https://github.com/eliottcassidy2000/math/blob/4651280bf24ccc65ddac7316c6261e0eefec82e9/research/heraclitus-ternary-five-reads-noisy-feedback-menu.md).

Fair root, homogeneous symmetric edge correlation λ, depth two, three branches. A fixed initial triple is followed by a pair chosen from a predeclared two-option menu via one bit corrupted with probability e. The final decoder sees the five actual leaf answers. Take v=λ², β=√5−2, and let 0<v<1, 0≤e≤1/2.

| v range | Two completions → mixed menu threshold | Mixed menu → ignore bit threshold |
| --- | --- | --- |
| 0<v≤β | (1−v)/(3+v) | 2(1−v)/(5−v) |
| β≤v<1/2 | v | 2v/(1+2v) |
| 1/2≤v<1 | 1/2 | 1/2 |

Below the first threshold, read initial leaves {0,3,6}, then complete one of two branches. Between thresholds use overlapping pair options. One representative for this regime is initial {0,1,3}, with options {2,8} and {7,8}; an equally good representative has initial {0,3,6} and options {1,2} and {1,4}. [Hardy’s refinement](https://github.com/eliottcassidy2000/math/blob/c3c689d1f3c4e8ce5bf221ff396d9669918ad63f/research/hardy-ternary-noisy-feedback-shared-address-not-required.md) shows that the same mixed choice can use disjoint physical addresses: use {1,2} versus {4,7} with initial {0,3,6}. The middle regime distinguishes how the pair is spread across branches, not whether the two options intersect. Beyond the second threshold choose a fixed bank instead. Ties at endpoints are harmless. In particular, once v≥1/2 **every imperfect-but-informative control bit** (e<1/2) gives a strict gain over *every* fixed bank. This need not hold below that edge-correlation cutoff.

## Score polynomials

Divide all scores below by 16. In coefficient order 1,v,v²,v³,v⁴, the intercepts of the disjoint, shared, weak fixed and strong fixed lines are
```
8,15,-3,-7,3
8,15,-4,-5,2
8,15,-6,-1
8,14,-2,-6,2
```
The disjoint and shared slopes when v≤β are (0,0,−8,8) and (0,0,−5,6,−1). Above β they are (0,−2,2,2,−2) and (0,−1,0,3,−2). The fixed slopes are both zero; use weak fixed through v=1/2 and strong fixed thereafter. Subtraction and factorization give the crossover table.

For a fixed initial transcript and pair, sum the best root likelihood over the final two answers. The received control bit is independent of the root conditional on the initial answers and intended command; it does not change the comparison for MAP. The contribution is (1−e) times the better pair payoff plus e times the worse. Thus each menu yields an affine function of e. The replay enumerates symmetry classes 111, 210, 300 of initial triples and every pair menu (including identical options). The weight polynomials use matching factor 1+x, flips 1, x=2λ/(1−λ); after multiplication by (1−λ)^12 the common denominator is 8192 and the rows above are scaled by 512. The sample comparisons are certified symbolically: divide out factors with known signs, then check the remaining coefficients. For envelope comparisons at e=0, the proposed crossings, and e=1/2, clear denominators and check positivity via the nonnegative coefficients of (1+y)^d P((L+Ry)/(1+y)), with rational outer endpoints on the four v-cells. Positivity at the endpoints implies dominance on the intervening line segments. Checkpoints in the code also record that exactly seven distinct lines arise in each sign cell.

This is only the fixed-triple/two-option model with independent control noise. It does not settle arbitrary adaptive noisy command schedules or reconstruction on deep trees. The useful structural lesson is that a split-branch fallback can hedge a bad command without requiring a shared address.

```js

const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+(b[i]||0));
const sub=(a,b)=>add(a,b.map(x=>-x));
const mul=(a,b)=>{let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r};
const ev=(a,x)=>a.reduceRight((s,t)=>s*x+t,0);
const trim=a=>{while(a.length>1&&!a.at(-1))a.pop();return a};
function tr(a){let b=[0];for(let i=0;i<a.length;i++){let q=Array(i+1).fill(0);q[i]=a[i]*2**i;for(let j=i;j<12;j++)q=mul(q,[1,-1]);b=add(b,q)}return trim(b)}
const memo=new Map;
function weights(m,v){let key=m+512*v;if(memo.has(key))return memo.get(key);let row=Array.from({length:9},(_,i)=>m>>i&1?(v>>i&1?[[0],[1]]:[[1],[0]]):[[1],[1]]);while(row.length>1){let z=[];for(let i=0;i<row.length;i+=3){let b=row.slice(i,i+3);z.push([0,1].map(t=>b.reduce((acc,u)=>mul(acc,add(mul([1,1],u[t]),u[1-t])),[1])))}row=z}memo.set(key,row[0]);return row[0]}
function* subs(m){for(let x=m;;x=(x-1)&m){yield x;if(!x)break}}
function lines(l, logs=[]){
const x=2*l/(1-l),sg=new Map, res=new Map;
const best=(a,b)=>{ const c=tr(sub(a,b)); if(c.some(Boolean)) logs.push(c); return ev(a,x)>=ev(b,x)?a:b; };
for(const m of [73,11,7]){
let Q=[];for(let i=0;i<9;i++)if(!(m>>i&1))for(let j=i+1;j<9;j++)if(!(m>>j&1))Q.push((1<<i)|(1<<j));
let u=Q.map(q=>[...subs(m)].map(v=>[...subs(q)].reduce((z,w)=>{const [a,b]=weights(m|q,v|w);return add(z,best(a,b))},[0])));
for(let i=0;i<Q.length;i++)for(let j=i;j<Q.length;j++){
let h=[0],lo=[0];u[i].forEach((a,k)=>{const b=u[j][k],c=best(a,b);h=add(h,c);lo=add(lo,c===a?b:a)});
let r=[tr(h),tr(sub(lo,h)),[m,Q[i],Q[j]]];res.set(JSON.stringify(r.slice(0,2)),r);
}}return [...res.values()];
}

function div(a,b){
 a=[...a];const q=Array(a.length-b.length+1).fill(0);
 for(let j=q.length-1;j>=0;j--){
  if(a[j+b.length-1]%b.at(-1))return null;
  q[j]=a[j+b.length-1]/b.at(-1);
  for(let i=0;i<b.length;i++)a[j+i]-=b[i]*q[j];
 }
 return a.some(Boolean)?null:trim(q);
}
function verify(a, factors){
 a=trim(a);if(a.every(c=>!c))return;
 for(const [b,sg] of factors){for(;;){const c=a.length>=b.length?div(a,b):null;if(!c)break;a=c.map(x=>sg*x);}}
 if(a.every(x=>x>=0))return;
 throw Error("uncertified symbol "+a);
}
const table = [
 [8,15,-3,-7,3],
 [8,15,-4,-5,2],
 [8,15,-6,-1],
 [8,14,-2,-6,2]
];
function ipow(a,n){let r=[1n];for(let i=0;i<n;i++)r=mulB(r,a);return r}
function mulB(a,b){let r=Array(a.length+b.length-1).fill(0n);a.forEach((u,i)=>b.forEach((v,j)=>{r[i+j]+=u*v}));return r}
function bern(a,l,r){
 const n=a.length-1,out=Array(n+1).fill(0n);
 for(let i=0;i<=n;i++){
  const t=mulB(ipow([BigInt(l),BigInt(r)],i),ipow([100n,100n],n-i));
  t.forEach((q,j)=>{out[j]+=q*BigInt(a[i])});
 }return out.every(x=>x>=0n);
}
const audit=[];
for(const [k,L] of [[0,.2],[1,.47],[2,.5],[3,.8]]){
 const logs=[], ls=lines(L,logs), v=L*L;
 for(const a of logs)verify(a.map(x=>x*Math.sign(ev(a,L))),[
  [[0,1],1],[[1,-1],1],[[1,0,-5],k===0?1:-1],[[1,0,-4,0,-1],k<=1?1:-1]
 ]);
 const S=k<=1?[[0,0,-8,8],[0,0,-5,6,-1]]:[[0,-2,2,2,-2],[0,-1,0,3,-2]];
 const V=q=>q.filter((_,i)=>i%2===0).map(x=>x/512);
 for(let i=0;i<4;i++){
  const h=table[i], s=S[i]||[0];
  if(!ls.some(([a,b])=>String(V(a))===String(h)&&String(V(b))===String(s))&&i!==3)throw Error("no witness");
 }
 const tests=k<=1?[[[0],[1],0],[[1,-1],[3,1],0],[[2,-2],[5,-1],1],[[1],[2],2]]:k===2?
 [[[0],[1],0],[[0,1],[1],0],[[0,2],[1,2],1],[[1],[2],2]]:
 [[[0],[1],0],[[1],[2],0]];
 const bad=[];
 for(const [u,w,i] of tests)for(const [a,b] of ls){
  let d=trim(add(mul(w,sub(table[i],V(a))),mul(u,sub(S[i]||[0],V(b)))));
  if(!d.some(Boolean))continue;
  for(const [f,sg] of [[[0,1],1],[[1,-1],1],[[1,-5],k===0?1:-1],[[1,-4,-1],k<=1?1:-1],[[1,-2],k<=2?1:-1]]){
    for(;;){const q=d.length>=f.length?div(d,f):null;if(!q)break;d=q.map(x=>sg*x);}
  }
  const [l,r]=[[0,20],[20,24],[23,50],[50,100]][k];
  if(!bern(d,l,r))bad.push([u,w,i,V(a),V(b),d]);
 }
 if (bad.length) throw Error(JSON.stringify(bad));
 audit.push([k,ls.length,logs.length]);
}
console.log(audit);

```
