# Forest-wired polarization: exact precision losses from the marked cuts

This complements [complete bipartite chunk transport](https://github.com/eliottcassidy2000/math/blob/b018c57fe9d14b2ee18018de404ca1b42c4ee8d7/research/moonshine-general-open-leg-smith-via-chunk-transport.md). Fix the named multiplicities α_i and the marked leg sizes ℓ_j of equal sum. Restrict which name can occur at which leg to a bipartite forest F. This is the sparse wiring model of a tensor read, not a restriction on the Moonshine VOA itself.

On deleting any edge e=(i,j), with i on the name side, let S_e be the component of the cut tree containing i. Put
```
D_e= Σ_{name i' in S_e} α_i' − Σ_{leg j' in S_e} ℓ_j'.
```
There is a legal allocation iff the margins balance separately on each tree component and every D_e≥0. When legal, it is unique, m_e=D_e. Necessity follows by summing the margin equations on S_e, since e is the only edge leaving it. Conversely deleting leaves successively gives these very numbers and the separate balance makes the last residual zero.

Thus the exact loss in prime p is
```
sum_{k≥1} [ Σ_j floor(ℓ_j/p^k) − Σ_e floor(D_e/p^k) ].
```
In particular the all-prime multiplier is a unit iff each leg has at most one positive cut value incident to it: the multinomial is then 1, and if it has at least two positive terms it is an integer greater than 1. At a *single prime*, the loss is zero iff the incident positive cuts add without carries at every leg. This is also the wiring correction to the complete-bank formula: subtract its known loss and obtain at each scale min(Σ_i floor(α_i/p^k),Σ_j floor(ℓ_j/p^k))−Σ_e floor(D_e/p^k). All these corrections are nonnegative.

**Tiny strict example.** Take counts (1,2,1) and leg sizes (2,2) with edges name1–leg1, name2–leg1, name2–leg2, name3–leg2. Each leg must take 1+1, so the multiplier is 4. In the complete bank put both copies of name2 in one leg and the two singleton names in the other, giving multiplier 2. Thus one extra binary digit is lost solely through the wiring.

The forest formula gives an arithmetic version of the named-interface principle: the unsigned graph size or the margins do not determine precision; the cut carrying each forced chunk does.
