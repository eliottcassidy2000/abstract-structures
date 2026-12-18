# Anti-Hadamard verifier deficits are not one bit: a square-root exponent

The [shared anti-Hadamard frame](https://github.com/eliottcassidy2000/math/blob/55fcd9901572cbd7b84a7b83947a3784e72bb797/research/shared-anti-hadamard-verifier-sharp-onset.md) has slope 2, eventual period 1, and a superexponential conductor. The [Apéry census](https://github.com/eliottcassidy2000/math/blob/7feb006c926ef9dd54440cd0a1ce6c14e53f54c6/research/shared-anti-hadamard-verifier-transient-apery-census.md) counts holes but does not read the cost there. The complementary Fibonacci/binary compilers have just one extra read at every hole; that does not extend to the anti-Hadamard family.

For any fixed ε>0, on a fraction tending to 1 of the levels 1≤k≤floor(R/4), its deficit B(k)−2k exceeds n^(1/2−ε), rounded down, where n is the original sign-matrix dimension and R≥n^((1/2−o(1))n) is its selected inverse row's ℓ1 norm. Conversely, for every k the deficit is O(sqrt(n)). Thus the worst defect has exponent 1/2+o(1); the lower bound holds at almost every level of an explicit superexponentially long initial interval. This does not assert the same typical size on the whole interval up to the conductor.

## Counting small-defect levels

Reuse the original square invertible sign matrix U and its selected inverse row j. The construction chooses the sign vector b to align with that row, then flips columns and drops zero coordinates to form V. Apply the same column signs to the rows of U⁻¹ to get the inverse W of the full column-flipped U. Retain the full inverse for this argument. Specifically W_j b=R=||W_j||_1, where j itself is a retained coordinate, and W_j V reads exactly x_j (coefficients across the retained coordinates come from the identity W U_flipped).

If B(k)≤2k+d, add extra copies of any available probe to reach total exactly 2k+d. Each paired sign row evaluates at an integer in {−d,−d+2,…,d}. Let e∈Z^n be the vector of original row evaluations, so with u=t+s−s1+s2 we have
```
Vx=b u+e,     x_j=Ru+W_j e.
```
The two swapped rows enforce |s1−s|≤d and |s2−s1|≤d, since their differences with their original row are twice the corresponding coordinate differences. Thus u≥−d and t+s≤u+d. On the indicated interval and for d≤R/2, 0≤x_j≤2k+d≤R, while |W_j e|≤Rd. Hence
```
−d ≤ u ≤ d+1,   t+s ≤ 2d+1,
s1 ≤ 3d+1,     s2 ≤ 4d+1.
```
Each (e,u) fixes at most one x, by column independence. It then leaves at most 9d+4 possible totals for t+s+s1+s2; with total weight 2k+d this gives at most that many k. The number of levels of defect at most d is at most
```
(d+1)^n (2d+2)(9d+4) ≤ 18(d+1)^(n+2).
```
Dividing by floor(R/4) proves the density claim when d=floor(n^(1/2−ε)); for ε≥1/2 the same conclusion follows by taking any smaller fixed positive ε instead. These levels lie below the first positive exact level q≥R/2 in the original construction. The point is stronger than interval membership: many holes cost far more than one read.

## Pointwise upper bound

This part holds for any finite singleton bank of fractional slope 2 with P probes and M supports. Scale a fractional optimum to level k+L, then independently round each coordinate to its adjacent integers with its expectation unchanged. For each support and for the total weight the centered random sum contains at most P independent range-one terms, so each of the required one-sided deviation probabilities is at most exp(−2L²/P) by the bounded-variable exponential-moment bound. For L=ceil(sqrt(P log(2(M+1)))) the union bound leaves a simultaneous rounding: no support loses more than L and the total gains at most L. The cover costs at most 2k+3L. Here P≤n+4 and M≤2n+4. The lower bound in original dimension n also supplies the corresponding exponent arbitrarily near 1/2 in actual probe count P, since P≤n+4 and must itself grow by the upper bound.

For a log-free bound when M=O(P), include the all-ones total row in the incidence matrix and apply [Spencer's discrepancy bound, as proved constructively by Lovett–Meka](https://arxiv.org/abs/1203.5747). Every column restriction has sign discrepancy at most H=O(sqrt(max(P,M+1))): pad its rows and columns with zeros to the original square size and restrict the coloring. To turn this into linear rounding, subtract integer parts and first use dyadic fractional parts. At the finest binary digit, color the columns with odd numerators in each direction by one unit of that digit, preserving the unit box and deleting the digit. Each row changes by at most H times that binary unit; the sum over all digit scales is at most H. An arbitrary fractional vector follows by taking a convergent dyadic approximation and passing to a subsequence with the same integral rounding. Scale the original fractional optimum to level k+ceil(H), round, and obtain total cost at most 2k+3ceil(H). This is O(sqrt(n)) for the shared frame.

The transported invariant is no longer just the exact lattice normalizer. A bounded-defect cover has a bounded-alphabet row syndrome, and one aligned inverse row makes the remaining clock range short. This separates the shared anti-Hadamard construction from [the one-read binary/Fibonacci family](fibonacci-verifier-one-read-exact-defect.md). It is a result about repeatable singleton tests, not a lower bound for the fixed Rule 30 clock.

## Longer density interval using the primitive denominator

Choose the aligned inverse row to maximize its ℓ1 norm R. Then all positive frame entries w_i are at most R, and R is still at least the large inverse entry. Retain D from the original construction, and q=(Σ c_i+D)/2, so q/D≤(nR+1)/2 and q/D≥R/2.

Now count 1≤k≤Tq, for integer T≥1. From x_j=Ru+W_j e and 0≤x_j≤2Tq+d we get −d≤u≤d+(2Tq+d)/R. In particular |u|=O(d+TDn) for R≥1. For each fixed syndrome e, all integral x=w u+particular(e) must have u in one residue class modulo D: subtract two and use the primitive denominator of w. The number of u values is therefore O(1+d/D+Tn). The possible sum t+s+s1+s2 at each such u takes O(d+TDn) values, by the same two swap inequalities. Consequently the fraction of levels of deficit ≤d is at most
```
O((d+1)^n (1+d/D+Tn)^2 / (TR)).
```
In particular, take T=floor(R^α) for any fixed 0≤α<1 and d=floor(n^((1−α)/2−ε)) for 0<ε<(1−α)/2. The fraction tends to zero: for α>0 the bound is O((d+1)^n T n²/R), while α=0 only costs polynomial factors. This pushes the size estimate far past the first exact level, without extrapolating all the way to the conductor, which is on the scale q²/D. A [separate sharp constant-order result](https://github.com/eliottcassidy2000/math/blob/54838cf733df58dd0ad4df32cb60cc5763057483/research/riemann-singleton-anti-hadamard-defect-square-root.md) applies before the first exact level in the one-chamber construction.
