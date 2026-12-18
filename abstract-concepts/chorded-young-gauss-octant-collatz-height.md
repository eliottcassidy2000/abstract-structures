# Chorded Young diagrams: an exact Gauss octant and a Collatz height test

## The four-sided figure

Place the center at O=(0,0), and let P=(x,y) on the quarter-circle be the far corner of the inscribed axis-parallel rectangle. The side b is one diagonal of that rectangle, so the other diagonal OP gives R=b. The new outer chord d joins (R,0) and (0,R); d=√2 R. The abcd quadrilateral is the outer right triangle minus the right triangle with legs x,y, so its area is (R²−xy)/2.

Put a=R−x, c=R−y, and δ=x+y−R. The exact identity is

    x²+y²−R² = δ²−2ac.

On the arc δ≥0, giving R=a+c+√(2ac) and perpendicular distance √(ac) from P to d. At an integral arc point off the axes, 2ac=δ². After dividing a,c by g=gcd(a,c), their coprime parts are 2s² and t² in either order, with t odd and gcd(s,t)=1, by prime valuations. If a=2gs² and c=gt², this recovers Euclid's right triangle with parameters (s+t,s), scaled by g.

## Exact orbit correction for the chorded Young boundary

For integral radius R≥1, the circle staircase in the first quadrant includes floor(√(R²−x²))+1 lattice points in column x, including its axis point. The chord staircase has x+y≤R. Let E_R count the lattice points in the strict octant x>y>0 inside the disk but above the chord. Let N(R) count the whole inclusive disk. Then

    N(R) = 1 + 2R(R+1) + 8E_R + 4(floor(R/√2)−floor(R/2)).

The first term group counts the full diamond. Excess points in the strict octant have eight sign/swap images. Diagonal excess points have four images and obey R/2 < x ≤ R/√2. There are no excess axis points.

For an exact slice computation, put v=x+y and u=x−y. In the excess, R<v≤floor(√2 R); the strict-octant slice has u>0, u≡v mod 2 and u≤H_v:=floor(√(2R²−v²)). The condition y>0 is automatic since H_v<v. Thus

    E_R = sum_{R<v≤floor(√2 R)} floor((H_v+(v mod 2))/2).

This isolates the Gauss discrepancy in a chorded octant with explicit boundary terms. It does not give a new error estimate. Both formulas were replayed by independent lattice enumeration for R=1,…,128.

## The directed Collatz mark

For a legal k-step plus-shortcut word, with T(n)=n/2 if even and (3n+1)/2 if odd, write T^k(n)=(An+C)/M, A=3^(number of odd steps), M=2^k, C≥0. Mark (An,C) in the diagram with R=Mn. Strict descent is exactly strict inclusion under the chord: An+C<R. The circle test is weaker, even on a legal contracting packet in the strict octant.

For n=7, the word 11101001 takes 7→11→17→26→13→20→10→5→8. It has (A,C,M)=(243,347,256). The mark (1701,347) has squared norm 3,013,810 < 3,211,264=R², but its coordinate sum is 2048>1792=R. This does not rule out a first-crossing theorem; this word has already descended earlier.

For A<M and C>0, the round entry threshold in n is C/√(M²−A²); the chord threshold is C/(M−A) with strict inequality for descent. Their ratio (chord over round) is √((M+A)/(M−A)), so replacing the chord by the circle has no uniform multiplicative loss bound as A/M tends to one from below. A natural next test is to retain the signed excess at the first legal crossing rather than just membership in the rounded region.

## The 7p seam in Chan–Pak

The relevant [Chan–Pak question](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17) is Hamilton-path attainment for tournaments. In the [archived p versus 7p comparison](https://github.com/eliottcassidy2000/math/blob/195ca804eb00ef9c769931b6907f80a21ad43132/research/gauss_horn_orbit_chanpak_7p_golden_split_20261213.md), a genuine C7 action supplies sevenfold multiplicity. Since a tournament automorphism fixing an ordered Hamilton path fixes every vertex, a genuine C7 action on those paths is free.

This does not transfer directly to Gaussian shells. The congruence x²+y²≡0 mod 7 implies x≡y≡0 mod 7 because −1 is not a square modulo 7. Scaling by 7 therefore bijects the shell of squared norm m with the shell of squared norm 49m. No shell has squared norm 7p for a prime p≠7. This is an obstruction to a same-norm shell dictionary, not an obstruction to tournament attainment. The circle's eightfold orbit split and the tournament's sevenfold orbit split require different symmetry data.

## Three archive connections

- [Marked wedge and Petersen first crossing](https://github.com/eliottcassidy2000/math/blob/195ca804eb00ef9c769931b6907f80a21ad43132/research/collatz-marked-wedge-petersen-holonomy-and-first-crossing.md): the signed height mark survives overlap; ordinary rounded occupancy does not preserve its sign.
- [Rule 30 staircase transducer](https://github.com/eliottcassidy2000/math/blob/195ca804eb00ef9c769931b6907f80a21ad43132/01-canon/theorems/THM-3480-rule30-staircase-transducer-entropy-and-nonrectangular-macroblock-compiler.md): the slanted dyadic parity convention plays the role of boundary data; rectangularizing the staircase discards it.
- [Square–triangular Pell mod 13](https://github.com/eliottcassidy2000/math/blob/195ca804eb00ef9c769931b6907f80a21ad43132/01-canon/theorems/THM-3742-square-triangular-pell-mod13-central-sign-projective-cycle.md): the projective seven-cycle there arises by removing a central sign from an actual order-14 carrier. That is a candidate model for genuine sevenfold data, unlike the Gaussian shell count.
