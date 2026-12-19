# Translated hot height is not translated first hitting time

This combines the [two-exception hot-cone census](https://github.com/eliottcassidy2000/abstract-structures/blob/8adfd61b83dc54e264cd5baee07f0570217391ce/abstract-concepts/gilbreath-two-long-gaps-and-unbounded-separated-gap-cutoffs.md), [finite prime exclusion](https://github.com/eliottcassidy2000/abstract-structures/blob/1c1c103d0e665c5e0e74d1bd0b9b50b4e901195e/abstract-concepts/gilbreath-two-gap-terminal-prime-exclusion-through-quadrillion.md) and [actual adjacent-window examples](https://github.com/eliottcassidy2000/math/blob/0935cfe4e0ce0834476944f72b2de32603ee1ff3/research/riemann-gilbreath-real-prime-translated-hot-cones.md).

Write D(t,i) for the depth-t absolute difference of consecutive half-gaps starting at i, and F(i) for the first depth with D(t,i)>=2, including the initial row. If F(i)=t>0, D(t-1,i) is binary. Hence
`D(t-1,i+1)=D(t,i)+D(t-1,i)`, so **F(i+1)<=F(i)-1**. Thus the exact same positive first hitting time can never survive a one-place right translation, even if the two heights at the later depth are equal. The recurrence itself proves this without a gap cap, primality or parity assumption. In contrast, arithmetic translation of all prime positions, keeping the word fixed, changes neither first hit nor height.

## Deepest fixed-height adjacent translation at the left first hit

Under admissibility, at most two ordinary gaps above eight in the whole union, and an ordinary cap of 10, 12, or 14, the maximum depth at which the left window first reaches a nonbinary height and the right window has the same height is **21**, with a unique half-gap word and a unique start class modulo 15015. It even has both marked heights equal to 2:
```
1 2 3 4 3 2 3 3 1 3 3 2 1 5 1 5 1 2 3 4 3 2 1
```
The two initial boundary columns through depth 21 are
```
1 1 0 0 0 0 0 1 0 1 0 1 0 0 0 0 0 0 0 0 0 2
2 1 0 0 0 0 1 1 1 1 1 1 0 0 0 0 0 0 0 0 2 2
```
The right column first hits at depth 0 and, after going binary, hits again at 20. Both are 2 at 21; the joined cone is 0 at 22. This addresses persistence of the *height*, not the first time. The shortest positive-depth genuinely delayed equal-height example is (1,5,1), realized by the actual consecutive primes 137,139,149,151.

## A single extra wheel prime guards every omitted position

The physical required offsets are 0, 2, 6, 12, 20, 26, 30, 36, 42, 44, 50, 56, 60, 62, 72, 74, 84, 86, 90, 96, 104, 110, 114, 116. A start of **269567 mod 930930** forces each unmarked even offset inside the span to be composite once the translated values exceed 31; parity handles the odd offsets. The divisor tests are prime/residue pairs (2,1), (3,2), (5,2), (7,4), (11,1), (13,12), (31,22). The first six already cover every unmarked offset except 102. None of 17,19,23,29 can guard 102 without also dividing a required term: the coinciding required offsets are respectively 0,26,56,44. The first possible additional guard is therefore 31. The required offset set misses residues at every prime through 23 (direct count) and automatically above 23 (only 24 sites); its forms restricted to the specified progression are admissible because at each prime dividing 930930 they are all units. Thus Dickson's conjecture predicts infinitely many consecutive-prime realizations. No actual depth-21 example is claimed; the prior finite exclusion already rules the word out below 10^15.

## Exhaustive replay

In the linked hot-cone enumerator, keep the same hot frontier, extension rule, and all existing arithmetic tests. Remove the early return `if(b[0]<=1)return;` and, immediately before the old `G.set`, insert the following (keeping the frontier hot by guarding that last line):
```js
const c=a.slice(); let t=0;
while(t<n-1 && c[0]<=1){
  ++t;
  for(let i=0;i<n-t;i++) c[i]=Math.abs(c[i]-c[i+1]);
}
if(t===n-2 && c[0]>1 && c[0]===c[1]) console.log(t,r,a,c[0]);
if(b[0]>1) G.set(key,[r,s,k,a]);
```
Run `solve(5,2,1)`, `solve(6,2,1)`, `solve(7,2,1)`. The union need not be hot, so it is essential not to demand a hot final apex: the equal-height union cools. Completeness follows because any accepted pair has a hot width-(n−1) subword, so the old hereditary frontier still generates the union. The last printed row in all three runs is `21,14312,<the word above>,2`. This concerns bounded interior cones, not Gilbreath's prime-2 wall.

## Minimal modulus even with free start residue

The odd modulus 465465 is also the unique minimum guard-prime product; odd starts give full modulus 930930. This is not just minimal among wheels containing all of 3,5,7,11,13. Fix the odd start, then represent each allowed pair (prime,residue) by the mask of omitted offsets it kills. Ignore empty masks. A prime above 116 kills only one omitted offset and never collides with a required offset when assigned that way. An optimal cover uses at most 35 guards (each needs a private offset). Therefore any prime past the first 35 primes above 116 could be replaced by a cheaper unused one among those 35. Those primes end at 313.

For reproducibility the following exact search takes O as the required offset array and H as the even omitted offsets, and prints the minimum product and the one set of residues. Every node selects an uncovered offset and branches over every currently possible guard for it, using no more than one residue per prime; infeasible products are discarded.
```js
const P=Array.from({length:314},(_,p)=>p).filter(p=>{
  if(p<3)return false;
  for(let q=2;q*q<=p;q++)if(p%q===0)return false;
  return true;
});
const all=(1n<<BigInt(H.length))-1n;
const options=H.map(()=>[]);
P.forEach((p,j)=>{
  for(let r=0;r<p;r++)if(O.every(x=>(r+x)%p)){
    let mask=0n; const idx=[];
    H.forEach((x,i)=>{if(!( (r+x)%p )){mask|=1n<<BigInt(i);idx.push(i);}});
    for(const i of idx)options[i].push([p,r,mask,1n<<BigInt(j)]);
  }
});
let best=465465,answers=new Set();
function visit(mask,used,prod,path){
  if(mask===all){
    if(prod<best){best=prod;answers.clear();}
    if(prod===best)answers.add(JSON.stringify(path.slice().sort((a,b)=>a[0]-b[0])));
    return;
  }
  let B=null;
  H.forEach((h,i)=>{
    if(mask&(1n<<BigInt(i)))return;
    const row=options[i].filter(([p,r,m,b])=>prod*p<=best&&!(used&b));
    if(B===null||row.length<B.length)B=row;
  });
  for(const [p,r,m,b] of B)visit(mask|m,used|b,prod*p,[...path,[p,r]]);
}
visit(0n,0n,1,[]);
console.log(best,[...answers]);
```
