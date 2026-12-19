# Primitive linear-form gluing with a free last coefficient

**Read before use:** This is a gluing tool for finitely many primitive integral linear forms, not a sheaf, Frobenius, or number-field-unit theorem.

- **Carrier:** a free integer lattice L with a finite set of primitive forms ℓ_i.
- **Local read:** choose d≥2 vectors over each F_p so each named form sees at least one nonzero value.
- **Move:** use CRT to fix the small-prime data for d−1 vectors; pick the first generically so no evaluation is literally zero; the only still-dangerous primes divide those finitely many first-vector evaluations. In each large residue field the last vector avoids fewer proper hyperplanes than the field has elements. Finish by CRT.
- **What survives:** one degree-(d−1) polynomial vector with every named form primitive; only primes no larger than the test count require local choices.
- **What is lost:** the construction freely changes sizes and the last direction. It does not control height, realize a prescribed last slice, or replace a primitive polynomial by a unit after a fixed specialization.
- **Failure flag:** if the forms are not primitive, any common coefficient divisor is a permanent obstruction. At d=1 the spare-coordinate step is absent; in the graphic case this scalar regime is exactly trees.

## Where to draw it next

1. **Bond tests / incidence components.** Use the balanced charge lattice and named connected cuts. The max local rank is exactly the degree plus one, including trees. [Exact construction](https://github.com/eliottcassidy2000/math/blob/678dbdbaeefa8d63db427d135729f46bbf31b9be/research/riemann-graphic-charge-local-global-primitive-polynomial-crt.md).
2. **Named tournament seams.** Apply only if the exposed seam conditions can actually be written as finitely many primitive *linear* forms on one identified global lattice. Uniform counts, unnamed reductions, and nonlinear cone constraints do not provide this input.
3. **Absolute-shtuka comparisons.** Treat this as a benchmark for a *free and height-unconstrained* last coordinate, not geometric descent. If an arithmetic construction fails, check whether the needed comparison asks for compatible prescribed coefficients rather than merely avoiding vanishing simultaneously.
4. **Polyhedral / real conditions.** A single integer translation of a polynomial parameter can make finitely many nonzero reads stay nonzero over a real ray. This does not force signs uniformly across algebraic conjugates.
