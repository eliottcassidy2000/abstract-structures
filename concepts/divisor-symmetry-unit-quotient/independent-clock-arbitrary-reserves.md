# Merge residue alphabets using supported addition

**Mechanism.** A sharp Schur matching leaves at most two nonzero orbit classes. In an independent CRT product, include zero and regard the residual coordinates as alphabets of size at most three. A cross `(x,0)+(0,y)=(x,y)` removes a triple; use two disjoint crosses on a 3×3 grid. Keep zero and the one or two spare states, and repeat. Fixed coordinates use `b+b=2b`, which remains in the same orbit.

**What survives.** Global optimality without local antipodality or any other relation between reserves. In a 3×3 merge the two omitted off-diagonal states are ordinary marked states, not presumed negatives. The mechanism applies to already constructed sharp witnesses, not just ones with an especially symmetric choice of spare states. [Proof and mod-73 hostile example](https://github.com/eliottcassidy2000/math/blob/1dd4cd6aa4f5acdc72b680793e2938d87e01d3aa/research/schur_independent_clock_product_arbitrary_reserves_20261214.md).

**Failure boundary.** Independent local periods make orbit tuples actual CRT addresses. With a shared period factor, a tuple may hide several relative phases; this compression does not prove those phases can be filled. Negation-equivariant output is a stronger separate requirement.
