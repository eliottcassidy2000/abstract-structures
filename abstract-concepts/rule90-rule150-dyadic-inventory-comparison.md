# Rule 90 and Rule 150 have different dyadic space–time count surfaces

The [Rule 150 two-variable count limit](https://github.com/eliottcassidy2000/abstract-structures/blob/f60f7b36b12e05cac0082fd1d94e7e149438e90e/abstract-concepts/rule150-singleton-dyadic-space-time-count-limit.md) has an analogue for Rule 90. For each singleton orbit let C_i(k,T) count the distinct width-k spatial words through row T. Both limits

    F_i(x,y)=lim_(P=2^n→∞) C_i(floor(Px),floor(Py))/P²

exist locally uniformly, are locally Lipschitz, and satisfy F_i(2x,2y)=4F_i(x,y). In a wide regime they have the **same slope in width** but different time-dependent offsets. For 1≤y≤2 and x>4y,

    F_150(x,y) − F_90(x,y) = 2y − 4/3.

## Why Rule 90 also has a joint limit

Use the Pascal rows (1+X)^t in half-lattice coordinates, and let G(k,T) count their cumulative width-k words. Returning to the Rule 90 physical lattice inserts zeros between consecutive bits. The two starting parities yield disjoint nonzero word sets, so

    C_90(k,T)=G(floor(k/2),T)+G(ceil(k/2),T)−1.

Here G(0,T)=1. For Pascal rows, time 2t inserts zeros and time 2t+1 repeats every coarse bit twice. Split by time and start parities. At width 2m the two even chart lengths are m,m and the odd chart lengths are m,m+1. At width 2m+1 they are m,m+1 and m+1,m+1. Every chart is injective on its finite coarse word list. There are only O(1) duplicate incidences uniformly in width and cutoff: the two even charts share zero only; the two repetition alignments can share only constant words (together they force every consecutive pair equal); a repeat chart meeting a single-parity chart can have ones only on the unpaired boundary positions. This is a bound on possible collisions, independent of when they are realized.

Each new Pascal row has span T+1, giving a time increment O(k+T+1). Subtracting the neighboring-width recurrences expresses the width increment at 2m as the sum of increments at widths m and m at the two respective horizons, plus O(1). At 2m+1 it is the sum of increments at widths m and m+1 at their respective horizons, plus O(1). Thus the width increment is O(k+1) uniformly in time, by induction with a bound A(k−2)−B above a fixed small base and B larger than the overlap-error bound. Taking even width and time gives G(2k,2T)=4G(k,T)+O(k+T+1): one parent uses width k+1, and two parents use time T−1, which the increment bounds absorb. This also covers cutoff zero and widths zero to two by their direct bounds. Dividing by P² and summing the O(1/P) successive-scale errors proves the uniform limit for G. The Rule 90 relation above transfers it and the local Lipschitz bound.

## Explicit comparison

The [Rule 90 affine intercept](https://github.com/eliottcassidy2000/math/blob/4fbd1d8da276e2caaa1adf8e03f9790bde972697/research/hardy-rule90-wide-finite-time-affine-intercept.md) gives, with u=y−1,

    F_90(x,y)=xy−1/3−u(2−u)   when x>4y, 1≤y≤2.

The Rule 150 formula there is F_150(x,y)=xy+1/3+u², hence the stated difference. The endpoints in y follow by continuity, or directly by dyadic homogeneity.

There is also a moving quadratic boundary inside the Rule 150 surface. Taking the Riemann sum limit of the [first-half deficit formula](https://github.com/eliottcassidy2000/abstract-structures/blob/6e4d19370cbfc674a0265a40ace1c48ba2789603/abstract-concepts/rule150-affine-deficit-first-half-dyadic-block.md), for 2≤x≤3 and 1≤y≤3/2 define m=min(y−1,(3−x)/2). Then

    F_150(x,y)=xy+1/3+(y−1)²−[(3−x)m−m²].

In this rectangle the formula is continuously differentiable across x+2y=5, but the time curvature falls from 4 to 2 across that line. The curvature change is the scaled form of the exact count of missing new words per row. These comparisons are of additive spatial inventories only.
