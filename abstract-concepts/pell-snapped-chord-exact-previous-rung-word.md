# A Pell-snapped octant chord reads the previous rung, in order

Let `R_j + S_j√2 = (3+2√2)^j`, starting at `(R_0,S_0)=(1,0)`. Use the [snapped Gauss octant](https://github.com/eliottcassidy2000/math/blob/d928023fbfe7e53a33c2b85615c899f39cd79278/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md): the chord goes from `(R_j,0)` to `(S_j,S_j)`. Reflect the horizontal displacement so it has vector `(u,v)=(R_j−S_j,S_j)`. Put `r=R_(j−1)`, `s=S_(j−1)`. The Pell recurrence gives
```
u=r+s,  v=2r+3s.
```

The lower staircase of any nonnegative integer vector `(a,b)` with a>0 is the word of horizontal steps E with vertical steps N inserted after each one up to `floor(ib/a)` at column i. Its kth N is at overall position `ceil(ka/b)+k` for b>0. For the new chord the rise after horizontal step i, for 1≤i≤u, is therefore
```
floor(iv/u)−floor((i−1)v/u)
  = 2 + floor(is/(r+s))−floor((i−1)s/(r+s)).
```
Its 3-rises occur exactly at the positions of N in the full previous lower staircase; its 2-rises occur at the E positions. So the **entire new snapped chord word** is obtained from the previous ordinary Pell staircase of vector (r,s) by the substitution `E→ENN, N→ENNN`, not merely by matching the counts. The diagonal split has r short runs and s long runs. For j=2, chord (5,12) reads (2,2,3,2,3), encoding the previous (3,2) in order, whereas j=3 has 17 short runs and 12 long runs.

## The three clocks and their limits

- **Gauss:** The formula changes how the *inner* staircase is represented. The [prior Pick comparison](https://github.com/eliottcassidy2000/math/blob/d928023fbfe7e53a33c2b85615c899f39cd79278/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md) still gives the exact difference between lattice cap count and area discrepancy. Reconstructing an inner staircase does not bound the outer circle's floor error.
- **Chan–Pak:** Their [continued-fraction width-two realization, Theorem 1.6](https://www.math.ucla.edu/~pak/papers/CF8.pdf#page=2) on the previous Pell fraction has total r and marked minimal deletion s for j≥2. Thus these are exactly the two run counts in the new chord. This identifies cardinalities and retains the geometrically ordered read; it does not exhibit a natural bijection to the two separately counted sets of linear extensions or prove a universal realization theorem.
- **Collatz:** For j=3, two independently named picks of a long run give 12²=144, exactly the one-step accelerated odd drop 577→433 on the previous rung. More generally the drop is s²: the Pell denominator s is even, so 3(4s²+1)+1=4(3s²+1) has exactly two halvings. Neither the labels 2,3 nor their order are a Collatz parity itinerary, and no global descent follows.

Archive lenses: the [one marked tournament edge](https://github.com/eliottcassidy2000/math/commit/ea2c5b4f07832fb9406cb6b3dd84b963f915119c) suggested retaining the positions rather than just the multiplicities; the [8,9 terminal-role comparison](https://github.com/eliottcassidy2000/math/commit/765f3eb596da2284bf1f2201e2b37fdc35ee6d71) separates a marked boundary from a bare count; and the [signed Gram test](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md) suggests keeping the actual mixed comparison rather than transferring positivity or cancellation from a matched marginal.
