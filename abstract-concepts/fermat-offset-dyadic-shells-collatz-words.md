# Fermat offset shells: an exact mod-eight to Collatz translation

**Scope:** M=2^(2s), s≥1, and f(h)=2Mh−h²+1. This holds on every Fermat rung with n≥2. The results concern the marked offset square, not existence of a second Gaussian orientation, primality, or global Collatz descent.

Start from the [prime-power neighbor sieve](https://github.com/eliottcassidy2000/math/blob/4a6a568a88e9096e89532d47e261e3ae28360b22/research/fermat-orientation-three-neighbor-odd-prime-sieve.md) and the [whole-square larger sieve](https://github.com/eliottcassidy2000/math/blob/6c743ffc7933dceeb6d5ff33e9d789878b3ff6c6/research/fermat-orientation-uniform-square-root-offset-sieve.md). Keep the dyadic coordinate separate rather than replacing it by an averaged character.

## Exact 2-adic chart

If h≡0 mod 4, f(h)≡1 mod 8 and always has a square root in Z₂. If h≡2 mod 4, f(h)≡5 mod 8 and never does. On either odd branch write h=σ+4a, σ=±1. Then
```
Gσ(a)=f(σ+4a)/8=(M/4)σ +(M−σ)a−2a².
Gσ(a)−Gσ(c)=(a−c)[M−σ−2(a+c)].
```
The bracket is odd. Thus Gσ induces a bijection modulo every 2^k, and an isometry of Z₂. The square condition is precisely Gσ(a)=2y² since b must be divisible by 4. Apart from the unique zero per odd chart, the shell j=v₂(y)≥0 is a *single* h-class mod 2^(2j+6) on each branch: pull back Gσ(a)≡2^(2j+1) mod 2^(2j+4). The shell has v₂(b)=j+2.

The odd-unit mod-eight condition has density 1/8, and the shells are spaced by two valuation levels. The exact offset density is
```
1/4 + 2 Σ_(j≥0) 2^(−2j−6) = 7/24.
```
Uniformly in the rung and in the location of an interval of size H≥2, the count is 7H/24+O(log H): count each shell down to period H and group the remaining tail into the two pulled-back progressions Gσ≡0 mod 2^(2J+1) for a sufficiently large J. Each remaining progression has h-period 2^(2J+3)>H. The isolated zeros belong to this tail as well.

The larger sieve also applies *on* each such progression after substituting h=d+2^k t: every odd-prime residue chart is relabeled bijectively. At each individual shell the count passing the odd-prime square tests is O(1+2^(−j)√H). The same bound with j replaced by J applies to the entire tail j≥J, by using the two enclosing progressions rather than summing infinitely many shells. This is a marked refinement of the square-root bound, not a change in its exponent.

## Actual Collatz prefixes

If s≥j+3, the M term vanishes in Gσ mod 2^(2j+4), so that shell is independent of the Fermat rung. Its two signed classes are ±25 mod 64 for j=0, and
```
h ≡ ±(1−2^(2j+3)) mod 2^(2j+6),  j≥1.
```
Indeed the two candidates square to 1−2^(2j+4) mod 2^(2j+7), and uniqueness on each chart finishes the check. For j=0 use 25²≡−15 mod 128. In both cases v₂(h−σ)=2j+3. For a positive h in the + branch the actual accelerated odd map starts with exactly j+1 successive exponents 2, followed by exponent 1. In the − branch it starts with exactly 2j+2 successive exponents 1, followed by an exponent at least 2. The proof is not a symbolic analogy: near +1, subtract 1 from (3h+1)/4 to obtain 3(h−1)/4, and near −1, add 1 to (3h+1)/2 to obtain 3(h+1)/2. The valuation drops by 2 or by 1 until h is 3 or 1 mod 4, respectively. When s<j+3 use the moving chart Gσ rather than assuming these fixed-point prefixes.

For the odd multiplication table indices, write an odd n coprime to 3 as n=6k+ε with ε=±1. The integrality of k uses n mod 3 independently of the Dyadic mod-eight register. The requested direct alignments occur at n≡1 or 23 mod 24, not for all n≡±1 mod 8; n=17 and n=7 are mismatches. For the four classes with n≡±1 mod 8 and 3∤n, the pullback is respectively k≡0,1,3,0 mod 4 for n≡1,7,17,23 mod 24. The least positive odd predecessor of n under the accelerated map is 8k+1 with exponent 2 for ε=+1, and 4k−1 with exponent 1 for ε=−1. All further odd predecessors come from increasing the exponent by even increments. Dividing by 6 inside a modular table whose modulus is divisible by 3 requires the integer lift, not a multiplicative inverse there.

This extends the repository's [Bott marked-periodicity method](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/05-knowledge/results/collatz_bott_marked_periodicity_20261007d.md): a chart must keep the sign, the precision and the valuation. Here the 8 is the unit-square test, while Bott's [period eight](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/bott4.pdf) is a stable homotopy theorem. No eight-step orbit return follows.

V8 replay scanned every residue modulo 2^r for r=3,…,16 with s=4 (19,120 finite-test survivors at r=16; truncation is less restrictive than the full 2-adic test). It also enumerated shells j=0,1,2 at s=1,…,8, and checked both stable Collatz prefixes at j=0,…,5.
