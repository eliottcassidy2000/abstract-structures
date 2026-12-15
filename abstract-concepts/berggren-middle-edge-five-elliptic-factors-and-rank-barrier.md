# The middle Berggren edge splits into five elliptic factors

The [inherited-edge theorem](https://github.com/eliottcassidy2000/math/blob/9cd0f5084af46affaa1d796b07484c428a1a9676/research/berggren-oriented-tree-edges-genus-five-finiteness.md) puts all same-twist middle edges on the genus-five curve
\[
C:\quad a^2=3Q(t),\qquad b^2=3G_-(t),
\]
where \(Q(t)=3t^4-16t^3+30t^2-32t+27\) and \(G_-(t)=3t^4-8t^3+6t^2+8t+3\). Only twist −3 can occur. [The leg-swap calculation](https://github.com/eliottcassidy2000/math/blob/74fca45ead0f1103538262c068924ae8951c5f99/research/berggren-inherited-edge-leg-swap-elliptic-quotient_20261215.md) splits off three elliptic factors and a genus-two factor. On the **middle** edge, the remaining genus-two factor itself splits over the rationals. All five elliptic factors have positive rank, so the full genus-five Jacobian has rank at least five. This rules out the classical strict rank-less-than-genus Chabauty argument, not the possibility of a rational census by other methods. The outside-edge genus-two factor is not asserted to split.

## 1. The reflection exchanges the two marked reads

One checks \(G_-(t)=Q(2-t)\). Put \(s=t-1\) and \(w=ab/3\). The two independent sign changes of \(a,b\) give the two genus-one quotients for \(a,b\) separately and the product quotient
\[
w^2=P(s^2),\qquad P(u)=9u^4-16u^3+8u^2-64u+144.
\]
Indeed the two factors are \(3s^4+12\pm(4s^3+8s)\). The two genus-one quotients have the same Jacobian \(E_{-3}\), since \(t\mapsto2-t\) interchanges them; it has rank one by the [independent exact descent](https://github.com/eliottcassidy2000/math/blob/a377b2d454360da168bc397b128f21812c4750fc/research/berggren-minus-three-orientation-rank-one-and-tree-sparsity.md). The inherited squarefreeness and disjoint branch loci make the product a genus-three hyperelliptic curve.

## 2. Split the genus-three product quotient completely

The map \(u=s^2\) gives one elliptic quotient \(E_0:w^2=P(u)\). Using \(Y=sw\) gives instead the genus-two quotient \(H:Y^2=uP(u)\). Now
\[
P(4/u)=16 P(u)/u^4.
\]
Thus \(u\mapsto4/u,\ Y\mapsto8Y/u^3\) is a rational involution of \(H\). Put \(v=u+4/u,\ Z_\pm=Y(u\pm2)/u^2\). These maps give two elliptic quotients:
\[
Z_\pm^2=(v\pm4)(9v^2-16v-64).
\]
For clarity, each \(Z_\pm\) has a degree-two map from H; its pulled-back differential is \((u\mp2)du/Y\). On the product curve the two corresponding pullbacks are proportional to \((s^2-2)ds/w\) and \((s^2+2)ds/w\), while the E0 form is \(2s\,ds/w\). These are independent. The two single-read elliptic differentials on C are in the two remaining sign characters; the product forms live in the character that changes sign under either of the two flips. They fill all five dimensions of differentials. In characteristic zero, the map from Jac(C) to the product of the five elliptic Jacobians therefore has finite kernel and is surjective: it is an isogeny over Q.

## 3. Exact rank obstruction

On the cubic quotients, take \(x=9(v\pm4)/4,\ y=9Z_\pm/8\). The resulting models are \(E_+:y^2=x(x^2-22x+81)\) and \(E_-:y^2=x(x^2+14x+9)\). At the good primes 7 and 13 the exact counts on \(E_0,E_+,E_-\) are respectively \((12,12,8)\) and \((20,16,12)\), by counting square values with multiplicity and adding the infinity points (two on the quartic, one on each cubic). The quartic and derivative are coprime mod both primes; for the cubics the discriminant is a unit at both. Prime-to-characteristic torsion injection therefore bounds the entire rational torsion group of each curve by four. Each has strictly more than four known points:
- \(E_0\): \((u,w)=(0,\pm12),(1,\pm9),(2,\pm8)\).
- \(E_+\): its point at infinity, \((0,0),(4,\pm6),(81/4,\pm243/8)\).
- \(E_-\): its point at infinity, \((0,0),(-1,\pm2),(4,\pm18)\).

The \(E_+\) fraction is the image of the actual root-edge slope \(t=2\); \(E_0\) is viewed as an elliptic curve by choosing any displayed rational point as origin. These elementary checks establish positive rank on every new factor. The lower bound \(2+1+1+1=5\) already rules out classical Chabauty's sufficient rank condition. The individual quotient points cannot be chosen independently: lifting still requires the same t and the two separate square roots on that t. In particular an elliptic point on a quotient by itself is not a new edge. This makes a common-coordinate descent, covering collection or a nonabelian method a different next step; it does not prove uniqueness of the known edge.

## Three archive comparisons

- [Mixed-sign Pell height bands](https://github.com/eliottcassidy2000/math/blob/14c9cef513d7747be0fbcaeb5f38dda4a35c5d6b/05-knowledge/results/hardy_mixed_sign_reconstruction_pell_height_bands_20261212.md): the two exact Pell signs can be reconstructed at a common height from specified matrix data. The edge decomposition replaces one genus-five object by lower-degree readings but still requires a common parent ordinate before those readings lift.
- [Lonely Runner safe-measure compactness](https://github.com/eliottcassidy2000/math/blob/14c9cef513d7747be0fbcaeb5f38dda4a35c5d6b/07-reflections/the-compactness-route-equicontinuity-of-safe-macmini-S19.md): a compactness argument depends on what it observes and need not carry the sharper quantity. Here finite support from Faltings gives no effective height, and rank counts identify a concrete method that cannot supply one directly.
- [Native Hamilton-path rook recurrence](https://github.com/eliottcassidy2000/math/blob/14c9cef513d7747be0fbcaeb5f38dda4a35c5d6b/05-knowledge/results/charged_recurrence_memory_20261028/ROOKS.md): the raw rook polynomial retains closed-cycle placements that cannot lift to an actual Hamilton word. Here the elliptic factors are valid quotient data, but matching their coordinates is the additional lifting condition.
