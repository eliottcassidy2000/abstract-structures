# Gilbreath shared seams: exact reset at pair boundaries for adjacent drivers

The [capped-driver theorem](https://github.com/eliottcassidy2000/math/blob/02a185ea13da9ec76f3b5d90a90f6690acc79f5a/research/gilbreath_shared_fold_exact_bounded_driver_reset.md) permits selecting each driver, and the [matched seam](https://github.com/eliottcassidy2000/abstract-structures/blob/68d3aa20da2ceb4329323fbdf82e0caf42173752/abstract-concepts/gilbreath-matched-seam-universal-reset.md) supplies the same-parity uncertainty interval I_D={D mod 2,D mod 2+2,...,D}. Here fix the entire common driver word in advance: repeat a,a+1 with a≥1. This is a deterministic model of a possible suffix, not a claim about which drivers the primes produce.

Write D=t(2a+1)+r with 0≤r<2a+1. For D≥2, the first **pair boundary** at which all possibilities have merged is exactly
```
                     t+a−(r mod 2).
```
A singleton initial interval needs no folds. Within the last pair the actual first reset may occur one fold earlier, so the claimed exact clock is at pair boundaries.

## Piecewise return and exact times

Let P=2a+1. The two-fold return is G(h)=||h−a|−(a+1)|. It takes h to h−P for h≥P; on the remainder rail 0≤h<P it sends h≤a to h+1 and h≥a to P−h. The two-point band {a,a+1} is invariant under G and swapped at each pair. Every point has parity h+j after j pairs. Thus all equal-parity inputs which enter the band have the same height thereafter.

For an input h=kP+u, the time to enter the band is k plus the following remainder cost:
```
u<a:            a−u
a≤u≤a+1:       0
u>a+1:         u−a
```
The final case makes one reflected return to P−u<a, then walks upward. Among even remainders the maximum is a, attained at zero. Among odd remainders the maximum is a−1, attained at one (also valid at a=1). In the last quotient block allowed by I_D, the remainder parity is r mod 2; its first remainder, zero or one, already attains the stated maximum. Earlier quotient blocks have time at most t−1+a. If t≥1 the initial set already contains a point in the trapping band, so merge cannot precede the last entrance. If t=0 and I_D meets the band the same argument works. Otherwise all inputs start below a; the smallest input needs exactly a−(D mod 2) steps and the next input (present since D≥2) enters strictly sooner. This proves sharpness. Exhaustive forward replay checked all 8,760 pairs 1≤a≤40, 2≤D≤220.

The adjacent difference is structural: for a general repeated pair a,b with b>a, the trapping interval is [a,b], reflected by h↦a+b−h. For h<a the return advances by b−a until it enters; above a+b it subtracts a+b; points strictly between b and a+b reflect below a. If [a,b] contains two points of the input parity and both start present, they can never merge at pair boundaries. Thus an arbitrarily long suffix with abundant charge need not reset. Adjacent drivers leave exactly one slot of each parity and avoid this obstruction.

For a=2, D=27, the fixed alternating 2,3 suffix needs exactly seven complete pairs. This is separate from the minimum length when every driver is freely selectable.
