# The wrapped binary register has an exact average front penalty

Take the [wrapped binary register](https://github.com/eliottcassidy2000/abstract-structures/blob/2de1979a0ced6f1906543c692413b7c59c7dd114/abstract-concepts/erdos935-nested-phase-freedom-two-tail-default.md). Its left default phase x advances by T(x)=2x mod 1. In units of S³/12, [the front-only cubic regret](https://github.com/eliottcassidy2000/math/blob/f0e187e5a14a067deb980b603897fc69ccac157e/research/erdos935-diamond-left-default-half-cell-cubic-repair.md) relative to independently resetting the front to x=1/2 is f(x)=4x³−3x+1. This note prices that term, not the right-tail term which also changes with x.

**Exact averaged and worst-depth prices.** For every initial phase, the lower limiting Cesàro average of f is at least 1/6. The smallest possible upper limiting per-depth regret is 5/27. Both are achieved by the same alternating 1/3,2/3 phase (f values 4/27 and 5/27).

For the average, take the bounded piecewise affine g(x)=−x for x<1/2 and g(x)=x/3−29/54 for x≥1/2. Write r(x)=f(x)+g(Tx)−g(x)−1/6. On the two alternating branches r is the convex tangent remainder of f at 1/3 and 2/3 respectively. On [3/4,1) direct substitution gives r=f+(x−1)/3−1/6>0. The remaining branch [0,1/4) has r=4x³−4x+5/6. Its negative part is confined to x>1/5, since it decreases there and is positive at 1/5.

Pay this negative remainder with the next alternating step. Specifically add h to g, with h(y)=max(0,−r(y/2)) on 2/5<y<1/2, zero elsewhere. For x in the low-low branch with r(x)<0, this pays exactly −r(x) at Tx, and h(x)=0. For x in the support of h, write x=2z. The sum of the remainder at z and at 2z is
    r(z)+r(2z)=36z³−(20/3)z+61/54>0.
Indeed this polynomial is convex on [0,1/4], and its tangent at 1/4 has positive minimum on that interval: 11/432−1/48=1/216. Thus r(x)−h(x)≥0 there. Everywhere else no outgoing h correction can reduce the remainder. This proves the global bounded telescoping certificate f+(g+h)∘T−(g+h)≥1/6.

For the worst-depth price, if a forward tail has regret less than 5/27, it lies inside (1/4,3/4) since f is monotone away from 1/2 there and f(1/4), f(3/4)>5/27. Every orbit contained in (1/4,3/4) must alternate across 1/2; the only corresponding binary tails are 0101… and 1010…, which reach 5/27. Hence the lower bound on the limsup, with equality as above.

This is an endpoint price within the limiting readout model. It does not optimize the whole cubic loss, arbitrary readout banks, or the original prime-block problem.
