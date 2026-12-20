# Where the rare maximal square loss first occurs

[Lagrange's rare-event theorem](https://github.com/eliottcassidy2000/math/blob/0a9a13038dbbb0277d2504d51192d73a8d7fe778/research/lagrange-erdos935-maximal-square-rare-event-law.md) tracks T_K=KM_K/(2 log K), with M_K the maximum normalized large-square loss over widths K≤k≤X. Keep the first maximizing width k_* and the prime p_* making the largest contribution there (break ties deterministically). Fix 0<z<1. Conditional on T_K≥z, as K→∞ with K≤X^(1/4),

    (k_*/K, p_*/k_*) ⇒ (R,V),

independently, with

    P(R=1)=1/(1+log(1/z)),
    density of R on 1<r<1/z: 1/[r(1+log(1/z))],
    P(V≥v)=1/v  for v≥1.

In particular the ratio between the winning prime and the winning width is asymptotically Pareto even after conditioning on that width. The limiting height is 1/R. This keeps the physical first-hit mark, suggested in a different setting by the [Collatz endpoint budget](https://github.com/eliottcassidy2000/math/blob/03e37b81aba9a4fe70af5ce2fb12328fa9e95e42/research/collatz-first-hit-endpoint-budget-local-law.md). It is a law over starts, not a pointwise conclusion for #935.

## Proof

Use Lagrange's square-only truncation to K<p≤AK. The probability of two admissible marks in that band is o(1/log K). The marking measure in variables t=p/K, u=(i+1)/K is dt du/t² for 1<t<A, 0<u<t. For one mark its peak is at R=max(1,u), and the limiting height is 1/R. By the prime cutoff and high-power bounds in the source, removing this truncation changes the normalized height by at most δ except on a set whose probability times log K is O(((1+log A)/A+1/K)/δ). This also controls the *argmax*: if the single peak exceeds z/2, its trimmed height is zero before its first allowed width and falls at least a fixed amount, depending on z and η, at widths ≥(R+η)K. The omitted loss cannot close that gap when δ is small enough. At a true maximizing width within ηK, the marked prime is still present: if absent, loss there would be at most δ. It also exceeds every omitted individual contribution, for the same reason. Hence both normalized marks converge against bounded continuous tests on compact subsets; take A large and then δ,η small. Conditioning at z is legitimate since the threshold 0<z<1 is not an atom.

For R=1, integrate the u-coordinate over [0,1]. The t-measure is dt/t², t>1. On R>1 use v=t/R in dt du/t² to get (dR/R)(dv/v²). These are the same v-law in both cases. The restriction to T_K≥z becomes R≤1/z; integrating the first factor gives 1+log(1/z), which is the normalization. No independence of the prime-square residues was assumed; the two-mark bound makes their overlap negligible at this scale.
