# Upper tail for short congruent prime cores on the actual tape

Compare the [growing guarded prime cores](https://github.com/eliottcassidy2000/math/blob/2b2ee5727e62c6e78b3a1f4878433be90c933601/research/gilbreath_growing_depth_two_winning_prime_collars_sqrt_log_20261215.md) and the [consecutive-prime rank-translation decoder](https://github.com/eliottcassidy2000/math/blob/acd827e458be4bcc7c09afa4d09859b962d456ce/research/weil_gilbreath_consecutive_prime_replacements_rank_translations_20261215.md). Finite absence of qualifying replacement ranks is not uniform. There is nevertheless an unconditional upper tail for short all-congruent runs, including the prime panels that are identically zero modulo a wheel through every local fold.

Fix 0<β<1, write L=log X, and take 2≤H≤L^β, 1≤Q≤H, and 2≤m≤1+floor(H/Q). The number of starts p_i∈[X,2X] of m consecutive primes of span ≤H all in one class mod Q is
`
≪_β X [ C_β H · log L · log(2H) / (Q L) ]^m.
`
For a specified initial residue class replace X by X/Q. The estimate in fact counts all anchored m-prime subpatterns, even if intervening primes are allowed. In particular H=(log X)^β and fixed Q gives X exp(−(1−β−o(1))m loglog X), uniformly over the allowed m, even though [short congruent runs exist unconditionally](https://arxiv.org/pdf/1311.7003#page=3). This is an upper count, not a maximum or a lower bound on any individual displacement. The parity conditions in a translated-window test can allow nonconstant sign words; this bound concerns the all-congruent subfamily only.

## Proof by one truncated sieve

An anchored occurrence chooses integer offsets (0=h_1<…<h_m≤H), all multiples of Q. There are at most (inom{1+lfloor H/Qfloor}{m}≤(2eH/(Qm))^m) choices. Fix these offsets. Use only primes H<p≤y, where J is the least even integer ≥32m log L and log y=L/(8J). For large X, y>H, y≪X, and for each sieve prime exactly m residue classes are forbidden, since the offsets are distinct and p>H. An anchored prime tuple in this region avoids every forbidden class.

For a set S of at most J sieve primes, simultaneous membership in the forbidden classes occupies exactly (m^{|S|}) residue classes modulo their product by CRT. If the anchor class mod Q is specified, the modulus is multiplied by Q and the count is (X m^{|S|}/(Qprod_{p∈S}p)+O(m^{|S|})), since all sieve primes exceed Q. Use Q=1 in this count when the initial residue is unspecified (the offsets still retain their original Q restriction). The total error from all truncation terms is ≤(J+1)(my)^J=X^(1/8+o(1)), uniformly since m≤L^β+1 and J log m=o(L).

By even Bonferroni truncation, the remaining main expression is at most the independent product ∏(1−m/p) plus the next elementary symmetric sum. Writing (mu=msum_{H<p≤y}1/p), these bounds are (e^{-mu}) and ((emu/(J+1))^{J+1}), respectively. Since (mu≤2mlog L) for all large X by Mertens's prime reciprocal estimate, the second term is ≤(e^{-mu}). The lower Mertens estimate and definition of y give
`
μ/m ≥ log log y − log log(2H) − O(1)
    ≥ log( L / (C m log L log(2H)) ).
`
Thus for this fixed tuple the main term is bounded by (2X) times the m-th power of (C mlog Llog(2H)/L), with the additional factor Q⁻¹ for a specified initial class. Multiply by the offset menu to cancel m. The summed CRT error is (X^{1/8+o(1)}), again uniformly; it is absorbable because the displayed positive upper-bound expression is (X^{1-o(1)}) throughout the range even with fixed anchor class. No probabilistic assumption on the prime-gap tape enters.

The scale is complementary to the lower construction: many short panels may exist at (X^{1-o(1)}) starts, while the upper count loses (exp(-c,mloglog X)) relative to X. Neither implication places the exceptional starts relative to the prime-2 wall, nor bounds what happens when large exterior collars meet.

## Archive draws

- [Blue/black flip-pair topology](https://github.com/eliottcassidy2000/math/blob/f18540d9dcb8acc00acab972a6d5f351294beeeb/05-knowledge/results/tiling_graph_topology.out): counts start from physical windows before any isomorphism folding; similarly the offset menu here is counted before applying the prime test.
- [AMM entry certificates](https://github.com/eliottcassidy2000/math/blob/c14e392e8f64d80243c34354680f818fd4769503/05-knowledge/results/amm12592-entry-proof-boxeph.md): entry windows and persistence costs are different. Here the sieve controls where a short core can start, not how long its boundary state survives.
- [Square-sum Latin cycle types](https://github.com/eliottcassidy2000/math/blob/e13903a0ae5f096b3e3bd129bbc10af11be88b8f/05-knowledge/results/chanpak_switching_divided_powers_20261122/LATIN-CYCLE-TYPE.md): a planted support and a read on the remaining edges require distinct bookkeeping. Here the offsets are fixed first and CRT estimates their simultaneous realization.
