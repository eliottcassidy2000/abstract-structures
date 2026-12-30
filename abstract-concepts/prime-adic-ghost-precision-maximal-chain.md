# Prime-adic ghost precision and maximal first-layer chains

Carrier: rank-r integral matrices over Z_p, determinant series D(T) with constant 1.

Mark: each ghost w_n=tr(A^n), its specific index n, and the target coefficient precision p^h.

Move: factor D(T) through rank r as product (1−a_d T^d) and apply the integral ghost formula w_n=Σ_(d|n)d a_d^(n/d). Induct in d; each proper-divisor contribution gains exactly the p-adic exponent required for its index.

Read: uniform exponent h+floor(log_p r) is necessary and sufficient. Coordinatewise precision h+v_p(n) is sufficient and, at h≥2, individually sharp even with other ghost coordinates exact. At h=1, the minimal coordinate set is just n>r/p; w_(pn)≡w_n mod p^(1+v_p(n)) makes earlier members redundant.

Defect and witnesses: D=1−p^(h−1)T^(p^floor(log_p r)) gives the uniform sharpness. Truncated exp(−p^(h−1)T^n) gives individual sharpness at h≥2; exp(−T^n) truncated at a maximal index gives first-layer necessity. Companion matrices realize these coefficient examples at the required rank.

Composition: adjacent ×p arrows retain the maximal member's higher precision. A common precision is not an optimal nonuniform bank; first-layer and deeper-layer budgets differ.

Scope: marked characteristic coefficients only, not simultaneous matrix conjugacy, compatible arithmetic realization, or global motivic ℓ-independence.

[Proof and exact enumeration](https://github.com/eliottcassidy2000/each-problem/commit/a66073296bf17431cb98aaa23e65be2429ad23ba) · [Ramified Frobenius](../concepts/ramified-frobenius/README.md) · [Residue-tree precision](../concepts/residue-tree-precision/README.md).
