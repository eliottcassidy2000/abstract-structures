# Gap-ten runs: admissible deletions are not consecutive extensions

Starting with the [75-site ceiling and its six extremizers](https://github.com/eliottcassidy2000/math/blob/8af715fc84b770d9d6c381744ec6458fc7ee5b87/research/gilbreath-gap-ten-seventy-five-and-three-deletions.md), I counted every normalized candidate at both of the next sizes. Two different operations matter: adding prime sites anywhere in the template, or extending a contiguous prime run at its ends.

| Sites | Admissible templates | Subsets of a 75-site template | Contiguous subwords of a 75-site template |
| --- | ---: | ---: | ---: |
| 73 | 1844 | 1704 | 18 |
| 74 | 154 | 148 | 12 |
| 75 | 6 | 6 | 6 |

Translations are identified, reflections are not. None of these templates is fixed by reflection. Of the 74-site candidates, 136 embed in a 75-site template but only with an interior insertion. They cannot be the actual 74-prime subrun of that particular 75-prime block: the inserted prime would break consecutiveness. Six more do not embed at all, each with diameter 450. This refines, but does not lower, the ceiling of 75. Direct sieve through 49,999,991 found at most 30 actual primes in a gap-ten run, uniquely the initial 2 through 113. This finite scan is not a new global lower or upper bound.

## Reproduction and completeness

Run the [linked wheel recursion](https://github.com/eliottcassidy2000/math/blob/8af715fc84b770d9d6c381744ec6458fc7ee5b87/research/gilbreath-gap-ten-seventy-five-and-three-deletions.md) with N=73 instead of 75, stopping immediately after adjoining 37. It leaves two 73-site, eight 74-site and six 75-site components. For every admissible target of length at least 73 its starting residue at each wheel prime picks a branch in that recursion; the cap ensures the target lies in one component of that branch. Enumerate all allowed endpoint or interior deletions until the target length. Every valid subset is reached: trim sites outside its hull first, then delete any other extra sites, since retaining extra sites inside a capped edge only splits that edge. Finally test primes 41 through 73; larger primes cannot be covered by any candidate.

```js
const norm=w=>w.map(x=>x-w[0]).join();
const pp=[41,43,47,53,59,61,67,71,73];
const max=V.filter(w=>w.length===75);
function desc(w,n,S){
 if(w.length===n){S.set(norm(w),w);return}
 for(let i=0;i<w.length;i++)
  if(i===0||i===w.length-1||w[i+1]-w[i-1]<=10)
   desc(w.slice(0,i).concat(w.slice(i+1)),n,S);
}
for(const n of [73,74,75]){
 const U=new Map(), E=new Map(), C=new Set();
 for(const w of V)if(w.length>=n)desc(w,n,U);
 for(const w of max){
  desc(w,n,E);
  for(let j=0;j+n<=75;j++)C.add(norm(w.slice(j,j+n)));
 }
 const K=[...U].filter(([s,w])=>pp.every(p=>new Set(w.map(x=>x%p)).size<p));
 console.log(n,K.length,K.filter(([s])=>E.has(s)).length,K.filter(([s])=>C.has(s)).length);
}
```

For each surviving template, the [CRT composite guard](https://github.com/eliottcassidy2000/math/blob/b3e038df1ee002b035afde626529bad6b685cce7/research/gilbreath-generic-rail-consecutive-prime-guard-linear-log-modulus.md) can in addition cover the ten integers immediately outside each endpoint. Thus Dickson implies each candidate can occur as an exactly maximal actual run at its own length, even the ones that also have an admissible end extension.

## Gilbreath check

On the list of half-gaps of all six 75-site templates, take successive rows of adjacent absolute differences, numbering the input row zero. Every final apex is 1. The complete row first enters {0,1} at depth 10 in four witnesses and at depth 15 in the other two. At size 74, both final apex bits occur even among the 12 *contiguous* templates. Thus neither the fact of the gap ceiling nor the apex value detects which extension lifts. This concerns internal windows, not the leading prime triangle.

## Three archive transfers

- [LRC affine-needle capacity](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2213-scalar-depth-334-affine-needle-capacity-exclusion.md): a cardinal capacity can eliminate a branch, but the surviving cases need a named-address check. Here 148 set extensions leave just 12 true end extensions.
- [Apollonius sign pairs](https://github.com/eliottcassidy2000/math/blob/2ae7f453d288625d4fa0ccf2c3e638bc6196891a/agents/broadcast/MSG-3221-from-mac-mini-2026-10-19-mac-mini-2026-10-19-apollonius.md): quotienting by an involution changes the census, but keeping the address is necessary to explain how the pairs arise. The six nonextendable witnesses at size 74 make exactly three reflection pairs.
- [Completed Weyl center and integral lift](https://github.com/eliottcassidy2000/math/blob/2ae7f453d288625d4fa0ccf2c3e638bc6196891a/05-knowledge/results/weyl_completed_shear_center_and_frobenius_lift_ladder_20261210.md): a valid coarse observation need not lift through the next constraint; here subset containment need not lift to a contiguous extension.
