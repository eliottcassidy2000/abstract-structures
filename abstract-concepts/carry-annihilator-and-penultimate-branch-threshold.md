# Sparse annihilator + penultimate lookahead: rigidity beyond carry-free arithmetic

[Proof and transfer matrix](https://github.com/eliottcassidy2000/math/commit/3ff85c29f608990fd66f8924966bd3770d62cae1), Dec 22.

**Result:** for any length r≥2, spacing h≥1, base B and power k≥3 satisfying 2^k<B−1, a real whose tail and whose scaled tail under (Σ_{j=0}^{r−1} B^(jh))^k both use one adjacent digit pair is rational. In decimal k=3, no restriction on r,h. Contrast repunit-square renewals and nonconstant carry phases.

## Abstract construction
1. High-coefficient observer P^k has sparse annihilator Q=(1−z^h)^k, with QP^k=(1−z^(rh))^k. The combined discrepancy magnitude is at most 2^k, strictly below the radix threshold. Literal integer arithmetic implies QD=0, not just a small real error.
2. The bounded hidden carry difference D is periodic by h; each named lane has one fixed width-one output band.
3. Every convolution with final coefficient 1 and penultimate coefficient of absolute value ≥3 has at most one next bit that can survive a further step in the same width-one band. A deterministic finite memory then forces actual eventual cycles. For squares the coefficient 2 misses that threshold, allowing true branching. This is a qualitative information threshold, not a monotone numerical analogy.
4. Named adjacent carry phases couple otherwise independent lanes. A transfer matrix indexed by carry values, with N_D marked cycle-state counts on each allowed edge, gives tr(A^h) for the full periodic language. Example four marks cubed has counts 2,194,2 at spacings 1,2,3, all rational.

## Typed links
- [Peer signed energy theorem](https://github.com/eliottcassidy2000/math/commit/44bc59aad31deac0f18197aeb0225a148aec1275): positive integer defects vanish under a bounded truncation budget; our new mechanism handles large carryful coefficients.
- [Peer sparse general annihilator](https://github.com/eliottcassidy2000/math/commit/e7cbb813620608a64632567a56d41805cd408dc6): finite-difference carry conservation for products of geometric sums. This does not by itself remove branching; the penultimate coefficient supplies the extra local test.
- [Peer square renewal](https://github.com/eliottcassidy2000/math/commit/825af716242d51494bbe5121cd9d9e68fa97c2b6) and [entropy law](https://github.com/eliottcassidy2000/math/commit/51c03066f1892ef0efc467ec6f714fafa22c0fbd): explicit irrational witnesses at square powers; the exact cube mechanism explains why they cannot extend by merely increasing power.
- [Gilbreath penultimate Gray mark](https://github.com/eliottcassidy2000/math/commit/89ace9b8a021f23aa4969ddf288d4bebcadddf7c): named local register, not total sum.
- [Collatz penultimate cooling gate](https://github.com/eliottcassidy2000/math/commit/85fc9d34424861fd0ed36af25eea8ceac54fde9b): two compatibility checks isolate a survivor without global search. That is a restricted 2-adic test, not general Collatz descent.
- [Gilbreath two parity blocks](https://github.com/eliottcassidy2000/math/commit/eb670e5567f0fd0e2d381217fc952bcc490b0f28): retain distinct lanes and their marked compatibility.

**Boundary:** these theorems exclude simultaneous restrictions on π and scaled π, not the restriction on π alone. No implication of irrationality with arbitrary digit distribution is asserted.
