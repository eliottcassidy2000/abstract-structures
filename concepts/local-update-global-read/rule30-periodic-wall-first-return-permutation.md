# Rule 30 periodic walls: reversible excursions, irreversible joins

**Scope.** Periodic time columns prescribed on a spacetime wall, not the central column of the single-impulse run. This complements [Hardy's unchanged-seam test](https://github.com/eliottcassidy2000/math/blob/a61c303aba40dd9f60feb73e7d65e00ef22eb60e/research/hardy-rule30-unchanged-seam-functional-overlap-through-46.md): allowing the word to change at a wall gives a different problem.

On (p)-periodic time words let R denote forward time shift, and propagate spatially by S(a,b)=(b,Ra XOR (a OR b)). Start with (0,z), z nonzero. Stop at the first state (w,0), and put H(z)=w. Extend by H(0)=0.

**Theorem.** Every such excursion ends. H is a permutation preserving minimal time period. If D(z) counts spatial steps from (0,z) to (H(z),0), then sum over z≠0 of D(z) is at most 2^p(2^p−1). The next outgoing word is K(z)=(R+I)H(z); every word of even weight has exactly two K-preimages and every word of odd weight has none.

**Proof.** To find the predecessor of (c,d), solve a(t+1)=d(t) XOR (a(t) OR c(t)). For c nonzero, any time with c(t)=1 fixes a(t+1) independently of its past. One trip around the clock gives a unique consistent a. A path from (0,z) cannot repeat an interior state: walking the repeat backward uniquely would put (0,z) at positive time before any exit, an impossibility since reaching a state with first coordinate zero would require an earlier state with second coordinate zero. Finiteness forces the exit. The same unique backward walk shows no two distinct starts share an interior or end state. Thus H is injective and a permutation, and disjoint interiors give sum(D(z)−1)≤(2^p−1)^2. It commutes with rotation, as does its inverse, so preserves minimal period. Finally S(H(z),0)=(0,(R+I)H(z)). The difference of consecutive bits around a circle has even total parity. Conversely an even word integrates to two complementary words, determined by the first bit.

**Corollary: concatenated excursions need not cool even for a dyadic clock.** For any odd p≥3, only 0 and the constant one word drain to 0 under K. Indeed they are the only preimages of 0 (H preserves constants), and the constant one word has odd weight, so has no preimages. All other words eventually cycle away from zero, in particular there is a nonzero cycle with exact time period p when p is an odd prime. For general p, the entire zero basin consists of words repeated from the largest power of 2 dividing p. More precisely, the basin equals the repetition of the zero basin at that dyadic period: if y has minimal period d, every solution of (R+I)x=y has period dividing 2d, since x(t+d) XOR x(t) is the weight of a d-block mod 2. Apply this backwards from 0 and use that H preserves exact period. Repetition commutes with every map and respects the first exit.

At p=4 the binary words encoded low bit first give 3 → 9 → 12 → 6 → 3 under K. Their excursions each take 6 steps, with one extra step for the join, so this yields a bi-infinite spacetime with spatial period 28, zero columns recurring every 7 spatial steps, and neighboring wall words of minimal time period 4. This is distinct from the unchanged-word excursion of width 28. Repeat this wall whenever 4 divides p. Every p≥3 now admits a nonzero K-cycle (odd divisor or factor 4). At p=1,2 all words drain, as the replay checks.

```js
function clocks(p) {
  const N = 1 << p, R = a => (a >>> 1) | ((a & 1) << (p - 1));
  return Array.from({length:N}, (_, z) => {
    let a=0,b=z,j=0;
    while (b) { [a,b]=[b,R(a)^(a|b)]; j++; if (j>N*N) throw Error("loop"); }
    return [a,j,R(a)^a];
  });
}
for (const p of [1,2]) {
  const T=clocks(p);
  for (let z=0;z<T.length;z++) if (T[T[z][2]][2]!==0) throw Error(p);
}
const T=clocks(4), w=[3,9,12,6];
for (const [i,z] of w.entries()) {
  if (T[z][1]!==6 || T[z][2]!==w[(i+1)%4]) throw Error(z);
}
```

**Three archive transfers.**
1. [March weighted Pascal and cyclotomic notes](https://github.com/eliottcassidy2000/math/blob/213abb58b3d710bbc6766e0fc6f3518c33cc74aa/05-knowledge/results/category_trinomial_baer.out). The exact linear join uses X+1 over F₂. Writing p=2^a m with m odd, X^p−1=(X^m−1)^(2^a), so the root 1 has multiplicity 2^a. The linear join alone has a nilpotent dyadic piece and an invertible remaining piece. The p=4 orbit shows why that linear nilpotence cannot pass through the interleaved nonlinear excursion map.
2. [June Lonely Runner obligation hypergraph](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/05-knowledge/hypotheses/HYP-2090-lrc-obligation-hypergraph-private-pivots.md). The private-pivot idea becomes a literal forced bit: one marked c(t)=1 resolves an entire cyclic predecessor. At c=0 the pivot is absent and the two complements can no longer be distinguished. This separates reversible interiors from two-to-one joins.
3. [September Collatz/Zeckendorf landing audit](https://github.com/eliottcassidy2000/math/blob/fdad326e956548a171f751414fa81ad1cc959d0d/05-knowledge/results/collatz_landing_20260926_multiplicity_reassessment.md). The first landing must be distinguished from later meetings. Here charging each interior state to its own first exit gives a global width budget without multiplying by clock phases. This relies on unique interior predecessors, which the Collatz audit does not supply and this argument does not claim for Collatz.

**Gilbreath comparison.** The XOR parity shadow retains R+I, but the integer absolute-difference lift does not acquire the same reset pivot: given b and positive difference d, both b−d and b+d are possible whenever b≥d. Neither the prescribed periodic walls nor their phase cycles give a counterexample to a prime-input or single-impulse assertion.
