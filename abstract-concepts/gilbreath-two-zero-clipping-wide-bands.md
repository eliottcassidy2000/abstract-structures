# Wide ceiling bands for the two-zero cooling clock at every fold count

Use the [first clipping band and pair warmups](https://github.com/eliottcassidy2000/math/blob/909103cca8beb9aaf349e21135c931bfd4c39dbd/research/hadamard_gilbreath_two_zero_first_clipping_band_20261213.md), the [four-fold plateau](https://github.com/eliottcassidy2000/math/blob/ae356ab471437d0b6c664cc3be6d4598535cd950/research/hardy_gilbreath_four_fold_bounded_driver_two_zero_span_20261213.md), and the [one-endpoint clipped clock](https://github.com/eliottcassidy2000/math/blob/f45602d8cf3c818f6d88768c2bd8c7551b9925f3/research/gilbreath_bounded_amplitude_clipped_dyadic_clock_erdos_20261213.md). Keep the signed parity of the number of *prefix* ticks: it controls the plateau even when the endpoint mark is not zero at the start of the short suffix.

Let M_t(D,H) be the largest entrance span on [0,L] sent to [0,H] by t folds whose amplitudes are at most D, with both endpoints sent to zero. For **even t≥4** and H≤D≤14H, the exact law is M_t=(t−4)D+M_4, with
```
M_4 = 2D+2H   (H≤D≤5H)
      12H     (5H≤D≤6H)
      2D      (6H≤D≤7H)
      14H     (7H≤D≤14H).
```
For **odd t≥3** and H≤D≤9H, the exact law is
```
M_t = (t−3)D + min(2D,6H).
```
Every smaller real span works; with integer D,H precisely the even nonnegative integer spans up to these maxima work. For D≤H the earlier linear regime suffices. These bounds are for abstract cooling words, not their frequency on consecutive-prime diagonals.

## Two simple restrictions

Whenever the current interval is [0,U] with U>2^s H and s+1 folds remain, the next fold must split it, and its driver is ≤2^s H. Otherwise one monotone branch has length greater than 2^s H and cannot fit after the remaining s folds, whose slopes have absolute value one on at most 2^s pieces. The resulting interval still contains zero.

A prefix of j folds from 0 ending at x has signed driver total x up to sign. If j is odd, then its unsigned total is ≤(j−1)D+x, since one sign class has at most (j−1)/2 terms. If the total t is even and the full word ends at zero from 0, the two sign classes have equal weight. When the last driver is ≤H, one class has weight ≤(t/2−1)D+H: use its class if that has at most t/2 terms, otherwise use the smaller opposite class.

## The upper bounds

**Even, first range.** If L>(t−2)D+2H, through the first t−2 folds the range has a zero and its upper mark after those folds still exceeds 2H. Indeed before every one of those folds the upper mark exceeds D+2H, and each update subtracts at most D. At the penultimate fold the preceding range has upper endpoint >2H. It must split, since a reflection above the whole range preserves that excessive length and the last fold cannot cap it by H. The penultimate range therefore still contains 0, forcing last driver ≤H. The equal-weight sign bound then contradicts L>(t−2)D+2H. This argument is an upper bound even beyond 5H.

**Three-fold tail lemma.** Suppose a last-three-fold tail must cool a full interval that contains [0,V], where V>6H is marked to finish at zero. Its drivers b,c,f are bounded by 4H,2H,H successively, using the branch restriction (the two intermediate upper marks still exceed 2H and 0 respectively; the last driver is ≤H because the range contains zero). The right mark subtracts b and c, so V=b+c+f≤7H. Also c≥f and f>0, since otherwise V≤6H. The last zero at V is the *rightmost* zero of the three-fold function: above b+c the map is |x−(b+c+f)|. On [b,b+c] the only possible zero is b+c−f, and earlier zeros lie no farther right. Any other zero is therefore ≤V−2f, and its sum with V is ≤2b+2c≤12H.

**Even, plateau.** Suppose 5H≤D≤6H and L>(t−4)D+12H. After t−4 folds the right mark still exceeds 12H and the range contains the full interval from zero to that mark. The next fold has size at most D, leaving right mark V>6H. Write S for the total of the first t−3 drivers. Those all subtract on the right mark, so L=S+V. The other mark x after that odd prefix is ≤D<V. The tail lemma gives x+V≤12H, while the prefix signed total gives S≤(t−4)D+x. Contradiction.

**Even, next rise.** For 6H≤D≤7H, assume L>(t−2)D. After the first t−3 drivers the right mark V>D≥6H, and the same tail lemma gives x+V≤12H≤2D. The same odd-prefix bound contradicts the assumed L.

**Even, last stated range.** If 7H≤D≤14H and L>(t−4)D+14H, after t−4 ticks the right mark still exceeds 14H. To cap within four folds the next driver must split the full range with size at most 8H. Thus it subtracts on the right mark, leaving V>6H. The tail lemma gives V≤7H and x≤V since there is no zero beyond V. Hence x+V≤14H and the odd-prefix bound again contradicts the assumed L. Here the right mark need not still be the interval maximum after the splitting fold, which is why the tail lemma is phrased with interval containment.

**Odd.** The smaller sign class immediately gives L≤(t−1)D. For the other bound suppose L>(t−3)D+6H. The first t−3 folds preserve a full interval containing [0,V] for a right mark V>6H (before the last such fold the right mark exceeds D+6H). The three-fold tail lemma bounds the last two drivers by 2H and H. If both are in one signed class of a zero endpoint, either that class has at most (t+1)/2 terms, giving weight ≤(t−3)D/2+3H, or the other class has at most (t−3)/2 terms. If the two drivers lie in different classes, the smaller class contains a driver ≤2H and also meets the same bound. Since the total driver sum is twice a class weight, contradiction.

## Attainment and no holes

A warmup pair (v,v) for v≤D reduces an entrance cap L≥3v to L−2v and preserves the left zero. Use equal-D warmup pairs and Hardy's optimal four-fold seed for even t≥4: in this ceiling range that seed's span is at least D, so every pair can be attached without changing the seed's terminal interval. The four-fold words give all intermediate even spans as well: up to 4H use two variable warmup pairs, then vary the integer ceiling of the attaining words through the successive piecewise-linear bands. Their increasing slopes are 2, so no even span is skipped.

For odd t and D≤6H, use the three-fold seed on span min(2D,6H), which is at least D. Its shorter even spans 2v are realized by (v,min(v,H),v−min(v,H)). For 6H≤D≤9H and t≥5, a five-fold seed at span 2D+6H is
```
(D,D−H,4H,2H,H).
```
After the first two folds its marked heights are H and 7H, and the full image is capped at max(D−H,7H)≤8H. The last three folds send both to zero and cap everything at H. Vary D down to 6H to realize every even span from 18H to 2D+6H, and use the earlier three-fold seed and a variable warmup pair for all shorter spans. This five-fold span is at least D, allowing further warmup pairs. At t=3 use the three-fold maximum min(2D,6H) directly. For all longer words, variable warmup pairs spend any desired even excess over the seed span. Scaling an attaining real word realizes every shorter real span; integer odd spans are ruled out by endpoint parity.
