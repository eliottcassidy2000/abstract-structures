# Cap-seven 68-gap words: the residue-cover cost of actual adjacency

The [six forced start classes](https://github.com/eliottcassidy2000/abstract-structures/blob/fbc9d68ba1f5a9386cc330a4b9fb86787f6f42c6/abstract-concepts/gilbreath-cap-seven-68-six-forced-start-phases.md) detect where the selected marks can all be prime. To be consecutive, every unselected integer between the endpoint marks must also be composite. In the [nine-switch encoding](https://github.com/eliottcassidy2000/math/blob/94c7865a67aedcd4d0ac80bd856a7926c11162f1/research/weil-gilbreath-cap-seven-68-core-switch-pairs-and-clauses.md), both choices at each switch survive the wheel through 23. Thus all nine alternatives rejected by the word must acquire prime divisors greater than 23. In fact there are 31–38 such omitted even offsets relative to the odd start, not merely nine.

| Span | All words (including reflection) | Clean omitted offsets per word | Lower bound on distinct divisors >23, across all these offsets |
|---:|---:|---:|---:|
| 588 | 832 | 31 | 11 (largest certified word bound 13) |
| 592 | 832 | 32 | 11 (largest 13) |
| 596 | 832 | 32 | 11 (largest 12) |
| 600 | 832 | 33 | 11 (largest 13) |
| 632 | 576 | 38 | 10 (largest 14) |

In each endpoint corner of the short chamber, the exact minimum number of distinct primes needed just to eliminate the nine switch alternatives, with selected marks remaining coprime to the used primes, has histogram {4:24, 5:209, 6:161, 7:22}. In each long chamber it is {4:1, 5:122, 6:150, 7:15}. The budget 4 is therefore attainable as a CRT certificate (rarely), not as a consecutive-prime occurrence. These finite constraints do not establish an exclusion at a new numerical height. In particular, the four-step integer Rule-90 reduction detects an interior row property, not this compositeness budget.

## Proof of the observer and certificate bounds

Write W for the required offsets and H for the omissions surviving the forced wheel at start residue r. For p>23, a possible witness covering several members of H is one residue class a modulo p disjoint from W, with start n≡−a modulo p. The same p cannot witness two distinct residue classes. If a class witnesses two holes then p divides their nonzero difference, so p≤632; all larger primes are singletons. This argument retains the actual offset difference, not only whether both offsets survive earlier sieves.

For the nine-alternative test, process these bounded primes one by one, taking no class or one available nonsingleton mask per prime. After all choices, charge one independent large prime to each uncovered hole. This exhausts the possibilities, since any singleton chosen from a small prime can be replaced by a fresh prime >632. Distinct chosen classes have coprime moduli and can be imposed together with the forced wheel. Adding a sufficiently large multiple ensures all certified omissions exceed their divisors; primality of W was not used or concluded.

For the whole omission bank, let U be the union of masks of size at least two and let k be their maximum size (use k=1 if empty). The divisors required for holes outside U are all distinct, and cannot cover any other hole. At least ceil(|U|/k) other divisors are needed. The displayed lower bound is |H\U|+ceil(|U|/k), not an exact full cover optimum. Reflection preserves congruence classes and set cover costs. Next falsifier for a fixed candidate start: intersect each prime's legal masks with the *one* mask dictated by its known start residue and check the uncovered omissions. Neither that test nor a large-prime CRT certificate makes the selected marks prime.

## Archive transfers

- [Orthogonal-array toggle filtration](https://github.com/eliottcassidy2000/math/blob/e46bb3b0d147ab430a8f6a9b720d60e85bfdc31b/01-canon/theorems/THM-3413-strength-k-orthogonal-array-toggle-filtration-and-high-minor-converse.md): low-order averages can miss mixed named switches. Here the exact observer is the labelled residue mask; keeping only the histogram of single hits loses which holes can share a divisor.
- [Lonely Runner Bernoulli overlaps](https://github.com/eliottcassidy2000/math/blob/e46bb3b0d147ab430a8f6a9b720d60e85bfdc31b/01-canon/theorems/THM-739-pairwise-coprime-bad-overlap-exact-bernoulli-closed-form.md): apparent marginal independence needs the actual overlap term. The discrete replacement here is an exact same-prime collision test: two holes share a witness only if their difference vanishes mod p, and their common class misses W.
- [Euler one-sided leak budget](https://github.com/eliottcassidy2000/math/blob/e46bb3b0d147ab430a8f6a9b720d60e85bfdc31b/05-knowledge/results/euler_bridge_20260908.md): a one-sided necessary tariff can survive when an aggregate test is silent. Here every hole outside U incurs a separate witness regardless of how efficiently the remaining ones are covered.

## Replay

Run the first JavaScript block in the linked nine-switch note and keep its `wheel.words`. The following routines take [word, cumulative offsets] pairs; the distinct tested subset is selected by phase and span, not by screen output. The first five cases are (35612371,588), (35612363,596), (35612371,592), (35612363,600), and (84228701,632). Reflection supplies the other chamber.

```js
const words=wheel.words.map(v=>{
 const a=[0]; for(const x of v.split(","))a.push(a.at(-1)+2*Number(x)); return [v,a];
});
const switchCheck=(b)=>{
const P=Array.from({length:633},(_,i)=>i).filter(i=>i>=2&&Array.from({length:Math.floor(Math.sqrt(i))-1},(_,j)=>j+2).every(j=>i%j));
const mod=(x,p)=>(x%p+p)%p;
const fam=[
[35612371,588,[[6,10],[36,40],[72,76],[106,114],[196,204],[276,280],[390,394],[492,496],[510,514]]],
[84228701,632,[[2,6],[96,104],[110,114],[176,180],[320,324],[332,336],[422,426],[552,560],[596,600]]]];
const [base,_,pairs0]=fam[0];fam.splice(1,0,[35612363,596,pairs0],[35612371,592,pairs0],[35612363,600,pairs0]); const out=[];
for(const [r,s,pairs] of fam){
let hist={},ex={},forb={},coverCount={};
for(const [,ww] of b){
 let w=ww.map(x=>x-ww[0]);if(w.at(-1)!==s)continue;
 if(P.filter(p=>p<=23).some(p=>w.some(x=>(r+x)%p===0)))continue;
 let H=pairs.map(t=>t.find(x=>!w.includes(x+w[1]))+w[1]);
 if(H.some(isNaN))throw Error("hole");
 if(P.filter(p=>p<=23).some(p=>H.some(x=>(r+x)%p===0)))throw Error("small");
 let groups=[],test=[];
 for(const p of P.filter(p=>p>23)){
  const a={};H.forEach((x,i)=>{const t=x%p;if(!w.some(y=>y%p===t))a[t]=(a[t]||0)|(1<<i);});
  const ls=Object.entries(a).filter(([_,m])=>(m&(m-1))!==0);
  if(ls.length){groups.push(ls.map(z=>z[1]));test.push([p,ls]);}
 }
 let memo=new Map,ways=new Set;
 const go=(i,u)=>{if(i===groups.length)return 9-u.toString(2).replaceAll("0","").length;const k=i*512+u;if(memo.has(k))return memo.get(k);let best=go(i+1,u);for(const a of groups[i])best=Math.min(best,1+go(i+1,u|a));memo.set(k,best);return best;};
 let k=go(0,0);hist[k]=(hist[k]||0)+1;
 let mx=Math.max(1,...groups.flat().map(x=>x.toString(2).replaceAll("0","").length));
 forb[mx]=(forb[mx]||0)+1;
 for(const [p] of test)coverCount[p]=(coverCount[p]||0)+1;
 ex[k]??={H,test};
}out.push({hist,forb,ex,coverCount});}return out;};
const fullCheck=(b)=>{
const P=Array.from({length:633},(_,i)=>i).filter(i=>i>=2&&Array.from({length:Math.floor(Math.sqrt(i))-1},(_,j)=>j+2).every(j=>i%j));
const fam=[[35612371,588],[35612363,596],[35612371,592],[35612363,600],[84228701,632]];
const out=[];
for(const [r,s] of fam){
 const hist={},examples={},lower={};let n=0,mx=0, largest=0;
 for(const [,raw] of b){
  const w=raw.map(x=>x-raw[0]);if(w.at(-1)!==s||P.filter(p=>p<=23).some(p=>w.some(x=>(r+x)%p===0)))continue;
  const H=Array.from({length:s/2-1},(_,i)=>2*i+2).filter(x=>!w.includes(x)&&P.filter(p=>p<=23).every(p=>(r+x)%p!==0));
  let groups=[];
  for(const p of P.filter(p=>p>23)){
   const banned=new Set(w.map(x=>x%p)),a=new Map();
   H.forEach((x,i)=>{const t=x%p;if(!banned.has(t))a.set(t,(a.get(t)||0n)|(1n<<BigInt(i)));});
   const ls=[...a.values()].filter(m=>(m&(m-1n))!==0n);
   if(ls.length)groups.push({p,a:ls});
  }
  const cnt=x=>x.toString(2).replaceAll("0","").length;
  let union=0n,k=1;for(const g of groups)for(const a of g.a){union|=a;k=Math.max(k,cnt(a));}
  const m=H.length-cnt(union)+Math.ceil(cnt(union)/k);
  lower[m]=(lower[m]||0)+1;
  largest=Math.max(groups.length,largest);let S=groups.reduce((acc,p)=>acc+p.a.length,0);mx=Math.max(mx,S);
  hist[H.length]=(hist[H.length]||0)+1;
  if(!examples[H.length])examples[H.length]={H,groups:groups.map(({p,a})=>[p,a.map(String)])};n++;
 }
 out.push({r,s,n,hist,lower,largest,mx,examples});
}return out;};
console.log(switchCheck(words).map(x=>x.hist));
console.log(fullCheck(words).map(x=>[x.s,x.n,x.hist,x.lower]));
```
