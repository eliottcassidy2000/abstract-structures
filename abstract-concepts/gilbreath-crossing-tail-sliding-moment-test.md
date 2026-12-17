# A sliding fourth-moment test for the prime crossing tail

The [fixed-height medium-gap budgets](https://github.com/eliottcassidy2000/math/blob/ca925c043cd1bedef5f4f22697191e0ab2cfd6f4/research/gilbreath-first-crossings-budget-named-medium-gaps.md) restrict actual consecutive prime excursions but do not control their growing-scale tail. A different input would suffice: an averaged fourth moment over sliding starts, at dyadic lengths only. It gives a uniform crossing-count moment of every order below two. No such fourth-moment estimate is asserted for actual primes.

Use a finite sign tape of length N with cyclic indexing and let S(i,l) be the sum of its l letters starting at i. Suppose
```
(1/N) Σ_i |S(i,l)|^4 ≤ A l²
```
for dyadic lengths up to the smallest dyadic scale at least 2T h², with A uniform as h→∞ and N/h²→∞. Then for each u,T>0 and every 1<p<2, the number C of greedy first crossings of height ceil(uh) in a block of floor(T h²) letters started uniformly on the tape satisfies E C^p ≤ C_(u,T,p)(1+A). This gives uniform integrability for the [crossing-count transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/ad9d2db9fa2bced918539c4086659160939f9522/abstract-concepts/gilbreath-excursion-count-tail-test.md) in an averaged sliding-block formulation.

## Separate long excursions from short ones

For m≥4, if at least m crossings occur, at least m/2 of their completed intervals have length at most 2T h²/m, because the intervals are disjoint. Choose the smallest dyadic length L at least 2T h²/m. When m≥4 and m is a possible count, this gives 1≤L≤T h², up to harmless integer rounding. Partition the beginning of the strip into windows of length L, extending the final one and adding one more window. Every short crossing interval is contained in one of the two-window blocks of length 2L. A simple union bound over O(m) such blocks already gives a 1/m tail, but the key is to charge *all* the short intervals rather than only one.

On any such two-window block, extend to its dyadic bisection. If disjoint subintervals each have absolute signed sum at least H=ceil(uh), use the canonical dyadic decomposition of each subinterval, with at most two pieces at each size. Hölder with geometric weights gives
```
H^4 ≤ C_γ Σ_{pieces I} (2L/|I|)^γ |S(I)|^4,    0<γ<1,
```
since the sum of reciprocal weights to power 1/3 over the pieces is bounded uniformly. Distinct disjoint intervals use disjoint dyadic pieces. The expected sum of all weighted fourth powers on a block of length 2L is at most C_γ A L²: at scale l there are 2L/l intervals, each with sliding expectation at most A l², and the geometric sum over l converges because γ<1. Therefore the expected number of disjoint height-H intervals assignable to one such block is at most C_γ A L²/H⁴.

There are O(m) possible two-window blocks. Assign each short interval to one containing it, keeping disjointness inside each. Their total expected maximal count is O_(u,T)(A/m). The event of at least m crossings forces this count to be at least m/2, so
```
P(C≥m) ≤ C_(u,T) A/m².
```
Thus in fact the moment is bounded for every 1<p<2, stronger than needed. Wraparound for cyclic sliding starts does not affect the expectation: every deterministic displacement of a uniform start is still uniform. On a noncyclic tape one may use the same unnormalized all-start moment with zero padding and drop the wraparound windows.

## What the estimate asks for on the primes

The sign tape is the parity match of consecutive odd-prime half-gaps against an alternating template; changing the initial template negates every sum and leaves the fourth moment invariant. The proposed input concerns sums indexed by *prime number*, not counts in a fixed interval of integers. In the sliding variant of the transfer, average disjoint partitions over all shifts by less than one block length. Apart from two boundary pieces the partition mean equals the full sliding mean; one can use cyclic partitions when the length is made a block multiple. For the Brownian comparison, assume the corresponding empirical weak path convergence over sliding starts. The fourth-moment input then supplies precisely the tail check needed for the expected crossing payoff, not an integer-height bound for Gilbreath.
