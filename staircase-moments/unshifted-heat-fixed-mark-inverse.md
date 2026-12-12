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
