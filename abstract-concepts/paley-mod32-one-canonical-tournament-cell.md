# The affine Paley mod-32 conjecture is one canonical extension-cell parity

Let q ≡ 3 (mod 4) be an odd prime power. Label four distinct anchors a_i, with i → j meaning that a_j−a_i is a nonzero square. Let c_i be the Frobenius trace of the monic cubic on the three other anchors and z the trace of the smooth monic quartic on all four. These are finite-field point counts, not ranks over Q.

## A label-free choice

Choose a set M of anchors from the induced tournament, as follows.

| Outdegree multiset | M |
| --- | --- |
| 0,1,2,3 | The two vertices of even outdegree |
| 1,1,1,3 | The three cycle vertices, omitting the source |
| 0,2,2,2 | The sink alone |
| 1,1,2,2 | The winner h of the arc between the two degree-two vertices, and the unique degree-one vertex h beats |

Set s_i=+1 on M and −1 off M, S=∏s_i. Let N be the number of exterior vertices x for which χ(x−a_i)=s_i for every i. Equivalently M is exactly the set of anchors pointing to x. For every frame, with no unproved hypothesis,

    z = S(q+1) − Σ_i s_i c_i − 16S N.

Consequently the affine mod-32 table in [the original note](https://github.com/eliottcassidy2000/abstract-structures/blob/d022f77d0a2f0ae0c900e2be333c7b109b58a859/abstract-concepts/paley-quartic-mod32-affine-face-predictor.md) is **equivalent** to the following assertion:

* For a transitive frame, N is even.
* For any of the other three frames, N is odd exactly when q ≡ 3 (mod 8).

The parity assertion is still open here. This reduction removes all 32 masks and four offset rows from the *statement* of the finite-field problem.

## Proof of the exact identity

Sum ∏_i (1+s_i χ(x−a_i)) over the whole field. An exterior vertex contributes 16 iff its pattern is selected. An anchor contributes 8 iff it has the prescribed signs toward all other anchors. None does: that would mean its three incoming arcs from other anchors agree with M with itself omitted. For a transitive frame, in descending rank the predecessor sets are initial segments, whereas the selected degrees 2 and 0 are not consecutive. In the source-plus-cycle frame every cycle vertex has the unselected source as predecessor, and the source has no predecessors. For sink-plus-cycle, a cycle vertex is not beaten by the sink and the sink is beaten by all three cycle vertices. For the strong frame, write H→H' for the degree-two pair and L for the low vertex beaten by H. The arcs are H→H', H→L, H'→both low vertices, and the other low vertex R→H, with L→R. None has predecessor set {H,L} minus itself.

The single character sums vanish, pair sums equal −1, cubic sums are −c_i, and the quartic sum is −z−1 (two points at infinity). Thus 16N=q−Σ_{i<j}s_i s_j−SΣ_i s_i c_i−S(z+1). Since S[q−Σ_{i<j}s_i s_j]−1=S(q+1) for M of sizes 1,2,3, this gives the identity.

## Comparison with the empirical affine table

Put m_i=1 on M and 0 outside. The original 1-or-3 coefficient is 1+2m_i. This differs from −s_i by 4m_i. To reduce the difference mod 32 one needs only c_i mod 8. Each cubic has all its 2-torsion rational. By the [halving criterion](https://arxiv.org/abs/1702.02255), it has a rational point of order four precisely when some root has square differences from both other roots, equivalently the face has a sink. A transitive triple has a sink and a directed triangle does not. Therefore

    c_i ≡ q+1 − 4·1[face i is a directed triangle] (mod 8).

This uses the fact that a finite 2-primary group of 2-rank two has order divisible by eight iff it contains an element of order four. In the published mask order (12,02,03,13,23), with 0→1 fixed, the m-mask runs through `673523ac96c469e6a52a3c6eba3598ca`. For any of the 32 masks and q=3,7,11,15 as representatives modulo 16, let d be the corresponding published intercept digit. Substitution gives

    S(q+1) − (q+1+4d) −4Σ_{i∈M}c_i ≡ 16·1[nontransitive and q ≡ 3 (mod 8)] (mod 32).

The small table check can be reproduced without counting curves: enumerate the 32 choices of arcs with 0→1 fixed, choose M from the outdegrees and strong-frame rule, count cyclic triples by inspection, and in the displayed congruence substitute q+1−4·1[cyclic] for c_i. Thus the empirical affine claim holds on exactly those frames where the asserted parity holds. A useful next proof target is a pairing of the vertices of this *one* extension class, with one exceptional vertex when required, or another independently justified parity certificate. Converting the formula to a cell count is not itself such a certificate.

## Three archive connections

* [Heawood and seven-charge face laws](https://github.com/eliottcassidy2000/math/blob/f54ef60357109b548b48f173e6f9ffd66f2abb14/01-canon/theorems/THM-850-chi7-face-charge-cyclotomic-law.md): use an operation-defined face index rather than a raw bit string; here the outdegrees and distinguished high arc replace an ordered mask.
* [Seven-sector Fourier permanent](https://github.com/eliottcassidy2000/math/blob/36db4c794c9fef43ba1713cb2c2fdb1858555c17/01-canon/theorems/THM-699-support6-kernel-is-a-root-of-unity-permanent.md): alternating support selection eliminates unwanted terms exactly. Here direct indicator expansion similarly isolates one extension cell; checking the boundary at the anchors avoids an extra correction.
* [Sylvester square-class and decorated-prime tournament laws](https://github.com/eliottcassidy2000/math/blob/6ce7838d11e510708b1ab9ed0de418fc4e281c49/05-knowledge/results/quasirandom_arithmetic_structure_20261029/PROOFS.md): color frequencies and feasibility are distinct from parity. The result here locates the missing parity in a named cell whose leading density by itself does not determine it.
