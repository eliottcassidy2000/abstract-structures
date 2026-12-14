# One quintic wheel modulo p² recovers the elliptic trace

The [finite-field wheel](https://github.com/eliottcassidy2000/abstract-structures/commit/6dc54eac522759339dfb2f64531c35c281c324e3) and [two extension-field reads](https://github.com/eliottcassidy2000/math/blob/cd07650a2fa5cded4b0a2be15a6e549b803f220e/research/gauss_gilbreath_quintic_wheel_bring_elliptic_trace_20261214.md) recover the trace of E: y²=x³+25x²+200x+400. A single finite-*ring* count gives the same signed trace by another mechanism: it exposes an unaccompanied critical sheet already at precision p².

For any prime p>5 let W_e be the number of residues missed by F(x)=x⁴(x+1) on Z/p^eZ, and let η be the bit indicating that v³+5v−10 has a root mod p (equivalently, the elliptic trace is even). Then
```
W_2 = p W_1 + (p−1)(1−η).
```
Consequently W_1=floor(W_2/p), and η=1 if the remainder is 0 and η=0 if the remainder is p−1. Substitution into the finite-field formula recovers
```
a_p = 30 floor(W_2/p) − 11p + 4 + 24[p≡1 mod 5] − 15η
```
and hence the local numerator 1−a_p T+pT². This does not use arithmetic in F_(p²).

**Proof.** A residue missed mod p contributes all p of its lifts to W_2. Every residue with a simple preimage mod p has all its lifts occupied. The two critical inputs are 0,c=−4/5; the critical value 0 already has the simple companion −1. At the nonzero critical value F(c)=256/3125, write u=5x. The companion factor is
```
u⁴(u+5)−256 = (u+4)²(u³−3u²+8u−16).
```
The shift u=v+1 gives the cubic in η. Its discriminant is −3200 and its value at u=−4 is −160, so every companion root is simple and distinct from c when p>5. If no companion exists, all preimages must lie in the critical source disk. Taylor expansion there gives F(c+py)≡F(c) mod p². Exactly one of the p lifts is occupied, as claimed. This is the unmarked image support; the companion's existence, rather than its precise number of simple roots, controls the answer.

**All higher ring levels.** Near c, F(c+h)−F(c)=h²U(h) with U(0)=F''(c)/2 a unit. For h∈pZ_p the ratio U(h)/U(0) is in 1+pZ_p and has a unique square root in 1+pZ_p. The map h↦h√(U(h)/U(0)) is an analytic bijection of pZ_p (its derivative is 1 mod p, or apply Hensel for each target h); thus the critical image is precisely F(c)+U(0)(pZ_p)². For e≥2, with S_L the number of squares including zero modulo p^L and S_0=1,
```
W_e = p^(e−1) W_1 + (1−η)(p^(e−1)−S_(e−2)),
S_L = 1 + (p−1)/2 · Σ_(0≤2j<L) p^(L−2j−1).
```
For p=11 the single count W_2=43 has quotient 3 and remainder 10; the trace is −3. At p=13 it has quotient 5 and remainder 0; the trace is −4. Direct ring enumeration checked 53 prime-power cases at 43 primes through 199, including fourth powers at 7,11,13,17,19.

## Three archive comparisons

- [Runner support-six anti-cosets](https://github.com/eliottcassidy2000/math/blob/2edbbf93eb9306f14c3f1125157273568be02f39/07-reflections/lrc14-support-six-anti-cosets-codex-20260619.md): an unsigned envelope can hide which shell contributes. Here the second digit distinguishes a missing base residue from an occupied residue with a deficient lift.
- [Jelonek Euler fiber-stratum gate](https://github.com/eliottcassidy2000/math/blob/5fe78e26dd593951b0b90fadf0c899fd4aba325f/01-canon/theorems/THM-3560-jelonek-euler-gate-monomial-target-shear-no-go.md): a global read can be computed by a generic count plus corrections on exceptional strata. Here all but one target disk have no additional image deficit.
- [Aliquot square-sum prime-power edges](https://github.com/eliottcassidy2000/math/blob/088b07ec8bb8b2084c194c1f09af338311e4732b/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/SQUARE_SIGMA_EDGES.md): a square condition is an actual arithmetic filter, not just a parity label. The critical p-adic disk requires both even valuation and the appropriate leading square class before a target is occupied.

No implication for prime occurrence, consecutiveness, Gilbreath's wall, or an absolute-shtuka construction is asserted.

## The exceptional prime 2: mark the source

The unmarked quintic image is every even value at all dyadic precisions, because odd inputs lift uniquely. [The even-source image](https://github.com/eliottcassidy2000/math/blob/265b3af0eab95647074f2fa4ac4803e7bb6fccb6/research/gilbreath_quintic_dyadic_marked_image_20261214.md) splits into ordinary valuation shells and a nested critical region at x=−4/5, visible inside v₂(x)=2. Those classes occupy exactly 161/5120 of the even targets. Thus the good-prime elliptic carry does not transfer to the unmarked dyadic image; a named source branch is needed.
