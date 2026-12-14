# Mark the image coset before applying a translation

Extend the [signed Collatz inverse-limit rigidity](https://github.com/eliottcassidy2000/math/blob/ef09239b73904d2ebec76154f007b2042117ef58/research/signed_collatz_odd_symmetry_and_inverse_limit_rigidity_20261214.md). This is a rigidity result for full labeled affine maps, not parity-guarded integer Collatz.

Let p be an odd prime, a≥1, and c a p-adic unit. On the p-adic integers write H(x)=x/2, F(x)=(p^a x+c)/2. Let o=ord_p(2) and w=v_p(2^o−1). If a≥w, then every continuous self-map C fixing zero and commuting with both H and F is the identity. The only anchored continuous conjugacy replacing c by −c is negation. No bijectivity or congruence-preservation hypothesis on C is required.

**Proof.** Set t=o·p^(a−w). The lifting-the-exponent formula gives v_p(2^t−1)=a (equivalently, each raising to an odd-p power raises the valuation by one). Set F_t=H^(−t) F H^t. It has the same slope as F, and its translation differs by q=c(2^t−1)/2. Both maps have exactly the same image Y=c/2+p^a Z_p because q belongs to p^a Z_p. As C commutes with F and F_t, for y=F(x) one has

    C(y+q)=C(F_t(x))=F_t(C(x))=C(y)+q.

This is a legitimate translation rule on all of Y; no extrapolation across an unmarked coset is needed. Since q has valuation exactly a, its integer multiples are dense in p^a Z_p, and C fixes F(0). By continuity C fixes Y, and injectivity of F gives C=id everywhere. Composition with negation proves the conjugacy assertion.

The same argument holds on Z_p × Z/b, with b odd and coprime to p, whenever c(2^t−1) is also a unit modulo b. This additional hypothesis ensures q generates the b-factor as well, so its cyclic multiples are dense in the prescribed full image by CRT. For a<w, or if the b condition fails, this particular translation is confined to a smaller orbit; no general conclusion for those cases is asserted. The overlap lesson is to retain the image on which an ordered comparison is valid. This is an inverse-limit rigidity test, not a Frobenius lift or a global height bound.
