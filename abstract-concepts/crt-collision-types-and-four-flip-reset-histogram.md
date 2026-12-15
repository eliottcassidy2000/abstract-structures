# CRT collision types determine the full four-flip reset histogram

**Carrier:** moments (S,Q) modulo an odd wheel D≥11, with actual distinct phase positions retained. A zero phase can be adjoined or removed without changing moments. Counting minimal flips is not counting composite labels in the resulting word.

**Composition.** Per primary factor retain whether the moment has a distinct, exactly-two-equal, all-equal-only or no triple. Two different factors with exactly-two-equal triples suffice to separate all three global positions by choosing different repeated pairs. [Closed CRT census](https://github.com/eliottcassidy2000/math/blob/431e017701921aaf359b64a57b884f3460828817/research/weil_gilbreath_wheel_four_flip_closed_crt_census.md) gives the resulting F₄(D), the number of endpoints needing four, including every 3-power. A factor count stripped of collision type cannot be multiplied as a distinctness probability.

**Full histogram.** Let R(D) count quadratic residues, including zero, so
`R(D)=∏_(p^a || D)[1+½Σ_(0≤2t<a) φ(p^(a−2t))]`.
Write ε=1 if D is squarefree, else 0. The cumulative count through two flips is `D(R(D)−ε)+ε`. Indeed 2Q−S² must have a nonzero square root for a pair of distinct phases, and the discriminant runs bijectively over residues for each S. All nonzero singletons are included as a pair with phase zero. A squarefree wheel has no nonzero square root of zero, so the zero endpoint needs to be added separately; on a nonsquarefree wheel a nonzero nilpotent already supplies its two-phase realization. Thus the exact bins are
```
F₀=1, F₁=D−1,
F₂=D(R−ε)+ε−D,
F₃=D²−F₄−D(R−ε)−ε.
```
The [four-sign theorem](https://github.com/eliottcassidy2000/each-problem/blob/798182b4386329ce31d676a7c78a1dc8d8a11ec3/gilbreath/odd-wheel-one-period-four-sign-reset.md) leaves no higher bins. The squarefree branch is a useful guard against accidentally treating identical physical phases as two flips.
