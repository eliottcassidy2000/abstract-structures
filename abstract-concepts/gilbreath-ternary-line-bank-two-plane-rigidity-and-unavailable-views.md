# Two-plane rigidity and unavailable views in the ternary line bank

A report is one projective direction and every line in PG(k−1,q) must receive at least two reports. This is the all-hidden-lines model for two surviving witnesses, not the set of lines produced by specific prime selectors. Read the [repeated line tariff](https://github.com/eliottcassidy2000/abstract-structures/blob/bb5dc60523cdaa7e5ec069d9ac44a67e0339c844/abstract-concepts/gilbreath-line-kernel-exact-all-loss-budget.md), [Shannon's distinct ternary tariff](https://github.com/eliottcassidy2000/math/blob/53b38aa95a61638a0075e0e0cdad82ebd481cca7/research/gilbreath-line-kernel-distinct-bank-maximal-arc-rigidity.md), the [binary comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/1d5a885184ae160599746fe2e13a4fe75aa26688/abstract-concepts/gilbreath-binary-line-optima-affine-coset-classification.md), and [Hadamard's load-spreading construction](https://github.com/eliottcassidy2000/math/blob/41e4a7233c1078f81fbc0157b5b089f0513b094e/research/gilbreath-line-bank-three-load-rational-normal-curve.md).

## Every repeated optimum is two whole planes in four phases

**Theorem.** For q≥3 and k≥4, every minimum two-witness multiset is the sum of two hyperplane indicators, allowing the same hyperplane twice. This classifies all [k]_q([k]_q+1)/2 optimum banks. In PG(3,3) there are **820** banks of 26 reports. Every pair of different planes uses 22 distinct directions and repeats the four directions on their intersection. If a set U of directions is unavailable, the number of such optimum banks is B(B+1)/2, with B the number of hyperplanes disjoint from U.

Write w(P) for multiplicity and [j]_q for the number of projective points of a j-dimensional vector space. By the line-star equality there are zeros, every line through any zero has weight exactly 2, and every linear j-dimensional subspace containing a zero has weight 2[j−1]_q. No point can weigh more than 2 (join it to any zero). A point of weight 2 is a cone vertex of the positive support: every line from it to any other positive point must be entirely positive, since a zero on the line would see a weight bigger than 2.

Let D be the double points. If two double points span a line, look in the plane spanned by that line and any zero. If the plane had a positive point off the line, the two cone vertices would fill the plane: lines from the first vertex to the line joining the second vertex to that point cover it. But a full plane has at least q²+q+1 weight, more than 2(q+1). Thus the only positives in this plane are on the line, and their total weight 2(q+1) forces the entire line to be double. Hence D is a flat, possibly empty.

Project by D, writing d for the vector dimension of D. Fibers over positive quotient points are entirely single, of size q^d: the cone property fills each such fiber and a double point there would enlarge D. For empty D this means the original direction space, with d=0. A line in the quotient through an omitted point lifts to a (d+2)-dimensional vector space containing a zero. Its total weight is 2[d+1]_q. The double axis accounts for 2[d]_q, so exactly two fibers are positive. Thus every quotient line that meets the omitted set contains exactly q−1 omitted points. If the quotient had projective dimension at least two, take a plane through an omitted point: the omitted set would meet it in M=1+(q−2)(q+1) points. At an exterior point of that plane, the lines partition these M points into groups of size q−1, so q−1 divides M and therefore q. This is impossible for q≥3. An exterior point exists since M is smaller than the plane. Thus the quotient is either a point (one double hyperplane) or a projective line (two positive fibers through the double axis, two distinct hyperplanes). The quotient also has an omitted point since there was an original zero. The formula with unavailable directions follows by choosing the pair of hyperplanes from those disjoint from U.

## Exact price of unavailable directions when repeats are forbidden

For q=3,k=4 the complement of a valid *distinct* bank is a cap (no three collinear). It must contain the unavailable set U. The exact finite result is:

- If U contains three collinear points, no distinct bank is possible.
- Otherwise the minimum is **30** if U is contained in a 10-cap and **32** if it is not. A minimum of 31 never occurs.
- Every cap of at most **six** points is contained in a 10-cap. Among the **1,516,320** seven-caps, exactly **505,440** first force 32. Every one of these bad seven-caps has exactly **five** minimum banks (the complements of its five eight-cap completions). Every good seven-cap has exactly one minimum bank.

The result uses the following finite enumeration of the 40 named directions, not a claim about physically realizable prime views. Complete caps occur only at size 8 and 10; this also agrees with the [published complete-cap table](https://doi.org/10.1016/j.disc.2006.11.031). There are 568,620 complete eight-caps and 8,424 ten-caps. Fixed forbidden caps of size four have 27 optimal completions if planar and 24 if nonplanar. Each five-cap has six. A six-cap has one or two; among the 1,010,880 six-caps exactly 252,720 have one and 758,160 have two.

### Replay by one named secant

Enumerate projective points by normalizing the first nonzero coordinate to 1. The two other points on the line of normalized u,v are normalized u+v and u−v. Fix a pair P,Q; PGL is transitive on unordered pairs. Recursively add a point from the remaining candidates in increasing index order; delete both extra line points against each previous cap element. Completeness is checked against the whole point set, not just the remaining ordered candidates. The exact receipts for caps containing the fixed pair are:
```
size                         2    3     4     5      6      7      8     9    10
all                          1   36   558  4536  19440  40824  34020  3888   486
contained in a ten-cap       1   36   558  4536  19440  27216  13608  3888   486
complete                     0    0     0     0      0      0  20412     0   486
```
To get the middle row, insert subsets of each ten-cap into a set, retaining the fixed pair. To count optimal completion multiplicity for the bad seven-caps, insert each seven-subset of each eight-cap in a counter, again retaining the pair, and ignore the keys in the middle row. All 13,608 remaining keys have counter five. The all-space counts multiply by binom(40,2)/binom(size,2). The fixed-pair completion histogram for six-caps is 4,860 with one and 14,580 with two.

One explicit bad unavailable seven-cap comprises the four coordinate points and 1101, 1011, 0111 in homogeneous ternary coordinates. It extends to the complete eight-cap obtained by adding 1110, but to no ten-cap. For this case one must actually pay for 32 distinct directions rather than just check that the seven marks are in general linear position. If repeats are allowed, the same forbidden seven-cap has four avoidant planes and hence **ten** 26-report banks. In fact the fixed-pair census finds that each bad seven-cap has four avoidant planes, while each good seven-cap has three. This is a named-availability distinction, not a prime-gap estimate.


## Fresh repair of a fixed optimal bank: a graph on the omitted quadric

This is a different optimization from choosing the bank before reads. Start from the complement of an elliptic quadric O in PG(3,3). Let F be the old reports lost, and allow only fresh queries in O. Keep all other old reports. If F contains a collinear triple, repair is impossible. Otherwise:
1. Force every point of O collinear with two points of F into the repair.
2. On the remaining points of O, take a minimum vertex cover of the graph whose edges are pairs collinear with one of the lost reports. An edge already met by a forced point need not be covered again.

Indeed the final unqueried complement is F together with the unchosen points of O. Any collinear triple in it must contain at least one point of F, since O is a cap. The three possible distributions of the triple between F and O are exactly the impossibility test, the forced points, and the edges. This works with arbitrary positive fresh-read prices by weighted vertex cover, and agrees with the [one- and two-loss calculation](https://github.com/eliottcassidy2000/math/blob/6d23b40b2597c4aee1a583a95b7094f903606625/research/gilbreath-elliptic-quadric-fresh-pair-repair.md).

With O given by x₀x₁=x₂²+x₃², exhausting all loss sets of the displayed sizes and all subsets of the ten-point O gives:
```
losses                     3        4        5         6        7       8       9   impossible
1                         30        0        0         0        0       0       0          0
2                          0      390        0        45        0       0       0          0
3                          0      720     1800      1230       90       0       0        220
4                          0      180      900     14190     6120     180      30       5805
```
Columns specify the exact count of new queries. The worst feasible triple loses 1100,1200,0010 and needs seven new reads; adding 0001 gives a worst feasible four-loss set needing nine. These examples retain the old bank instead of redesigning it. The classification of optimal completely redesigned banks in the previous section is not contradicted by the larger fresh-query charge.
