# One marked boundary, three operations: odd-square nodes, square-sum edges, Euler packets

[Exact derivation and archive lineage](https://github.com/eliottcassidy2000/math/blob/645cfc988bd76ff14309f689763cd29db8485c21/research/riemann-selberg-square-sum-node-edge-pell-12-16-17-18.md) · [Eliott's prompt](https://app.slack.com/archives/C0CR5PHT4LR/p1797611036723949).

For an odd cutoff C² retain the two addresses L=floor(C²/2) and L+1.
They mean three different things, related by a single exact threshold:

1. **Multiplicity of a node.** In the open-left, closed-right bracket
   of successive odd squares ending at C², a node n can have a
   nontrivial multiple in its bracket exactly when n<=L.
   The successful side may be empty: it is empty for C>=7.
2. **Birth of an edge.** In the positive square-sum graph the first
   edge on the antidiagonal x+y=C² is (L,L+1). This remains true
   when the odd-square bracket has no doubling nodes.
3. **Visibility of two marked factors.** For one-sided packets near
   N^n and coefficient cutoff N^C², two same-scale primes give
   products below the cutoff only when n<=L, for sufficiently large N.
   This third conclusion uses the actual marked prime-scale exponent,
   not a claim that a prime index equals a vertex address.

At C=5 the primitive right triangle 3–4–5 has altitude numerator
ab=12=L. This equality is characteristic of consecutive legs:
L−ab=floor((b−a)²/2). It is a negative-Pell constraint, not generic
Pythagorean behaviour. The archived u=5 odd-square fibre gives
exactly the two graph edges (12,13) and (8,17) with an even leg and
odd hypotenuse. The other square-to-square port is (9,16).
Processing the ports at vertices 16,17,18 gives two path extension
edges and then a third leaf. Holding the packet count exponent 9
fixed at those same three addresses sends the balance line to
9/16,9/17,1/2. The last coincidence aligns two exact boundary
events but does not imply equivalence of the underlying problems.

Reusable rule: when a common scalar (here C²) compares several
objects, retain the endpoint mark and the edge-birth threshold.
In the full-Selberg-class argument the arithmetic analytic lift is
the preprint's correction, not a consequence of the graph.
