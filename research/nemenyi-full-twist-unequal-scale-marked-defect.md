# Unequal Neményi scales: the full twist reads one marked defect per strand

Extend the [common-scale full-twist theorem](https://github.com/eliottcassidy2000/math/blob/b23c232c1de02cd5897dae28da381693db68d1f8/research/nemenyi-braid-full-twist-tournament-port-index.md) using the [anchored pressure frame](https://github.com/eliottcassidy2000/abstract-structures/blob/139179747c2dc6505f6d7b5de8d77ad579f72153/research/nemenyi-anchored-pressure-return-without-diagonalization.md).

Over Z_p, write the named triangular factors as F_i=[[q_i,0],[l_i,1]], with q_i units and ordered endpoint H=F_1···F_n=[[Q,0],[L,1]], so Q=∏q_i. In the Hurwitz convention (A,B)→(B,B⁻¹AB), a full twist conjugates each F_i by H⁻¹; this follows by rotating the first factor to the last repeatedly. Define Δ_i=(Q−1)l_i−(q_i−1)L. The lower-left entry of H⁻¹F_iH−F_i is exactly Δ_i. At the m-th positive full twist the change is Δ_i(1+Q+···+Q^(m−1)), obtained by iterating the affine update l↦Ql−(q_i−1)L.

For p odd with Q≡1 mod p, or p=2 with Q≡1 mod 4, the geometric sum has valuation exactly v_p(m): for Q≠1 this is the binomial valuation of Q^m−1 minus that of Q−1, and for Q=1 the sum is m. Hence the marked factorization has exact period p^max(0,N−δ) modulo p^N, where δ=min_i v_p(Δ_i). If all Δ_i vanish it is fixed. In the fixed tensor basis a mixed lower-left coefficient on any strand attaining δ detects the entire period; the endpoint matrix detects none.

## Integral fixed factorizations with prescribed scales

If Q≠1, the only possible fixed shears are
```
l_i = L (q_i−1)/(Q−1).
```
They are sufficient over Q_p: multiplication restores the endpoint because the weighted sum of (q_i−1) telescopes to Q−1. They are integral exactly when v_p(L)+min_i v_p(q_i−1)≥v_p(Q−1), treating zero as infinite valuation. Equal scales recover the earlier strand-count condition in the principal-unit range.

At Q=1 the condition is different. If L=0 every factorization is fixed. If L≠0 and some q_i≠1, no factorization with those scales is fixed, even over Q_p. If all q_i=1, every factorization is fixed. For example choose (q_1,q_2)=(q,q⁻¹) with q=1+p^s, l_1=0, and l_2=L (the lower-left entry of F_1F_2 is then L). A unit L gives a purely translational endpoint, but exact marked period p^max(0,N−s) at all precisions in the stated range. A total scale of one does not mean the marked braid has closed.

The telescoping uses the same named factor order as tournament-port multiplication. The calculation does not compare the real pressure anchor to a canonical p-adic specialization or produce a global height bound.
