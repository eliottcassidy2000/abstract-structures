# A bounded three-phase mark survives all folds if projection waits

A rank-two parity seam is enough to make the signed difference of any depth nonzero. Use phases 0,u,v. The first XOR layer is u,u+v,v, and each following layer rotates those same three nonzero vectors. All choices of integer subtraction signs have this same shadow. Keep the vector in a lexicographically ordered group if all depths matter: the original coordinate is recovered exactly, and the shadow certifies each comparison that could vanish. If a scalar integer coordinate is required, choose a depth budget first: a place-value separation of 2^(R−1)+1 is enough and period 3 is optimal for R≥3. Replacing the folded pair by one scalar mark at unbounded depth fails even on the arithmetic-progression input by subtractive Euclid.

Binary projections have codewords 000,011,101,110; balance the three functionals to obtain the sharp fixed budget ceil(3(2e+h+1)/2) for e errors and h erasures. This is a statement about the comparison register, not about arithmetic reconstruction or prime occurrence.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/c1d81c89475921ea6b900be9a93ad4a1066e1aa4/research/gauss-gilbreath-three-phase-universal-lift.md) · [Three Rule 90 ledgers](rule90-three-integral-ledgers.md) · [Odd-route provenance](gilbreath-odd-route-basis-lucas-provenance.md)
