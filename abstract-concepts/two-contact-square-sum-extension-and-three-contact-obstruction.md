# Two square-sum contacts always extend after square scaling; three need not

**Starting cards, read before choosing the move:** the [extension ledger](https://github.com/eliottcassidy2000/abstract-structures/commit/5c7b7f816f09bc5e828ce9cc0c3bf779fbeeff06) separates literal endpoints from their orbit, and the [ordered forest grafting proof](https://github.com/eliottcassidy2000/abstract-structures/commit/c29be59bf9b29b720e957b29d6b67fbf41ccc690) says why one earlier square contact has abundant integer candidates while a second restricts them to a divisor list. Instead of paying for more divisors in that fixed list, solve the two required contacts rationally and use the factorization to **exclude** each accidental third contact by a local certificate.

**Exact seeded extension theorem.** Start from any finite induced square-sum labeling by distinct positive integers. Add finitely many vertices in an order in which each has at most two required neighbors among the vertices already present. Prescribe any strict total order of all the final labels compatible with the seed order. There is an integer labeling in that order with exactly the requested adjacency/nonadjacency, and the original labels are all multiplied by one common integer square. Thus every 2-degenerate graph has an induced square-sum realization in any prescribed rank order, including cycles and arbitrary partial 2-trees. New edge roots may also be made pairwise distinct and different from the old edge roots. This is qualitative/constructive, not a polynomial bound.

**Real and modular controls.** Work over positive rationals until the last step. At any stage the rank order prescribes a nonempty open interval for the next label x. If no earlier contact is required, write x=t. For one required contact a, write x=t²−a. For two distinct required contacts a,b, let D=a−b and write
```
u = (t+D/t)/2,  v = (D/t−t)/2,  x=u²−a = v²−b .
```
Every positive real x is attained in the two-contact case, since t=√(x+a)−√(x+b) is nonzero. The other cases likewise give a nonempty real parameter interval. Thus all required square contacts are automatic and positivity and rank are open conditions.

For each earlier nonneighbor c, the quantity x+c is a rational square exactly when its corresponding test polynomial is a rational square, after multiplying by a rational square to clear denominators and, if necessary, by the factor 4t². Before clearing constant denominators the respective polynomials are
```
t+c;
t²+c−a;
t⁴+2(2c−a−b)t²+(a−b)².
```
All are nonconstant and squarefree. In the last case, as a quadratic in t² its discriminant is 16(c−a)(c−b)≠0 and its constant term is nonzero, so its four roots over an algebraic closure are distinct. Clearing denominators by a common integer square does not change this.

For each resulting integer polynomial F choose a different prime p where it has a simple root in F_p, avoiding all denominator primes and p=2. Here is an elementary guarantee: every nonconstant integer polynomial has infinitely many prime divisors among its values (Schur). Indeed, after shifting to make F(0)=A≠0, if all divisors belonged to a finite set S, then F(A·(∏S)·m)/A would be an integer congruent to 1 at every prime of S and unbounded in magnitude, impossible. Excluding primes of the discriminant and the constant or leading coefficient gives a simple root, nonzero if needed in the two-contact parametrization. At a lift r of that root, choose t≡r+kp mod p² so F(t) is divisible by p but not p²: as k varies, linear Taylor expansion gives exactly one bad choice. Hence x+c is a nonsquare. This supplies a separate local witness for each unwanted edge; no global square-value theorem is needed.

Use CRT to find the combined residue modulo M=∏p². There are rational t satisfying it and dense in the real line: take denominator Q→∞ with Q≡1 mod M and numerators in the CRT residue class, of mesh M/Q. Choose one in the open real parameter interval, avoiding t=0 and any finite set of parameters corresponding to already used roots. This satisfies both the rank and every nonedge certificate. Repeat. Clear all label denominators by multiplying every label by a common integer square; a rational number that is nonsquare does not become square upon this scaling. This preserves the seed and all mutual comparisons.

**Sharp break for arbitrary seeds at three contacts.** Keep the prescribed seed labels 1,2,3. Asking one new vertex to contact all three would give three rational squares x+1,x+2,x+3 in arithmetic progression of common difference 1. Their outer roots w,u and middle root v would give a right triangle of sides w+u,w−u,2v with square area 1, forbidden by [Fermat’s descent, presented with the congruent-number dictionary](https://kconrad.math.uconn.edu/articles/congruentnumber.pdf). Scaling the seed by a common integer square does not help: divide the proposed labels and roots by its square and by its root, respectively. This is an obstruction for a *prescribed* seed, not a nonrealizability result for all 3-degenerate graph shapes.

**Height boundary already present in the archive.** The [induced-book height theorem](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/square_sum_book_height_20261019/BOOK_HEIGHT_ASYMPTOTIC.md) gives log H(m)∼(log m)(log log m)/log 2 for a book with m pages, a 2-degenerate family. The superpolynomial cost is therefore genuine even without prescribing ranks. The present result fills the existence gap, not that height gap.

**Small check of a seeded rank insertion.** Keep 1,3,8 and insert 33/16 between 1 and 3 to contact both, not 8. Scale by 16. The ordered labels are 16,33,48,128, with old labels scaled uniformly. The new sums are 49,81,161, exactly the two prescribed squares.
