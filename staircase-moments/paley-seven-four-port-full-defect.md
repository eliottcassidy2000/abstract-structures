# Four ports added to Paley seven: the full defect is at least 16

The [four-port lattice bound](https://github.com/eliottcassidy2000/math/blob/6b72df114ad8335aee59de1c3f8c5321a7016392/05-knowledge/results/hadamard_doubly_regular_four_port_defect_lattice_20261212.md) gives minimum old-pair defect 5 for an induced Paley seven core. Here is a finite exact calculation for the full regular order-eleven embedding problem: the minimum E is **16**, attained by 3528 labeled contact/completion pairs with the core fixed. Attaining the old-pair minimum is possible simultaneously, but it is not necessary for attaining the full minimum.

Write S for the Paley seven sign matrix, S_ij=1 for j−i in {1,2,4} mod 7, and write the candidate ambient sign matrix as [[S,C],[−Cᵀ,D]]. Every old row of C is one of the six balanced four-bit sign vectors. Enumerate all 6^7 choices for these rows. Enumerate independently the 64 four-vertex skew sign matrices D, indexed by their four row sums. A candidate is independently regular exactly when D1=Cᵀ1; therefore match those row sums. This generates every labeled regular extension and no other matrix. For each candidate compute
```
Q_old = 4I−CCᵀ,
Q_cross = SC+CD−J_(7,4),
Q_new = D²−CᵀC+11I−J_4.
16E = Σ_(i<j) Q_old[i,j]^2 + Σ_(i,j) Q_cross[i,j]^2 + Σ_(i<j) Q_new[i,j]^2.
```
These are integer formulas from the [ambient triangle-pair residual](subdoubling-defect-budget.md), so they certify the finite optimization without rounding or a tolerance. Exact histogram (defect: count):
```
16:3528 18:19152 20:25704 22:32256 24:25200 26:27216
28:37296 30:29232 32:60480 34:16128 36:13608 38:8064
40:26208 42:1008 48:13104 56:3528 64:1008
```
A minimal C, using +/− characters in successive rows, is (++−−,++−−,+−+−,+−+−,−−++,−++−,−+−+). Take D with the first three vertices forming a directed triangle 0→1→2→0 and all beating vertex 3. Its old-pair defect is 6. The same exhaustive loop restricted to old-pair defect 5 still gives minimum 16. Thus the full optimization can use a non-minimal local Gram state and compensate on the new contacts. This is a labeled finite census, not a general four-port full-defect bound.
