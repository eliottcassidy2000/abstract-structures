# A near-quadratic host for four-prime Gilbreath boards

The [polynomial-span host](https://github.com/eliottcassidy2000/math/blob/73dec3530061e54df224f8a3bf3da9e1c79046e3/research/littlewood-gilbreath-polynomial-span-divisibility-hosts.md) uses width O_Q(K³ log K) for four selected primes, with a quadratic lower bound. Combining the [three-prime sphere](https://github.com/eliottcassidy2000/math/blob/6760684ca4881fdfba8596d4f26cd9fb03d645c8/research/littlewood-gilbreath-three-prime-near-linear-sphere-host.md) with a marked parabola gives width

    O_Q(K² exp(C sqrt(log K))).

Every four-subtuple has all six half-gap difference-board entries positive, distinct and divisible by Q. This approaches the right exponent in K, not a constant-factor quadratic bound. With the linked consecutive-prime subtuple theorem, this supplies actual blocks at unbounded heights for eligible fixed K. It does not constrain the prime-2 wall.

## The four-point equations

For gaps a,b,c use the six linear-form coefficient triples
     
    (1,0,0), (0,1,0), (0,0,1),
    (s,−s,0), (0,t,−t), (us,−u(s+t),ut),

where s,t,u independently range over ±1. Forbid a form vanishing or two forms agreeing, ignoring whether those signs are realizable. Convert any difference triple (i,j,k) to the four endpoint coefficients (−i,i−j,j−k,k). The equations are nontrivial and have zero total coefficient. Supports of size at most three either are impossible on distinct endpoints or express a strict rational convex combination. The same is true for a four-support equation with sign split 1+3. A direct enumeration of the eight sign choices shows that for four support and sign split 2+2 the products of the four absolute coefficients belong to {1,4,9,16,24,40}. This list is reproduced simply by passing the six forms and their fifteen differences through the displayed conversion, keeping only two positive and two negative nonzero coefficients.

## Carry-free parabola and a sphere on its parameter lane

Choose a large prime p≡7 mod 120; then 6 and 10 are both quadratic nonresidues. Take distinct integer parameters x in a short initial interval [0,c p] with c a sufficiently small absolute positive constant. Encode x by

    v(x)=x+L·(x² mod p),

where the representative mod p is in [0,p) and L is a fixed integer multiple of p larger than the total coefficient bound. A forbidden relation among the v(x)'s forces both the exact linear relation among the x's and the quadratic relation modulo p. This works for any order of the chosen parameters, not just the order of encoded values.

For split 2+2, write the equation on parameters as A x₁+B x₂=C x₃+D x₄ with A+B=C+D. Combine its square with the quadratic relation. The weighted variance identity gives

    AB(x₁−x₂)² = CD(x₃−x₄)² (mod p).

If the absolute coefficient product is 24 or 40 this is impossible, since the differences are nonzero and the ratio is a nonsquare. Otherwise the ratio is a rational square, of bounded numerator and denominator. The two signs of its rational square root give two possible bounded-coefficient linear relations between the differences. By decreasing c if needed, either congruence holds over the integers. It is independent of the original weighted mean equation: its two coefficients on the first pair have opposite signs, whereas the mean equation has both positive.

The two independent equations cut out a two-dimensional rational space of quadruples. It contains the all-ones vector, so for a solution with four distinct parameters it is spanned by the all-ones vector and a fixed rational vector with four distinct coordinates. Thus the sorted first three of its parameters obey a fixed strict rational convex-average relation (there are just two possible orders, according to the sign of the dilation). If there is no vector with four distinct coordinates, that equation system already has no relevant solution.

Now take the parameters x themselves from one Behrend digit sphere, using a base large enough for the finite list of rational averages just obtained, and for the original sign-split 1+3 equations. The weighted average of distinct same-norm digit vectors has strictly smaller norm. The sphere therefore avoids all remaining cases and can have size p exp(−O(sqrt(log p))) inside [0,c p]. The encoded set has width O(p²).

## Prime translation and comparison

Apply the same fixed-modulus prime-translation averaging as in the three-prime construction, now in an ambient interval of width O(p²): it retains a proportion ≫_Q 1/log p of the encoded labels as primes, all greater than K and congruent to 1 modulo 2Q. Choose p of size K exp(O(sqrt(log K))) in the fixed residue class, using the fixed-modulus prime number theorem. These K retained prime labels are admissible as shifts (zero is absent at small primes), and the scale 2Q makes every half-gap divisible by Q. Translation does not affect the tests.

This is a same-address join in the [observation/gluing atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md): the linear and quadratic reads must use the same parameter. The one-lane sphere cannot reject two disjoint equal gaps on its own; the parabola converts that collision into either a nonsquare obstruction or a finite list of convex-average obstructions.
