# An affine pullback gives every weak Ferrers jump term

This is for the synthetic Ferrers transport model, not prime gaps. Use the [exact positive-part remainder](https://github.com/eliottcassidy2000/math/blob/3fe3525cfa7b377a67e633103be3e1ed82ea0be0/research/euler-ferrers-quantile-next-order-jump-layer.md) and the [second weak order calculation](https://github.com/eliottcassidy2000/math/blob/3dcb2bb9e2b7596e03dda0b53fd458e733cbd4f7/research/weil-ferrers-quantile-phase-averaged-jump-measures.md). Write σ=3⁻ⁿ, δ=(3/8)ⁿ, A(v)=1+2σv, q=Q/8, and U=8²ⁿR. On tests compactly supported inside (1/3,1), the rescaled integral is U(v)=4∫[q(v+3δw)−w/(2A(v))]₊dw. All integrations in the auxiliary variable can be on a fixed bounded interval after confinement.

**Exact formula.** Change w=A(v)z, so q is sampled at u=v+3δzA(v). This is an affine map for each z. With B=1+6σδz, its inverse sends u to x=(u−3δz)/B and A(x)=A(u)/B. Thus
```
∫ φ(v)U(v)dv = 4∬ [q(u)−z/2]₊ · A(u) B⁻² · φ((u−3δz)/B) du dz.
```
The transformation acts on the test and does not require resolving any individual jumps. It retains both small parameters exactly.

**All weak orders.** For each fixed K and φ in C_c^(K+1), the formula implies
```
U = Σ_(k=0)^K δ^k (3/4)^k/[8(k+2)!] · A^(k+1) D^k(Q^(k+2))
    + O_φ,K(δ^(K+1)).
```
The error is in testing and uniform for σ small. Indeed the affine test kernel A(u)B⁻²φ(x) has kth derivative at δ=0 equal to (−3z)^k D_u^k(A^(k+1)φ)(u). To check this, pair the kernel with a smooth g and differentiate its equivalent integral ∫A(v)φ(v)g(v+3δzA(v))dv, then integrate by parts k times. Kernel and derivative are ordinary smooth functions and are uniformly bounded through order K+1 on a fixed compact set, so the formula applies against [q(u)−z/2]₊ without any assumptions on derivatives of Q. Finally ∫ z^k[q−z/2]₊dz=2^(k+1)q^(k+2)/((k+1)(k+2)). The k=0,1,2 terms specialize to the known baseline, cubic and quartic terms.

At third order one must keep **4σδ v D(Q³)/64** from the exact cubic prefactor A²: σδ decays more slowly than δ³. After subtracting the exact weighted orders 0–2, δ⁻³ times the residual tends to **(9/20480)D³(Q⁵)**. The coefficients are derivatives of an atomic Stieltjes measure for every k≥1, not extra diffuse terms from accumulating finer jumps.

Nearby structural idea: a marked pushforward keeps the phase and Jacobian together; averaging Q first discards exactly the information that reappears as the jump derivatives. This is a smooth-test statement, not a uniform pointwise expansion or a Gilbreath certificate.
