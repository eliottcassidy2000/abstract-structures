# A width normalization changes the inverse problem

**Observer:** exact shift-mean rank R(h)=E min(1,D/h) in one common measurable cell calculus. Rescaling by h gives a concave clipped first moment. Those are different targets for uniform estimation.

**Obstruction:** at a supplied mean μ, unrestricted tiny widths leave exact worst-case expected uniform error (1−μ)/2 for R, even with finite randomized probes and absolutely continuous laws. Mass and first moment can be moved below the queried widths without preserving the raw rank there.

**Repair:** above α, the best adaptive error is of order log(1/α)/m² after paying the initial log-scale mesh. A bound on P(0<D≤h) by a fixed positive power of h allows uniform recovery all the way down to width zero. Absence of an atom at zero alone does not. [Proof and original source comparison](https://github.com/eliottcassidy2000/absolute-shtuka/blob/40fe975a2753de925da45b4ee945c78ee11ff4b7/sources/project11-unscaled-rank-fixed-mean-randomized-barrier-log-adaptive.md).

The marked cells are still lost; this is a statement about an ideal numerical read and not a global Frobenius transport.
