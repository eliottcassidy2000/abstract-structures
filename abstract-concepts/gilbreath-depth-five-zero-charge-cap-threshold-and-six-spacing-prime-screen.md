# The depth-five dense-burst threshold between gap caps 12 and 14

Extend the [seven-spacing certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/9c63e23b57feda8384cfc4231b8d7f972b8acd17/abstract-concepts/gilbreath-depth-five-seven-zero-charge-spacings.md). Count consecutive **complete** zero-charge blocks: a single spacing 4, or the paired spacings 3 then 5. The hot threshold is 2 in the half-gap difference triangle, and row zero is not counted in this depth-five test. A word starts at its first marked site and ends at the rightmost prime site required for the final mark. A clipped single spacing 3 is not a complete block.

| Ordinary prime-gap cap | Maximum successive spacings on a fully admissible word | Number of maximizing words | Minimum physical span |
|---:|---:|---:|---:|
| 10 | 2 | 2 | 82 |
| 12 | 2 | 15 | 82 |
| 14 | 7 | 4 | 296 |

The two smaller caps keep the same unique shortest word of span 82, with half-gaps `2 3 1 5 4 3 2 1 5 4 3 2 1 5` and marked positions 0,3,8. The allowed start is 757 mod 1155. The cap-14 census agrees with the [independent four-word result](https://github.com/eliottcassidy2000/math/blob/4df777bfa3d6131ba191895afecce6b0584a365b/research/riemann-gilbreath-seven-spacing-burst-rigid-core.md). The new comparison is that allowing ordinary gap 14 changes the exact optimum from **two spacings to seven**. These are sharp admissibility results, not attainment in primes.

At cap 14, fixing exactly six successive spacings gives exactly six admissible words, of spans 246, 250, 252, 256, 260, 264. The first is `4 5 3 7 6 5 7 3 2 3 4 3 6 5 7 3 2 3 1 5 4 5 7 3 2 3 4 3 2 6`, with marked positions 0, 4, 7, 12, 16, 20, 24. None of the six words has all its required sites prime for a start through 10^15, even allowing prime interlopers. The sieve leaves three starts, all for the span-264 word. Here are their exact composite witnesses (first column is the marked site, not necessarily the start):

```
708954551484503 = 297133 × 2385983891
883565400856543 = 40213 × 21972133411
98078170758983 = 541 × 181290518963
```

## Why the finite replay is exhaustive

A depth-five mark has exactly six half-gaps. Generate its entire cone from the gap alphabet and keep it iff depths 1–4 at the marked column are at most one and depth five is at least two. Glue cones by equality on the full shared suffix/prefix. For the block (3,5) glue three cones before taking the edge to the third mark. Carry a single start residue on the 1155 wheel across the entire path. At the final state reject any word exhausting a class set at a prime through 31. No larger prime can be exhausted because even the longest word considered has at most 35 sites. Counts deduplicate exact oriented words, not paths or residue choices. The established cap-14 graph has no path longer than seven, so the reduced-cap checks need only test lengths through seven.

The finite prime sieve enumerates every start class through 31 via CRT, then rejects any tuple having a listed divisor at a marked site. It starts above 997; below that, test the marked integers directly, so a prime equal to a sieving prime is not mistaken for a composite. The three factorizations handle the remaining starts. For the cap-10 and cap-12 upper bound on actual prime words, the starts ≤31 were tested directly and have no complete burst of this kind.

## Three archive inputs

* [Uniform hypergraph enumerator](https://github.com/eliottcassidy2000/math/blob/dc29df04e3e5993ca0493e041e1c65d89a67c530/04-computation/k_uniform_hypergraph_enum.py): count the objects themselves, rather than multiple presentations. Here two wheel lifts of a gap word count as one word; distinct oriented gap words are not quotiented by reversal.
* [K6 matchings and their unique completions](https://github.com/eliottcassidy2000/math/blob/8d44898f106102cd86e6182cb3c512c2b16e121f/05-knowledge/results/factorization_9_4_hexagon_19_20261208/README.md): keep legal overlap separate from legal completion. Here two successive shifts 3 and 5 are one block only if their common middle cone glues on its full overlap.
* [Hodge eight-plane exclusions](https://github.com/eliottcassidy2000/math/blob/c1d8acdbc868506b37e0d0ed8710b2d132cadf8d/research/hodge-eight-plane-upstream-handoff.md): separate a complete support exclusion in a restricted model from a finite search on remaining cases. Here the cap threshold is exact on all admissible words; the six-spacing prime exclusion has a numerical cutoff.

## Replay

```js
const F=(CAP,TARGET)=>{
const H=[];
function gen(w,e){
  const i=w.length;
  if(i===6){H.push(w);return;}
  for(let h=1;h<=CAP;h++){
    const f=[h];
    for(let j=1;j<=i;j++)f[j]=Math.abs(e[j-1]-f[j-1]);
    if(i>0&&(i===5?f[i]<2:f[i]>1))continue;
    gen([...w,h],f);
  }
}
gen([],[]);
const J={3:new Map(),4:new Map(),5:new Map()};
for (const k of [3,4,5]){
 const pre=new Map();
 H.forEach((w,t)=>{const key=w.slice(0,6-k).join();if(!pre.has(key))pre.set(key,[]);pre.get(key).push([t,w.slice(6-k)]);});
 H.forEach((w,s)=>{const b=pre.get(w.slice(k).join());if(b)J[k].set(s,b);});
}
const offsets=w=>w.reduce((a,h)=>(a.push(a.at(-1)+2*h),a),[0]);

const W=1155,U=Array.from({length:W},(_,x)=>x%3&&x%5&&x%7&&x%11),A=new Map(), P=[3,5,7,11,13,17,19,23,29,31];
function add(s,t,l,w){
 const O=offsets(w);for(let x=0;x<W;x++)if(O.every(h=>U[(x+h)%W])){
  const u=s*W+x,v=t*W+(x+O[l])%W;
  if(!A.has(u))A.set(u,[]);A.get(u).push([v,l,w.slice(6)]);
 }
}
for(let s=0;s<H.length;s++){
 for(const [t,b] of J[4].get(s)??[])add(s,t,4,[...H[s],...b]);
 for(const [t,b] of J[3].get(s)??[])for(const [u,c] of J[5].get(t)??[])
   add(s,u,8,[...H[s],...b,...c]);
}
const words=new Map();
function dfs(v,k,w,marks,x){
 if(k===TARGET){
  const key=w.join(), O=offsets(w);
  if(!P.every(p=>new Set(O.map(j=>j%p)).size<p))return;
  if(!words.has(key))words.set(key,{w,O,marks,X:[]});words.get(key).X.push(x);
  return;
 }
 for(const [u,l,a] of A.get(v)??[])if(k+l/4<=TARGET)dfs(u,k+l/4,[...w,...a],l===4?[...marks,marks.at(-1)+4]:[...marks,marks.at(-1)+3,marks.at(-1)+8],x);
}
for(const u of A.keys())dfs(u,0,H[Math.floor(u/W)],[0],u%W);
const out=[...words.values()].sort((a,b)=>a.O.at(-1)-b.O.at(-1));
return out;

};
for(const cap of [5,6,7])for(let k=7;k>=1;k--){
 const R=F(cap,k);
 if(R.length){console.log(2*cap,k,R.length,R[0].O.at(-1));break;}
}
function scan(O,limit){
 const primes=[];for(let i=2;i<=251;i++)if(!primes.some(p=>i%p===0))primes.push(i);
 const allowed=p=>Array.from({length:p},(_,a)=>O.every(o=>(a+o)%p!==0));
 let A=[0],M=1;
 for(const p of primes.filter(p=>p<=31)){
  const good=allowed(p);A=A.flatMap(a=>Array.from({length:p},(_,k)=>a+M*k).filter(b=>good[b%p]));M*=p;
 }
 const early=[37,41,43].map(p=>[p,allowed(p)]);let candidates=0,S=[];
 for(const a of A)for(let n=a;n<=limit;n+=M)if(n>997){candidates++;if(early.every(([p,b])=>b[n%p]))S.push(n);}
 const trail=[];for(const p of primes.filter(p=>p>31)){
  const good=allowed(p);S=S.filter(n=>good[n%p]);trail.push([p,S.length]);if(!S.length)break;
 }
 return {M,classes:A.length,candidates,trial:trail.slice(0,8),last:trail.at(-1),survivors:S};
}
const P=n=>{if(n%2===0)return n===2;if(n<2)return false;for(let j=3;j*j<=n;j+=2)if(n%j===0)return false;return true;};
for(const z of F(7,6)){
 for(let n=2;n<=997;n++)if(z.O.every(o=>P(n+o)))throw Error('small survivor');
 const ret=scan(z.O,1e15);
 for(const n of ret.survivors){
  const factors=[297133,40213,541];
  if(!z.O.some(o=>factors.some(p=>n+o>p&&(n+o)%p===0)))throw Error('new survivor');
 }
 console.log(z.O.at(-1),ret.last,ret.survivors);
}
```
