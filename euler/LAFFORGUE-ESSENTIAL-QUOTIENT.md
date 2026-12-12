# Three different objects, one essential quotient

[Lafforgue's introduction, printed pp. 4–7](https://www.laurentlafforgue.org/math/fulltext.pdf#page=5) is especially relevant to the absolute-shtuka program. The untruncated shtuka object gives the Hecke correspondence action, the truncated object gives fixed-point counts, and a suitable open or intersection-cohomology model gives the trace formalism. The normalized correspondences on the truncations do not simply preserve multiplication. The proof identifies the same essential cohomology across the objects: the boundary/lower-rank pieces are negligible for the stated extraction, so the three readings refer to the same essential constituent. A candidate over Spec(Z) needs a defined transport, a compatible negligible class, and an actual weight or positivity statement on the surviving object. It cannot simply choose the best reading independently on each model.

[Rossman–Servedio–Tan §§4,8–10](https://arxiv.org/pdf/1504.03398) have a different but precise matching requirement: the same random projection must simplify the approximator, preserve the target and complete back to the original uniform distribution. At the other end, a distributional lower-bound witness must survive discarding gauge data. Here is the exact finite statement on the [tournament projection](PH-TOURNAMENT-PROJECTION.md).

Let D(x) be a signed witness against a family of Boolean tests. Lift it as the signed density D(x) times the independent uniform distribution of the reference, root-star signs and unused coordinates. For every function A on physical boards,
```
<lift(D), A> = E_padding <D, A(lift(.,padding))>.
```
So a bound on every fixed-padding restriction automatically survives the lift; witnesses do not need to be redesigned for the ambient quadratic comparison board. The identity is change of variables under the bijective gauge coordinates. It applies in particular to orthogonality against all degree-≤d polynomials, since each fixed-padding arc is a constant or a signed logical variable. The reverse implication also holds for averages against all physical polynomials of degree ≤6d: each logical invariant is a product of at most six physical arc signs, so pull back a degree-d witness test. This gives a precise comparison of logical versus physical test degree; it does not give a hierarchy separation for unrestricted verifiers.

## Synthesis

The common question is not whether all descriptions agree. It is whether a single marked quotient is functorial for the operations used to compose proofs, and still carries a witness against the target. In the tournament construction the quotient is a product-fiber map and every formula above is finite. In Lafforgue it is an essential cohomological constituent, with the different comparison theorems doing real work. Calling the two quotients analogous does not transfer purity or nonrelativization.
