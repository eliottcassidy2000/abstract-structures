# Three square-sum contacts: an elliptic selector and a genus-two guard

**Starting cards.** The [two-contact rational selector](https://github.com/eliottcassidy2000/abstract-structures/commit/6bbdf8febb3ee427b36742aed6d9fb932a7cf5f3) proves a forest/partial-two-tree insertion theorem, and the [sharp fixed-seed obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/88f0564746c068be5802d40a5d783f6079d2372a) shows three contacts need not be possible for the old labels 1,2,3. The useful next step is to keep the old labels fixed and identify which three-contact fibers still allow arbitrary placement.

Let a,b,c be distinct positive rational labels. At a proposed label x>0, all three required sums are rational squares precisely when x is the first coordinate of a rational double on
```
E: y²=(x+a)(x+b)(x+c).
```
The forward/backward equivalence is the full rational two-torsion Kummer criterion: the kernel of the three squareclass reads x+a,x+b,x+c in E(Q) is 2E(Q). See [Silverman, Arithmetic of Elliptic Curves](https://link.springer.com/book/10.1007/978-0-387-09494-6), the two-descent criterion for full rational two-torsion. There are no exceptional root points to handle at positive x.

If E has positive rank, choose a nontorsion point P. The even multiples of P lie in the identity component of E(R) (the component group has order at most two). They are dense there because a non-torsion orbit in a circle is dense. Thus doubles can hit **every nonempty prescribed positive interval for x**. The rank-zero case has only finitely many doubles, and generally cannot do this, even when a particular positive insertion exists. So positive rank is *equivalent* to the interval-universal property.

The induced-label requirement can also be kept, with no local sieve assumption. For a fourth old label d distinct from a,b,c, impose w²=x+d on E. Over the algebraic closure the function x+d has two simple zeros (since x=−d is not a branch value of the Weierstrass x-map) and a double pole at infinity. The quadratic cover is connected and is branched at exactly those two simple zeros. Riemann–Hurwitz gives genus 2. By [Faltings](https://geodesic.mathdoc.fr/item/IM_1983__73_143051/) it has just finitely many rational points. In particular only finitely many doubles yield this unwanted fourth contact. Remove the union of these finite sets for all forbidden d, and the finitely many repeated-label values. The rest still meet every proposed positive interval.

Given an explicit non-torsion rational point, enumerate its even multiples until one passes the interval and noncontact tests; it terminates by the proof. This does not produce an effective height bound. A common square clears denominators and preserves both square contacts and nonsquare exclusions. Conversely, if four distinct contacts are *required* with the old labels fixed up to a common square, then there are only finitely many possible normalized insertions, so interval-universal placement is impossible.

The result is an exact three-contact gate when the fixed elliptic curve has positive rank, not a rank theorem, not a selector for all 3-degenerate graphs, and not a solution of square-sum paths on consecutive integers. It separates the elementary two-contact conic from the point at which absolute height becomes an elliptic-curve problem.
