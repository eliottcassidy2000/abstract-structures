# A marked ramification rail couples only at its first step

The [first strict coupling](first-essential-gaussian-parity-coupling.md) extends to a full shape distribution on one marked ramification rail. For a four-orbit prime conductor p, set h=(p−1)/4 and take
```
R_s = h p^s + h + 1,    s≥1 .
```
These are the ordinary quadratic-character jumps after the larger character-1 jumps. The parity-coupled rail strictly wins at s=1, but the pure real rail wins at every s≥2. A growing Gaussian angle by itself does not give a coupled optimum; the ratio of the two scales matters.

**Ledger of exponents.** Put A_s=h(1+p+⋯+p^(s−1)). From the [repunit jump formula](ramified-jump-clock.md),
```
E_1=A_s+s+1,   E_2=A_s+1,   E_3=A_s.
```
For each valuation cutoff r≤s, count multiples p^r times positive residues jh mod p−1 through R_s−1. The term at the first rail before the ordinary quadratic jump has a one-unit surplus for character 1 at every depth r=0,…,s, since the upper endpoint is hp^s. Increasing that endpoint by h adds exactly one integer in the class 2h mod p−1, a p-unit, and changes no other count. For character 3, at depth r the count at endpoint hp^s is (p^(s−r)−1)/4; summing over r gives A_s. This proves the formula.

Write g=p^A_s·π^(s+1) for a Gaussian prime π above p; the quadratic scale is P=p^(A_s+1). By the [closed minimum](four-orbit-closed-gaussian-minimum.md) write the absolute coordinates of g as U≥V>0. Then the coupled price is [max(P,U−V)+max(P,U+V)]/2. For s≥2, |g|/P=p^((s−1)/2)≥√p>4. Even half the Gaussian L1 norm and the pure Gaussian price are therefore above 2P. **Thus large s are actually on the pure real rail**, not on the claimed density rail.

This agrees with the first strict-coupling theorem. The statement concerns normalized folded imbalance and leaves other moment subsequences open.
