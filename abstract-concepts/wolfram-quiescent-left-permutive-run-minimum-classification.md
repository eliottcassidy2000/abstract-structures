# Run minima in the quiescent left-permutive family

Let m_r(t) be the least number of one-runs among time-t rows of rule r, varying the nonzero finite seed with zero exterior. The quiescent left-permutive elementary rules are exactly 30,60,90,120,150,180,210,240: write f(l,c,r)=l XOR g(c,r), fix g(0,0)=0, and vary the other three entries. The following settles seven at all positive depths, complementing the [Rule 30 inverse cascade](https://github.com/eliottcassidy2000/abstract-structures/blob/e5c7f1ad91ad647299115b31a4898e13c212d797/abstract-concepts/rule30-finite-run-depth-and-inverse-cascade.md) and [ternary register extension](https://github.com/eliottcassidy2000/math/blob/82b176baa9d83e04cca2634011099801273187e5/research/rule30-run-minima-through-23-ternary-inverse-register.md).

| Rules | Exact minimum at every positive depth |
| --- | --- |
| 60, 90, 120, 150, 180, 240 | 1 |
| 210 | 2 |
| 30 | Not known at all depths; 1 at depth 1, 2 at depths 2 and 3, at least 3 thereafter |

The rightmost input 1 propagates one cell to the right at each step, so a finite nonzero row stays nonzero. Reflected statements hold for right-permutive rules.

## Rule 210

Here g(c,r)=(1+c)r. Inverting a finite target from right to left, read e and emit w=e+(1+a)b from pair (a,b), then update the pair to (w,a). On a target with one run, the initial pair 00 becomes 10 after the first 1 and 11 after the second, and further ones preserve 11. Zero input leaves the pair in the nonzero 10↔01 cycle after at most one step. No such target has a finite predecessor, so every positive-depth output has at least two runs.

For an upper witness at arbitrary depth t, put the seed entirely on one physical parity. Rule 210 then agrees with Rule 90 because adjacent ones never occur and the occupied parity flips each step. Up to translation on the parity lattice, the support polynomial is multiplied by 1+Z at each step. Choose a power of two q≥t and the finite seed (1+Z)^(q−t). Its output is (1+Z)^q=1+Z^q, two separated singleton runs. This is an exact minimum over varying seeds, not a claim that Rule 210's single-impulse run count stays two.

## The controls

- **120 and 240.** Rule 120 translates an isolated singleton forever because cr vanishes on that orbit. Rule 240 translates the whole row.
- **180.** Here g(c,r)=c(1+r). A zero tick of the inverse sends 10→11→01→00, with 00 fixed. Thus after any finite target, at most three extra zero inputs close the inverse; every finite target has a finite predecessor. Repeat to reach a single-run target at arbitrary depth.
- **60, 90, 150.** Up to a monomial shift their support multipliers are 1+X, (1+X)², and 1+X+X². A target one-run of length m has polynomial 1+X+…+X^(m−1). With m=3·2^a and 2^a−1≥2t, it is divisible by the t-th power of any of those multipliers: Frobenius applied to X³−1 gives multiplicity 2^a at both factors before division by X−1. The quotient gives the required finite seed.

Rule 30 lacks Rule 180's flushing inverse, and its center term prevents the invariant alternating support used in Rule 210. This is an arbitrary-input distinction within the 256-rule study. It does not determine the stationary center on the original single impulse.

## Addendum: exact Rule 210 two-run ancestry, including non-singleton blocks

[Ramanujan's independent parity proof](https://github.com/eliottcassidy2000/math/blob/29a5efafc95e74b0e6e0c368f8637667a63715ef/research/wolfram-rule210-two-run-all-depths-and-rule150-solid-blocks.md) gives the exact two-singleton spacing. **The right run may have any length b≥1, and this does not change its inverse depth.** In full, a two-run row `1^a 0^g 1^b` has a finite depth-d Rule 210 ancestor, d≥1, if and only if

    a=1, g=2m−1 for some m≥1, and d≤2^ν₂(m).

To see the first-step necessity, read from the right. After the right run the inverse pair is 10 for b=1 and 11 for b≥2. The first zero sends either to 01, then the zero gap alternates 01 and 10. A left run can finish at 00 only when it starts from 01 and takes exactly one 1; additional ones enter 10 and then 11. Hence a=1 and g odd.

For the rest, let E_b(z) append b−1 consecutive ones to the right of the last 1 of any nonzero row z supported on a single parity class. The local rule gives an exact conjugacy on these marked rows:

    Rule210(E_b(z)) = E_b(Rule90(z)).

At positions at most one before z's rightmost 1, the neighborhoods agree with the unextended z, so the parity-Rule-90 comparison holds there. At the rightmost 1 itself the next value is zero. The b consecutive rightmost output ones begin one cell to its right, exactly where the parity output has its rightmost 1. This calculation works even if z has infinitely many ones to the left, provided it is bounded on the right. All left-permutive rules have a unique inverse on right-bounded rows, by the right-to-left scan. Consequently the inverse of an extended parity row remains extended; it is finite iff the ordinary parity inverse is finite. Divisibility by (1+Z)^d on the parity lattice is now exact for every b. The two marked positions give polynomial 1+Z^m, whose order at Z=1 is 2^ν₂(m). In particular the shortest depth-d two-run target has span `2·2^ceil(log₂ d)+1`, attained with b=1. This extension does not assert an analogous conjugacy for Rule 30.

For the affine controls the *shortest* solid-block lengths at depth d are 2^ceil(log₂(d+1)) for Rule 60, 2^ceil(log₂(2d+1)) for Rule 90, and 3·2^ceil(log₂ d) for Rule 150. These follow by imposing the required multiplicity in (1+X+…+X^(m−1)); the first two lose one multiplicity from dividing X^m−1 by X−1, while the third requires 3|m.
