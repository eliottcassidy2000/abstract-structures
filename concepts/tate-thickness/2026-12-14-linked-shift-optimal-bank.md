# One linked shift per missing residue is both necessary and sufficient

Extend the [partially linked Tate pair](https://github.com/eliottcassidy2000/math/commit/b6ae4ce59f286143a6513a325df22b890c6f3626). All charts are at level ell^n, and all their cyclotomic comparisons are linked at depth r≥1 to the unshifted chart. Put s=r for odd ell and s=max(3,r+1) for ell=2. Fix h≥1 with s+h≤n. Then to read thickness uniformly modulo ell^(s+h), the exact minimum fixed bank is ell^h charts **including** the unshifted chart. In every optimal bank the nonzero shift residues mod ell^h occur exactly once. This holds for arbitrary units in the upper bound; pure uniformizer parameters already give the lower bound.

Proof in R=Z/ell^n: write Q=(m,U), E=(1,0) and Q'=A_0 Q. At offset d write A_d=A_0+δ_d for the square multipliers. The link requires δ_d∈ell^sR. Comparing Q'+dE with A_d(Q+dE) leaves

    d α = δ_d(m+d),   δ_d U=0,   α=1−A_0.

For the upper bound use all nonzero offsets modulo ell^h. There is a unit offset, so α∈ell^s. If v_ell(m)≥h this alone gives the desired precision. Otherwise choose d≡−m mod ell^h, so v_ell(d)=t=v_ell(m)<h. Then the congruence implies α∈ell^(s+h−t), including when m+d vanishes in R. Hence mα vanishes modulo ell^(s+h).

For necessity let a nonzero residue m mod ell^h be omitted by the negatives of the shifts and set U=0. Put t=v_ell(m)<h and choose α=ell^(s+h−t−1). For any positive d in the bank, if v_ell(d)≠t then v_ell(m+d)=min(t,v_ell(d)), giving v_ell(dα)≥s+v_ell(m+d); if v_ell(d)=t then by the omission v_ell(m+d)<h, giving the same inequality. Thus each equation admits δ_d∈ell^sR. A_0=1−α and all A_d=1−α+δ_d are squares and admit square roots linked at r, by the principal-square computation in the cited paper. The resulting genuine comparisons pair Q with Q'=(m(1−α),0). Their thickness difference has valuation exactly s+h−1, so the required read fails. Choose positive representatives for both thicknesses.

This measures preselected offsets and common low-depth links, not independent shifts, which obey the separate Paley law. The overlap remembers only one common scale; it converts the set of shifts into an exact residue cover.

[Exact adaptive startup](https://github.com/eliottcassidy2000/math/commit/5f5fe8dc40e828c1b09668f1a933d74e25706720): at coefficient 3 and at 2 the original square orbit supplies respectively one and up to three initial unit digits. Jump straight to linked cancellation. At odd coefficients at least 5 one anchoring chart is necessary in the worst case. The complete additional-chart formulas include the valuation and finite-depth ceiling. This complements the fixed bank, not linked versus unlinked identification.
