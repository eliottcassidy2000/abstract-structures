# A switch can erase dynamically while both prime clocks demand opposite choices

Combine the [shared-prime-hole compatibility test](erased-switch-common-prime-holes.md) with the [three-cut switch at the cap-ten boundary](https://github.com/eliottcassidy2000/each-problem/commit/5a347d7ff006984a76e4c61a98e922739da31a76). The previous five-label incompatibility example was purely arithmetic. A six-label example preserves a *nonbinary two-cell frontier* after three exact differences.

Take fixed offsets {0,6,18,24,26} and switch the interior label from 12 to 16. Both raw gap words are positive and at most 10. The normalized tapes and their rows are

| cut | switch at 12 | switch at 16 |
|---:|---|---|
| 0 | 2,2,2,2,0 | 2,4,0,2,0 |
| 1 | 0,0,0,2 | 2,4,2,2 |
| 2 | 0,0,2 | 2,2,0 |
| 3 | 0,2 | 0,2 |
| 4 | 2 | 2 |

All fixed labels mod 3 occupy 0 and 2. Setting 16 fills the only hole, 1, while setting 12 does not. Mod 5 the fixed labels occupy 0,1,3,4; setting 12 fills hole 2 while setting 16 does not. Thus each of 3 and 5 can be passed separately, but no switch setting passes both. All labels are even and larger primes cannot be covered by six labels. In singular-series terms both tuples have weight zero, but for different local factors, even though the erased top mark leads to the very same integer frontier. This is not a claim that either tuple occurs as a prime pattern.

Six labels is minimal for this particular witness specification of erasure **at cut three** while still retaining at least two cells at the shared cut: after four gaps and three cuts a five-label tape has only one cell. The cap and parity details distinguish it from a bare one-value coincidence.
