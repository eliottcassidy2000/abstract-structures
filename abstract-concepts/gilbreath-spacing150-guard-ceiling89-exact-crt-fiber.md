# Exactly eleven CRT classes guard the forward cap-42 pair at ceiling 89

The [spacing-150 guard result](https://github.com/eliottcassidy2000/math/blob/be1c096b64aeef86250494978f0f9071c2866e32/research/littlewood-gilbreath-cap42-spacing150-exact-guard-ceiling-89.md) gives existence at the minimum ceiling for the forward order. Here is the size and structure of the complete fiber. Keep the two given shapes with half-offset sets A=(0,1,21,27,34,40,60,72) and B=(0,1,22,25,36,39,60,72), place the second 75 half-units after the first, and let x be the odd starting integer. Guard all unmarked odd sites inside each window, not the small gap between the two. A legal guard prime must miss all sixteen marked sites.

Exactly **11** residues mod 23768741896345550770650537601358310 (the primorial through 89) have complete guard coverage. Their least positive representatives in order are:
```
663912006622318883310917446145939
2666128842078150177418779737889809
3023439078404666503452550390596089
6355717916034195594059635552286399
7212786315863214589492122010799489
8180499249728844660037011732351419
11126756007360404452243276125736889
12245616278409027547732832935967369
14032254650464749706829229139256729
14626167210912646880072957253680369
23014496951293553416355729957647979
```
In every one of these classes **every odd prime up through 89 is indispensable**: it has an interior site not guarded by any other prime in the bank. This also proves a 23-prime minimum under cap 89, even if omitting primes is allowed. Indeed any valid smaller bank can be supplemented at unused odd primes by arbitrary safe rows (each admits at least one), producing a full class where at least one prime is redundant, contrary to the census. Parity 2 is not counted among the 23: it handles even sites, not the odd interior sites asked about here.

The primes with fixed half-offset residue across all eleven classes are 3,5,7,13,31,67,83. The sets of half-offsets whose **only** guard is 89, in representative order, are (49), (7,96), (49), (49), (7,96), (82), (82), (69), (105), (7,96), (69). The complete fiber therefore has no single universal private site for the last prime, despite its global indispensability.

## Count proof and replay

At p, condition x≡−2r mod p; delete each r hit by a marked half-offset. After the forced 3,5,7 rows, 53 unguarded addresses remain. Each remaining row is represented by the subset of those addresses it guards. At a search state restrict every unused prime's rows to the uncovered mask and **keep the multiplicity** of each resulting subset, including the empty subset. The maximum possible gain of a prime is the largest of its row sizes after this restriction. Their sum cannot understate attainable coverage, so if it is less than the number n still required, reject. If the sum of gains is S, the next prime of maximum gain g must cover at least n−S+g. Memoization on (remaining prime mask, remaining address mask) is exact. When the address mask is empty, multiply the numbers of still legal rows, one per remaining prime. This differs from the existential search, which can forget equivalent rows without counting their multiplicities.

```js
const P=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89];
const A=[0,1,21,27,34,40,60,72],B=[0,1,22,25,36,39,60,72].map(x=>x+75);
const M=[...A,...B], G=Array.from({length:148},(_,i)=>i).filter(i=>(i<=72||i>=75)&&!M.includes(i));
const legal=p=>Array.from({length:p},(_,r)=>r).filter(r=>!M.some(x=>x%p===r));
const small=P.slice(0,3).map(p=>legal(p));
if(JSON.stringify(small)!=='[[2],[3],[3]]')throw Error('small wheel');
const U=G.filter(x=>!small.some(([r],i)=>x%P[i]===r));
const bits=U.map((_,i)=>1n<<BigInt(i));
const R=P.slice(3).map(p=>legal(p).map(r=>U.reduce((t,x,i)=>x%p===r?t|bits[i]:t,0n)));
const pop=x=>{let n=0;for(;x;x&=x-1n)n++;return n;};
const memo=new Map();
function count(f,left,n){
 if(!f)return n?0n:1n;
 const key=(left<<20n)|BigInt(f);if(memo.has(key))return memo.get(key);
 const I=[];for(let a=f;a;a&=a-1)I.push(31-Math.clz32(a&-a));
 if(!n)return I.reduce((z,i)=>z*BigInt(R[i].length),1n);
 let S=0,V=0n;
 const Q=I.map(i=>{
  let g=0;const m=new Map();
  for(const t of R[i]){
   const a=t&left;V|=a;if(!m.has(a))m.set(a,[pop(a),0]);
   const v=m.get(a);v[1]++;g=Math.max(g,v[0]);
  }
  S+=g;return [i,g,[...m]];
 });
 let z=0n;
 if(S>=n&&V===left){
  const [i,E]=Q.map(([j,g,m])=>[j,m.filter(([,v])=>v[0]>=n-S+g),g])
                .sort((a,b)=>a[1].length/(a[2]||.1)-b[1].length/(b[2]||.1))[0];
  for(const [a,[c,mult]] of E)z+=BigInt(mult)*count(f^(1<<i),left^a,n-c);
 }
 memo.set(key,z);return z;
}
if(U.length!==53||count((1<<R.length)-1,(1n<<53n)-1n,53)!==11n)throw Error('count');
const reps=`663912006622318883310917446145939 2666128842078150177418779737889809 3023439078404666503452550390596089 6355717916034195594059635552286399 7212786315863214589492122010799489 8180499249728844660037011732351419 11126756007360404452243276125736889 12245616278409027547732832935967369 14032254650464749706829229139256729 14626167210912646880072957253680369 23014496951293553416355729957647979`.split(' ').map(BigInt);
for(const x of reps){
 const owners=i=>P.filter(p=>(x+2n*BigInt(i))%BigInt(p)===0n);
 if(M.some(i=>owners(i).length)||G.some(i=>!owners(i).length)
   ||P.some(p=>!G.some(i=>owners(i).length===1&&owners(i)[0]===p)))throw Error('guard/private');
}
```

The sixteen marked affine forms are admissible in each progression. Outside the primorial, changing the representative translates the same sixteen forbidden roots at each prime, so the predicted Hardy–Littlewood leading factors are equal across the eleven classes. Dickson alone yields conditional existence in each class, not an actual prime example, and the finite count says nothing about unrestricted guards above 89. The [reverse order has a different minimum spacing](https://github.com/eliottcassidy2000/math/blob/b8f7350a6d403e90330df20e4d62145a49810900/research/littlewood-gilbreath-cap42-spacing150-exact-guard-ceiling-89.md#the-reverse-order-needs-spacing-210-and-its-ceiling-is-also-89); its census is a separate question.

## Historical links

- [Tiling-to-Euler-graph cross-table](https://github.com/eliottcassidy2000/math/blob/8f122748cb203865e346f5ee74b810b95718a885/05-knowledge/results/tiling_four_objects_s20gg.out): separate marginals allow 84 pairs at size five but only 31 occur jointly. Likewise safe rows exist prime by prime, while actual cross-prime coverage requires a compatible tuple of rows.
- [Pascal covering mass](https://github.com/eliottcassidy2000/math/blob/7867ec3aa498c1a68967acccda4676c941193122/05-knowledge/hypotheses/HYP-3092-cap-is-pair-normalized-pascal-mass.md): low-order capacity is an upper bound rather than a support certificate. Here the sum of single-prime gains prunes impossible states, while named row masks settle the survivors.
- [Hypergraph orbit enumerator's truncation audit](https://github.com/eliottcassidy2000/math/blob/f56c1d399d6b365ca5bba0e702a46406b49d5e1b/04-computation/k_uniform_fast_enum.c): reusing a combinatorial state is valid only if no multiplicity is lost. The exact guard count likewise keeps the multiplicities discarded by a witness-only algorithm.
