# High-fault guarded mask recovery at one address

The [log-square guarded-prime cover](https://github.com/eliottcassidy2000/abstract-structures/blob/1c5fc4dc6f216ff3b09bac6bf2e67a25efa81a94/abstract-concepts/gilbreath-guarded-prime-shift-mask-log-squared.md) gives O(log² M + D log M) reports at distance D. In the same abstract M-bit model there is a complementary bound
```
O(M/log(2M) + D)
```
using **just one address**, changing only the guard between reports. It works for exact ratios, or for every report reduced at one suitably chosen **prime modulus with O(M) bits**. In particular the high-fault regime D≥M/log(2M) has exact order Θ(D), since a length-R bank cannot have distance greater than R. For small fault budgets the log-square bank is better; this argument does not settle its gap to the logarithmic lower bound.

## Independent guards and antichain collisions

Take the full address s=4M−1, with unguarded factors 4i at sites i=1,…,M as in the prime-shift model. Independently retain each site with probability 1/2 in each row. A collision for masks x,x′ depends only on their signed difference v=x−x′, with support size s. Taking logs of the positive factors gives
```
Σ_i v_i ε_i log(4i) = 0,
```
where the selected-site indicators ε_i are independent fair bits. Replace ε_i by 1−ε_i at each negative v_i. Then the event is that a sum of strictly positive real weights on a random subset of s sites equals a fixed constant. Its solutions are an antichain. By [Erdős’s antichain argument for Littlewood–Offord](https://www.renyi.hu/~p_erdos/1945-04.pdf), the collision probability is at most min(1/2, C/√s) for s≥1. This step requires no independence or primality of the actual factors 4i.

Take R=C_0(D+M/log(2M)) independent rows, with C_0 sufficiently large. For s≤√M, fewer than D differences has probability exp(−cR) by the binomial lower-tail bound (once R≥4D). There are only exp(O(√M log(2M))) such signed differences. For s>√M the collision probability is at most CM^(−1/4). Fewer than D differences requires at least R−D+1 collisions; by a union bound on their positions, the probability is at most 2^R(CM^(−1/4))^(R−D+1). This is exp(−c' R log M) for large M, and there are at most 3^M signed differences. Choosing C_0 sufficiently large, both failure probabilities sum to less than one. Bounded M can be handled by repeating singleton reads. Thus some fixed bank attains distance D. The argument does not need feedback or a favorable random error model.

## A prime modulus with the same collisions

Choose one prime Q in (exp(3M),2 exp(3M)] avoiding the nonzero differences of disjoint subset products of the factors 4i. Each signed vector specifies two disjoint subsets, so there are at most 3^M differences to avoid, independent of R. Each such nonzero integer has absolute value at most (4M)^M and hence only O(log(2M)) prime divisors in the chosen interval. The prime number theorem gives more than 3^M O(log(2M)) primes there for all large M. For bounded M simply choose a larger prime if needed. This Q exceeds all individual factors. Therefore common selected factors cancel modulo Q, and two exact reports coincide modulo Q if and only if they coincided before reduction. Its bit length is O(M); unlike the simpler no-wrap choice, it can be much smaller than the largest full product. This is an existence proof for the modulus, not a polynomial-time prime selection or decoding algorithm.

For t false reports and e erased reports take D=2t+e+1. Using the better of the two proved constructions gives O(min(log²(2M)+D log(2M), M/log(2M)+D)) reports with a common O(M)-bit modulus. The two constructions protect different observables: prime tags promise per-coordinate reads; the one-address method only needs each differing mask pair to disagree often enough.

The [exact/noisy trace atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md) suggested pricing pairwise collision rather than counting physical labels. Three archive transfers: [Frobenius extension antichains](https://github.com/eliottcassidy2000/math/commit/56552d352992d6747dde0b62873fdf8845688949) motivate grouping fixed-inclusion events before charging reads; [prime-power activation by divisor antichains](https://github.com/eliottcassidy2000/math/commit/b689c62079febabffa90c2f43451302f489dc535) distinguishes exact multiplication from a divisibility-only summary; [five-site residue collision heights](https://github.com/eliottcassidy2000/math/commit/aeba7654654f5b2566338888957ebcd2ad0d5cc3) warn that reducing reports can introduce genuine aliases unless the modulus is chosen against them. This concerns oracle ratios, not evaluating those ratios, prime-wall arithmetic or an occurrence theorem.
