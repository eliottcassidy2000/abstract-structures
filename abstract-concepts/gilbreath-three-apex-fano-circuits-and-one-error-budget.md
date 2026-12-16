# Three adjacent mod-four Gilbreath apices: exact shared interval cost

Extend the [two-apex bank](https://github.com/eliottcassidy2000/math/blob/9e960092ed7e27bb2559abe63be65de57cdbbd7f/research/gilbreath-two-apex-distinct-interval-one-error-bank.md) from two targets to three. This is the row-local, unrestricted **bulk** overlap oracle, with the seed contribution supplied separately. Enforcing the inter-row difference dynamics or prime-specific parity correlations may lower the price.

At overlap-row index n=1,…,t let p_j be the binary coefficient of x^j in (1+x)^n, extended by zero. Pascal telescoping and taking prefix jumps give label (p_j,p_(j−1),p_(j−2)) at position j. A vector target is recovered iff every component of the query graph has XOR of its labels zero. More generally its exact report distance is the minimum size of a cut with nonzero label sum, by the difference-class proof in the two-apex source; that argument imposes no restriction on the vector dimension. For lower bounds with exact counts, differences of prefix potentials can be lifted around a sufficiently spaced increasing row.

## Two row shapes

Write n=2m or 2m+1, put s=|B_m| for the Lucas submask set of m, and let R be the number of runs of B_m. Then the number of adjacent pairs in B_m is s−R. Also R=2^(popcount(m)−trailingOnes(m)), so R is odd exactly for m of the form 2^q−1, including zero.

- n even (m≥1): ones are at even sites only; the label 010 occurs s times, 101 occurs s−R times, and 100 and 001 occur R times each. Hence k=2s+R charged sites. The unmatched labels after pairing equal ones are empty unless R is odd, in which case the remaining three labels are the Fano line {100,001,101}. Thus the exact noiseless count is k/2 for even k and (k+1)/2 for odd k.
- n odd: each submask site becomes two identical consecutive bits, and at every run start/end there is one of each 100,110,011,001. The label 111 appears 2(s−R) times. Hence k=2s+2R. If R is odd, the four leftover labels form a complementary Fano quadrangle, the XOR of all four zero but no pair equal. The minimum is k/2+1 rather than k/2: reaching k/2 would mean all components are equal-label pairs. If R is even the pair bank suffices.

The line or quadrangle can be read using a spanning tree, of cost two or three, after pairing the other equal labels. The lower bound uses the number of charged singleton sites; in the quadrangle case equality forces all edges to be disjoint pairs. For one wrong report per row, minimum charged degree three gives ceil(3k/2). In these rows k≥4, so the even-cycle-plus-antipodal-matching graph (and the odd-order edge subdivision with one new neighbor) from the two-apex source always attains it with no neutral padding. At n=1 the three targets already furnish four charged prefix sites: the final bank is K4, not a padded triangle.

## Summing over all rows of a dyadic cone

For t=2^r with r≥2, summing over m gives:
```
sum k over odd n = 3^r+1
sum k over even n = (5·3^(r−1)+7)/2
number of even n with R odd = r−1
number of odd n with R odd = r.
```
Indeed for m=0,…,2^q−1, sum s=3^q and sum R=(3^q+1)/2: the last formula follows by classifying the number of low trailing ones and summing 3^(q−1−e), with one extra for the all-ones word. The even n range replaces m=0, with (s,R)=(1,1), by m=2^(r−1), with (2,2). Thus the sharp totals are
```
no wrong report : (11·3^(r−1)+7+6r)/4
one wrong per row, distinct intervals : (33·3^(r−1)+25+2r)/4.
```
At depth eight these are 31 and 82, versus 23 and 67 for two targets. For r=1 the counts are 6 and 14. Enumerating Lucas labels checked all rows through depth 512. These results recover residues, not a cap on the actual Gilbreath height. In particular 1 and 5 still cannot be distinguished without another digit or an integer inequality at the prime-2 wall.

## Archive pulls

- [Fano/Clifford lattice carrier](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/results/creation_fano_20260925.md): the elementary line and complementary quadrangle of the same binary label space are the **actual** residual zero-sum components here. No octonion multiplication or Collatz descent is needed.
- [Elliptic sign quotient in the row-ten Jacobian chart](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/01-canon/theorems/THM-4385-source-normal-row-ten-elliptic-sign-quotient.md): the four two-torsion branch addresses suggest retaining the marked quadruple rather than only its total. Here collapsing the quadrangle to zero hides the extra query, whereas the elliptic chart is a distinct geometric example.
- [Sole-exit tournament archive](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md): replace a named terminal's single exit by enough distinct connections to defeat deletion. Here the degree-three charged singleton is the exact obstruction; Hamiltonicity is not inferred from this undirected cut calculation.
