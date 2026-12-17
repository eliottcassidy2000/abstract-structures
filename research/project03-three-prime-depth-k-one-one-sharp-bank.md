# Three-prime projective distance eight: an exact switch between cells and depth

The [two-prime maximum-distance law](https://github.com/eliottcassidy2000/abstract-structures/blob/6d4666efec67365ecf5f38dfc57589b408cc9cf4/research/project03-projective-maximum-distance-unique-two-prime-bank.md) forces two levels of readouts into a single answer. With three factors of depths (k,1,1), k≥2, the repair has a genuine choice of shape. Write n for the number of deepest-tree leaves, g for its number of first-level cylinders, and a,b for the two shallow leaf counts. The maximum distance is eight; the smallest fixed physical bank attaining it has exactly

    n(a+1)(b+1) + a+b + min(ab, g(a+b))

reads. If the branches of the min are unequal the optimum is unique. If equal there are exactly two optimal banks.

## Forced bank and weighted lower certificate

A deepest-coordinate sibling pair at fixed shallow coordinates is distinguished only by selecting one of its two leaves and a cylinder containing each shallow coordinate. There are exactly eight such reads, so maximum distance cannot exceed eight. Attaining it forces every deep leaf times every shallow cylinder product: each leaf has a sibling and every chosen cylinder contains a leaf. This costs n(a+1)(b+1).

At a fixed deep leaf and fixed second shallow coordinate, a pair of distinct first shallow leaves has baseline distance four. Write c_v for the number of additional reads with first shallow factor exactly v active on that line. Every pair v,w needs c_v+c_w≥4. Summing yields ∑c_v≥2a. The symmetric constraint over second-shallow lines gives ∑c_w≥2b. Average each constraint over the other coordinates and add, giving a total demand 2(a+b).

An additional read with a depth-j deep cylinder contributes its cylinder fraction (g^(-1) for j=1, strictly smaller below that) times a weight from its shallow factors. A pure shallow leaf/root contributes 1, and a shallow leaf/leaf cell contributes 1/a+1/b. Reads with two shallow roots contribute 0. Therefore the highest-weight pool is the root-deep pure shallow bank, of size a+b and total a+b. The next best weight is max(1/a+1/b,1/g). Each candidate pool (root-deep cells or level-one-deep pure shallow reads) on its own contributes precisely a+b in total. The least count to meet the demand is therefore exactly the size of the first pool plus the smaller of these two next pools. Equality requires all first-pool reads and only second-tier reads. In the strict case it requires the entire preferred pool.

Both candidate banks attain distance eight: two states differing in the deep coordinate already differ at eight forced reads; at the same deep coordinate, a difference in just one shallow slot gets four forced reads and four additional reads. If both shallow slots differ, the pure root-deep shallow reads already add four, and the forced leaf bundle at that deep leaf differs in at least four places.

## Equality does not allow a hybrid

If the two weights tie, the averaged lower bound is tight on every line. Since each shallow coordinate has at least three leaves, attaining equality in the summed sibling constraints forces c_v=2 for every v on every line. The pure root-deep read supplies one. On a given deep first-level cylinder the second must be either the root-deep cell (v,w), or the cylinder's pure first-shallow read v. The same must hold on second-shallow lines. Thus the indicator that a root-deep cell is missing is simultaneously a function only of its row and only of its column. It is constant over the grid, and the required first-level reads are then forced. This yields precisely the two claimed banks.

For example, with deepest prime 2 and shallow primes 5,7, the repair chooses 3(6+8)=42 level-one reads instead of 48 root cells. Taking deepest prime 2 and shallow primes 3,11 gives equality: 4·12=3(4+12)=48. These are fixed query banks for projective state readout, not assertions about the recurrent palette of a specific arithmetic rotation.
