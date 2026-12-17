# Exact distances attaining the mixed price for even color banks

This sharpens [Euler's parity-and-price frontier](https://github.com/eliottcassidy2000/abstract-structures/blob/7f7fce2f41ba94b85ac4f9e8e9f960db39dd28f0/abstract-concepts/zero-sum-color-parity-and-price-frontier.md). For even n≥6 in the abstract zero-sum n-color register, use fixed singleton and pair-sum reports with repetitions. In the strictly mixed-preferred price regime (singleton price a and pair price b satisfy a>(n−1)b/[2(n−2)]), equality in the fractional cost bound requires
`S=d, H=(n−1)d/4`.
This includes both report count and Petersen traversal prices. The following gives **all** equality distances and all labeled banks attaining them. It does not price the integer excess at infeasible distances.

Write Q=d/2 and B=floor(Q/(n−4)). Equality is possible exactly when d is a multiple of four and either
- Q=n−2, or
- n≤Q≤nB.

In particular the first equality distance is 2(n−2), below the uniform 2n block. For n=14 the distances 24 and 28 attain the bound, but 32 and 36 do not. All sufficiently large multiples of four attain it.

## Forced arithmetic and complete realization

For a bank attaining equality let o_i be the singleton multiplicities, h_ij the pair multiplicities and D_i the pair degrees. Every binary weight-two word must attain exactly d (the lower bound averages those tests). Thus if b_i=D_i+o_i then
`b_i+b_j−2h_ij=d`.
Set q_i=b_i−Q. Summing gives the exact forced shape
`sum q_i=Q,    h_ij=(q_i+q_j)/2,    o_i=Q/2−(n−4)q_i/2.`
Here d is a multiple of four since H is integral and n−1 odd. The q_i are integers of a common parity; each is ≤B and each pair has nonnegative sum. Conversely these conditions give nonnegative integer multiplicities (n−4 is even) with the required totals.

To see that the resulting banks work over any abelian coefficient group, let U be the nonzero color support and t=|U|≥2. Read just its singletons and the pairs crossing to its complement. Their total multiplicity is
`d+(t−2)sum_(j outside U) q_j`.
This is at least d unless the complement consists of the unique negative q entry: any pair of entries has nonnegative sum, and any subset with two or more entries also has nonnegative sum (pair its unique negative with one nonnegative). In the exceptional case t=n−1 is odd. At least n−2 of the pair sums within U are nonzero: if the zero-sum pairs form a disconnected graph, all cross-component pairs hit and there are at least n−2; if connected, it is complete bipartite on opposite marks, since an odd clique of order-two marks violates the global sum-zero rule. Either bipartition has at least n−2 within-shore pairs for t≥5. Each pair within U has multiplicity at least |q_j| for the excluded negative entry j. These extra hits more than pay the deficit (n−3)|q_j|. This proves universal feasibility, and the all-one binary difference realizes distance exactly d.

For the distance criterion, first B must be positive. If Q<n, any even q parity would require B≥2 to create positive mass, which implies Q≥2(n−4)≥n−2 for n≥6; in the only potentially relevant case n=6 and Q=4 this is already the proposed value n−2. With odd q parity and Q<n one q must be negative, say −t. All other entries are at least t by the pair inequalities, so Q≥(n−2)t≥n−2. Since Q is even and n even, the only option below n is n−2. Take (−1,1,…,1) then: the negative color has n−3 singleton reads and no pair reads, while the others have one singleton apiece and a complete graph of pair reads. For Q≥n the upper bound Q≤nB is necessary and sufficient: choose the parity of B, then choose n values between 0 and B in steps of two if B is even, or between 1 and B in steps of two if B is odd. Every even sum in the resulting interval is available.

## Cross-links

- [Minimal zero-sum support tests](https://github.com/eliottcassidy2000/abstract-structures/blob/01840250018c3b28814810496523ce19c0adb1df/abstract-concepts/zero-sum-color-bank-minimal-supports-and-ghost-groups.md): at the unique negative color, the odd-support test is what checks the nonbinary lift.
- [Full Petersen budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/48b751a278f372960079d61bcc5a1da6c8cf07bd/abstract-concepts/petersen-closed-circuit-sharp-all-distances.md): another situation in which optimizing an asymmetric small block closes an integer gap missed by the uniform block.
- [Odd rectangle route parity](https://github.com/eliottcassidy2000/math/blob/0a0aa5accd28da3a8c75943673992869e3ec47f8/research/ramanujan-odd-bipartite-rectangle-traversal-parity-penalty.md): a divisible global budget can still fail at a shore parity. Here the common parity of the q_i and the cap B supply the obstruction.

These are statements about the color register, not asserted circuit realizations on larger graphs or implications for Hardy–Littlewood.
