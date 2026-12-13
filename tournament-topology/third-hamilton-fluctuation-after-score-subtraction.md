# The third random Hamilton-path fluctuation has a non-Gaussian limit

For a fair labeled tournament write R=H/(n!/2^(n−1)), and let Q be its normalized centered degree-two score term: Q=−[sum_v S_v²−n(n−1)]/[n(n−1)], with S_v the signed net score. Set sigma_n²=E Q² and
```
E_n = R−1−Q−(Q²−sigma_n²)/2.
```
**Theorem.** Jointly, sqrt(n)Q tends to Z with Z normal of variance two, and
```
n^(3/2) E_n  ⇒  Z + Z³/6 + G,   G independent of Z, G~N(0,16).
```
In particular subtracting Q/n+Q³/6 from E_n leaves an independent Gaussian limit on this scale. The 16 is the explicit corrected-predictor error constant, not a lower bound over all predictors using the exact finite score. The uncorrected variance 76/3 agrees with the [independent mean-square calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1797125307853299). Inputs are uniform independent unordered arc signs, not arbitrary boards.

## Peel off the terms at this scale

Let W be the sum of signed two-edge wedges, one per support, sign the product along the wedge. Then Q=aW for a=2/(n)_2. Write P,F,S for the signed sums over the labelled four-edge path, fork (arms 1,1,2), and four-leaf star respectively. The path sign is the product along it; fork and star signs are products of the two wedge signs in a decomposition, independent of the star pairing. The [exact even-path Walsh expansion](https://github.com/eliottcassidy2000/math/commit/303f028595ff2aa44b4f64b585e5b8e8acab59e6) and its [first two fluctuation orders](https://github.com/eliottcassidy2000/math/commit/d5dbf05fd2d3d6592c09d3072971293c743aea09) yield
```
E_n = (2/n)Q + (Q³−3 sigma_n² Q)/6
      − (2P+4F+12S)/n^4 + O_L²(n^(−2)).
```

For the degree-four terms, two vertex-disjoint wedges contribute the same to R and Q²/2 up to an O(n^(−5)) coefficient error on O(n^6) monomials, hence a negligible O_L²(n^(−2)). Connected tree supports with four edges arise in Q²/2 by splitting a path or fork once, or a star three ways. Only the path occurs in R, with coefficient 2/(n)_4. This gives the displayed −2,−4,−12. Overlaps on at most four vertices cost only O_L²(n^(−2)).

When two wedges share an edge, the surviving two-edge monomial is either adjacent or disjoint. For a prescribed adjacent wedge the shared edge can run from its center to any outside vertex, contributing minus (n−3) times its wedge sign, or close the triangle, contributing plus once. So the adjacent projection of the overlap sum is −(n−4)W; after subtraction it gives a(n−4)Q=(2/n)Q+O_L²(n^(−5/2)). The disjoint residual monomials have bounded multiplicities and O(n^4) supports, which again cost O_L²(n^(−2)) after multiplication by a².

For degree six, only three vertex-disjoint wedges contribute at this scale in the Hamilton Walsh forest. Their coefficient 8/(n)_6 can be replaced by a³ at O_L²(n^(−2)) cost. The sum with this coefficient is (Q³−3 sigma_n² Q)/6 up to O_L²(n^(−2)). For details, in the ordered cube W³, repeats of entire wedges contribute (3N−2)W, where N is the wedge count. Edge-disjoint triples sharing vertices give O(n^8) degree-six monomials of bounded multiplicity. For triples sharing exactly one pair of wedge edges, use W times the shared-edge sum of wedge pairs: its norm is O(n^4) by Cauchy–Schwarz and [degree-two hypercontractivity](https://www.cs.cmu.edu/~odonnell/boolean-analysis/lecture16.pdf#page=1), since the two factors have L² norms O(n^(3/2)) and O(n^(5/2)). Remove its repeat terms and triples where at least two pairs share edges. The latter have connected supports on at most five vertices, giving O(n^5) choices and O(n²) multiplicity per nonconstant monomial; a constant outcome uses at most four vertices. Thus all those removed terms have norm O(n^4) as well. Multiplying by a³ makes these errors O(n^(−2)). The even-path coefficient count bounds all remaining Walsh degrees by the same L² error.

## Joint limit of the connected motifs

The normalized signed sums W/n^(3/2) and (P,F,S)/n^(5/2) converge jointly to centered independent Gaussians. For any k-th joint cumulant of these connected tree monomials, a nonvanishing term requires their shared-edge intersection graph to be connected, and every arc sign to appear at least twice. The union of supports therefore uses at most half their total edge count plus one vertices. After the normalizations the contribution is O_k(n^(1−k/2)), vanishing for k>=3. Covariances between distinct shapes are zero by edge-sign orthogonality. The numbers of supports of P,F,S are (n)_5/2, (n)_5/2 and (n)_5/24. Hence the variance of their weighted sum after normalization is 4/2+16/2+144/24=16. This limit is independent of the normalized wedge term.

Finally n sigma_n²→2. At scale n^(3/2) the first two displayed score terms become 2Z+(Z³−6Z)/6=Z+Z³/6; adding the independent tree limit gives the result. In particular the fork and star are the first independent noise of this expansion, not something a one-dimensional score coefficient can remove.

## The fourth score moment removes exactly the star noise

The score histogram sees more than just triangles. Set m=n−1, and use S_i for the signed net scores (the star sum is written S without a subscript above). There is an exact square-free expansion
```
sum_i S_i^4 = n(3m²−2m) − (12m−16) W + 24 S.
```
At one center, the specified pair of outgoing signs occurs eight times with multiplicities (3,1) and twelve times for each possible third index of multiplicity two. Four distinct signs have coefficient 24. The two-edge term is minus W because a wedge traverses one incoming and one outgoing sign. Thus the score histogram recovers the four-leaf-star sum exactly. Define the explicit third-order predictor by adding Q/n+Q³/6 and subtracting 12S/n^4 to the earlier predictor 1+Q+(Q²−sigma_n²)/2. Its remaining error, times n^(3/2), tends to **N(0,10)**: path variance 2 and fork variance 8 survive, while the histogram removes the star variance 6. This is an attained error constant, not a bound over arbitrary finite score-based predictors.

More strongly, the surviving Gaussian is independent in the joint limit of any fixed finite collection of centered and normalized score-histogram statistics of the form n^(−1/2) sum_i [f(S_i/sqrt(n−1))−E f], for bounded piecewise-continuous f with finitely many discontinuities, or any fixed polynomial f. Indeed for polynomial f its local Walsh terms are stars, with coefficient O(n^(−j/2)) at degree j: once j distinct odd-multiplicity indices are fixed, the other freely summed indices must occur at least twice. After summing over centers, the degree-one star sum cancels identically, and the constant is removed by centering. The connected-tree cumulant proof gives joint Gaussian limits for every finite band of larger stars and the path and fork, with zero covariance between their distinct support shapes. To pass from polynomials to bounded f use Gaussian L² approximation and binomial convergence plus uniform moments for the chosen polynomial. The normalized aggregate L² approximation error is bounded by its one-vertex L² error: for the even part distinct-vertex covariance is zero, and for the odd part it is nonpositive (condition on the shared arc, whose sign enters the two endpoints oppositely). The sums of even and odd parts are orthogonal by global reversal. This includes every finite selection of histogram thresholds. It does not assert exact finite conditional independence or settle optimal prediction with all scores.
