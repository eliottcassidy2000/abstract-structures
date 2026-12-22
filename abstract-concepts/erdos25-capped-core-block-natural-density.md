# Capped block charges give natural density in a crossing subclass of Erdős #25

Use [Chojecki's delayed original model](https://www.ulam.ai/research/erdos25.pdf): a distinct-modulus row n forbids one residue a mod n only for x≥n. Following the [two-row primitive example](https://github.com/eliottcassidy2000/math/blob/92936816d703eb4eb385bab068256933382eb4c4/research/heraclitus-erdos25-delayed-primitive-slow-variance-uniform-moving-average.md), group rows into finite blocks with pairwise coprime lcm periods. Within block i all moduli are multiples of some g_i. The moduli within a block need not be coprime or form a divisibility chain.

For residue a mod g_i group the compatible rows and put S_i(a)=Σ 1/q, where n=g_i q. Their undelayed incidence random variable Z_i(a) is the number of those rows hit by a uniform integer in that core residue. Suppose uniformly, for a fixed C≥1,
```
E Z_i(a)^2 ≤ S_i(a)+C S_i(a)^2.
```
Then the full delayed survivor set has **natural density**, equal to the product over blocks of their periodic survivor fractions. Consequently all fixed-window count moments have natural-start limits as well. There is no requirement that the sum of reciprocals of the actual row moduli converge.

## Sharp scale for the local charge

Write d_i for the periodic deleted fraction in block i and b_i=(1/g_i)Σ_a min(1,S_i(a)). Markov plus Cauchy–Schwarz gives
```
b_i/(1+C) ≤ d_i ≤ b_i.
```
Indeed the hit probability in a bucket is between S/(1+C S) and min(1,S), with the zero bucket trivial. The second-moment assumption holds, for example, when the gcd of two quotient moduli in the same bucket is at most C **whenever the quotient congruences are compatible**. Incompatible pairs contribute zero no matter how large their gcd. Compatible pair hit probability is gcd(q,q')/(q q'), by CRT. Pairwise coprime quotients within a bucket are one case.

The entire delayed block up to X hits at most X b_i integers, uniformly in its period and number of rows. More precisely, for bucket a the two bounds are X/g_i and X S_i(a)/g_i. The first holds because every hit lies in the delayed class a mod g_i (the actual activation modulus is ≥g_i); the second sums the delayed row bounds X/(g_i q). Take their minimum separately in each bucket. This is the step that fails for unactivated classes below their advertised modulus.

## Global product and density

A finite block prefix differs from its periodic version in finitely many integers. Independence is only used between blocks, where coprime lcm periods give prefix density Π(1−d_i). If this product tends to zero, the full survivor upper density is zero. Otherwise Σ d_i converges; the comparison yields Σ b_i<∞, so the total delayed tail up to X is at most X Σ_tail b_i. This tends to zero uniformly after dividing by X. For a fixed window length H, the proportion of starts where the full and truncated counts differ has limsup at most H Σ_tail b_i, by the same count on shifted windows. Since counts are bounded by H, every fixed-window moment passes from the finite CRT statistics. One may use the weaker circuit-specific hypothesis Σ b_i<∞ directly whenever the product is positive; the moment condition is a checkable way to derive it.

## A genuinely nonsummable example

Choose distinct large prime cores g_i with Σ1/g_i as small as desired. In block i put a finite family of globally fresh private primes q whose reciprocal sum is ≥g_i, all in one core bucket, with arbitrary compatible quotient residues. Choose the block primes disjoint recursively using the divergence of the prime reciprocal sum, and use a fresh prime for each later core too. Each row modulus g_i q is distinct. Raw reciprocal sum contributes ≥1 per block and diverges, while b_i=1/g_i is summable; the density can be arbitrarily close to one. Even within a block, none of the rows is a duplicate of the earlier periodic exclusions: independent private slots leave a positive conditional keep probability until that row. This is a crossing but independent-block subclass, not the unrestricted logarithmic-density question.

Three archive inputs: [the tournament independent-pair coupling boundary](https://github.com/eliottcassidy2000/math/blob/a18c2dee2aaa0a46a96f9e98b9e8b348dbc1131f/07-reflections/independent-pairs-determination-boundary-and-coupling-gap-s532b.md) suggests separating between-block independence from within-block contact; [covering good-set dilation invariance](https://github.com/eliottcassidy2000/math/blob/f24cff6e207952e0e4c664e7be54d98ed10e42a3/07-reflections/lean-good-set-dilation-invariance-opus-S162.md) suggests reducing a single named progression before combining widths; [chemical independence polynomials](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/chemistry-and-the-independence-polynomial.md) suggest keeping the pair-overlap term distinct from the first intensity. These are mechanism analogies, not theorem dependencies.
