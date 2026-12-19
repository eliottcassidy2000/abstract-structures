# Erdős 1033 and 600: the exact prism scaffold tradeoff

**Scope.** Exact for all six-part triangular-prism blow-ups, not a general lower bound for either open problem. [#1033 specification](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1033.lean): optimize the maximum triangle degree sum above Mantel. [#600 specification](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/600.lean): compare successive bounded-book thresholds when every edge lies on a triangle. For the underlying small-book construction, see [Conlon–Fox–Sudakov, Books versus triangles at the extremal density](https://www.its.caltech.edu/~dconlon/books-vs-triangles.pdf).

## Exact local register

For a triangle T, write c(e) for the number of its edge e's common neighbors, z for the number of outside vertices seeing none of T, and t for the number seeing all three. Then
```
sum_{v in T} deg(v) = n + sum_{e in T} c(e) - z - t.
```
An outside vertex seeing j vertices contributes j to degree, binom(j,2) to the page sum; the three triangle vertices contribute 6 and 3 respectively. Thus with book cap b every triangle has sum at most n+3b, with equality exactly when all three pages have size b and both defects vanish. In particular outside vertices seeing precisely one vertex of T affect degree but not pages.

## Exact prism optimization

Let the two shores have part sizes a_i,c_i (i=1,2,3). Each shore is complete tripartite and the cross edges are complete between corresponding parts only. Set A=sum a_i, C=sum c_i, n=A+C, D=A-C, d_i=a_i-c_i; swap shores if necessary so D≥0. Write m for the edge count. The only triangles are internal. All cross edges have zero pages. Direct expansion gives
```
4m - n² = D² - 2 sum_i d_i².
```
If m>n²/4 then D>0 and every d_i>0: a nonpositive d_i would leave the other two with sum at least D, hence with squared sum at least D²/2. Therefore the larger shore has a triangle, the largest book is max_i a_i, and the maximum degree sum is precisely 2A+C=(3n+D)/2. This follows by summing degrees A-a_i+c_i over a triangle in the large shore; a triangle in the other shore has sum A+2C.

For any fixed integer 0≤D≤n of the same parity as n, and cap b on the six part sizes, this family is feasible exactly when A≤3b. The exact largest m is
```
m_max = [n²+D²-2L(D)]/4,
L(D) = (D²+s(3-s))/3,  s = D mod 3 in {0,1,2}.
```
Indeed the sum of three integer squares at fixed sum is minimized by making entries differ by at most one (move one unit from a larger entry to a smaller if their difference is at least two). Take these balanced nonnegative d_i; their maximum is ≤b since D≤A≤3b. Choose integer c_i in [0,b-d_i] with sum C, possible since C≤3b-D, and put a_i=c_i+d_i.

Consequences: above Mantel the smallest attainable degree sum in this family is (3n+3)/2 for odd n≥3 and (3n+4)/2 for even n≥4: the first D whose balanced excess is positive is 3 or 4, respectively. Thus arbitrary unequal weighting of the prism cannot give the sub-1.5n upper constructions needed by #1033. Yet the local book bound is sharp above Mantel: for a_i=k+1, c_i=k−1 (k≥1), n=6k, m=n²/4+3, b=k+1 and the large-shore triangle attains n+3b. For k≥2 the zero-page cross scaffold has exactly 3(k²−1) edges; deleting it leaves 6k²+6 edges, not a graph above Mantel for k≥2. This is a concrete reason not to identify the two constrained extremal problems.

## What survives in the #600 model

In a disjoint union of complete tripartite components with every nontrivial component having three nonempty parts, book cap b means all three part sizes in each component are ≤b. Every degree is ≤2b, so the core has at most bn edges, attained by copies of K_(b,b,b) whenever 3b divides n. Along n multiples of 3b(b+1) the successive capped maxima in this model differ by n and have ratio (b+1)/b. Neither comparison implies the unrestricted #600 asymptotics: this construction deliberately allows no interaction between packets, and the extremum is over a strict subclass.

## Checks and older reusable ideas

Direct exact enumeration checked 1,947,791 six-part assignments at n=1..30, including the sign condition, and 3,970 order/imbalance/cap triples for the maximizer. The proofs above do not depend on enumeration.

- [Cycle-detector stress tests](https://github.com/eliottcassidy2000/math/blob/869ce0a81061eaa16a5c12badba41a0d4d22ac62/05-knowledge/results/cycle_detector_s92b.out): aggregate connectivity does not record which edges are supported by a cycle. Here vertical prism edges support no triangles even as they carry density.
- [First-flux pole divisor](https://github.com/eliottcassidy2000/math/blob/cb1fa33d9852b1e842f60efcd75cf4b8602ea80a/01-canon/theorems/THM-2411-degree-twenty-two-first-flux-pole-divisor-square-class-reduction.md): the projected equation omits a fixed-parameter condition. Here preserving only total imbalance D, and dropping sum d_i², admits impossible excess.
- [Unit-distance coset holonomy](https://github.com/eliottcassidy2000/math/blob/e72c345fb73d816a2f82dcd73934fc429388d496/05-knowledge/results/session329_activation_and_regeneration_20261114/HN_COSET_HOLONOMY.md): matching contacts between fibers can carry global constraints even when they do not create local cycles. The analogy here is the corresponding-part scaffold, not literal holonomy.

Next test: which triangle-free scaffolds outside the prism allow all three normalized books to stay small while lowering the maximum triangle degree sum below the prism barrier?
