# All weak Ferrers jump orders with the exact slope

[Weil’s second-order formula](https://github.com/eliottcassidy2000/math/blob/3dcb2bb9e2b7596e03dda0b53fd458e733cbd4f7/research/weil-ferrers-quantile-phase-averaged-jump-measures.md) freezes the slope in the shift correction, with error O(σδ). To go beyond that error, normalize the integration coordinate **before** moving the test function. The moving phase is then an affine map and its pushforward handles every mixed slope term.

Use the same σ=3^(-n), δ=(3/8)^n, s=σv, L(v)=1+2σv, Q and H_n. For every C^(N+1) phase test φ compactly supported in (1/3,1), all large n satisfy

    ∫ φ H_n = sum_(k=0)^N δ^k c_k ∫ (-1)^k (φ L^(k+1))^(k) Q^(k+2)
               + O_(N,φ)(δ^(N+1)),
    c_k = 3^k/[2·4^(k+1)·(k+2)!].

Equivalently the coefficients are L^(k+1) times the distributional derivatives D^k(Q^(k+2)), with no derivatives of L outside that product. The constants for k=0,1,2,3 are 1/16, 1/64, 3/1024, 9/20480. Each coefficient is exact in σ; in particular the first shift uses L², not 1. That restores the mixed σδ term, which is larger than δ³. For k≥1, D^k(Q^(k+2)) is the (k−1)-st derivative of an atomic measure.

Proof. In the common bounded integration range, set w=L(v)z in the scaled remainder. Then

    H_n(v)=4 L(v) ∫_0^∞ g_z(v+3δz L(v)) dz,
    g_z(u)=[Q(u)/8−z/2]_+.

On the support needed here z has a common finite cutoff. For fixed z, regard δ as a free parameter t near zero. Move the affine phase map v↦v+3tzL(v) onto the smooth test. Its inverse is u↦(u−3tz)/(1+6σtz); its Jacobian and all the needed derivatives are bounded uniformly for small t and σ. The kth derivative at zero of this pushforward, with original density φL, is (-3z)^k(φ L^(k+1))^(k). This follows by testing the pushforward on a smooth function and differentiating v+3tzL(v) k times, then integrating by parts. It continues to apply in the pairing with bounded g_z because the pushed test itself has a uniform Taylor remainder in L¹. Integrate that Taylor formula in z and use

    4·3^k/k! ∫_0^(Q/4) z^k (Q/8−z/2) dz = c_k Q^(k+2).

This gives the expansion without separating jump neighborhoods or assuming smoothness of Q. The [uniform one-cut formula](https://github.com/eliottcassidy2000/abstract-structures/blob/b413826be175ccb66f756385ff5abeea9e78f92f/abstract-concepts/gilbreath-ferrers-uniform-one-jump-quantile.md) is a pointwise companion. Neither addresses the actual prime-2 boundary. Full phase averages with a discontinuous indicator at the endpoints are not covered by the smooth-test theorem.
