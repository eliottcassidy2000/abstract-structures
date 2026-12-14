# The tenth mixed moment almost reconstructs the integer Hofstadter occupancy ledger

For the [joint late-mask data on the band 2^20 to 2^21](https://github.com/eliottcassidy2000/math/commit/b561456d309580ebfe53994f15ed6b716477d9e1), with terms through 2^24, the occupancy cap is 12. With exact mixed moments through degree 10, the sharp **integer** lower count of surviving holes is **141822** (observed 141826). At degree 11, the entire integer histogram is determined, with all 141826 holes. This is stronger than the real-measure moment bounds, whose extrema at degrees 10 and 11 are approximately 141818.652 and 141825.258. No assertion of permanence is made.

## Read the moment defect as a polynomial at 1

Let C_i be the measured count of unflagged labels with early occupancy i. For any other integer histogram C'_i with matching first d binomial moments including degree zero, let D(z)=Σ_i(C'_i−C_i)z^i. Those equalities say D and its first d derivatives vanish at z=1. Hence
```
D(z) = (1−z)^(d+1) E(z),    deg E≤11−d,
```
and E has integer coefficients by monic division. These are the same finite-difference coefficients appearing in marked Pascal observations, but here used as an exact integral kernel. The full histogram from the linked replay is
```
141826,279758,275612,182045,90068,36351,12004,3534,902,175,49,3,2
```

At d=10 write E=x−yz. Its coefficient at i gives the proposed change
```
(-1)^i [x binom(11,i) + y binom(11,i−1)].
```
The sharp real dual with roots 1,2,3,4,5,6,7,9,10,12 has lower count 771947285760/5443200; integer x therefore cannot be smaller than −7. For −7≤x≤−5, nonnegativity at occupancy 10 forces y≥1, whereas occupancy 11 gives y≤floor((3−x)/11)=0. So x≥−4. Taking x=−4,y=0 realizes a nonnegative integer histogram. At degree 11, E=x is constant, so the coefficients at 12 and 11 impose x≥−2 and x≤3. Occupancy 10 imposes 49+66x≥0, so x≥0; occupancy 11 imposes 3−12x≥0, so x≤0. Hence x=0 and the histogram is unique.

The degree-10 dual certificate is replayed by adjoining roots [1,2,3,4,5,6,7,9,10,12] to the source's Lagrange check (the polynomial is nonpositive at all positive integer occupancies through the cap).
