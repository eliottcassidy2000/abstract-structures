# One bit of the balanced collar fiber is invisible to the whole unsigned future

In [the balanced two-gap construction](https://github.com/eliottcassidy2000/abstract-structures/blob/36abca0bcf531b30700657a0ffa827a1eb2511f9/abstract-concepts/gilbreath-balanced-unsigned-collar-sharp-exponential-fiber.md) there are 2^r possible raw rows. If the task is to reconstruct the **whole unsigned triangle starting at depth one**, not the two ordered hidden gaps, the exact number of outputs is instead 2^(r−1). Thus the sharp extra Boolean budget is r−1, also against adaptive queries.

The two center gaps are x,y with x+y=2H, where H is the last known gap on the left and, by reflection, the first known gap on the right. In the first absolute-difference row the only entries that can depend on x are the three at the seam:
```
|x−H|, |y−x|, |H−y| = u, 2u, u,    u=|x−H|.
```
All later unsigned values follow from that row. The first row itself reads u directly, so its fibers are **exactly** the pairs x↔2H−x. (The geometric construction has no x=H.) These two raw rows are reversals but, more strongly, their first difference rows agree at every named position. The quotient does not need to identify left and right coordinates.

Undo just the inner r−1 folds of the known outgoing value M. Inverse choices along those folds recover the intermediate u, and hence every unsigned value downstream. Only the outer inverse choice, deciding which side of H the original x lies on, is dispensable. Conversely, with 2^(r−1) distinct first rows, a binary decision tree needs that many leaves, even with feedback. In particular for eight half-gaps (r=3), the eight raw completions reduce to four unsigned futures, and two appropriately placed comparison bits recover the whole unsigned trace. This remains a wheel-model result. It is not a lower bound for predicting a single first-hit time; such a time can coincide across distinct first rows.

## In the dyadic Gray fiber, raw residue precision does not save the bit

In [the dyadic construction](https://github.com/eliottcassidy2000/math/blob/3b1f1fbaf789f2912d6ae606606dfdeefb1bcf6e/research/gilbreath-balanced-collar-maximal-gray-fibers.md), let H=2^r with r≥2. Raw x ranges over the odd integers 1,…,2H−1, and the observable centered distance u ranges over the odds 1,…,H−1. Reading x modulo H leaves pairs x,x+H; none are the equivalent swapped pair, because x+(x+H)=2H would force x=H/2, which is even. Hence even for the unsigned future, the least power-of-two modulus on **raw x** is 2H. By contrast the least power-of-two modulus on **centered u** is H. The one-bit saving is realized by a folded observation, not by taking one fewer raw digit. After common wheel scaling by M the corresponding moduli are multiplied by 2^v₂(M); the odd part is invertible. This addresses reconstruction on the full fiber, not separation of one specified pair (which the aligned mod-4 observation can already do before scaling).
