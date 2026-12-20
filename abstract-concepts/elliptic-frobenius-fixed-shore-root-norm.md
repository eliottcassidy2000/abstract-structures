# One root's incidence to the Frobenius-fixed shore reads the base trace

[Hadamard's split-field collision](https://github.com/eliottcassidy2000/math/blob/e21094b2eabb6449fbe0e4cd377e5cfce8845911/research/hadamard-elliptic-cubic-extension-marked-descent-collision.md) shows that a root-marked Paley board over F_(p³) can forget the base trace if base Frobenius is discarded. There is a direct marked repair that uses no color switching, no extension trace and no base triangle count.

Let f be monic irreducible cubic over F_p, E:y²=f(x), and choose any root α in F_(p³). Mark the Frobenius-fixed vertices F_p inside the full unswitched quadratic-character board. For every fixed vertex x,

    χ_(p³)(x−α) = χ_p(Norm_(p³/p)(x−α)) = χ_p(f(x)).

The first equality is the character identity from the norm exponent (p³−1)/(p−1), and the second is the product over the three conjugate roots. Thus when p≡3 mod4 take the ordinary Paley tournament on F_(p³) with arrows u→v iff χ_(p³)(v−u)=1. If d is the number of fixed vertices beaten by α, then

    a_p = p−2d.

Every root in the orbit has the same read, and no fixed vertex is a root. For p≡1 mod4 the same count uses Paley adjacency, or oriented cross-arcs between distinct copies of the root orbit and fixed shore. For nonmonic leading coefficient c, the formula reads a_p=χ_p(c)(p−2d). This does not require p>3.

For the two p=7 curves in Hadamard's collision, f=x³+2 and f=x³+4, the fixed-shore degrees are 4 and 1, giving traces −1 and +5; the bare split-extension boards cannot distinguish them. For the exceptional p=3 example [where the extension triangle trace vanishes](https://github.com/eliottcassidy2000/abstract-structures/blob/aa3a6aee56b0bc48cb7ffb814ee255de5cad4764/abstract-concepts/elliptic-triangle-trace-root-free-cubic-extension.md), the unswitched marked shore still reads −3 in the monic model. This is a concrete registered local comparison, not a global descent construction or a rational-rank proof.
