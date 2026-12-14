# Pascal repairs: the quartic wheel, and the first positive-genus cover

Extends [Hadamard's exact cubic wheel](https://github.com/eliottcassidy2000/math/blob/cdc20614b380cea65454bdc5bf33790e092bc906/research/hadamard_gilbreath_cubic_wheel_exact_fibers_20261214.md) and complements the [rootless all-depth wheel](https://github.com/eliottcassidy2000/math/blob/6faa8eaa78b265e02ed74f254647c072f516118f/research/gilbreath_all_depths_right_chamber_rootless_wheel_palette_20261214.md). This is an admissible integer offset template, not a consecutive-prime theorem.

Let F_r(x)=x^(r−1)(x+1), r≥2. The offsets are even, the first half-gap is 1, and for nonnegative integer indices their half-gap triangle has r−1 all-right comparison rows then ties: the forward differences of positive-order monomials are positive in orders at most the leading degree (by the binomial/Stirling expansion at zero and its translations). Each finite prefix is admissible. Modulo 2 all offsets are 0; at every odd prime 0 and −1 are distinct inputs with equal value, so at least one residue is missed by the full field. If the index prefix includes a full period modulo each wheel prime, the fraction of legal translations is the product of the omitted fractions below.

## Exact pair statistic, all degrees

For a prime p put d_i=gcd(i,p−1). The number of ordered distinct pairs (x,y) with F_r(x)=F_r(y) is p+2−d_r−d_(r−1). For x≠0, write y=t x with t≠1. Then x(1−t^r)=t^(r−1)−1. There is a unique admissible x unless t is a nontrivial rth or (r−1)st root of unity; those excluded sets are disjoint. The one remaining pair with x=0 is (0,−1). This includes t=0 on the nonzero-x side. The formula does not require tame characteristic.

## Exact quartic factor for p>3

Write I_4=[p=1 mod 4], I_3=[p=1 mod 3], I_D=[(−2/p)=1]. Then
```
four-root outputs U = (p+1 − 6 I_4 − 8 I_3 − 12 I_D)/24;
omitted outputs W = (3p − 4 − (−1/p) + 2(−2/p))/8.
```
Thus W/p is the wheel factor. Here characters are Legendre symbols. The mod-three coordinate affects totally split fibers but cancels from the omitted fraction.

Proof: F_4 has branch values infinity, 0 and a=F_4(−3/4), with tame inertia cycles of lengths 4, 3 and 2, respectively. Geometric monodromy is transitive (F_4(x)−t is irreducible), and the 3-cycle makes the stabilizer of its fixed letter transitive on the other letters. The resulting two-transitivity conjugates the transposition to every transposition. Hence geometric and arithmetic monodromy are both S4; the splitting curve is geometrically connected over F_p. Tame Riemann–Hurwitz gives 2g−2=24(−2+3/4+2/3+1/2)=−2. Its smooth projective genus-zero model has p+1 rational points.

Over an unramified F_p value, a point of the splitting curve is rational iff the whole fiber splits, in which case all 24 points are rational. For a branch value the rational point count is either all points above it (24/inertia order) or zero, because the constant Galois deck group acts transitively there. At infinity the four roots are expansions in a chosen inverse root parameter with leading ratios the fourth roots of unity, so the residue field of the local splitting extension is obtained by adjoining those roots of unity. At zero the root near −1 is simple and the three clustered roots near 0 similarly have leading ratios the cube roots of unity. In both cases, once these ratios are adjoined, Hensel's lemma lifts each simple ratio and no further residue extension is needed. At a,
```
F_4(x)−a=(x+3/4)^2 (x^2−x/2+3/16).
```
The two simple roots require the square root of −2, up to a nonzero rational factor. After choosing one root of the ramified cluster, the other has leading ratio −1 in the local parameter x+3/4 and needs no further residue extension. Thus rational branch contributions are 6 I_4, 8 I_3, 12 I_D; subtract from p+1 to obtain U.

Now let N_j count outputs with j distinct rational roots. N_4=U and N_3=I_D: three rational roots of a separable quartic force the fourth, and the only possible three-root branch is a. Inclusion–exclusion gives W=M2/2−N_3−3N_4, where M2 is the ordered pair statistic. Substituting gives the stated W. These identities recover the whole spectrum: N_2=M2/2−3N_3−6N_4 and N_1=p−2N_2−3N_3−4N_4. Checked W and U at all 1227 primes p from 5 through 9973. Checked the all-degree pair formula at 4008 prime/degree pairs, p<1000 odd and 2≤r≤25.

## General split-prime law and the 4-to-5 break

For p>r≥3 the only finite critical inputs are 0 and −(r−1)/r by the derivative, giving distinct critical values and inertia orders r−1 and 2; infinity gives r. The same two-transitivity argument yields geometric and arithmetic S_r. By the [fixed-point/value-set formula of Poonen–Slavov, §1.2](https://math.mit.edu/~poonen/papers/derangements.pdf), the omitted fraction is D_r/r!+O_r(p^(−1/2)), where D_r counts derangements. Take p to infinity at fixed r first; the leading fraction then tends to 1/e as r increases. At r=2 the symmetric group argument reduces to the ordinary quadratic involution.

The Galois closure has genus
```
g = 1 + (r!/2)(1/2 − 1/r − 1/(r−1)).
```
This is 0 for r=3 and 4 and jumps to 4 at r=5. The simple reason the quartic admits an exact branch-only count is genus zero. At degree five the analogous point count already has a Frobenius trace from a genus-four curve; branch contributions alone no longer supply that count. The nonsolvable S5/A5 threshold is literally present here as monodromy, but it is not a claim about Alexander's embedding, prime occurrence, or ordinary Gilbreath.

## Prime-power moments at p | r

For x^(r−1)(x+1), a prime p dividing r gives one marked singular sheet, the residue x=0, and only simple sheets elsewhere. The marked sheet reaches exactly the target valuation shells divisible by r−1, with an (r−1)-st power unit condition. [The full moment formula](https://github.com/eliottcassidy2000/math/blob/54470e6e538721d7307c7307c975eee7e35b34d7/research/gilbreath_pascal_wheel_tame_prime_power_moments_20261214.md) pays for each shell by multiplying its target count by the corresponding power of its input multiplicity. At 2 the quartic marks only 1/7 of the even targets, although the odd simple sheet fills every even target. After normalization the two-point collision correction grows exponentially for degree at least four in this tame case, unlike the cubic's linear correction.
