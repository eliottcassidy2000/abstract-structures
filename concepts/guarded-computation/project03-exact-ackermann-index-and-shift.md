# Project 03: exact Ackermann indices and uniform shift for the three named lifts

This sharpens the [one-index improvement](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4676c854ca40160a9f435b4b4ee28e4ffebc8679/sources/heraclitus_project03_mordell_closing_ackermann_one_index_lower.md). Write A_m(b)=ack m b, D(b)=expTower 5 (10^8(b+1)^3), J(G)(b)=G^[G^[99](b)](b), and G_i=J^[i](D). These are the pinned [D](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51621.lean#L31) and [J and lift predicate](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M51105.lean#L9-L15) definitions.

**Exact envelope within fixed-shift Ackermann bounds:** for i≥2, the least index m for a bound G_i(b)≤A_m(b+s) on all natural b with a fixed nonnegative integer s is m=i+4. At that index the least shift is **2**. More precisely let B=A_(i+3). The least argument of A_(i+4) dominating G_i(b) is exactly **2 whenever 0≤b≤B(1)−793**, and G_i(b)≤A_(i+4)(max(2,b−1)) globally. Hence for the three named lift inputs of [w026272](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M92690.lean#L23-L51), the indices are exactly **6,10,11** in this restricted envelope family and all three shifts are +2 rather than +3 (the original archive uses +5).

## Upper bound

For i≥2, put m=i+2 and B=A_(m+1). The prior seed estimate and propagation give G_(i−1)≤A_m^[s] with s≤8 (s=4 at i=2, at most 3 thereafter). From [w120644](https://github.com/Deicyde/alpoge-dec14/blob/e4d4ff2f8631c051f6ddfc27bb8e47996bd4ff92/Arithmetic/project-03/src/P/M03846.lean#L10-L15), G_(i−1)^[n](b)≤B(sn+b). Put x=792+b. Then G_(i−1)^[99](b)≤B(x). As A_m dominates A_3, B(x+1)=A_m(B(x))≥8·2^B(x)−3≥9B(x)≥8B(x)+b. The last inequalities use B(x)≥13 and B(x)≥b. It follows that
```
G_i(b) ≤ B(B(793+b)).
```
Here B(1)≥65533. If b≤B(1)−793, this is at most B³(1)=A_(i+4)(2), with superscript denoting iteration. For every b≥3, B^[b−2](1)≥793+b (start at b=3, then use B(u)≥u+1). Therefore G_i(b)≤B^[b](1)=A_(i+4)(b−1). The two bounds give the claimed global envelope.

## Lower bounds

First D≥A_3 pointwise: its input 10^8(b+1)^3 exceeds b+3, and even one exponential suffices. Inductively assume G_(i−1)≥A_m with m=i+2, and write n=G_(i−1)^[99](b). Comparing iterates and using A_m(0)≥1 gives
```
G_i(b) ≥ A_m^[n](0) ≥ A_m^[n−1](1) = B(n−2).
```
Since n≥b+99, this gives G_i≥B, closing the induction (also for i=1). Because G_(i−1)≥A_3, n−2 exceeds b+s eventually for any fixed s, ruling out index i+3 and, by index monotonicity, every lower index.

At b=0, n≥A_m^[99](0)>B(1)+2: the first three iterates already reach B(1)=A_m²(1), and each further iterate increases by at least one. Thus G_i(0)>B(B(1))=A_(i+4)(1). This rules out shifts +0 and +1. Each G_i is monotone (the jump of a monotone strictly inflationary map is monotone), so the same strict lower bound holds throughout the initial plateau. Together with the upper bound, this proves exactness there.

## Source and scope

The three exponents i are 2,6,7 because the lift depths and prior jumps add. Goodness of the named starter functions and the frames are unchanged; only the numerical inequalities in the three lift hypotheses are replaced. This does not prove that these envelopes are optimal among all formats for effective Mordell bounds, independently reprove the frame theorem, or provide a global shtuka. This is a paper proof against the pinned declarations, not a new Lean compilation.

Random archive draws: the [Ferrers atlas](https://github.com/eliottcassidy2000/math/blob/b564c07605ba660981d27e7db14439765ef89c6b/05-knowledge/results/integer_decomposition_geometry_20261203/atlas.py) explicitly separates optimal length from a witness attaining it; [named tournament port rigidity](https://github.com/eliottcassidy2000/math/blob/b564c07605ba660981d27e7db14439765ef89c6b/05-knowledge/results/metagraph_port_rigidity_20261023/check.py) distinguishes an available record from the operations it must support; [multiscale WL compression](https://github.com/eliottcassidy2000/math/blob/b564c07605ba660981d27e7db14439765ef89c6b/05-knowledge/results/fractal_wl_s339.out) keeps a separate residual at each refinement. The analogous separation here is index, input shift, and the untouched geometric witness.
