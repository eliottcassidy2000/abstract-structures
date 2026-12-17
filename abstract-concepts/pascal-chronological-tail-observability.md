# Chronological Pascal tail observability

At each horizon t, the family of all binary controls reports exactly the lane weights modulo the next dyadic P_t. Across every horizon 0 through H, the lane parities have rank min(N,H+P_H) on a width N. At the last horizon a parity-invisible discrepancy is divisible by (1+x)^P_H. Descending in time, any new single coefficient dropped at the right boundary would be visible in a lane, so an entirely invisible discrepancy has degree below N−H. This gives the kernel (1+x)^P_H times polynomials below degree N−H−P_H. Two translated packets prove the same sharp cutoff even for full integer lane weights.

The boundary supplies additional information when the before-and-after reads are both kept. It plays the role of a named seam; merging only one time slice throws away those boundary coefficients. This is a controlled binary-tail theorem, not a forward guarantee for genuine prime gaps.

[Proof and exact checks](https://github.com/eliottcassidy2000/math/blob/527c42a823fc3331795ca6d35b21cc300811d3ce/research/ramanujan-gilbreath-all-history-sharp-chronological-horizon.md).
