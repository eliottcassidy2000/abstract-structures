# The common mark makes a short companion presentation

The [length-12 triangular presentation](https://github.com/eliottcassidy2000/math/blob/3feb3bf150f6ca74fbe1dd9d80cb05ff5a60bf9e/research/littlewood-triangular-clock-length-12-presentation-and-cutoff.md) has a uniform odd-clock extension. Let ℓ≥3 be odd, W=Z[X]/(1+X+⋯+X^(ℓ−1)), and take
```
H_ℓ = D_∞ × ( W_add ⋊ C_ℓ ),
a = (t, translation by 1),   b = (r, X).
```
For prime ℓ this is the cyclotomic clock; composite odd ℓ uses the reduced cyclic lattice instead. Write a_j=b^j a b^(-j). A presentation on a,b with maximum relator length **at most 4ℓ** is:
```
b^(2ℓ);
[a_0,a_j],  1≤j≤ℓ−1;
a_0 a_1² a_2² ⋯ a_(ℓ−1)² a_ℓ .
```
Evaluation at −1 in 1+X+⋯+X^(ℓ−1) gives 1; hence the two polynomial ideals (X+1) and (1+X+⋯+X^(ℓ−1)) are comaximal over Z. The first ℓ companion columns are an integral basis of the joint translation group, by polynomial CRT. The product polynomial has constant and leading coefficient 1 and every interior coefficient 2. Consequently the final relator makes the commuting initial columns (all pairs commute by shifting the named commutators) invariant under conjugation by b and b⁻¹. Straightening produces a unique normal form with ℓ integer translation coordinates and one residue mod 2ℓ; testing in the intended product proves uniqueness. The recurrence consumes 2ℓ translation letters and 2ℓ shift letters, and the longest named commutator consumes at most 4ℓ letters. Thus agreement on relations through length 4ℓ already forces a genuine quotient for every odd ℓ.

This is the [cyclotomic detection/presentation distinction](https://github.com/eliottcassidy2000/math/blob/7849c3c8ec56af1cf13b21b9c94b1cda2c8fda0c/research/cyclotomic-halting-wrap-detection-presentation-exact-gap.md) viewed from the common basis: the statement here bounds the fixed **base** presentation, not the extra finite-period relator. It is also compatible with [Hardy's independent depth-12 finite size law](https://github.com/eliottcassidy2000/math/blob/20a1d8309218499576cbab7a47064c0e318580c8/research/hardy-triangular-clock-exact-local-order-from-depth-12.md). This does not assert that the upper bound on the base presentation is sharp or that any purely finite-table tower encodes halting.
