# Full-phase Ferrers average: the first nonanalytic wrap correction

The [interior weak series](https://github.com/eliottcassidy2000/abstract-structures/blob/45a0bc98c8c37bff475f320bdde7a5aab6ead09d/abstract-concepts/gilbreath-ferrers-all-orders-weak-jump-expansion.md) cannot be paired directly with the full phase indicator. The affine substitution nevertheless gives an exact bulk/endpoint split. After subtracting an explicit analytic part, the first remaining term has sharp order δ^(1+β), β=log_3(8), and a nonconstant logarithmic coefficient.

Use σ=3^(-n), δ=(3/8)^n, L(v)=1+2σv, H_n(v)=8^(2n)R(σv). Let l=1/3, r=1, Q*=8Q(v/3) across the wrap, c_l=7/72, c_r=7/9, J(x)=∫_0^x Q. Put G_z(x)=[x/8−z/2]_+, A_z=1+6σδz and d_b=3δzL(b). All z integrals below can be taken on [0,1]. Define

    P = 4 ∫ A_z^(-2) [
          ∫_l^r L(u) G_z(Q(u)) du
          + sum_(b=r,l) sign(b) G_z(c_b) (L(b)d_b + σ d_b²)
        ] dz,

where the sign is + at r and − at l. This is analytic in (σ,δ) near (0,0); the Q and z domains do not move. Its constant-slope order-δ endpoint term is δ(c_r³−c_l³)/64 as in the earlier full phase result. The first term it does not capture is

    ∫_l^r H_n(v) dv − P
      = (1/2) ∫_(c_l/4)^(c_r/4) J(3δz) dz
        + O(σ δ^(1+β) + δ^(1+2β)).

Proof: after w=L(v)z, change variable u=A_z v+3δz. Then L(v)dv=A_z^(-2)L(u)du, and the interval is [l+d_l,r+d_r]. The exact endpoint identity is Q*(b+x)=c_b+Q(x) for small positive x at both endpoints, by the first ternary digit rule and the wrap. Subtract G_z(c_b). Except in z-strips of width O(δ^β) around c_b/4, the difference is exactly 1[z<c_b/4] Q(x)/8. In each strip the difference from that linear formula is O(δ^β), on an x interval of length O(δ), so the integrated error is O(δ^(1+2β)). In the linear term replacing A_z^(-2)L(b+x) by 1 and d_b by 3δz costs O(σδ^(1+β)) using Q(x)=O(x^β). Both ends now use the very same digit tail: subtracting their z integrals leaves only (c_l/4,c_r/4).

Sharpness and oscillation: J(x) is bounded above and below by positive constants times x^(1+β). Moreover J(x)/x^(1+β) is nonconstant and log_3-periodic by the [earlier exact fractional calculation](https://github.com/eliottcassidy2000/math/blob/313d6e256298d3889486fafde0dc340010b461a0/research/gilbreath-ferrers-quantile-threshold-fractal-correction.md). The endpoint integral averages it against z^(1+β) on a fixed positive interval. Each Fourier multiplier is proportional to (B^(2+β+iω)−A^(2+β+iω))/(2+β+iω), with B=c_r/4>A=c_l/4 and ω=2πk/log(3); none vanish because the two powers have unequal moduli. Consequently this average remains nonconstant, and the sequence δ=(3/8)^n samples its phase densely because log_3(8) is irrational. This is a full-phase result for the synthetic Ferrers model only.
