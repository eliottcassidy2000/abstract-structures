# Local dimension reads the whole itinerary, not just its initial prefixes

Extend the [Hausdorff and box dimension calculation](https://github.com/eliottcassidy2000/math/commit/f934f38447fed7923cc10f485c9ae3252751c632) for the mixed base-eight reflected difference set E. Let N(k,m) count distinct truncated sums from positions k+1 through k+m, rescaled so that the first digit has weight 1/8. Then the Assouad and lower dimensions (uniform worst-case and best-case local covering exponents) are respectively
```
limsup_(m→∞) sup_(k≥0) log_8 N(k,m)/m,
liminf_(m→∞) inf_(k≥0) log_8 N(k,m)/m.
```
Thus the same finite carry table applies, but now to sliding blocks, not just prefixes.

Proof: set R=8^(-k), r=8^(-k-m). A ball of radius R touches at most five coarse prefix translates since prefix centers are R-separated and all their tails lie in [-R,R]. Each such translate needs at most O(N(k,m)) radius-r balls, by the finite centers plus the remaining tail of radius r. Conversely, for any x∈E choose one digit representation and its first k+1 digits. The entire corresponding translate lies within distance 2R/8 of x. Its N(k+1,m−1) finite centers have separation r and belong to E, since zero extends every allowed word. So any radius-r ball covers at most three such centers. As N(k,m)≤13 N(k+1,m−1) (13 is the largest digit alphabet), the local covering number is between absolute constant multiples of N(k,m), uniformly in x,k,m≥1. Arbitrary radii reduce to adjacent geometric scales, using monotonicity and the uniformly bounded alphabet size. Taking the uniform upper and lower power exponents yields the formulas.

For example, alternate all-good and all-two-branch runs of unbounded lengths. Then the Assouad dimension is one and the lower dimension is log_8 3. For the latter lower bound, all three alphabets contain {-7,0,7}, whose base-eight sums are distinct at every depth by leading-digit domination. If the two-branch runs are inserted so sparsely that their total prefix density is zero (for instance a run of length j starting at position 2^(j^2)), then the set has measure zero and Hausdorff dimension one while still having lower dimension log_8 3. Local holes survive even where the global dimension does not drop. This is a statement about constructed fold palettes, not prime-gap statistics.
