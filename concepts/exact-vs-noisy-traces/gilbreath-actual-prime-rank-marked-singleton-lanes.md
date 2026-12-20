# Consecutive-prime singleton witnesses in every rank phase

Let p_0=3,p_1=5,... run over the consecutive odd primes. Put x_i=(p_i mod 4−1)/2. For n|L, define the named lane parity of the endpoint word e_i=x_i XOR x_(i+n), for a window starting at rank j, as

    t_b = XOR_{k=0}^{L/n-1} e_(j+b+kn) = x_(j+b) XOR x_(j+b+L),  0≤b<n.

The telescope is literal, not a modeled independence assumption. This is the comparison vector in the [terminal-bank period calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/2309c9cf97bd3f899a2e28f17ca64c780a193ce7/abstract-concepts/gilbreath-terminal-bank-exact-replay-period.md). Here the prime windows are not assumed to be Euler tours, nor is the actual prime stream assumed periodic.

## Exact finite certificate

For each displayed pair (n,L), every start-rank phase mod n realizes both the zero vector and each of the n singleton lane vectors in actual consecutive primes. The smallest upper prime cap completing the whole witness bank is:

| n | L | endpoint cap |
|---|---|---|
| 4 | 8 | 751 |
| 8 | 16 | 78,623 |
| 8 | 32 | 121,721 |

Thus deciding zero versus nonzero needs n raw named lane reads in the worst case **in each phase**, even adaptively. On the zero transcript, any unqueried lane can be the unique odd lane. With an external promise that some lane is odd, finding one costs n−1 in the worst case, since the last lane can be inferred; the singleton family gives the lower bound. These are exact information budgets when only the rank phase and queried lane parities are visible. Full rank, auxiliary prime information and pooled tests are different observers.

```python
from math import isqrt

N = 121721
marked = bytearray(N+1)
for d in range(2, isqrt(N)+1):
    if not marked[d]:
        for t in range(d*d, N+1, d):
            marked[t] = 1
P = [p for p in range(3, N+1, 2) if not marked[p]]
for n, L, expected in [(4,8,751), (8,16,78623), (8,32,121721)]:
    seen = set()
    for j in range(len(P)-L-n+1):
        odd = [b for b in range(n) if (P[j+b]^P[j+b+L]) & 2]
        if len(odd) <= 1:
            seen.add((j % n, odd[0] if odd else -1))
        if len(seen) == n*(n+1):
            assert P[j+L+n-1] == expected
            break
    else:
        raise AssertionError("incomplete bank")
```

At width sixteen, the same test with primes up to one million found 28 of the 272 cells at L=32. That is not nonattainment of the rest. The next actual-prime target is fixed-phase simultaneous congruence control of the two disjoint rank blocks, not just the occurrence of an odd lane by itself.

## Historical draws

- [Five fugacity evaluations](https://github.com/eliottcassidy2000/math/blob/4f35d18bb29f9272ba48009d0aa536ae0acf7847/07-reflections/fugacity-axis-five-points.md): asking the polynomial at different values is not the same thing as reading its individual coefficients. An XOR aggregator would answer the zero/singleton subproblem in one pooled read; do not count it as a raw lane.
- [Three detuned divisor combs](https://github.com/eliottcassidy2000/math/blob/36df36e5e9f1abc7bc32a1826ea2456e135b7a7e/01-canon/theorems/THM-4004-lrc14-three-detuned-divisor-comb-profile.md): retain the named branch before comparing counts. The witness table here checks each phase independently; pooling phases would not prove the lower bound.
- [Stein-module kernel tests](https://github.com/eliottcassidy2000/math/blob/86ab0707d6e82418d3084cb37032a73701ed14cc/01-canon/theorems/THM-5138-stein-modules-of-keller-pairs-dimension-count-and-finite-chaos-criterion.md): apply the kernel-versus-observer distinction without transferring the analytic theorem. Each unread coordinate direction is exhibited on an actual phase fiber, not merely in an ambient vector space.
