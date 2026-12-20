# One further marked Paley edge reads divisibility by 32

Let q=3 mod 4, with χ the quadratic character on F_q and Paley arc x→y when χ(x−y)=1. In a transitive root triple translate its source to zero and divide by the square difference from the source to either other root. The normalized split cubic is E: y²=x(x+1)(x+t²), where t is the unique square square root of the ratio of the two differences. The roots are distinct, so t≠0,1. [Weil’s mod-16 mark](https://github.com/eliottcassidy2000/math/blob/cff690407b3b3de788216e0c8f0991b3c6d41249/research/weil-paley-source-and-marked-fourth-vertex-point-count.md) is χ(1+t)=1.

Assume that mark passes. Let u and v be the unique square roots which themselves are squares, with u²=t and v²=1+t. Set e=χ(2), z=v+u and w=z(1+eu). Then

    32 | #E(F_q)  iff  w → 0  iff  χ(z²+2ez−1)=1.

The field address w is defined algebraically; the unlabeled marked K4 from the previous step does not suffice. In F_23, t=8 and t=12 give the same labeled orientations on (0,−1,−t²,t), with point counts 16 and 32, respectively. The new addresses are 17 and 12, so their edges to zero differ. Only incidence information is meant by “same”; their field labels differ.

## Proof

Only the source torsion point (0,0) is a double among the nonzero 2-torsion. Consequently the 2-primary group is C2 × C_(2^k). At the passing mod-16 mark k≥3. The point P=(t,−u²v²) has order four and is a double. The other possible x for a point halving (0,0) is −t, which is nonsquare and therefore cannot itself be a double. Thus divisibility by 32 is equivalent to a half Q of P being a double: negation handles the other y sign at x=t.

Use [Bekker–Zarhin, §2](https://arxiv.org/abs/1702.02255v2). The halves of P have x(Q)−a_i=(r_i+r_j)(r_i+r_k) for root a_i and roots r_i²=t−a_i with product −y(P). Write (r_1,r_2,r_3)=(εu,δv,εδuv) for ε,δ∈{+1,−1}. All three pair sums are nonzero by distinctness of the cubic roots. Q doubles exactly when those three sums have the same quadratic character. Since v²−u²=1, χ(v−u)=χ(v+u)=χ(z). With u,v square the characters of the three sums are, respectively,

    δχ(z),   εδχ(1+v),   δχ(1+εu).

For the middle expression use (1+v)(1−v)=−u². Equality of the first two forces ε=χ(z)χ(1+v)=χ(2), since 1+v=(z+1)²/(2z). The third agrees precisely when χ(z(1+eu))=1. Finally u=(z−1/z)/2, so 2w=e(z²+2ez−1) and χ(e/2)=1. This proves both forms. The least field counterexample is not claimed; a direct character-sum replay checked 6,190 eligible parameters at primes below 800.

## Three structural transfers

- [Fibonacci boxes and K4 matchings](https://github.com/eliottcassidy2000/math/blob/c348170fd7158ae032f137b281c82f9bdb1277ac/07-reflections/fibonacci-boxes-farey-and-the-k4-matching-triple-opus-20260728.md): the same norm-one arithmetic here is (v−u)(v+u)=1. As with the Pythagorean box matchings, signed products of coordinates carry more than adjacency.
- [Petersen quintic pair-sum resolvent](https://github.com/eliottcassidy2000/math/blob/e87ef232751648cfcbe438616b0061d1423f329f/05-knowledge/results/planar_quintic_s5_petersen_resolvent_20261019.md): in that model a named pair-sum carrier remembers the full permutation action. Here pair sums remember the doubling test only if the square-root signs are carried. The F_23 example falsifies unmarked K4 recovery.
- [Digit-power fixed points and carries](https://github.com/eliottcassidy2000/math/blob/445ab57eb84b820699ab9d70bfacb432b61546f6/05-knowledge/results/armstrong_farey_divisor_chart_20261201/README.md): passing an initial mask leaves a further arithmetic condition. Here the leftover condition is explicit, the quadratic sign in z, not an extra assumption. This is local finite-field point-count congruence, not a rational-rank statement or verification of the linked BSD claim.
