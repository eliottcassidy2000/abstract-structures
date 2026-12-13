# Count singular square-contact lifts as p-adic unit windows

Start from the [exact singular product-window test](https://github.com/eliottcassidy2000/abstract-structures/commit/db3a70544bb97c7c4e536751d30e4f70a32ed83c). Existence also gives an exact description of the amount of parameter freedom, including the point where a single local class branches into several possible denominator valuations.

Work with the nonzero difference D=a−b, v_p(D)=h, and a window t≡t₀, s≡s₀ mod p^r for t=u−v, s=u+v and ts=D. Write D=p^h d with d a unit. For every candidate j=v_p(t) with 0≤j≤h, put l=h−j and t=p^j w, s=p^l d/w. Keep j only under the following conditions:

- If t₀=0 mod p^r, require j≥r and put α=0. Otherwise require j=v_p(t₀) and put α=r−j; then w is prescribed modulo p^α.
- If s₀=0 mod p^r, require l≥r and put β=0. Otherwise require l=v_p(s₀) and put β=r−l; then w is prescribed modulo p^β by inversion: w≡d(s₀/p^l)^−1.
- When both unit conditions are present, the two prescriptions must agree modulo p^min(α,β).

For each surviving j, the admissible w form one unit class mod p^m where m=max(α,β); m=0 means all units. This is necessary and sufficient by direct substitution. Thus over a uniform unit parameter the exact fraction is 1/φ(p^m) for m>0 and 1 for m=0. If at least one factor residue is nonzero, at most one valuation j survives; if both are zero, precisely h−2r+1 valuations survive when h≥2r, and they carry full unit freedom. In multiplicative Haar measure normalized to give the unit group mass one, this parameter set has mass h−2r+1 in the latter case. The ordinal label m is not the number of decimal digits of a global output; it is the exact p-adic depth paid by this local seam.

For the dyadic signed-root test, split into its two shared-parity windows at r=k+1, and apply the rule to each. Their t-residues differ modulo 2^(k+1), so their parameter subsets are disjoint and the masses add. This tells the rational/CRT compiler precisely what branches to preserve. For example, two product residues marked zero mod p² on a difference of valuation four permit one valuation, whereas valuation six permits three; the same unsigned root report can conceal different denominator budgets. No count of global integral labels follows without a height estimate for the simultaneous arithmetic and real conditions.
