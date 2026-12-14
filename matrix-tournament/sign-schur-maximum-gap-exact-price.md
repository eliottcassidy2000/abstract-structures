# Exact price of using only the longest signed Schur jumps

Let p≡1 mod 3 have odd doubling order (p−1)/2 and delay s=v_p(2^ord_p(2)−1)≥2. Put r=s−1. For a pure tower of depth b, a sign-quotient vertex is a pair of opposite doubling orbits. Level j has W_j=p^min(j−1,s−1) such vertices. Restrict the sign-quotient triples to either a single level or a jump of exactly r levels (the longest allowed by the [finite-band theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/cad51cafa49407cd1ea4b5223039965e245ba425)). Partition levels into chains C by residue modulo r, and write W_C for the sum of their widths.

The exact number of ordinary triples in a negation-invariant packing in this **restricted** model is
[
2\sum_C\lfloor W_C/3\rfloor.
]
Every triple stays within one chain, giving the upper bound. The construction below attains it.

**Longest-gap input pairs.** As in the [phase normalization](https://github.com/eliottcassidy2000/abstract-structures/commit/e3a0606911ec13af8e59903cb9fe0a7828b433f6), every stable sign-quotient level has coordinates x mod p^(s−1), represented by 1+p x. Write x=x₀+p^(s−2)t. Two phases in the same x₀ column with distinct top digits can produce *any* target in the level r below: choose a normalized target w whose residue mod p is the nonzero required difference of the upper digits, possible because signed doubling is transitive mod p. With upper input 1+p x take the other input to be p^r w−(1+p x). After sign normalization it has phase x−p^(s−2)w, the desired other member of the column. The literal relation and its negative are disjoint.

**Make holes without losing internal packing.** Divide a stable level into p slabs by top digit. Consecutive phase triples tile each slab except the same base x₀, since p^(s−2)≡1 mod 3. The remaining p labels form one column, an AP of step p^(s−2). Tile that AP leaving either one or four consecutive top digits. An unstable chain head only ever needs a single reserve, also obtainable by its phase AP.

**Schedule.** In each group of three levels of one chain, leave 1 reserve at the bottom and 4 at both the middle and top. Two middle reserves absorb the bottom; the top sends two pairs to the two remaining middle reserves. A final two-level group reserves 1 and 4, pairing the lower into the upper and leaving two upper labels. A final single level leaves one. Thus the unmatched quotient vertices in each chain number exactly |C| mod 3, proving the formula. For s=2 this construction was checked through depth eight at 3511.

[Satake's adjacent construction](https://github.com/eliottcassidy2000/math/blob/c1e7335a7915fbeb35677c37683ecaa0151f714b/research/schur_signed_delayed_prime_tower_exact_20261214.md) gives unrestricted signed optimum 2 floor(W/3), W=Σ_C W_C. Thus the exact number of ordinary triples lost by forbidding the smaller cross-level gaps is
[
2\left\lfloor\frac{\sum_C(|C|\bmod3)}3\right\rfloor .
]
This price depends only on depth and delay. For example at delay three and depth four two chains of length two leave four residues, costing exactly two ordinary triples. This example is conditional on the parameters being present; no existence of a delay-three prime is presumed. The price is zero at delay two. Consequently using only the longest surviving jumps cannot prove unrestricted sharpness uniformly for arbitrary hypothetical delays.
