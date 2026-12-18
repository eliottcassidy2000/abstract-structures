# The optimal periodic two-word Gilbreath alphabet is {11,96}

The [periodic dilation law](https://github.com/eliottcassidy2000/math/blob/bc0af7b25b06e3f7e9c8e2e31472ef97bfb56ab7/research/littlewood-gilbreath-periodic-hub-exact-dilation-price.md) gives the sufficiently-large-prime-period rate `κ + C/(q−1)` when the forced offset set is the usual one. The published pair {0,107} retains the best leading rate κ, but has the **worst** surcharge among the sixteen two-word alphabets retaining κ: its C is 8.948971314960… . The unique winner is **{11,96}**, with **C = 8.06946099181286…** (5,652 positive terms). Runner-up {33,74} has C = 8.07655438858915… . This is about the best fixed pair for sufficiently large prime period, not a guarantee at small periods.

## Excluding all other pairs

There are 5,778 unordered pairs and 1,836 different common-offset sets. For each of the 1,835 enlarged common sets, at least one unit residue class has a shared extra endpoint strictly inside *every* widest mandatory gap. The test only needs the intersection of each old widest gap with the added set. Hence in that class the maximum chamber gap shrinks by at least one. There can be no improvement in other classes from adding compulsory offsets.

Thus the leading rate of each such pair exceeds κ by at least 10010/(2880·932·931), using the [global gap ceiling of 932](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md). This leading-rate penalty already exceeds the winning periodic surcharge whenever q > 2·10010². The simultaneous-attainment theorem still requires sufficiently large prime q; the comparison is not an explicit onset bound for that theorem.

Among the remaining sixteen pairs, the periodic (C) sums use exact integer buckets and rounded-down rational terms at scale (10^{15}). For each pair the error after dividing by 2880·10¹⁵ is bounded by its term count divided by that scale, well below the gap between the leading two. Any one of the sixteen can tie in the leading unrestricted clock; the periodic observer distinguishes them. None of this proves consecutive-prime realization or Gilbreath's conjecture.

## Archive links

- [Beal/CM aliquot support](https://github.com/eliottcassidy2000/math/blob/4fc1872b41fa4cf2f375f7515140597ad97d9c75/research/beal-cm-monodromy-aliquot-support-all-odd-levels.md): total monodromy order does not determine the distinct subgroup-order support; equal leading clock rate similarly leaves room for different periodic prices.
- [Fibonacci–Tribonacci modular clock](https://github.com/eliottcassidy2000/math/blob/1d7bc28eb09b4374370267ad04daa5543977ab4d/05-knowledge/results/tau_phi_clock_S72b.out): the joint period retains both named return clocks. Here keep both the base unit and the exceptional slope; neither marginal determines the surcharge.
- [Pasch trade](https://github.com/eliottcassidy2000/math/blob/009f42ee057f73b4910a319b3d7967f6cad62a00/research/hypergraph-pasch-trade-pairwise-gram-frobenius-marked-cokernel.md): a pairwise Gram read can miss a change in marked higher incidence. Here the entire mandatory-offset set can agree while assignments of optional offsets to shared slots change.

## Standalone replay (JavaScript)

The chamber scorer is reproduced from the pinned periodic-law note above; the all-pairs baseline test and comparison are new.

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

function strictTest(){const B=O[0].filter(o=>O.every(w=>w.includes(o))), opt=[...new Set(O.flat())].filter(x=>!B.includes(x)),Bs=new Set(B),gcd=(a,b)=>b?gcd(b,a%b):a, U=[];
const wi=O.map(w=>w.reduce((s,o)=>Bs.has(o)?s:s|(1n<<BigInt(opt.indexOf(o))),0n));
const G=new Map();for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++){const s=wi[i]&wi[j];G.set(s,(G.get(s)??0)+1);}
const div=o=>o/6;
for(let a=1;a<10010;a++)if(gcd(a,10010)===1){
 const v=o=>o===60060?10010:a*div(o)%10010,X=B.map(v).sort((a,b)=>a-b);
 const D=Math.max(...X.slice(1).map((p,i)=>p-X[i]));
 const Y=X.slice(1).map((p,i)=>[X[i],p]).filter(([x,y])=>y-x===D).map(([x,y])=>opt.reduce((m,o,i)=>x<v(o)&&v(o)<y?m|(1n<<BigInt(i)):m,0n));
 U.push([a,D,Y]);
}
const out=[];for(const [m,c] of G){const w=U.find(([,D,Y])=>Y.every(y=>y&m));out.push([String(m),c,w?.[0]??null]);}
return out;}
const C0=strictTest();
if(C0.length!==1836||C0.reduce((n,x)=>n+x[1],0)!==5778||JSON.stringify(C0.filter(x=>x[2]===null))!=='[["0",16,null]]')throw Error("baseline");

function calc(W){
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
 for(const [n,e] of R.values()){
 const group=U.map((o,i)=>e*b[i]-n*o);let best=0;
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
const pairs=[];
for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++)if(O[i].filter(o=>O[j].includes(o)).length===144)pairs.push([i,j]);
const X=O.map(w=>w.map(o=>o/6));
const results=pairs.map(([i,j])=>{const v=calc([X[i],X[j]]);let z=0n;for(const [dg,c] of v.basket){const [d,g]=dg.split(",").map(BigInt);z+=BigInt(c)*(10n**15n*10010n*(d-g)/(d*g));}return [i,j,v.count,String(z)];});
if(JSON.stringify(results)!=='[[0,107,6270,"25773037387085871960"],[2,105,6052,"25072075459921180424"],[3,104,6064,"24746165704230792518"],[5,102,5894,"24191897663600842008"],[6,101,6104,"24479013377705888244"],[8,99,5838,"23744333465463352160"],[9,98,5864,"23856186769636829540"],[11,96,5652,"23240047656421038856"],[24,83,5828,"23665421747471806496"],[26,81,5876,"23656715881255832476"],[27,80,5764,"23737690457653397864"],[29,78,5854,"23828715459414267046"],[30,77,5848,"23583327660575684986"],[32,75,5854,"23513883106880757380"],[33,74,5764,"23260476639136760572"],[35,72,5822,"23359331089625784010"]]')throw Error("periodic scores");
```
