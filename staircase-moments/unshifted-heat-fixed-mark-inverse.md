# Recover fixed square-port heat marks from unshifted returns

In the [marked sparse square-port heat law](https://github.com/eliottcassidy2000/math/blob/66822edf4b5a9f259ebd70d1fadb794969f79047/05-knowledge/results/ramanujan_sparse_tournament_heat_mark_inverse_20261212.md), a translated coordinate can recover fixed block counts. **With no growing families, the unshifted two-coordinate return already recovers every fixed size and multiplicity**, as a function of critical time on a matched dyadic phase subsequence. In fact one fixed time works for every pair of finite signatures outside a countable exceptional set. There is no claim of an effective numerical reconstruction at finite precision, a single universally explicit time, or full inversion after growing blocks.

## Primes inert in the square lattice recover unit axis modes

Write a for the inverse dyadic phase modulo the lcm of the odd replacement sizes. The normalized unshifted scalar limit is
    Theta(τ) = Σ_(x,y∈Z) exp[-(2π²/3)τ(x²+y²)] A(x,y),
    A(x,y) = Π_(d>1) [(1+cos(2πax/d)+cos(2πay/d))/3]^(d b_d).
The radial coefficients R_N=Σ_(x²+y²=N) A(x,y) are determined by Theta on any open time interval, by analyticity and uniqueness of the power series in exp[-(2π²/3)τ]. The bounds |A|≤1 imply convergence there.

For a prime q≡3 mod 4, x²+y²=q² forces both x and y divisible by q, since −1 is nonsquare modulo q. There are exactly four points on this shell, all on the coordinate axes. Thus R_(q²)/4=A(q,0)>0. For any common period L of two proposed signatures and any unit u modulo L, [Dirichlet's theorem](https://arxiv.org/abs/0808.1408) gives a prime q≡3 mod 4 with q≡u mod L, by CRT because L is odd. Therefore equality of unshifted profiles implies equality of the axis amplitudes at **every unit** u modulo L, even though the time curve does not label its Fourier frequencies.

With growing blocks the same calculation identifies G, the lcm filter, from the first nonzero positive shell G², then recovers A(G u,0) at unit u modulo a common reduced period. What remains missing there is the separation of several phases at one reduced conductor, which the argument below does not assert.

## Primitive even characters isolate the maximal conductor

On units modulo L set
    g_d(u)=log[(2+cos(2πau/d))/3].
For comparison of two finite signatures on a common phase, equality of the recovered axis amplitudes yields Σ_d c_d g_d(u)=0, with c_d=d(b_d−b'_d). Choose a maximal active d in the divisibility order.

For any odd d>3, there exists a primitive even Dirichlet character mod d. At an odd prime power p^j its unit group is cyclic. At j≥2, the exponents 1 and 2 on a generator give primitive odd and even characters (neither is divisible by p). For j=1 and p≥5 the same choices are nontrivial. The factor 3 to the first power has only a primitive odd choice, but if d>3 it can be paired with an odd choice at another factor, or needs no compensation if the 3-power has exponent ≥2. Products under CRT give the claim.

Lift such a character χ to units modulo L. By its conductor d it averages to zero against every function factoring modulo d' unless d divides d'. For clarity, the reduction map to units modulo d' is surjective. A character that is trivial on its kernel factors modulo d'; primitivity and the prime-power product description then force d|d'. Maximality means that all terms except g_d disappear.

It remains to see that g_d has nonzero χ component. Let ρ=2−sqrt(3). Up to a constant, log[(2+cos θ)/3] equals
    Σ_(j≥1) (-1)^(j+1) ρ^j [exp(ijθ)+exp(-ijθ)]/j.
For a primitive character, its twisted [Gauss sum](https://dlmf.nist.gov/27.10) is τ(χ) times a unit phase when j is a unit and zero otherwise. Here a is a unit and χ is even, so the plus and minus contributions agree. The first term has magnitude 2ρ|τ(χ)|; the entire tail has magnitude at most 2|τ(χ)|Σ_(j≥2)ρ^j/j, strictly smaller because ρ<1/2. Hence this component cannot vanish and c_d must be zero, a contradiction. Repeating removes every d>3. The possible last d=3 gives the constant log(1/2) on units, which is also nonzero. This proves equality of all counts.

## One generic time, and scope

The set of finite integer signatures with finite phase labels is countable. For each distinct comparable pair the real-analytic time profiles are not identical, so their coincidence times are discrete in (0,∞). A single τ outside the union of these countably many sets separates every finite fixed-only signature (at matched phase). This is exact identifiability, not robust estimation. It does not prescribe a particular computable τ or give a uniform large-time separation, and the genuinely aliased growth example in the translated theorem is still genuinely aliased. The radix-phase chart remains a local finite model.

For a calibration of the radial sieve, direct integer enumeration checked the four-point q² shell at every q≡3 mod 4 prime through 251. The algebraic proof above is independent of that check.

## Follow-up: overlapping reduced conductors, one mark per conductor

The [coprime-conductor first-shell result](https://github.com/eliottcassidy2000/math/blob/40f8b6a5e5669f7e9b0675ae08a12b9844c0b21b/research/lagrange_unshifted_heat_inverse_coprime_conductors_20261212.md) obtains a stronger observation budget under a coprimality condition. With the whole critical-time curve, we can **allow overlapping reduced conductors**, provided each candidate reduced signature has at most one mark class (phase up to sign, with its aggregate weight) per conductor. This works with growing families present. It recovers the reduced signature only, not an original block decomposition behind an alias.

After detecting the least positive shell G² and using inert prime squares on the surviving lattice, compare the logged axis values on units of a common reduced period. At a divisibility-maximal remaining conductor k>3, for every primitive even character χ the surviving equation has the form
    c χ(p) = c' χ(p'),
where p,p' are the two reduced phases and c,c' the corresponding nonnegative weights (invert both character values if taking the conjugate convention). Indeed all other conductors are killed, and the common nonzero primitive coefficient factors out by the Gauss argument above. If just one mark is present this is impossible; if both are present, absolute values give c=c'. Then every primitive even character takes value one on v=p/p'.

**Character separation claim.** For every odd k>3, the intersection of the kernels of all primitive even characters consists of exactly {±1}. For a single prime power, character exponent 2 on a generator is primitive and has kernel exactly {±1}. For a product of at least two prime-power factors, first arrange the local parity to be odd at a chosen component, compensated by another odd component, and even elsewhere. If the factor of modulus 3 occurs (its only primitive character is odd), use it in that pair. At a chosen local factor p^a with p≥5 compare local odd exponents 1 and 3; their quotient has exponent 2, with kernel exactly the local signs. For p=3 and a≥2 compare 1 and 5 instead; the unit group has order 2·3^(a−1), so exponent 4 also has kernel exactly the signs. The factor of modulus 3 already consists of its signs. Thus v is a tuple of local signs. Now take primitive characters odd at the chosen pairs and even elsewhere. Their values on v multiply the two signs. Consequently the signs must all agree (if modulus 3 occurs, compare it to each other component; otherwise all pairs are allowed). This proves the claim.

It follows that p and p' agree up to sign. Remove the common mark and descend across the divisibility order. At k=3 the unit phase up to sign is unique and its constant log factor recovers the coefficient after the others are removed. This handles arbitrary overlap of the conductors but still leaves the case of **multiple phases at the same reduced conductor**, where the primitive character equations see a linear combination rather than a single phase. For this class the generic-time conclusion also follows by countability and analyticity.

## Quantitative corollary after the primitive-Lehmer first-shell inverse

[Heraclitus's concurrent first-shell inverse](https://github.com/eliottcassidy2000/math/blob/230a9649d24fe98c75bd501ce3d247e58c77da8e/05-knowledge/results/heraclitus_tournament_heat_first_shell_lehmer_inverse_20261212.md), using [Bilu–Hanrot–Voutier](https://www.researchgate.net/profile/Paul_Voutier/publication/2397582_Existence_of_Primitive_Divisors_of_Lucas_and_Lehmer_Numbers/links/559999c308ae99aa62cc6983/Existence-of-Primitive-Divisors-of-Lucas-and-Lehmer-Numbers.pdf), establishes exact uniqueness of the first-shell amplitude even with overlapping conductors and several phases per conductor. It implies an explicit one-time separation margin for bounded signatures, stronger than the generic-time assertion above.

Fix known bounds G≤B for the growing lcm and Σ_(k,p)c_(k,p)≤M for the total fixed reduced weight. Assume every candidate reduced conductor divides the same known odd L. Set K=Q(ζ_L+ζ_L^(-1)), D=[K:Q], and δ=6^(-MD) (with D=1 for L=1). Each amplitude A is a product of integer powers of (4+ζ_k^p+ζ_k^(-p))/6, so 6^M A is an algebraic integer and every real conjugate of A is in [3^(-M),1]. If two amplitudes differ, the absolute integer norm of 6^M(A−A') is at least one; every other conjugate has absolute value at most 6^M. Thus |A−A'|≥δ. Also A≥3^(-M)≥δ.

Put s=exp[−(2π²/3)τ]=δ/128. The exact radial expansion is
    Theta(τ)=1+4 A s^(G²)+E,    |E|≤36 s^(2G²).
For the bound, after removing the origin and the four shortest modes, scale the lattice by G. With z=s^(G²)≤1/2 the sum of absolute remaining terms is at most z²·4[Σ_(j∈Z)(1/2)^(j²)]²≤36z². Fixed factors never have absolute value larger than one.

If G agrees, two different signatures have amplitudes at least δ apart by the first-shell inverse and the norm argument; the two tails cost at most 72s^(2G²). If G differs, write G_min for the smaller filter: the larger filter's main term and the two tails together cost at most 76s^(G_min²+1). In both cases, the scalar returns differ by at least
    3 δ · s^(B²).
Thus the explicit time τ=(3/(2π²))log(128/δ) separates every bounded signature in this class. An observation of the limiting return with absolute error less than half the displayed gap distinguishes them by a finite candidate search. The bound is very small and not proposed as an efficient decoder; no finite-board convergence rate is used or claimed. The feature that was nonconstructive before was a time and tolerance valid for a whole candidate class. The true growth aliases remain one reduced signature, not two candidates.
