# Two Prouhet switch families leave only the obligatory moment modulus

The [thick-moment mixing theorem](https://github.com/eliottcassidy2000/math/blob/9c719efb5954966b550e7e96835e871226a6d1f7/research/hardy-littlewood-moment-fiber-mixing-via-prouhet-switches.md) avoids every prime dividing one standard Thue–Morse block jump. Most of these bad primes are an artifact of using one block. Fix radix b≥2 and exact moments through order d. Put C=(b−1)^(d+1). There are **two bounded length binary block switches** whose radix jumps have gcd exactly C. By alternating them, thick moment fibers mix on the obligatory residue coset for almost all moduli coprime to b, **including moduli divisible by the former bad primes**.

## The exact algebraic obstruction

If two binary words agree on their power moments through degree d, their difference polynomial is divisible over Z[z] by (z−1)^(d+1). Indeed the falling factorials express the derivatives at 1 and span the polynomial degrees through d, and the divisor is monic. For general colored digit profiles apply this to each color and sum the corresponding weighted digit polynomials. Hence an exact moment profile fixes N modulo C.

For the first switch use P_0(z)=∏_(j=0)^d (1−z^(2^j)). For the second let P_1(z)=∏_(j=0)^d (1−z^h_j), with h_j superincreasing, all h_j≡1 mod M. Choose M divisible by every prime p dividing P_0(b) and by ord_p(b) for those p not dividing b−1. Such orders exist because P_0(b) is coprime to b. Superincreasing means h_j>Σ_(i<j)h_i, ensuring all subset exponents are distinct and the coefficients belong to {−1,0,1}. Therefore the positive and negative coefficients describe two distinct binary words with identical moments, and positions of coefficient zero may be filled with zero on both sides. Neither block law has to use every site.

If p|P_0(b) but p∤b−1, then b^h_j≡b mod p and no factor of P_1(b) is divisible by p. If p|b−1, the geometric quotient (b^h_j−1)/(b−1) is h_j≡1 mod p, so every factor has valuation exactly v_p(b−1), also for p=2. Both products are multiples of C; these checks give gcd(P_0(b),P_1(b))=C. In particular no larger positive integer universally divides all differences of equally profiled binary words: the two explicit switches already realize the sharp gcd. This is a statement about what the moment equations always force, not a claim that every individual thin fiber has full support.

## Relative Fourier mixing on the right coset

Use the same fixed histogram with at least δk zeros and ones, fixed suffix, and a moment-measurable event E of relative mass α as in the linked theorem. Put both switch types in disjoint slots of an identical repeated macro-block of length s, where s is fixed in terms of b,d. For a character of reduced denominator t of a modulus m coprime to b, type i has phase progression starting with hP_i(b)b^(slot offset+suffix length)/m and multiplying by b^s. Its reduced denominator is t/gcd(t,P_i(b)). Both progressions are trivial iff t|C. Otherwise choose an active type. Its reduced denominator lies between t/D_* and t, where D_*=max_i |P_i(b)| is a fixed constant, and remains unchanged across macro-blocks.

The contraction proof from the linked theorem applies unmodified to the chosen type: an exact prescribed binary pattern of bounded length still has conditional probability bounded below in the original histogram; the event E is invariant on every switch orbit. In bands M≤m<2M≤exp(c k), the same small-denominator/slow-phase summation gives Σ absolute nontrivial-mode contributions O(exp(−c' sqrt k)) off O(M exp(−c' sqrt k)) exceptional moduli. Here nontrivial means t∤C. For clarity, at a given reduced phase denominator u the possible larger denominators t are u v with v dividing some fixed P_i(b), and the number of preimages of a phase within any such denominator is bounded by a constant in b,d. Slow reduced phases are discarded by removing multiples of their denominators u just as in the single-type proof, because u|m. Bounded slot shifts and the suffix multiply by units modulo m. Small original denominators give at least ≫k/(1+log t) active blocks in the chosen type; large good denominators give ≫k. If every nontrivial denominator of m is larger than exp(ε sqrt k), the stronger exp(−c''k) error also follows as before (for prime m in that range this includes all primes not dividing b).

Fourier inversion therefore gives, uniformly in a,

    Pr(N≡a mod m | E) =
      (g/m) Pr(N≡a mod g | E) + O(exp(−c' sqrt k)/(m α)),
    g=gcd(m,C).

The modes with t|C give the displayed main term exactly, because together they are precisely the characters modulo g. For an exact colored moment profile this is uniform on its one forced coset (and off-coset probability is identically zero). For an arbitrary allowed event E it is a mixture with its actual residue law modulo g. Taking a divisible suffix power of b contributes a unit in this statement; moduli sharing primes with b are not covered. This is integer-word mixing, not an estimate on the prime-conditioned pool.

### Small example

For b=2,d=1 the usual length-4 jump is 3, while the intrinsic modulus is C=1. Choose h_0=1,h_1=7, superincreasing and both 1 mod 6. The second jump is 127, coprime to 3. For b=3,d=1 the standard jump is 16 and the intrinsic modulus is 4. Here any two odd superincreasing steps give the second jump exact 2-adic valuation 2. These are removable extra primes or digits, not workarounds for the intrinsic moment constraint.
