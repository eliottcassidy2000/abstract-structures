# BSD rank method: common sections, gluing, and recognizing a point

## What the manuscript does

The December 19 manuscript claims rank equality for elliptic curves over Q. This card compares arguments in the source, not an independent verification of the full proof or a claim about the general leading coefficient.

- [Part I's comparison](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L389-L497) puts vanishing at rational points and at Frobenius-marked intersections into a common section space. The local trace is not itself a global rank bound: the comparison also needs interpolation, capacity estimates, and averaging in compatible row and column flags.
- [Prime-power contribution](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L857-L933): writing $u=j\log p$, the log-window weight $(L-u)_+$ is exactly the overlap length of $[0,L]$ and $[u,L+u]$. The centered geometric count supplies the signed prime-power trace. A Paley character sum can supply a trace in examples, not the section space or the uniform error estimates.
- [Part II's second moment and point recognition](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L1018-L1063): the Gram second moment sees $4r$ real directions; two commuting quaternion actions separate four isometric pieces. That is still not a source of rational coordinates. The argument then recovers the support of a functional from finite jets, rationalizes the point, and uses an orthogonal slope comparison to exclude integral dependencies. [Scope and dependencies](https://github.com/openai/math/blob/25d68c071b4859f800ddbe07a3d51f37830104d2/preprints/On-the-Birch-and-Swinnerton-Dyer-Conjecture-for-elliptic-curves-over-Q-December-19-2026/build/main.tex#L1134-L1183): the introduction distinguishes the rank inequalities from the application to Selmer coranks that uses finiteness of Sha.

## Test 1: pairwise congruences are weaker than a common section

Let $p>2$, $d=p^k$, $k\ge1$. Evaluate one quadratic $a+bx+cx^2$ over Z_p at $0,d,2d$. For each pair of nodes the only condition is equality of the two values modulo $d$. A triple $(y_0,y_1,y_2)$ comes from one quadratic if and only if it passes those congruences **and**
$$y_2-2y_1+y_0\equiv 0\pmod{d^2}.$$
Indeed $a=y_0$, $c=(y_2-2y_1+y_0)/(2d^2)$ and $b=(y_1-y_0)/d-cd$. Thus $(0,0,d)$ passes every two-node audit and fails the common-section audit.

More generally, take $m$ nodes $d a_i$ with the $a_i$ distinct modulo $p$ and use degree at most $m-1$. The evaluation matrix is a unimodular Vandermonde times $\mathrm{diag}(1,d,\ldots,d^{m-1})$: all its Smith exponents are exactly $0,k,\ldots,(m-1)k$. The common-section image has index $p^{km(m-1)/2}$; the pairwise agreement lattice has index $p^{k(m-1)}$. The quotient thus has length $k(m-1)(m-2)/2$. This distinguishes *pairwise membership tests* from the joint image. It does not contradict an exact numerical identity involving summed pair lengths.

## Test 2: an elliptic endpoint for the strict jet bound

Let $L$ be a line bundle of degree $b$ on an elliptic curve, let $P\ne Q$ be geometric points, and assume $1\le k<b$. Write $J_P^*$ and $J_Q^*$ for the images in $H^0(L)^*$ of the dual length-$k$ jet spaces. Each has dimension $k$ by Riemann–Roch. The rank of the simultaneous jet map is $b-h^0(L(-kP-kQ))$, so
$$\dim(J_P^*\cap J_Q^*)=2k-b+h^0(L(-kP-kQ)).$$
This is zero for $b>2k$; at $b=2k$ it is 1 precisely when $L\simeq\mathcal O(kP+kQ)$, and zero otherwise. For $k<b<2k$ it is $2k-b$.

For a visible instance take $E:y^2=x^3-x$, $P=(0,0)$ and $Q=O$. At $b=4,k=2$, write a section of $\mathcal O(4O)$ in the basis $(1,x,y,x^2)$. The jets at $P$, in parameter $y$, read the $1,y$ coefficients. At $O$, use $t=-x/y$ and multiply by $t^4$; the leading terms $x\sim t^{-2}$ and $y\sim -t^{-3}$ show the jets read the $x^2,y$ coefficients, the latter up to sign. So the $y$ coefficient is a literal shared functional at distinct points. At $b=5$ the basis adds $xy$ and the jets at infinity instead read $xy,x^2$; the two supports separate. This is an endpoint check on the manuscript's strict hypothesis, not a flaw in it.

## Archive crosswalk

- [Frobenius/Hermite collision Smith](https://github.com/eliottcassidy2000/math/blob/ba7518d266b3fd5511750d8630625d4e088dd922/research/frobenius-window-hermite-jet-collision-smith.md): two nearby thickened probes have several precision levels. Test 1 adds a third probe and exhibits a new required derivative order even with only values.
- [Frieze/tournament simplex gluing](https://github.com/eliottcassidy2000/math/blob/ba7518d266b3fd5511750d8630625d4e088dd922/research/frieze-mc3-tournament-simplex-precision-cycle-gluing.md): passing smaller compatibility tests can miss a named obstruction. Here the missing test is explicitly a second divided difference; this is not a claim that arbitrary tournament local data realizes the BSD section map.
- [Lonely Runner equioscillation/autocorrelation](https://github.com/eliottcassidy2000/math/blob/ba7518d266b3fd5511750d8630625d4e088dd922/07-reflections/lrc14-equioscillation-autocorrelation-atlas-codex-20260628.md): a run of $M$ consecutive marks has $M-j$ ordered pairs at lag $j$ for $0\le j\le M$. This is the discrete counterpart of the log-window overlap, not a transfer of the conjectures.

A concrete next comparison is to check whether evaluation on three nearby marked edges of a Paley extension carries the second divided difference, not only individual traces or two-edge overlaps.
