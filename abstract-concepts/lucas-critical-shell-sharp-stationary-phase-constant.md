# The critical shell constant for guarded AND tilings

Combine the atlas's [exact locking threshold](https://github.com/eliottcassidy2000/abstract-structures/blob/a07cbc05eb2b65eb1de1e90fc23ad75b7baa97ef/abstract-concepts/lucas-tile-phase-zero-exact-guard-threshold.md), [the guarded AND squared-shell window](https://github.com/eliottcassidy2000/math/commit/b951aa31168fb86cc92fd85feaa1ee72a233b08c), and [Shannon's absolute-sum stationary-phase lemma](https://github.com/eliottcassidy2000/math/commit/b9c850cfbc2387a69e086339a1af1098de640e82). The latter supplies the prefactor for fair triples and guarded XOR. Here is the transfer to the complete physical guarded AND boundary, including the negative signed-mass branch.

Let $a\ge2$ be tile length, $m$ the number of tiles, $p\in(0,1)$ the common bias, $q=1-p$, and $h$ the number of spare sites included in the Hamming weight. Put $s=2p^a\ne1$, $D=s(1+aq/p)-1\ge0$, and $C=aD/(1-s)^2$. Let $(h-Cm)/\sqrt m\to\tau$ (on the boundary $C=0$ this requires $\tau\ge0$). Define
$$
K=\frac{a(a-1)D}{2(1-s)^2}
 +\frac{s(q/p)^2 a^2(a^2-1)}{12(1-s)^2}
 +\frac{C^2+C}{2},\qquad \beta=\frac{(pq)^2K}{2},
$$
$$
\gamma=\frac{a^2 s q^2}{6(1-s)^3}
  \bigl(aq(1+s)-(1+p)(1-s)\bigr).
$$
The optimal offline rejection probability $R_m$ satisfies
$$
\lim_{m\to\infty}\frac{R_m}{m^{1/8}|1-s|^m}
=\frac{4\sqrt{6|\gamma|}}{\pi\sqrt{2\pi}}
  \int_0^\infty v^{1/2}\exp\left(-\beta v^4-\tfrac12\tau pq v^2\right)\,dv.
$$

**Amplitude check.** Reverse the weight (preserves coefficient absolute sum) and put $z=p+q e^{it}$, $x=1-|z|^2=2pq(1-\cos t)$. The one-tile factor after dividing by its signed value at zero is $(z^a-s)/(1-s)$; the spare factor per tile is $z^{h/m}$ in a local logarithm. The identity
$$
a\sum_{j=0}^{a-1}|z|^{2j}-\left|\sum_{j=0}^{a-1}z^j\right|^2=\sum_{i<j}|z^i-z^j|^2
$$
turns the previous upper bound on its squared modulus into an equality with deficit $s(q/p)x\sum_{i<j}|z^i-z^j|^2/(1-s)^2$. The sum equals $(q/p)x\,a^2(a^2-1)/12+O(x^2)$ because its leading coefficients are $(i-j)^2$ and it is even analytic in $t$. Expand the two modulus logarithms at $h/m=C$. The linear terms in $x$ cancel and the squared log modulus is $-K x^2+O(x^3)$. Varying the guard ratio by $(\tau+o(1))/\sqrt m$ adds $-\tau pq v^2/2$ to the log amplitude on the $t=m^{-1/4}v$ scale. The locking theorem gives the required strict off-center gap. In particular $K>0$.

**Phase check.** With $w=\log(p+q e^{it})$, differentiate $\log((e^{aw}-s)/(1-s))+Cw$ at $w=0$, then use the first three Bernoulli cumulants $q,pq,pq(p-q)$ for $w$. The second cumulant of the composite vanishes and the cubic phase coefficient is $-\gamma$ (the sign is immaterial here). The displayed bracket is positive. If $s\ge1$ this is immediate. If $s<1$ and $s\le p$, use $aq\ge p(1-s)/s$ to get the lower bound $(1-s)(p/s-1)$; at $s=p$ the inequality is strict because $a>1$. If $p<s<1$, then $1-s<q$ and $a(1+s)>1+p$. Thus $\gamma\ne0$ on both branches.

Apply the linked stationary-phase lemma: its compact rescaled frequency window has two stationary points at $\pm v$, with phase curvature $6|\gamma|v$; the absolute cosine averages to $2/\pi$ across the shell lattice. The two derivative-Parseval tails, small scaled frequency and large scaled frequency, are respectively $O(\sqrt\epsilon)$ and $O(B^{-1/2})$ after dividing by $m^{1/8}$. This gives the displayed integral with Jacobian $d|u|=6|\gamma|v,dv$. Its fair triple specialization has $(\beta,|\gamma|)=(1/12,1/6)$, agreeing with the published constant. A **new explicit guard example** is fair pair tiles with four spares per tile, for which $(\beta,|\gamma|)=(7/16,1/2)$, so the constant at $\tau=0$ is $\sqrt6(16/7)^{3/8}\Gamma(3/8)/(2\pi^{3/2})$. This concerns offline shell balance, not a prime-derived law or an online AMM deadline.
