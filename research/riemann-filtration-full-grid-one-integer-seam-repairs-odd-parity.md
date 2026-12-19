# One integer seam repairs the odd half-bin threshold penalty

[Hadamard's half-bin theorem](https://github.com/eliottcassidy2000/math/blob/4dcf3376d7b63c27edb70453ee25026f84b5abaa/research/hadamard-full-half-bin-filtration-minimum-seams.md) needs k+1 fixed-phase thresholds when k is odd. If thresholds can have arbitrary phases, an independent k×k grid needs **exactly k** thresholds, even at odd k. One integer seam is enough to remove the penalty.

Use coordinates in units of one bin: X=i+u, Y=j+v, with i,j=0,…,k−1 and u,v∈[0,1]. Each cell must have mass 1/k². A sum threshold can meet at most two of the diagonals d=i+j with positive mass: intersections only at grid corners carry zero mass by continuity of the uniform marginals. The 2k−1 nonempty diagonals therefore require at least k thresholds.

For k=2m+1, leave the central diagonal d=k−1 alone and put its cell mass on u+v=1, with u uniform on [0,1]. Its threshold is X+Y=k. Pair consecutive diagonals on each side of the center, starting at the smallest d on that side. For a pair (d,d+1), use the single threshold d+3/2: on the first diagonal take u uniform on [1/2,1] with v=3/2−u, and on the second take u uniform on [0,1/2] with v=1/2−u. All cell masses are unchanged.

In any row i the diagonals form the interval [i,i+k−1], with lengths k−1−i and i on the two sides of center. If i is even, both lengths are even and each side is balanced between the two halves of a bin. If i is odd, the left side has one extra lower-half cell (its last is lower-half), and the right side one extra upper-half cell (its first is upper-half). They cancel. Each row also has one full-bin cell on the center seam. The columns satisfy exactly the same argument. Thus both marginals are uniform, the bins remain independent, and the entire law lands on k thresholds. For even k, the cited half-bin construction already reaches the lower bound. This is a coupling construction, not a comparison of primes or a statement about lattice bracketings.

Example in the original unit square, k=3: thresholds 1/2, 1, 3/2, with masses 1/3 each. In the 3×3 cell grid the two off-center seams each receive three cells, as does the full-bin diagonal.
