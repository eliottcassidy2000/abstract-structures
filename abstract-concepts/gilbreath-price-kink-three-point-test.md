# A three-price test sees the fair kink without estimating the quartic level

The [exact fair price cells](https://github.com/eliottcassidy2000/math/blob/65bb77a6748ff4ce003e1265b42cf863d8d4d03f/research/gilbreath-fair-matcher-all-order-half-integer-price-cells.md) and the [diffusive counterexamples](https://github.com/eliottcassidy2000/math/blob/a888e090771b565a2e6b9923e3543308551f5f2c/research/gilbreath-quartic-ripple-not-implied-by-diffusive-transfer.md) distinguish two targets: the value at one inverse price, and the change of slope when the *same* tape is evaluated at several prices. A three-point test separates them.

Use inverse price x and score x times retained sites minus mismatches, normalized per input site. For any convex response F define its contrast
```
J(F;y,δ)=F(y−δ)+F(y+δ)−2F(y).
```
This is nonnegative and kills every affine background. Let Q_k=(6k+1)(6k+7). For the fair limiting response and 0<δ≤1/2, exact at k≥4,
```
J(F;k,δ)=0,
J(F;k+1/2,δ)=108δ/[(6k+1)(6k+7)(6k+13)].
```
The second value is δ/(2k³)+O(δ/k⁴). Indeed the slope on the k-cell is 1−9/Q_k and the slope on the next cell is 1−9/Q_(k+1), so their difference is the displayed factor without δ. More generally J is the integral of the tent (δ−|x−y|)_+ against the convex response's slope-jump measure. That identity follows first for a piecewise-linear response by checking a single hinge, or generally by integrating the distributional second derivative.

## The known slab counterexamples do not spoof this test

On a constant-sign slab the limiting inverse-price response is x; on a (++−−) slab it is x−1/2 for all sufficiently large x. These are exactly the two affine responses used to raise or lower the quartic level in the diffusive counterexample. For one tape and several nearby prices, fix the appended fractions once, say a total f. The limiting contrast of its fair section plus these slabs is (1−f) times the fair contrast. This applies to either sign of the quartic-level perturbation, and even to larger vanishing slab fractions. A phase-dependent quartic discrepancy built by choosing a *different tape for each price* is not an obstruction to this same-tape test.

For finite concatenations of length N with b seams, the bounded-seam lemma for reward x and penalty 1 gives error at most b(x+1)/N relative to a weighted sum of separately optimized component responses. Hence the three-point contrast error from joining is at most 4b(y+δ+1)/N. With bounded b, N≫k⁴ makes this negligible compared with the kink. This conclusion specifically concerns affine contaminant responses; weak Brownian convergence alone does not guarantee arbitrary exceptional blocks have affine response.

## A reproducible fair sampling threshold

For one iid fair residue strip, test at k and k+1/2 with a fixed δ in (0,1/2]. The expected contrast per site differs from its infinite-volume value by O(k/N): apply the seam bound to IID blocks of length N at each of the three prices and let the number of blocks grow. A one-site residue substitution changes the unnormalized score at any one price by at most two (two affected half-gaps for any fixed subsequence), and thus changes an unnormalized contrast by at most eight. Bounded differences gives, for the contrast per site, a tail ≤2 exp(−Nt²/32). Consequently N/k⁶→∞ suffices to separate the positive half-integer kink from the zero integer contrast on a single fair strip with probability tending to one. This is a sufficient threshold, not a lower bound on sample complexity.

The arithmetic transfer target can now be phrased without demanding a quartic-accurate value: compare the same-tape centered three-price response near an integer and a half-integer with error o(k⁻³) in inverse-price units. Neither that comparison for primes nor the integer Gilbreath wall is proved here.
