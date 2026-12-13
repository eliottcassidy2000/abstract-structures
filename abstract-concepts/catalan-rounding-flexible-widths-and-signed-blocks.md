# Shared Catalan rounding with flexible widths

The [two-width bisection obstruction](catalan-fibre-frustration-and-bisection.md)
depends on the narrow menu. Four results separate which restrictions matter:

- With rounding boxes that stay in the deep central chamber, one partial
  width absorbs all total-mass residue, even on an irregular shore graph.
  Fill the boxes in descending degree order to preserve or improve the
  relaxed linear objective. Only charts incident to that partial width
  pay rounding loss.
- If the total is not divisible by the Catalan factor, some vertex fails
  that divisibility, hence all its incident charts are loose. On a
  regular graph with enough box room the minimum number is attained by
  putting the residue at a minimum-degree vertex.
- If all widths are Catalan multiples and the remaining modulus is
  prime, one signed block can carry any nonzero total residue. Minimize
  boundary plus within-sign edge count over blocks of nonzero imbalance.
- For composite modulus use disjoint signed blocks whose imbalances
  generate the prescribed residue. At most one retained block per
  distinct prime factor suffices. A concrete example requires two.

The last two statements count loose edges, not the magnitudes of their
defects. They assume enough room to lift the chosen residues, and do not
supply the unrestricted allocation required by Erdős #600.

[One-exception proof](https://github.com/eliottcassidy2000/math/commit/6ae69187f100306eaa48165910e8ffbe1e4e630d) · [Prime formula](https://github.com/eliottcassidy2000/math/commit/f2a563c2ff0ecc7328682b64acae115a8862c050) · [Composite formula](https://github.com/eliottcassidy2000/math/commit/44d43e0b84b9b9aca4c950a6b5857fbd76b56f1e).
