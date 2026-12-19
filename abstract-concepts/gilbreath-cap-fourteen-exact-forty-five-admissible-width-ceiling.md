# The cap-fourteen, two-long-gap model has an exact width ceiling of 45

The [local checksum card](https://github.com/eliottcassidy2000/abstract-structures/blob/a2f9eb8a79882ab7c27c27e9442c6357cc13fe66/abstract-concepts/gilbreath-local-checksum-width-six-to-eleven.md) and its [wider two-lie check](https://github.com/eliottcassidy2000/abstract-structures/blob/50f55daabc4d57f9cf575283b5872ea3532a19f0/abstract-concepts/gilbreath-raw-span-adaptive-five-and-wide-local-checksum-two-lies.md) held the gap cap and long-gap budget fixed. In that model, there is no arbitrarily long prime tape. More precisely:

**Any sequence of consecutive primes with all ordinary gaps ≤14 and at most two gaps >8 has at most 45 gaps.** Among all locally admissible even-gap tapes the ceiling is attained, by exactly six ordered width-45 words. Local admissibility means the marks omit a residue at every prime, not that a translate realizes the entire tape on consecutive primes. For prime starts in {2,3,5,7,11,13,17,19}, direct checking gives respective limits {41,40,39,38,37,36,35,34}, in each case with last prime 181.

At widths near the ceiling, the first-child checksum and one-fault sign log need **no fresh second bits at all**. Equal parity plus sign distance ≤2 gives the following census before and after imposing the checksum:

| Width | All admissible words | Parity registers | Unlike-hit pairs within sign distance two | Those which also share the checksum |
|---:|---:|---:|---:|---:|
| 42 | 11130 | 8368 | 161 | 0 |
| 43 | 1658 | 1350 | 19 | 0 |
| 44 | 148 | 132 | 1 | 0 |
| 45 | 6 | 6 | 0 | 0 |

At width 45, parity itself already distinguishes the six words: three have no positive-depth hit, two first hit at depth 1, and one at depth 2.

## Why the wheel gives a universal limit

Take the periodic list of units modulo 9,699,690 (the primorial through 19). Any prime above 19 is a unit. Fill in every missing unit between the ends of a marked tape. This only subdivides gaps ≤14, and **one gap ≤14 can contain at most one subgap >8**. Thus filling cannot increase the long-gap count, and only increases the width. The longest acceptable consecutive block of units has 45 gaps, by the sliding-window replay below (there are 14 starting phases attaining it before higher primes are imposed).

For the exact end census, use maximal-to-the-right unit intervals of width at least 35, deduplicated by their ordered half-gap word. These contain all admissible words of width ≥35 as endpoint-preserving subsets of some interval up to translation. For a new prime p through 43, if a containing interval already omits some residue, keep it: every subset still passes p. If not, any passing subset avoids some residue class, so delete each possible class in turn, and keep its maximal passing consecutive windows. Filling extra surviving marks between subset endpoints still respects the cap and budget. This maintains coverage of every admissible subset. Conversely, all final containers pass the tests (deletion cannot hurt older local admissibility). No prime greater than 46 can be fully covered by a width-45 tape's 46 marks, and parity handles p=2. Enumerate the subsets near the upper end and deduplicate their normalized words. This is distinct from [frozen guard expiration](https://github.com/eliottcassidy2000/abstract-structures/blob/21bf9697ae04592c26f9300023f63d9d2b4b3da4/abstract-concepts/gilbreath-depth21-cheapest-vs-longest-fixed-phase-repair.md): no phase is assumed to persist, and an upper bound by filling does not supply composites for omitted marks.

## Replay

```js
function run(min=35,B=2){
let P=2,R=[1];for(const p of [3,5,7,11,13,17,19]){const S=[];for(let k=0;k<p;k++)for(const r of R){const v=k*P+r;if(v%p)S.push(v);}P*=p;R=S;}
const D=R.map((q,i)=>(R[i+1]??R[0]+P)-q), n=D.length;
let W=new Set;let r=0,b=0;
for(let l=0;l<n;l++){while(D[r%n]<=14&&b+Number(D[r%n]>8)<=B){b+=Number(D[r%n]>8);r++;}if(r-l>=min){let w="";for(let i=l;i<r;i++)w+=D[i%n]/2;W.add(w);}if(l===r)r++;else b-=Number(D[l%n]>8);}
function report(p){let mx=0;for(const w of W)mx=Math.max(mx,w.length);return [p,W.size,mx,[...W].filter(w=>w.length===mx).slice(0,4)];}
function win(A,V){let i=0,b=0;for(let j=1;j<A.length;j++){const d=A[j]-A[j-1];if(d>14){if(j-i-1>=min)add(A,i,j,V);i=j;b=0;continue;}b+=Number(d>8);if(b>B){if(j-i-1>=min)add(A,i,j,V);while(b>B){b-=Number(A[i+1]-A[i]>8);i++;}}}if(A.length-i-1>=min)add(A,i,A.length,V);}
function add(A,i,j,V){let w="";for(let k=i+1;k<j;k++)w+=(A[k]-A[k-1])/2;V.add(w);}
const reports=[report(19)];
for(const p of [23,29,31,37,41,43,47]){
 const V=new Set;
 for(const w of W){let a=[0],mask=0n;
 for(const x of w)a.push(a.at(-1)+2*+x);
 for(const x of a)mask|=1n<<BigInt(x%p);
 if(mask!==((1n<<BigInt(p))-1n)){V.add(w);continue;}
 for(let k=0;k<p;k++)win(a.filter(x=>x%p!==k),V);
 }
 W=V;reports.push(report(p));
}
return {reports,terminal:[...W]};
}
const W=run().terminal;
function census(n){
 const Z=new Set, G=new Map;let compatible=0,tagged=0;
 function go(A,i,left,w,k){
  if(!left){Z.add(w);return;}
  for(let j=i+1;j<A.length&&A[j]-A[i]<=14;j++){
   const d=A[j]-A[i],b=k+Number(d>8);
   if(A.length-j>=left&&b<=2)go(A,j,left-1,w+d/2,b);
  }
 }
 for(const w of W)if(w.length>=n){
  const A=[0];for(const c of w)A.push(A.at(-1)+2*Number(c));
  for(let i=0;i<A.length-n;i++)go(A,i,n,"",0);
 }
 let hist={};
 for(const w of Z){
  let a=[...w].map(Number),p=a.map(x=>x%2).join(""),x=Math.abs(a[1]-a[0]),tag=(x>>1^x>>2)&1;
  let s="",h=-1,d=0;
  while(a.length){
   if(d&&h<0&&a[0]>1)h=d;
   const v=a.slice(1).map((x,i)=>x-a[i]);s+=v.map(x=>Math.sign(x)+1).join("");a=v.map(Math.abs);d++;
  }
  if(!G.has(p))G.set(p,[]);G.get(p).push({s,h,tag});hist[h]=(hist[h]??0)+1;
 }
 for(const V of G.values())for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){
  const a=V[i],b=V[j];if(a.h===b.h)continue;
  let z=0;for(let l=0;l<a.s.length&&z<=2;l++)z+=Number(a.s[l]!==b.s[l]);
  if(z<=2){compatible++;tagged+=Number(a.tag===b.tag);}
 }
 return [n,Z.size,G.size,compatible,tagged,hist];
}
for(const n of [42,43,44,45,46])console.log(census(n));
const isPrime=x=>{if(x<2)return false;for(let d=2;d*d<=x;d++)if(x%d===0)return false;return true;};
const early=Array.from({length:200},(_,i)=>i).filter(isPrime);
for(const p of [2,3,5,7,11,13,17,19]){
 let n=0,b=0;for(let i=early.indexOf(p);i+1<early.length;i++){
  const gap=early[i+1]-early[i];b+=Number(gap>8);if(gap>14||b>2){console.log(p,n,early[i]);break;}n++;
 }
}
```

## Three archive lenses

- [March moonshine computation](https://github.com/eliottcassidy2000/math/blob/38e868d11e1b05cb81441f123beaf2288d99f732/04-computation/moonshine_vertex_23.py): its eta-product work holds track of support rather than individual input presentations; here the set of normalized ordered words is finite even though infinitely many absolute starts are possible.
- [Abel–Dini figurate support law](https://github.com/eliottcassidy2000/math/blob/38e868d11e1b05cb81441f123beaf2288d99f732/01-canon/theorems/THM-2000-support-harmonic-abel-dini-figurate-surface.md): the support/multiset distinction matters literally; the 14 wheel starting phases are not 14 globally admissible extremal words. Certificate counting should deduplicate the words after pruning.
- [October circular billiard transport](https://github.com/eliottcassidy2000/math/blob/38e868d11e1b05cb81441f123beaf2288d99f732/05-knowledge/results/polygon_areal_transport_20261021/REPORT.md): exact threshold transport preserves the wall without proving a hit. Filling prime windows to wheel units transports the cap and budget to a finite periodic model, without realizing its maximizing words as actual primes.

This bounds a particular capped observer. Gilbreath's original prime-2 wall allows arbitrary large gaps; nothing here bounds that wall.
