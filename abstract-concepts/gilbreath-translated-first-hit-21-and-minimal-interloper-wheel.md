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
