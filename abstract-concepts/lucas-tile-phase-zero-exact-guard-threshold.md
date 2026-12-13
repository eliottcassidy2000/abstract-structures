# Exact phase-zero and spare-mark threshold for full Lucas tilings

Use the [shell-optimal rejection atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/db37aab2c0fbbe9c150c9459822495b9d5886664/abstract-concepts/exchangeable-apex-rejection-hamming-shells.md), [all-bias pair calculation](https://github.com/eliottcassidy2000/math/commit/da331c43663e9752c2191ab153e75a8642da6ae5), and [fair-bias/large-tile phase-zero locking](https://github.com/eliottcassidy2000/math/commit/f4428295308c49e1c6c3f9f88dde8f9b4c0178b8). New: an exact necessary and sufficient condition for phase zero at **every** tile length, bias and spare-mark ratio.

There are $m$ tiles of length $a\ge2$; the return bit is the XOR of the tile ANDs. Weight includes $h$ unused exchangeable sites, with common independent bias $p\in(0,1)$, $q=1-p$, and $g=h/m$. Pairing inside each weight layer gives optimal fair rejection. Its rejection mass is the coefficient $\ell^1$ norm of
$$((q+p v)^a-2(pv)^a)^m(q+pv)^h.$$
The sup on the circle is a lower bound and $\sqrt{am+h+1}$ times that sup an upper bound, by coefficient Parseval and Cauchy–Schwarz. This makes the maximum an exact exponential rate at a fixed spare ratio, not an exact finite rejection probability.

**Criterion.** Put $s=2p^a$ and $D=s(1+aq/p)-1$. If $s=1$, phase zero never maximizes; otherwise phase zero is the unique maximizer iff
$$g\ge \max\!\left(0,\frac{aD}{(1-s)^2}\right).$$
In the locking regime the per-tile exponential base is $|1-2p^a|$. In particular with no spares the exact boundary equation is $2p^{a-1}(p+a(1-p))=1$, whose left side strictly increases on $(0,1)$ (its derivative is $2a(a-1)p^{a-2}(1-p)$). For $a=2,p=1/2$ the exact number is four spare marks per tile, agreeing with the [pair spectral result](https://github.com/eliottcassidy2000/math/blob/1cfa8070f339300abf13c02218d209369963d17d/research/gilbreath-lucas-shell-rejection-sharp-spectral-rate.md). For fair $a\ge3$ no spares are needed, including equality at $a=3$.

**Proof.** At $v=e^{it}$ put $z=p+q e^{-it}$ and $x=1-|z|^2$. The square of the per-tile modulus with guards is $|z^a-s|^2(1-x)^g$. The circular constraint gives $|1-z|^2=(q/p)x$. By the geometric sum and Cauchy–Schwarz,
$$|1-z^a|^2\le (aq/p)(1-|z|^{2a}).$$
The bound is strict off phase zero and its ratio tends to equality at phase zero: $|\sum_{j=0}^{a-1}z^j|^2/(\sum_{j=0}^{a-1}|z|^{2j})\to a$. Now expand
$$|z^a-s|^2-(1-s)^2=-(1-s)(1-|z|^{2a})+s|1-z^a|^2\le D(1-|z|^{2a}).$$
If $D\le0$ this is sufficient. If $D>0$, $1-|z|^{2a}=1-(1-x)^a\le ax$. For $s\ne1$, divide by $(1-s)^2$ to obtain the upper bound $(1+Cx)(1-x)^g$, $C=aD/(1-s)^2$, which is at most one when $g\ge C$, using $\log(1+Cx)\le Cx$ and $\log(1-x)\le-x$. The limiting ratio at zero also shows that the linear term in $x$ is exactly $C-g$, so smaller $g$ fails. If $s=1$, the polynomial vanishes at phase zero but not everywhere. This proof retains only the common modulus relation of the two banks. It does not assume a prime law, solve an online AMM deadline, or classify the nonzero maximizing phases.
