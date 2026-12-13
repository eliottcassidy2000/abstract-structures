# The decimated cap-two rail: XOR with one named veto

**Proved.** In an integer absolute-difference triangle, start with an even-index rail in `{0,2}` and arbitrary nonnegative integers on the odd-index rail. At each even time, the even-index rail remains in `{0,2}`. To compute its next decimated step, read the two endpoint bits (heights divided by two) and just one predicate of the middle entry: is its actual height 1?

```
u_j(t+1) = (u_j(t) XOR u_(j+1)(t)) AND [m_j(t) != 1],
u_j(t) = (D^(2t) x)_(2j)/2,     m_j(t) = (D^(2t) x)_(2j+1).
```

This follows from the folded triangle inequality and its exact equality cases: for equal outer heights the output is zero; for heights 0 and 2, `||0-m|-|2-m||` is 2 except at the unique integer midpoint m=1. So the comparison is a gate on the XOR, not a second independent parity report. A parity-only report of the other rail can fail: m=1 and m=3 agree in parity but give outputs 0 and 2 when the outside entries are 0 and 2. A marked height interval that avoids 1 certifies the open gate even without knowing its precise height.

## Collapse the whole cone once the other rail is binary

If the odd-index rail starts in `{0,1}`, it stays binary at each decimated time: for two binary outer values there is no integer strictly between 0 and 1, and the double difference equals their XOR for every possible middle. Let the target have depth 2r, supported at the initial row by even rail a_0,...,a_r (divided by 2) and the r intervening bits b_0,...,b_(r-1). Its exact value is

```
2 · [all intervening b's are zero] · XOR_(i submask r) a_i.
```

One proof uses the whole-cone rigidity of an extremal absolute difference: if a row in [0,M] has an apex M, all top ancestors must be 0 or M. Read the previous row, which by induction is all extreme. An M child forces a 0 and an M parent; every adjacent zero child forces its parents equal, so extremality propagates to both ends. Conversely on a pure [0,M] *extreme alphabet* {0,M}, the recurrence is exactly M times XOR and the bottom is the Lucas submask sum. At M=2 the only possible nonextreme values are the intervening 1s. Equivalently this proof shows all apparent paths around a single 1 cancel in the apex, even when the local gates do not look like a solid barrier.

For arbitrary endpoint bits with XOR leg 1, every intervening bit is necessary in a fixed coordinate read: compare the zero word with each of its singleton flips. On a known mixed binary flank, however, one named 1 certifies the zero height-two bit, without testing any endpoint. On an all-zero flank, only the `2^popcount(r)` Lucas endpoint bits matter. With independent Bernoulli endpoint and flank marks with parameters p and q, respectively, the exact formal survival probability is `(1-q)^r [1-(1-2p)^(2^popcount(r))]/2`. No independence claim is made for prime gaps.

## Scope and connections

- [Two-sided corner and mixed-height certificate](https://github.com/eliottcassidy2000/math/commit/f14f91d90c14cfc273e3974506f3c2e2c336458c): the guard is exact on the cap-two rail and retains only the necessary middle mark, even if the other rail is unbounded. The cone collapse uses the *additional* binary flank promise.
- [Extremal propagation and five-cap wheel certificate](https://github.com/eliottcassidy2000/math/blob/86fcffe4ec3b77aed8ef454a5e58f1eea94a0d16/05-knowledge/results/gauss_gilbreath_cap_five_period_32_wheel_certificate_20261212.md): the known extremal-alphabet lemma supplies the all-depth seam collapse on the binary-flank branch.
- [Middle-out Pascal recurrence](https://github.com/eliottcassidy2000/abstract-structures/commit/a072b3721a757159f11ec2ba50c45a01fafa5e41): this gives a complementary sufficient statistic. The earlier recurrence tests a parity tape; this veto distinguishes two same-parity integer lifts at a selected contact.
- For a genuine Gilbreath cone these are conditional on its certified starting alphabets. They neither give a universal entrance bound to the marked rail nor settle Gilbreath.

Finite replay: all 43,690 interleavings in the binary-flank theorem through r=7 were checked against integer differences. Separately checked extremal-apex rigidity plus Lucas on all 97,650 cap-four words of lengths 2 through 7.


## Cap three: the exact interval-coefficient screen

[Proof on math/main](https://github.com/eliottcassidy2000/math/commit/9a52b512f075feb833733ab4338f4708ae21315d). Fix the Pascal parity row and let z_i say whether the top symbol is extreme (0 or 3). An odd cell's high bit is the product on its full ancestor interval, and an even cell's high bit is the XOR of its parents. Backward propagation of marked coefficients stops at odd cells and emits interval products. Fix any known top marks and cancel equal products; the zero polynomial is an exact cold certificate even with exponentially many magnitude assignments. The interval [i,j] is literally indexed by the pair of cuts (i,j+1), so its coefficient is a marked arc bit. No binary-flank assumption is needed for this cap-three calculation; the cap itself still has to be certified.

Archive draws: [unitriangular Frobenius gauges](https://github.com/eliottcassidy2000/math/commit/88e34d46de3920548ee2204f4e0cda4d589aff16) keep exact nearest-neighbor comparisons without collapsing to a scalar; [rational diamond paths](https://github.com/eliottcassidy2000/math/commit/65ecc87eefe6b08fe1d2bafaac56a615a9b61728) show the importance of a joint path read; [the directed path-homology explainer](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/07-path-homology.md) suggests comparing raw path multiplicity with chain-level cancellation. These are design parallels, not transfers of theorems.


## The actual cap-three interval matrix is one band

[Lucas-band and prime certificate](https://github.com/eliottcassidy2000/math/commit/c8275767cd0f4728c4504ca8832efb25c0b3f489): the last nonzero parity row is constant one, so the emitted intervals share a length and their starting points form a single Lucas submask set. Reversal does not change that band. Single-defect signatures alias dyadic lengths but anchored double-defect tests binary-search the length. The targeted cap-three replay closes the entire 65,536-half-gap test tape, still finite.

[Unknown-bias marked swaps](https://github.com/eliottcassidy2000/math/commit/4bbddb29d6fe047cc24544539b10b545ed1e32a5): reversal cannot supply a fair contrast, but an explicit swap works except for the fully symmetric AND and full-lane XOR cases. Accept only where the two charts disagree; transposed pairs preserve Hamming weight and reverse the result. This is a rejection variant, not an AMM 12592 deadline claim or a model for actual prime marks.


## Exact projected windows and swap capacity

[Projected sparse scan](https://github.com/eliottcassidy2000/math/commit/6a5ced3041e45636fa5f7687f4f6ff49e96cbef8): merge starts killed by known zero marks before counting, then separately merge unblocked starts whose projected products use the same first and last free marks. Blocker logic is OR; cancellation of equal projected products is XOR. Together they compute the exact restricted polynomial.

[Two-pair adaptive matching](https://github.com/eliottcassidy2000/math/commit/9409f4118c0a84326e5e207f36ee818f5947e7cb): at interval length two with two disjoint end pairs and a spare gap, one-swap matching is the weighted path X–A–Y–B–Z with a separate isolated bank. Two swaps recover the layerwise optimum for every finite size; the one-swap deficit survives at common bias 1/√2. This is distinct from both unrestricted shell pairing and the AMM deadline.

Archive lenses: [divisor shelves for flat-Hodge slopes](https://github.com/eliottcassidy2000/math/commit/30139592b0212cdc16a508eb4380c8cde7664cd5) separate the existence of a threshold from the number of objects attaining it; [single clone marks](https://github.com/eliottcassidy2000/math/commit/b2b0bd4365fe5f59dc88e444225da7f05682b9f1) retain where compatibility is tested, rather than declaring all contacts equivalent; [Bott-period probes](https://github.com/eliottcassidy2000/math/commit/a68f25dff7103f848ff121a44df93837336339bc) distinguish a genuine quotient from one that fails under a richer continuation. These are method parallels, not shared theorems.

**Exact transport beyond a one-way read.** [Three-bit middle-out seam](https://github.com/eliottcassidy2000/math/commit/4bdb72ed2ed88f217ce12fd00cf10bc589bf680e): a tall band has a two-bit forward state but a reusable middle block needs three bits. Its seven distinguishable fixed-length transfer maps are the singular upper-triangular matrices plus a single invertible shear. Reading from opposite ends multiplies on opposite sides.

[Finite interval Hall](https://github.com/eliottcassidy2000/math/commit/8f53e96edf105c4924eb6c07394d76e248a89d27): the entire two-end swap tradeoff at every finite radius, bias layer and end width is obtained by maximizing a sum over separated hot-bank intervals. This complements the near-balanced asymptotic capacity law.


**Exact prime-3 staircase scale reduction.** The [four-zero tile and rail chart](https://github.com/eliottcassidy2000/math/commit/52c542c4cd81992d99bd1b76779f1916957cde93) gives a triangular-potential difference and an exact two-step chart once the even-index rail is 1,2,2,… and the odd rail is positive even. Even-time left entries stay 1; the odd-time entries are a read of ordinary differences on the halved other rail. Rule 30 on the complemented background has exactly the adjacent-hole correction to a shifted point seed.
