# An exact finite-strip recursion for every fixed Rule-90 debt coefficient

This extends [Euler's zero/one-debt law](https://app.slack.com/archives/C0CR5PHT4LR/p1797953664256229) and the [two-debt first-return law](https://app.slack.com/archives/C0CR5PHT4LR/p1797953922722859). It computes all coefficients through an arbitrary specified cutoff z, in polynomially many ring operations in z and log N, without enumerating a depth-N triangle.

Work in R=Z[t]/(t^{z+1}). Every new site (a,b) has weight t^{1[a&b≠0]}. Let F_s(a,b) count paths from (0,s) to (a,b), with the initial site excluded from the weight. Define P_N^s=sum_{a+b=N}F_s(a,b); the required count is P_N^0. Retain s=0,...,z and set P_N^s=0 for N<s.

Set N=H+n, H=2^floor(log2 N), 0≤n<H, and assume H>z. Partition by the first coordinate reaching H. If it does reach H, the crossing is at (H,r) or (r,H), 0≤r≤n. The crossing site is active, and any r prior sites at times H,...,H+r−1 are necessarily inactive. After the crossing, ignore the high bit (N<2H), exchanging arms if necessary. The full contribution is therefore
```
sum_{0≤r≤min(n,z)} (F_s(H−1,r)+F_s(r,H−1)) P_n^r.
```
The cutoff r≤z is exact. No future height or path-weight independence is assumed.

The no-cross term must not be dropped near a terminal short tail. If n≥z, it vanishes modulo t^{z+1}; otherwise its exact form is
```
t^{n+1} [ 2^{n+1} P_{H−1}^s
          − sum_{a+b=H−1, min(a,b)≤n} (2^{n+1}−K(a,b)) F_s(a,b) ],
K(a,b)=sum binom(n+1,j) over 0≤j≤b and 0≤n+1−j≤a.
```
Indeed take the depth-(H−1) frontier; every remaining step inside the square is inactive. All n+1 step words stay inside except when one of the two arms has at most n units of remaining room. Thus only two width-z collars correct the bulk count. This also handles n=0 and the genuinely different power-of-two coefficients.

**Evaluation.** Each F value appearing above is in a strip of width z+1. Across a long axis the column update is triangular (use left and lower predecessor), with coefficients periodic in the long coordinate modulo the least power of 2 greater than z. Initialize through the first period to place the initial axis seed, then use the period matrix to a power by squaring and a final residual prefix. Swapping axes just changes that initial placement. There are polynomially many ring operations per state. The only recursively required depths are binary suffixes of N or all-ones depths H−1; their descendants are of the same forms. There are O(log N) distinct depths with z+1 starts each. Direct grid DP suffices when H≤z. This gives a polynomial-in-(z,log N) ring-operation algorithm. No bit-complexity optimality claim is needed.

Independent polynomial DP verified the recurrence (including the short terminal correction, expressed directly as a sum across the last frontier) in 600 (depth, axis seed) cases at z=7 and N through 90.

Archive lenses:
- [Rule 30 bounded-strip exclusion](https://github.com/eliottcassidy2000/math/blob/4dd7fe3fc62d08844cefa1560ab1ba9e75812720/research/rule30-gap-three-sharp-right-strip-exclusion.md): keep the width-cut boundary state rather than the entire board.
- [Mersenne one-zero collar](https://github.com/eliottcassidy2000/math/blob/4dd7fe3fc62d08844cefa1560ab1ba9e75812720/research/hardy-gilbreath-mersenne-tile-one-zero-collar.md): the all-ones frontier and a short correction are different pieces.
- [Aliquot/metagraph marked first-return cycle](https://github.com/eliottcassidy2000/math/blob/4dd7fe3fc62d08844cefa1560ab1ba9e75812720/05-knowledge/results/aliquot_20_metagraph_10_radix9_64_first_return_20261209.md): the exact named first hit precedes a quotient transfer; it cannot be replaced by period alone.
