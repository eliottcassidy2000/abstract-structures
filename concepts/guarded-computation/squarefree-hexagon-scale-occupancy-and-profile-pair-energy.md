# Squarefree hexagon scales: occupied heights and the second profile moment

In the [squarefree primitive-profile census](https://github.com/eliottcassidy2000/math/blob/14e53cfae77274d42adc24d3460e4fe3afe1eb6f/research/integer-hexagon-squarefree-primitive-profile-law.md), a named profile is a reduced ratio r/s in [3/2,2], at minimum bracket Q=rs/gcd(r,3). Let m(Q) be the number at squarefree Q and set it to zero off squarefree integers. Set L=log(4/3), δ=1−(1+log log 2)/log 2. Then
```
#{Q≤X:m(Q)>0} ≍ X / ((log X)^δ (log log X)^(3/2)),
Σ_{Q≤X} m(Q)^2 ~ C X log X,
C = (32/243) L² ∏_{p≠3} (1−1/p)^4(1+4/p).
```
These are counts of brackets and labeled profiles respectively, not counts of physical tilings. In particular, sampling a random profile instead of a random occupied bracket changes the mean multiplicity: the two orders are log X and (log X)^δ (log log X)^(3/2), respectively.

## Occupied brackets: Ford’s squarefree divisor-interval estimate

The exact involution r/s↦3s/r interchanges the two numerator 3-marks at the same bracket. Thus m(Q)=2f(Q), where f(Q) counts rs=Q with 3∤r and the same ratio constraints. The upper bound follows by dyadic partition of Q: for Y/2<Q≤Y the small factor s lies between √Y/2 and √(2Y/3), and Ford's divisor-interval bound for (y,2y] with y=√Y/2 is uniform. Endpoint equality can contribute at most one integer per such range (or take a slightly smaller y). The few small dyadic scales contribute negligibly, and the dyadic sum has the stated order.

For the lower bound take n in (.90X,X] with a divisor s in (.73√X,.75√X]. Then n/s² is strictly between 3/2 and 2. Ford’s Theorems 1 and 3 give the stated order of such squarefree n: y=.73√X≤√X, the divisor interval has fixed ratio >1 and length ≫ y, and the final interval length is X/10. Each n gives a primitive profile and bracket Q=n or n/3, and each Q can arise from at most two n. This uses Ford only for existence of a divisor, not for profile-pair masses. [Primary source: Ford, Annals of Mathematics, Theorems 1 and 3](https://annals.math.princeton.edu/2008/168-2/p01).

## Count ordered pairs by a four-way split of the prime factors

For two 3-unit-numerator profiles on one squarefree Q there is a unique split
```
(r1,s1)=(ab,cd), (r2,s2)=(ac,bd), Q=abcd.
```
The four positive factors are pairwise coprime and squarefree; the only allowed address for a 3-factor is d. Conversely these conditions and the two ratio inequalities suffice. Put U=ad, V=bc, x=log(a/d), y=log(b/c). The inequalities constrain x+y and x−y to the interval [log(3/2),log 2]. Their area in x,y is L²/2; the measure in four original coordinates is dU dV dx dy /4. For a,b,c,d≥1 the lower endpoint of U and V depends on the angles but is bounded above and below by positive absolute constants. Thus integrating UV≤X gives geometric main term (L²/8) X log X.

For p≠3 a prime may appear exactly once in any one of four factors, or not at all: its density is (1−1/p)^4(1+4/p). For p=3, a,b,c must be units and d avoids 9; its density is (2/3)^3(8/9)=64/243. Finally multiply by four to go from f² to m², giving the displayed C. The local ratio at p=2 shows that the odd-bracket share **under the pair measure** is one third, not the one-half share under the single-profile measure: the odd factor is (1/2)^4 rather than (1/2)^4(1+4/2).

For the asymptotic: place a,d at dyadic scale A and b,c at dyadic scale B, using the bounded ratios a/d and b/c. The implied rectangles have volume O(A²B²) and A²B²≪X; the sum of these volumes is O(X log X). For fixed prime cutoff Y and fixed modulus, remove rectangles with min(A,B)<R at cost O(X log(2R)). On the others the smooth product boundary and the ratio inequalities, after independent rescaling by A and B, give uniform residue-class grid error O_Y(A²B²/R): all boundary pieces are uniformly Lipschitz graphs on the compact rescaled boxes. An omitted p causes either p² to divide one factor, or p to divide two factors. Bounding multiples in initial intervals gives O(A²B²/p²) in each box, including zero count when a multiple is too large to fit. Sum the errors, divide by X log X, and let X, then R, then Y tend to infinity. The diagonal pairs contribute only O(X).

Exact finite replay (X=1000,10000,100000,1000000): occupied scales 36,321,3266,32454; labeled profiles 72,646,6626,66382; ordered profile pairs 144,1308,13636,138748. For replay, for each s with 3s²≤2X loop over ceil(3s/2)≤r≤min(2s,floor(X/s)); add two at rs whenever r is a 3-unit and rs is squarefree. The finite means are not estimates for the slow asymptotic.

## Companion prime-wall test: classify wheel failure on quadratic and cubic rails

The [fixed quadratic counterexample](https://github.com/eliottcassidy2000/math/blob/d90c555b5fa6214aa01858f86e51a320c00ee990/research/gilbreath-fixed-stride-prime-wheel-degree-two-boundary.md) uses a polynomial as a list of offsets to a free intercept. A finite prime wheel can obstruct every intercept exactly when some wheel prime sees a surjective polynomial. Beyond the single example, the complete quadratic criterion for P(j)=aj²+bj, a≠0, is:
- At 2 it is surjective iff a+b is odd.
- At odd p it is surjective iff p|a but p∤b. Otherwise its image is constant or a translated-dilated square set.

Thus every finite wheel can be evaded precisely when a+b is even and every odd prime factor of a also divides b. With coprime coefficients this leaves a=±1 and b odd. If p blocks, p−1 is the largest divisible-obstruction-free window at that prime alone, since the map is a permutation and the zero repeats exactly once per p indices.

For P(j)=aj³+bj²+cj, a≠0, the exceptional-prime list is also exact. At 2 test a+b+c odd; at 3 test b≡0 and a+c≠0. At p≥5 dividing a, test b≡0 and c≠0. At p≥5 not dividing a, test p≡2 mod 3 and b²≡3ac (mod p). Indeed a translation and nonzero scalar give z³+u z plus a constant. For u=0 the cube map gives the condition. For u≠0 a collision off the diagonal exists: x²+xy+y²=−u has p−χ_p(−3) solutions (split product or quadratic field norm), and at most two are diagonal. In particular j³−j has no wheel obstruction, with coprime coefficients and no choice of leading scale. These are statements about sieving named checkpoints, not about actual consecutive primes or a proof of Gilbreath.

## Three archive transfers

- [Quadratic root energy and ancestry shell](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2293-quadratic-root-energy-raises-the-ancestry-shell.md): the second read reveals a hidden pair coordinate. Here it is literally the common prime box a; no first-moment count detects its logarithmic scale range.
- [Prime-power cyclotomic comparison](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_cyclotomic_nonsquarefree_primitive_comparison_rank_20261210.md): separate residue primes that change the model, then glue. Here 3 is distinguished because the profile involution changes its placement, while 2 changes the parity proportion under pair weighting.
- [Tournament anti-automorphism test](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/anti_aut_involution_test.py): check that an apparent reversal actually squares to the identity. For these marked ratios the algebra shows this exactly and the 3-mark forces no fixed points, so the quotient by that operation has multiplicity exactly half, not just approximately half.
