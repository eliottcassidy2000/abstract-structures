# Precision and composition are interchangeable for this hidden-depth inverse

The [marked top-row inverse](hidden-power-multiplicity-inverse.md) reconstructs a depth bank using successive ideal powers modulo p. Here is a complementary reconstruction which never multiplies two hidden maps. It measures the maximum projected block-row volume of the first hidden ideal at different precisions, and needs no mark on an individual deepest orbit.

Work in a tame sector, over its unramified ring with residue size q (the underlying orbit depths are still powers of p). Let m_d be the number of copies at p-depth d and b the maximum depth. Write M_h=Σ_{d≥h}m_d. At precision p^k let L_k be log_q of the cardinality of the **whole first hidden ideal**, put L_0=0, and call the exponent profile from [the clipped Smith formula](https://github.com/eliottcassidy2000/math/commit/88bf9cc9de6400a4ef86a4b2a0355b34cdf238b3) on each ordered block.

For a→d, a coordinate of cutoff h≤min(a,d) contributes min(k,d−h) surviving digits. Its multiplicity is φ(p^h) over the unramified ring. It follows that
```
L_k−L_(k−1) = Σ_(a,d≥0) m_a m_d · 1_(d≥k) · p^min(a,d−k).
```
Indeed the k-th precision increment sees precisely the cutoffs h≤d−k, and their Euler totients sum to p^min(a,d−k). Each pair of blocks is independent at first power, so their log sizes add.

If positive depths exist, the greatest k with a nonzero increment is b. At k=b, the displayed formula is m_b Σ_a m_a. The total number of copies M=Σ_a m_a is readable without registering any one port: it is the dimension of the fixed vectors under the p-primary shift in the sector. With M known, the b-th increment gives m_b. The (b−1)-st increment can involve unknown target depth b−1 and also the highest known target depth b, but its second term depends on the bottom multiplicities, so a naive triangular peeling here would not be justified. A top-row measurement removes this coupling as follows.

Take the total cardinality of the image under projection onto any deepest target row, or equivalently record the max over target rows at each precision. For an individual target depth d, its increment at k is Σ_a m_a p^min(a,d−k) if d≥k, zero otherwise, so the same deepest row wins all maxima (ties cause no trouble). Writing that max log-cardinality as T_k,
```
T_k−T_(k−1) = S_(b−k),  S_h := Σ_a m_a p^min(a,h)   (1≤k≤b).
```
With the ambient size S_b=N known, these differences give every S_h. Now
```
M_h = (S_h−S_(h−1))/(p^h−p^(h−1)),  1≤h≤b,
m_h = M_h−M_(h+1),  m_0 = S_0−M_1.
```
Thus no labeled deepest orbit is required, though the target-row decomposition is still needed to form the maximum. The last increment and the ambient size separate fixed ports from nonfixed ports. If there are no positive depths, every hidden ideal is zero and the ambient size alone counts the depth-zero copies.

This adds a second method to the same dictionary: composition at precision one gives a Ferrers profile through occupied cutoffs; precision at power one gives its full staircase through all cutoffs. It does not claim the single scalar sequence L_k alone determines the multiplicities.
