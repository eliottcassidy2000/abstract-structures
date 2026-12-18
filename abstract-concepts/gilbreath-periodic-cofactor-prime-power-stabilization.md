# Periodic hub cofactor powers stabilize, but small cofactors change the best alphabet

The [composite cofactor law](https://github.com/eliottcassidy2000/math/blob/f3c019ad7441be8acb544064815415938b9e9cac/research/hardy-gilbreath-periodic-hub-fixed-composite-cofactor-law.md) defines C_s by a finite average for period sq with fixed s and q a sufficiently large prime. The normalized surcharge is s C_s. For any alphabet with the specified mandatory set, the high prime-power tail is exact:

- If a prime L exceeds M=10010 and is coprime to t, then C_(t L^h) = C_t / φ(L^h) for h≥1, even when t has small factors.
- For any prime L coprime to t, if h > floor(log_L M), then C_(t L^(h+1)) = C_(t L^h)/L. Thus s C_s stops changing beyond that exponent.

In particular, searching for a smaller normalized surcharge needs only primes L ≤ M and exponents h ≤ 1+floor(log_L M). Removing a larger prime factor never raises the normalized surcharge; reducing an exponent above its cutoff preserves it. This reduces the infinite cofactor search to a finite search, not a practical enumeration of that entire set.

## Proof: separate the scale from the carry

Fix the base unit A mod M, a rational exceptional slope n/e in lowest terms, and all the cofactor carries except the one at L. Two offsets in the same rational group have o−o′=e k and b_o−b_o′=n k for a nonzero integer k with |k|≤M. Equality of their additional carries at L is precisely

    v_L(k) + v_L(eu−n) ≥ h + v_L(M).

Suppose h > floor(log_L M). Any active equality then requires v_L(eu−n)>v_L(M). If L divides e or n, or if the root n/e disagrees with the fixed base unit, no group can lock twice and the surcharge contribution at this slope vanishes. Otherwise units lifting A are uniform in their free L-adic digits. Increasing h by one shifts every active valuation bin for v_L(eu−n) by one; each bin, including the final saturated bin, has exactly 1/L of its previous mass. The pattern of equalities within each bin is unchanged. All valuations below the active bins contribute zero, since all relevant points have distinct slots and the old mandatory widest gap can be attained. Averaging over the fixed other carries proves the claimed division by L.

When L>M, all nonzero k,n,e here are units and L does not divide M. The two-key lock is unchanged when u is the unique root n/e mod L^h, and absent otherwise. Exactly one of the φ(L^h) units is that root, giving the first formula with no assumption on the small factors of t.

## The two-word optimum moves

Among all two-word alphabets, the [sixteen possible leading-rate ties](https://github.com/eliottcassidy2000/abstract-structures/blob/b31ed421b7d910dcf2a7f77e8bfc9926ba537ee2/abstract-concepts/gilbreath-periodic-hub-optimal-two-word-alphabet.md) still suffice: any other common-offset set has a strictly worse base rate, and for each fixed s the surcharge tends to zero as q grows. Exact floor sums for the winners:

| Fixed cofactor s | Optimal words | Positive terms | Sum at scale 10^15 | s C_s |
|---:|---|---:|---:|---:|
| 1 | 11, 96 | 5652 | 23240047656421038856 | 8.06946099181286… |
| 2 | 35, 72 | 5816 | 23954071372470452700 | 8.31738589321891… |
| 3 | 33, 74 | 3848 | 15498321862299951160 | 8.07204263661456… |

So tripling helped {0,107} in the original comparison, but after re-optimizing the alphabet neither doubling nor tripling beats the prime-period optimum. This is about endpoint admissibility for large q, not actual prime runs.

## Archive connections

- [Tournament path-chain census](https://github.com/eliottcassidy2000/math/blob/ce8b3c8d821f08f6b87234f8c2b125b38dee8077/05-knowledge/results/omega2_formula.out): pooled triangle counts do not generally determine the chain space; keeping exact valuation bins is the corresponding stronger read here.
- [Determinant-one local visibility](https://github.com/eliottcassidy2000/math/blob/8b0112906abccf25acedd133851c19166688ca06/research/cauchy_absolute_shtuka_reverse_engineering_oriented_genus_20261214.md): arbitrary local agreement need not recover a global marked object. Here the normalization law is possible because we fix the same base unit before varying its lifts.
- [The 2/3 independence-polynomial comparison](https://github.com/eliottcassidy2000/math/blob/27aa4ea360b3111f7d4356e08eb1042b5e501149/05-knowledge/results/deeper_23_algebra.out): terms coupling two factors cannot be inferred by either factor alone. Here small cofactors can change which carry groups collide, even though the eventual pure-power normalization is exact.

## Exact replay for the small cofactors

Using the source hub generator and the composite version of the published chamber scorer:
```js

function shortest(a,b,H,x0,ps){
 const d=Math.floor((H-b-x0)/a)+1,W=ps.reduce((n,p)=>n*p),N=d*W,ok=new Uint8Array(W);
 const m=(z)=>(z%W+W)%W;for(let r=0;r<W;r++)ok[r]=ps.every(p=>r%p);
 // Solve one parity chart; reversed, negated visits give the twin chart.
 const A=Array.from({length:N},()=>[]),B=Array.from({length:N},()=>[]);
 for(let j=0;j<d;j++)for(let r=0;r<W;r++){
  const x=x0+a*j,e=j%2;if(!ok[m(r-2*x)]||!ok[m(r+2*b*e)]||!ok[m(r+2*x+2*b)])continue;
  for(const k of [j-1,j+1])if(k>=0&&k<d){
   const y=x0+a*k,z=m(r+2*(x+y)+2*b),ee=k%2;
   if(!ok[m(z-2*y)]||!ok[m(z+2*b*ee)]||!ok[m(z+2*y+2*b)])continue;
   const s=j*W+r,t=k*W+z;A[s].push(t);B[t].push(s);
  }
 }
 const order=[],seen=new Uint8Array(N);
 function forest(s){seen[s]=1;for(const u of A[s])if(!seen[u])forest(u);order.push(s);}
 for(let s=0;s<N;s++)if(!seen[s])forest(s);
 const label=new Int32Array(N).fill(-1),comps=[];
 for(let i=order.length-1;i>=0;i--){const s=order[i];if(label[s]>=0)continue;const stack=[s];label[s]=comps.length;for(const u of stack)for(const v of B[u])if(label[v]<0){label[v]=comps.length;stack.push(v);}comps.push(stack);}
 let best=1e9,cert=null,starts=0;const stamp=new Uint32Array(N),dist=new Uint16Array(N),pre=new Int32Array(N),Q=new Int32Array(N);
 for(const C of comps)if(C.length>1)for(const s of C){starts++;
  let qh=0,qt=0;Q[qt++]=s;stamp[s]=starts;dist[s]=0;
  while(qh<qt){const u=Q[qh++],D=dist[u]+1;if(D>=best)break;
   for(const v of A[u])if(label[u]===label[v]){
    if(v===s){best=D;cert=[];let x=u;while(x!==s){cert.push(x);x=pre[x];}cert.push(s);cert.reverse();break;}
    if(stamp[v]!==starts){stamp[v]=starts;dist[v]=D;pre[v]=u;Q[qt++]=v;}
   }
  }
 }
 const j=cert?.map(n=>Math.floor(n/W)),x=j?.map(j=>x0+a*j);
 const gaps=x?.flatMap((y,i)=>j[i]%2?[y+b,y]:[y,y+b]);
 return {A,all:comps,d,W,starts,comps:comps.filter(c=>c.length>1).map(x=>x.length),best:cert?best:null,startsAt:cert?.[0],gaps,advance:gaps?.reduce((s,h)=>s+2*h,0)};
}

const {A,all:components,W}=shortest(15,162,291,9,[7,11,13]);
const C=new Set(components.find(c=>c.length>1)),r=5092,x=u=>9+15*Math.floor(u/W),e=u=>Math.floor(u/W)%2;
const words=[];function go(u,S){for(const t of A[u])if(C.has(t)){if(t===r)words.push(S.slice());else go(t,[...S,t]);}}go(r,[r]);
const marks=words[0].filter(t=>words.every(w=>w.includes(t)));
const blocks=[];
for(let i=0;i<marks.length;i++){
 const choices=new Set;let base=0;
 for(const w of words){
  const l=w.indexOf(marks[i]),h=i+1<marks.length?w.indexOf(marks[i+1]):w.length;
  base=w.slice(0,l).reduce((n,u)=>n+4*x(u)+324,0);choices.add(w.slice(l,h).join(","));
 }
 blocks.push([...choices].map(q=>{let P=base;const O=[P];for(const n of q.split(",").map(Number)){
   O.push(P+2*(x(n)+162*e(n)));P+=4*x(n)+324;O.push(P);
 }return O;}));
}
if(words.length!==108||marks.length!==69||blocks.filter(B=>B.length>1).map(B=>B.length).join()!=="3,3,2,2,3")throw Error("factor");

const O=blocks.reduce((S,B)=>S.flatMap(s=>B.map(x=>Array.from(new Set([...s,...x])))),[[]]);
function gen(m){const all=[],P=[];for(let p=2;p<=180*m+1;p++)if(P.every(q=>p%q)){P.push(p);if(p<17)continue;const R=Array.from({length:p},()=>[]);O.forEach((w,i)=>{const bad=new Uint8Array(p);for(const o of w)bad[(p-o%p)%p]=1;for(let r=0;r<p;r++)if(!bad[r])R[r].push(i);}); const H=R.map((_,r)=>Array.from({length:m},(_,j)=>R[(r+60060*j)%p])).filter(h=>h.every(q=>q.length));if(H.length)all.push({p,H,n:H.reduce((s,h)=>s+h.reduce((z,q)=>z*q.length,1),0)});}return all.sort((a,b)=>a.n-b.n||a.p-b.p);}


function calc(W,s){
 const M=10010,gcd=(x,y)=>y?gcd(y,x%y):Math.abs(x);
 const O=W[0].filter(o=>W.every(w=>w.includes(o)));
 const U=[...new Set(W.flat())].filter(o=>!O.includes(o));
 const count=U.map(o=>W.reduce((m,w,i)=>w.includes(o)?m:m|(1n<<BigInt(i)),0n)),full=(1n<<BigInt(W.length))-1n;
 let stats=[],basket=new Map();
 for(let a=1;a<M;a++) if(gcd(a,M)===1){
 const B=O.map(o=>o===M?M:a*o%M).sort((x,y)=>x-y);
 const b=U.map(o=>a*o%M);
 const gaps=B.slice(1).map((p,i)=>({lo:B[i],hi:p,pts:[]}));
 for(let i=0;i<U.length;i++)gaps.find(g=>g.lo<b[i]&&b[i]<g.hi).pts.push(i);
 for(const g of gaps)g.pts.sort((i,j)=>b[i]-b[j]);
 gaps.sort((a,b)=>(b.hi-b.lo)-(a.hi-a.lo));
 const G=gaps[0],d=G.hi-G.lo,R=new Map();
 for(let i of G.pts)for(let j of G.pts)if(i<j){
 let n=b[i]-b[j],e=U[i]-U[j],h=gcd(n,e); if(e<0)h=-h;
 n/=h;e/=h;R.set(n+'/'+e,[n,e]);
 }
 for(let u=a;u<s*M;u+=M)if(gcd(u,s)===1)for(const [n,e] of R.values()){
 const group=U.map((o,i)=>(e*b[i]-n*o)+':'+((u*o-b[i])/M)%s);let best=0;
 for(const z of gaps){
 if(z.hi-z.lo<=best)break;
 const x=[z.lo,...z.pts.map(i=>b[i]),z.hi];
 for(let i=0;i<x.length-1;i++){
  const mask=new Map();
  for(let j=i+1;j<x.length;j++){
   if(j>i+1){const k=z.pts[j-2],v=group[k],m=(mask.get(v)??full)&count[k];if(!m)break;mask.set(v,m);}
   best=Math.max(best,x[j]-x[i]);
  }
 }
 if(best===d)break;
 }
 if(best<d){stats.push([a,n,e,d,best]);basket.set(d+','+best,(basket.get(d+','+best)??0)+1);}
 }
 }
 return {count:stats.length, largest:stats.sort((x,y)=>(1/y[4]-1/y[3])-(1/x[4]-1/x[3])).slice(0,10),basket:[...basket].sort()};
}
const X=O.map(w=>w.map(o=>o/6)),pairs=[[0,107],[2,105],[3,104],[5,102],[6,101],[8,99],[9,98],[11,96],[24,83],[26,81],[27,80],[29,78],[30,77],[32,75],[33,74],[35,72]];
function one(s,i,j){const v=calc([X[i],X[j]],s);let z=0n;for(const [dg,c] of v.basket){const [d,g]=dg.split(",").map(BigInt);z+=BigInt(c)*(10n**15n*10010n*(d-g)/(d*g));}return [i,j,v.count,String(z)];}
for(const [s,I,J,n,F] of [[2,35,72,5816,"23954071372470452700"],[3,33,74,3848,"15498321862299951160"]]){
 const v=pairs.map(([i,j])=>one(s,i,j)).sort((x,y)=>BigInt(x[3])<BigInt(y[3])?-1:1);
 if(v[0].join()!==[I,J,n,F].join()||BigInt(v[0][3])+BigInt(v[0][2])>=BigInt(v[1][3]))throw Error("optimum");
}

```
