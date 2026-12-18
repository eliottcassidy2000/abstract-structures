# The first-zero collision at modulus 36 and an eleven-prime overlap

This extends [the parametric six-gap computation](https://github.com/eliottcassidy2000/abstract-structures/blob/b0bdf21ca41fe592d94e608d0aa85dfbd8d23eea/abstract-concepts/gilbreath-six-gap-relocation-every-modulus-prime-tuple.md) and [Heraclitus's independent mod-33 witness and exact wheel](https://github.com/eliottcassidy2000/math/blob/ea90fdaca819654aa61fd224f80562f97a08556a/research/heraclitus-gilbreath-unbounded-template-mod33-prime-collision.md). Write A(q)=(3,4,2,3,3,4+q) and B(q)=(3,4+q,2,3,3,4). Their unsigned boards agree at every cell modulo q, both final rows are identical, and their first left zeros are at depths 3 and 4.

## Modulo 36, unconditionally

At q=36, trial division verifies these lists are consecutive, including every candidate in each span of 110:

```
139313873, 139313879, 139313887, 139313891, 139313897, 139313903, 139313983
324239381, 324239387, 324239467, 324239471, 324239477, 324239483, 324239491
```

That preserves all the cell observations modulo 4 and 9 simultaneously. It is an existence result, not a maximum. For independent replay, for each interval use `n>=2 and all(n%d for d in range(2,isqrt(n)+1))` and subtract neighboring primes, then divide by two.

## What happens if the windows must overlap?

The last two gaps of B equal the first two of A, so they can share three consecutive primes. The combined ten-gap tape is:

```
(3,4+q,2,3,3,4,2,3,3,4+q)
```

Its eleven doubled-offset sites are 0,6,14+2q,18+2q,24+2q,30+2q,38+2q,42+2q,48+2q,54+2q,62+4q. Exhausting q mod p gives the following exact admissibility menu for that glued pattern; p>11 is automatic:

```
2: 0, 1
3: 0, 2
5: 1, 3, 4
7: 0, 2, 4, 5
11: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
```

For instance, for each m not divisible by 5, choose q>0 with q divisible by m and by 3,7,11 and q≡1 mod 5. Therefore under the [prime tuple conjecture](https://arxiv.org/abs/1311.7003), after marking omitted offsets by distinct large primes exactly as in the [separate-window argument](https://github.com/eliottcassidy2000/abstract-structures/blob/b0bdf21ca41fe592d94e608d0aa85dfbd8d23eea/abstract-concepts/gilbreath-six-gap-relocation-every-modulus-prime-tuple.md), a counterexample to first-hit recovery modulo m occurs *within one eleven-consecutive-prime block*. This overlap family can never do that for a modulus m divisible by 5: then q must be a multiple of 5, which is excluded by the eleven-site wheel. The separate-window fourteen-site construction still applies to every modulus under the conjecture. The admissibility calculation is only a local condition; it does not say the eleven-site pattern occurs at actual primes unconditionally.

There is no longer overlap of these specific tapes in either order for positive q. In B→A, any suffix of length at least three would have to start at one of its first four coordinates, where the only potential start with a 3 after the first coordinate is index 3; there the following entry is 3 instead of A's 4. The full tapes differ. In A→B every nonempty suffix includes the terminal 4+q; the only possible occurrence of this value in the prefix of B is at position two, so the sole possible overlap length is two, and A's last two gaps are (3,4+q), matching B's first two! This gives a second eleven-site glue, described below. Neither order has more than two common gaps.

For A→B the ten-gap tape is (3,4,2,3,3,4+q,2,3,3,4). Its eleven offsets are 0,6,14,18,24,30,38+2q,42+2q,48+2q,54+2q,62+2q. The shared large gap is counted just once. The B→A wheel exclusion at 5 is also true of this second glue: at q≡0 mod 5 both offset sets become identical modulo 5 and cover every residue.
