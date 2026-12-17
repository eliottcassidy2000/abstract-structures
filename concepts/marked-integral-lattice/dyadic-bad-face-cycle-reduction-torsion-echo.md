# A nonlifting defect cycle can leave a lower-precision torsion echo

The [invariant exterior-face good-frame Smith calculation](https://github.com/eliottcassidy2000/math/blob/f6ec31662f37dbdb2f76acd1b9241ec38d28d787/research/dyadic-invariant-face-good-homology-and-mod-four-cycle-birth.md) and [Hardy's named defect sum](https://github.com/eliottcassidy2000/math/blob/af13f7d01d76af92d39c28d0ca0a0688b8508136/research/hardy-tournament-exterior-face-dyadic-connecting-cutoff.md) say the bad quotient coordinate never lifts, even when it survives the boundary. That does not mean a homology representative has zero reduction. Here is the actual reduction law in degree four.

## General Smith rule for a single bad word

Let k be even in the regular 2-group invariant exterior complex. Use I for signed integral invariant chains, M_a for invariant chains modulo 2^a, and B for the bad quotient. Use a 2-primary Smith basis for the good incoming-to-degree-(k−1) differential d_k. Write its nonzero pivots as 2^r (absorbing odd units), with target bases in degree k−1 and source bases in degree k. For a fixed nonzero bad word b, let y be the parity vector of its boundary in that Smith target basis. The mod-2 coordinates of y suffice since the boundary of the last-digit representative is 2^(a−1)y.

Assume the coordinates on zero-pivot rows vanish. Let e be the largest pivot valuation with y=1 there, setting e=0 if all pivot coordinates vanish. For a≥e+1 choose a specific cycle x_a by adding to the top-digit bad representative the negative of 2^(a−1−r) times the source generator at every active pivot r. The boundary cancels exactly modulo 2^a.

- The class x_a has exact order 2^(e+1). It is killed by that power on chains. For e>0, multiplying by 2^e gives a nonzero top digit in at least one good pivot-source coordinate; it is not a boundary. Indeed B_(k+1)=0, so all incoming boundaries are good, and the integral good d_(k+1) has zero coordinate in every nonzero pivot-source direction by d_k d_(k+1)=0. When e=0 the bad quotient itself detects order two.
- The chosen x_a is killed by **e+1 successive reductions**, provided these levels exist (regard precision zero as the zero group). For e>0 exactly e reductions leave a nonzero good top digit in the maximum-valuation pivot source. The first reduction already kills the bad quotient; the surviving homology class is carried by the correction, not by a nonzero lifted bad bit.

These statements concern the specific Smith-corrected representative, since adding an integral good cycle can deliberately make a persistent component. They also show why knowing only surviving bad-orbit counts at each level cannot recover transition maps.

## Quaternion and dihedral degree four

For Q8 the good H4 and H3 are both Z/2. Thus good H4 modulo every 2^a has a persistent integral-cycle direction g and one top-digit source direction t_a from the valuation-one pivot in d4. The dimension jump in the bad tetrahedron sum says its coordinate at that pivot is odd. Hence e=1. For a≥2 the class x_a has order four and 2x_a=t_a, whereas g stays of order two and lifts integrally. The actual groups and reductions are
```
H4(M_1) = C2·g ⊕ C2·t_1
H4(M_a) = C2·g ⊕ C4·x_a    (a>=2)
x_2 -> t_1;  x_a -> 2 x_(a−1) (a>=3);  g -> g;  t_1 -> 0 at level zero.
```
The good H4 injects into H4(M_a) because B5=0. In the good Smith source, t_a itself reduces to zero one level down. This gives exact reductions after choosing compatible integral good generator g and the displayed Smith corrections. The inverse limit in degree four is just the persistent C2, even though each higher finite group contains a C4.

For D8 the sole bad tetrahedron is already unobstructed mod 2. Its Smith correction has e=0 (d4 has only unit nonzero pivots), hence order two and immediately vanishing reduction. Good H3=0, so degree four is H4(I)/2^a H4(I) plus the single transient C2. In particular the persistent part is C2²⊕C4, not contributed by the bad orbit. All uses of the boundary here concern the **full augmented invariant simplex**, not a selected Latin sheet or an isothermal stress realization.
