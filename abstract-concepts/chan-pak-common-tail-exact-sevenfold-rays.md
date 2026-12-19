# Exact sevenfold pairs from two common-tail words

**Proved:** for every integer r≥1 there are strong tournaments with exactly 11·2^r+9 and 7(11·2^r+9) full directed Hamiltonian paths. They use just three and five backward arcs, respectively, in the exhibited orders. The first three are prime pairs 31→217, 53→371 and 97→679. This is exact integer coverage of one ray and its sevenfold partner; it does **not** assert that infinitely many members of the first ray are prime or that every odd target is covered.

This answers the exact, rather than congruential, scaling question in a different family from the [cyclic three-shore catalogue](https://github.com/eliottcassidy2000/abstract-structures/blob/a9c047385e111cae68c8bb03add38cee2e0fef19/abstract-concepts/chan-pak-cyclic-three-shore-exact-sevenfold-pair-test.md).

## Construction

Use [Weil's common-tail binary observer](https://github.com/eliottcassidy2000/math/blob/b4e94f6e1bd067c4d84bf6f806d4fd3604f769dc/research/weil-chan-pak-one-marked-tail-exact-count-and-dyadic-clock.md). A word lists the predecessors of the last vertex in a transitive order. At a 1, reverse the arc from that vertex to the last vertex. A word starting in 1 and ending in 0 gives a spanning directed cycle, so the tournament is strong. A zero adds the numerical value of the preceding binary prefix, and an extra one if the previous bit is a one, to the full count H, initially one.

For a suffix w, put Z(w)=Σ_{j:w_j=0}2^j with j starting at 0. For r≥1,
```
H(1 0^r w) = 2^r(1+Z(w)) + H(w).
```
The leading mark and its r intervening zeros contribute 2^r: twice for the adjacent first zero and 2,4,… for the remaining zeros. More explicitly, for r=1 the total is 2; for r≥2 it is 2+Σ_{k=1}^{r−1}2^k=2^r. At every zero in w the extra preceding prefix contributes 2^(r+j); the boundary preceding w has bit zero, so the adjacency correction within w is unchanged. All other contributions are H(w).

Now w=1010 gives (1+Z,H)=(11,9); and w=1100110 gives (1+Z,H)=(77,63). Their coefficient pairs differ by exactly seven. The two words do not need any automorphism or mirror constraint. For r=1 the sevenfold witness with five backward arcs is not minimal within this family: 100110010 gives 217 with four.

## Finite inverse catalogue for counts below 16384

Delete leading zeros and trailing ones in a common-tail word: these participate in no weighted inversion, so deleting them leaves the count unchanged. A nonconstant normalized word starts in 1 and ends in 0. For length L≥2 the endpoint inversion alone gives H−1≥2^(L−2). Thus L≤15 for H≤16384. The replay over all such words finds 11,359 normalized words in range and 4,199 distinct counts; 125 prime p have both p and 7p in range and attained. The smallest is 31. It finds neither 7 nor 21, each excluded at every order **in this family only**. It also gives 127 via 10010100 and 889 via 10100101010, independently verified by full subset path DP. The normalized words are labeled witnesses, not isomorphism classes.

```js
function H(w) {
  let p=0,h=1,last=0;
  for (const b of w) { if (!b) h+=p+last; p=2*p+b; last=b; }
  return h;
}
function isPrime(n) {
  if (n<2) return false;
  for (let d=2; d*d<=n; d++) if (n%d===0) return false;
  return true;
}
const words=new Map();
for(let L=2;L<=15;L++) for(let s=0;s<1<<(L-2);s++){
  const M=1|(s<<1);
  const w=Array.from({length:L},(_,i)=>(M>>i)&1);
  const h=H(w);
  if(h<=16384){if(!words.has(h))words.set(h,[]);words.get(h).push(w.join("")); }
}
const p=[...words.keys()].filter(p=>isPrime(p)&&words.has(7*p)).sort((a,b)=>a-b);
console.log(words.size,p.length,p.slice(0,10),words.get(217),words.get(889));
```

## Independent archive transfers

- [Exact-period totient packets](https://github.com/eliottcassidy2000/math/blob/879d3cbb4d733e4fe82f626c982142d240d11a31/07-reflections/lrc14-totient-copy-divisor-profile-codex-s21.md): a coarse denominator mask loses multiplicity needed for safety counts. Likewise a residue or word count is not a count of distinct integer targets; normalize and group by literal H before testing p and 7p.
- [Source-linear logarithmic witness audit](https://github.com/eliottcassidy2000/math/blob/c53b407b72bcbd61c9a854fd9bf2056a3587780f/05-knowledge/results/continuing14_20260908_logarithmic_linear_audit.md): the change of coordinates there must keep the original vertical-divisor conditions. Here the convenient affine coordinate 2^r must keep both coefficients, and r≥1 preserves the boundary bit needed for the exact prefix splice.
- [One-out-edge affine versus power rays](https://github.com/eliottcassidy2000/math/blob/d3342997ef780a176cbe2a5a91177616d6952799/05-knowledge/results/collatz_one_out_edge_systems_20260930.md): appending a zero at this fixed splice advances either exact count by an affine update. The offsets are −9 and −63, so the two recurrences commute exactly with multiplication by seven. This is a comparison of affine transports, not a Collatz orbit or a descent claim.
