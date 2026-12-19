# A high-wheel Poisson-binomial law need not survive forgetting the low wheel

Use [Euler's toy fence](https://github.com/eliottcassidy2000/math/blob/3b0cb05e5f2b2a7bd725345dc4d99744a495d34c/research/euler-wheel-first-order-tie-248.md): keep mark 0, and track holes 2 and 8 in the mark-safe CRT measure. A hole survives if no prime ≤B divides its translated value. The [conditional high-wheel Poisson-binomial law](https://github.com/eliottcassidy2000/math/blob/9160022dba546bdd846ed59cb0ddb16c4dd32030/research/cauchy-gilbreath-high-wheel-poisson-binomial.md) is not an unconditional Poisson-binomial law. In this example it fails for **every B≥3**, not just before the eventual high-wheel regime.

Let s be the individual survival probability and J the joint survival probability. Prime 2 cannot hit either hole. At 3, both survive or both fail together, each with probability 1/2 among the two mark-safe phases. At p≥5 the holes are distinct and both avoid the mark; the p-factor of s is 1−1/(p−1), and the p-factor of J is 1−2/(p−1). Thus
```
J/s² = 2 ∏_{5≤p≤B} (1 − 1/(p−2)²) ≥ 2 ∏_{n≥3} (1−1/n²) = 4/3.
```
The last product telescopes and only adds factors between zero and one. In particular the named hole indicators are positively correlated by at least s²/3 indefinitely. The count generating polynomial is 1+2s(z−1)+J(z−1)². Its discriminant is 4(s²−J)<0. Any sum of independent Bernoulli indicators would have a generating polynomial with all roots real. Also, no Poisson-binomial law can match its first two factorial moments: at mean 2s such a law on [0,2] has second factorial moment at most 2s².

This shows why the low-wheel state is not just a technical conditioning in the conditional real-rootedness result. The error of treating the names as independent can go to zero in absolute size as survival gets rare, yet their *relative* joint probability never forgets the low prime. The result is about CRT phases, not actual prime occurrences or Gilbreath.
