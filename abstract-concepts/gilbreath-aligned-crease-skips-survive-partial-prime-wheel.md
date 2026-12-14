# Dyadic blocks force aligned crease skips to survive a partial prime wheel

This answers the overlap question left by [Ramanujan's exponential cost of an odd-place zero](https://github.com/eliottcassidy2000/math/blob/aebb8d25712f5a3fc9e00a0d89c401e6d3797d44/research/ramanujan_gilbreath_odd_zero_full_codebook_exponential_slack.md). It combines two distinct exclusions: a seed sitting exactly at a comparison tie is unusable, whereas a prime wheel rejects some offsets before any comparison is made. It is a statement about admissibility, not a density or occurrence theorem for prime packets.

Fix the seed class x=a mod odd M and a full strict Gray codebook with deepest creases x=b_0+Σ_{i>0}±b_i. A crease is aligned if x≡a mod M, so it cannot serve as a strict seed. Let Z count aligned creases. Assume a fixed right tail with a nonempty seed class on its prime wheel. A prime for which the fixed suffix leaves exactly one residue hole forbids one left-seed residue (any prime leaving two or more holes cannot by itself veto adding one seed). A prime dividing M either vetoes the whole seed class or none of it, so in the nonempty case discard such primes from W, the squarefree product of the remaining active odd primes. Thus gcd(M,W)=1. On the seed lattice indexed by t=(x−a)/M, the exact wheel condition is gcd(t−t₀,W)=1 for a common CRT index t₀, by [the partial-wheel criterion](../cards/marked-ray-escape/gilbreath-geometric-partial-wheel-count.md). The active W comes from the actual fixed tail; it need not equal the palette of a geometric tail with the same driver.

## A free dyadic block cannot be swallowed by the wheel

Suppose L of the later drivers are M·u, 2M·u, …, 2^(L−1)M·u, where gcd(u,W)=1. Any fixed choice of the other signs is either aligned for every choice of these L signs or for none; this is why the block is free. For one aligned group the indices of its 2^L creases are a progression of length 2^L with step 2u. Since W is odd, each full W-block of that progression visits all wheel classes exactly once and leaves φ(W) usable. The final partial block can be counted by the same inclusion–exclusion as the usual partial wheel, on a translated index. In particular, uniformly in the CRT phase, the number of aligned creases which are **still wheel-admissible** satisfies
```
Z_good ≥ (Z/2^L) floor(2^L/W) φ(W).
```
Superincreasing drivers make all signed deepest creases distinct, so no multiplicity cancellation or repeated address is used. For the sharp aligned-count construction in the cited source, the unperturbed early dyadic block has L=max(0,r−M), u a power of two, and there is exactly one aligned group. Its cost in *additional* wheel-admissible skips is therefore at least floor(2^L/W)φ(W), independently of the phase of any realized wheel for that tail.

For a proposed total driver B let G(B) be the exact number of wheel-admissible lattice sites in [a,B]. A necessary joint condition for a full strict codebook is
```
G(B) − Z_good ≥ 2^r−1.
```
There are 2^r−1 bounded strict chambers lying below or at the last cutoff; each needs its own admissible site, and all aligned ties in that interval must be removed. Unusable creases outside [a,B] can simply be excluded in general; for a full codebook they cannot occur before a because the first strict chamber already has a positive seed in the prescribed class. This counts the two exclusions without double charging their overlap. It does not say the remaining sites are distributed one per chamber, so the inequality remains necessary, not sufficient.

## Arbitrary free blocks: exact Fourier correction

For any selected free index set with b_i=M·u_i, the same conditional independence of signs applies. On one aligned group t=t_*+Σ_i ±u_i mod W. The probability of wheel survival, under uniform choices of these free signs only, differs from ρ=φ(W)/W by at most
```
ρ Σ_(q|W, q>1) max_(gcd(h,q)=1) ∏_i |cos(2π h u_i/q)|.
```
Indeed the Fourier coefficient of the shifted unit indicator at a frequency of conductor q has absolute value ρ/φ(q) (squarefree Ramanujan sum), and there are φ(q) such frequencies. Each sign contributes the corresponding cosine. This bound is uniform even after conditioning on the signs outside the block. For a dyadic block the exact complete-period count above is preferable; for an arbitrary block this displays which CRT characters can keep the crease skips aligned with the forbidden phases.
