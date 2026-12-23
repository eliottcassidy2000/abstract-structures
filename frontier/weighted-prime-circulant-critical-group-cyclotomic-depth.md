# Cyclotomic depth gives every prime-primary factor of a weighted circulant

On the p vertices Z/p with p prime give each step s=1,...,p-1 an integer multiplicity w_s>0 (zeros are also allowed if some step remains). Put f(X)=sum_s w_s(1-X^s), let z be a primitive pth root and pi=z-1, and put e=p-1. Then the directed critical group is the additive group of

    Z[z] / (f(z)/(z-1)).

Consequently if t=v_pi(f(z))-1=he+r with 0<=r<e, its p-primary subgroup is

    (Z/p^(h+1))^r x (Z/p^h)^(e-r),

with trivial factors omitted. In particular every nonnegative t occurs with strictly positive weights, and the p-primary exponents always differ by at most one.

## Proof and realization

Write R=Z[X]/(X^p-1), identifying vertex divisors with R. The degree-zero group I=(X-1)R has basis of rank e. Evaluation at z identifies I with pi Z[z]: surjectivity follows from multiplying arbitrary polynomials by X-1. An element of the kernel of evaluation on R is a multiple of Phi_p; its augmentation is zero only if the multiple is zero in R, since X Phi_p=Phi_p. Under this identification the Laplacian image goes to f(z)Z[z]. Dividing the resulting quotient by pi gives the assertion. The completed cyclotomic integer ring O at p is a DVR with uniformizer pi and pO=pi^e O, by the Eisenstein polynomial Phi_p(1+Y). In O/(pi^t), the successive p-power layers have F_p dimensions e until h full layers have appeared and then r, giving exactly the specified elementary divisors.

For a prescribed t take (X-1)^(t+1), reduce modulo X^p-1, and add C(p-Phi_p(X)). A sufficiently large positive multiple C of a sufficiently high power of p makes every nonconstant coefficient strictly negative and makes the added cyclotomic term have valuation e(1+v_p(C))>t+1. Both terms have zero augmentation, so the result is a graph Laplacian with precisely the desired depth. For p=5, weights (30,10,45,10) arise from t=5 and C=25. Its reduced Laplacian determinant is 45,940,625, with valuation 5. Its 5-primary group is Z/25 x (Z/5)^3. Multiplying all its weights by 5 shifts every completed factor up by one exponent.

For comparison, with weights zero or one the reduced polynomial f/(X-1) mod p has degree at most p-2 and is nonzero, so t<=p-2. The elementary p-torsion of the unweighted case is a degree cap, not a cap imposed by cyclic symmetry.

## Archive joins

- [Petersen parity and solid lattices](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/fermat-cubic-parity-petersen-metagraph-cut-cycle.md): a mod-p shadow can identify preserved subspaces but not the higher integral carry. The weighted Laplacian realizes every carry.
- [Rule 90 abelian stencil lift](https://github.com/eliottcassidy2000/math/blob/4c24352ecc106d27e9f1027d1e816f364c701397/research/rule90_arbitrary_stencil_frobenius_lifts_abelian_group_rings_20261214.md): both encode a shift-invariant operator by multiplication in a group ring. The graph result concerns one cokernel, not the nonlinear Frobenius lifting equation or the prime-gap array.
- [Moore endpoint gluing](https://github.com/eliottcassidy2000/math/blob/3dbc861da7c8d5d3c8e7c012d53e2885ac42c03e/research/moore-dynkin-endpoint-affine-relations-63-64.md): both strip off the constant direction before asking about integral invariants. Here the augmentation-zero lattice and the factor pi determine the exact integral normalization, not just the rational nonconstant spectrum.
