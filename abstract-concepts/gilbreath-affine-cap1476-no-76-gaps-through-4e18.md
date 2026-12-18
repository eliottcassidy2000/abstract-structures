# No 76-gap depth-six affine run below 4×10^18

Sharpen [Hardy’s 80-gap exclusion](https://github.com/eliottcassidy2000/math/blob/2f9ad6146acc9b4921400bfbab04612b19b3b3d6/research/hardy-gilbreath-affine-cap1476-no-80-gaps-through-4e18.md) by keeping the partial block, including its separate upper/lower height constraints. Under the same [exhaustive gap cap 1476](https://sweet.ua.pt/tos/gaps.html), every actual consecutive-prime tape of this family in the range has at most **75 gaps**. This is not a sharp attainment claim and does not settle the Gilbreath wall.

The family is gap(j)=u+(v−u)b_(j mod 8)+a floor(j/8), with even parameters, v>u, nonzero a, and the two parity quartets of b both having XOR one. Above 241 every endpoint is greater than every prime in the modular tests. The [gap-100 modular bounds](https://github.com/eliottcassidy2000/abstract-structures/blob/81cfcc548fd33ff07e62fdf9d8a204ba8930938e/abstract-concepts/gilbreath-depth-six-affine-drift-gap100-wheel-cap.md) force 30|a. Both mask values occur through the first nine complete blocks, so 8|a|≤1472 (the left side means eight times absolute drift). For each sign, mask, and allowed a, consider each h=u,v separately. If the earliest and latest block indices containing that height are j0,j1, require 2≤h+min(a j0,a j1) and h+max(a j0,a j1)≤1476. Use the actual 76-site prefix to compute those indices.

The local enumeration first tests primes 3,5,7 using the first 8p−1 gaps, leaving 4678 shapes. For each, compute the 77 endpoint offsets and require they omit a residue at every prime ≤77. Larger primes cannot exhaust residues with 77 slots. This leaves exactly the following tapes. The final two columns are exact CRT seed counts through 47 and the first subsequent prime at which the start list is empty (not just local exclusion).

| a | u | v | mask | CRT classes | first empty |
|---:|---:|---:|---:|---:|---:|
| -30 | 282 | 1188 | 23 | 430080 | 107 |
| -30 | 318 | 762 | 23 | 19200 | 103 |
| -30 | 492 | 1398 | 23 | 25920 | 103 |
| 30 | 24 | 756 | 23 | 20580 | 101 |
| 30 | 12 | 918 | 232 | 411840 | 137 |
| 30 | 42 | 948 | 232 | 570752 | 109 |
| -60 | 972 | 1398 | 23 | 23328 | 107 |

Replay pseudocode (all start arithmetic exact):
```text
for d = 30,60,… with 8*d <= 1472:
  for a in [-d,d], mask in [0..255] satisfying the two XOR conditions:
    derive the two height ranges from the actual 76-slot prefix
    for u,v in their respective even ranges with u<v:
      offsets = prefix_sums(76 full gaps, initial offset 0)
      reject if any p in [3,5,7] is exhausted by offsets[0:8*p]
      reject if any prime p<=77 is exhausted by all offsets
      R={0}; M=1
      for prime p<=47:
        good = complement of {-s mod p : s in offsets}
        next = {r+M*((t-r)*inverse(M,p) mod p) : r in R, t in good}
        R={x in next : x+offsets[-1] <= 4*10^18}; M=M*p
      for r in R, A in r+M*integers_nonnegative:
        require 241<A and A+offsets[-1] <= 4*10^18
        test A mod p against good(p) for each prime 47<p<=137
        accumulate exact survivor count after each prime
```
For starts at most 241, an elementary sieve to 1000 gives a maximum 76-consecutive-gap span of 486, attained from 241 to 727. The first nine full affine blocks already span at least 8(2+4+…+18)=720, for either sign. This separately excludes small starts; it uses consecutivity, unlike the CRT stage. Larger starts cannot support even the prescribed prime endpoints once the cap is imposed.
