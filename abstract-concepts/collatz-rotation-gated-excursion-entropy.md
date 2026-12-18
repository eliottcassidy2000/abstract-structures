# The rotation gates the Catalan count: a 1.67% bound for long Collatz cycles

In a hypothetical positive Collatz cycle with \(k\) odd sites and minimum \(m\), let \(s\) count odd sites at least \(2m\). For all sufficiently large \(k\),
\[
s/k \ge 0.0167.
\]
More precisely any fixed fraction below \(0.01671065599\ldots\) works. This improves [the unrestricted Catalan count](https://github.com/eliottcassidy2000/math/blob/0ed226dc89ada6da292d7e0cd09dc7c1be818021/research/riemann-collatz-long-cycle-positive-density-outside-minimum-band.md). The import from [the signed rotation-collar analysis](https://github.com/eliottcassidy2000/math/blob/4bcb379630a49b4bfc70f0743d057abb68c64548/research/hardy-collatz-critical-interval-collar-signed-largest-gap.md) is that an upward band crossing must spend an actual wrap of the dyadic phase. This changes the exponential count, unlike the finite endpoint-union correction.

## Low minimum needs no gate

If \(m\le k\), use the first-low inequality of the unrestricted proof, set \(r=\lceil\log k\rceil\), \(d=\lfloor er\rfloor\) with \(e\) near \(0.01671\), and optimize \(z\) there as before. For \(\rho\) close to \(1/(1-z)\) the growth rate \(\eta=\log\rho-e\log z\) is less than \(0.1\). Both errors after division by \(k\) vanish since they are \(O(k^{\eta-1}\log k)\) and \(O(k^{\eta-\log3})\). This branch gives \(s/k\ge e-o(1)\).

## A single bank of wraps for a whole window

For \(m>k\), take \(r=\lceil A\log k\rceil\) with \(A\) fixed and consider any trajectory segment of length \(t\le r\) in the permitted bands. Let \(\theta\in[0,1)\) be its starting fractional log-height relative to \(m\), and \(\alpha=\log_2 3-1\). The unwrapped phase is
\[
y_i=\theta+i\alpha+E_i,\qquad E_i=\sum_{j<i}\log_2(1+1/(3x_j)),\qquad 0\le E_i\le r/(3m\log 2)=\delta .
\]
The actual fractional log-height is \(\{y_i\}\). For large \(k\), each \(q_i=\lfloor y_i\rfloor-\lfloor y_{i-1}\rfloor\) is 0 or 1, since each increment belongs to \((0,1)\). If the physical halving count at step \(i\) is \(h_i\ge1\), then \(b_i-b_{i-1}=1-h_i+q_i\). Thus every start of a high run needs a distinct step with \(q_i=1\). There are at most \(\alpha t+2\) such steps.

There are uniformly subexponentially many candidate wrap words, even when the carry increments depend on the band path. Fix an integer \(N\) and let \(k\) be large enough that \(\delta\) is smaller than the minimum circle separation among the first \(N\) multiples of the irrational \(\alpha\). For any \(\theta\), in each block of \(N\) indices at most one value \(\theta+i\alpha\) is within the one-sided uncertainty interval of width \(\delta\) below an integer. The floors elsewhere are fixed. Partition \([0,1)\) at all endpoints of uncertainty intervals and exact phase cuts, treating endpoints separately. There are \(O(t+1)\) parts, so the number of possible floor tapes, hence wrap tapes, is \(O((t+1)2^{\lceil t/N\rceil})\). For any desired exponential overhead greater than 1, take \(N\) sufficiently large and absorb the polynomial into that overhead. The constant is independent of \(t\le r\) and sufficiently large \(k\).

## Gated counting

For a fixed wrap tape with \(q\) allowed run starts, allow an independent Catalan menu at each start: unused, or a completed run of length \(j\ge1\) of any of the \(\mathrm{Cat}_j\) shapes. Ignoring overlap increases the count. The weighted generating bound is \(C(z)^q\). To include a terminal open run, pick its start (at most \(t\) ways) and use its weighted bound \(C(2z)\), finite for \(z<1/8\). Knowing chosen starts, lengths and shapes determines the band word. Thus, including terminal-width weights, for \(t\le r\) the total over words with at most \(d\) high sites is at most \(K z^{-d}\rho^t\) for any \(\rho>C(z)^\alpha\). To see uniformity, use the preceding bound on possible tapes with overhead smaller than \(\rho/C(z)^\alpha\) and absorb the remaining polynomial with the unused overhead.

Insert this improved coefficient bound into the same first-low trim and primitive terminal-spacing proof. Choose \(3z/\rho<1\) and \(\eta=\log\rho-e\log z<\log3/14.3\). Then \(13.3/(\log3-\eta)<A<1/\eta\) makes both errors \(o(k)\) in the high-minimum branch, since \(m=O(k^{14.3})\). This branch also gives \(s/k\ge e-o(1)\).

With \(w(1-w)=z\), \(C(z)=1/(1-w)\). The minimum of \(\alpha\log C(z)-e\log z\) for \(e\) near the threshold is attained at \(w=e/(\alpha+2e)\). Its equality to \(\log3/14.3\) gives the stated decimal (not an asserted sharp threshold for the trajectories). Choose \(e\) strictly between the desired fraction and that root. For an explicit 1.67% bound one can avoid root precision: \(e=0.016705\), \(z=0.02628\) gives strict inequality, by elementary logarithm bounds.

No finite-period list is used and no cycles are constructed or excluded outright. The next test is to keep the intervening wraps *inside* each run when forming its shape menu, rather than just gating each run’s first step.
