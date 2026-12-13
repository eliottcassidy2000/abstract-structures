# Mod eight is the first bulk layer in the unscaled cone

The [marked row carry law](https://github.com/eliottcassidy2000/math/commit/cd6de733e34ce7a32134e33561821603ed9c5c25) reduces the mod-four direct comparison support on the raw prime-gap cone to its wall. At mod eight the full exact screen is:
- The raw wall is odd against even at every tick. Its Pascal coefficient has valuation zero, so all N=2^m wall comparisons remain relevant.
- Outside the wall both parent heights are even. A comparison survives precisely when its Pascal coefficient is odd **and** the two parent half-heights have opposite parity. All cells of positive coefficient valuation are removable at this precision.

Indeed an orientation affects the signed apex ledger by twice the coefficient times the numerical difference. The boundary parity is a singleton under forward XOR, so away from it the difference is even. To matter mod eight its valuation must then be exactly one and the coefficient odd. This uses the half-height parity of the even bulk, not the raw parity visible at mod four; no nonlinear comparison is required to classify that binary bulk register once the initial half-gaps are supplied. It does require the comparison to determine the surviving cell's contribution.

For the actual initial primes, the bulk survival counts at depths 8,16,32,64,128,256,512,1024,2048,4096 are respectively
```
9, 28, 102, 317, 1005, 3098, 9441, 28829, 87300, 263399.
```
At depth 4096 the full odd-coefficient bulk bank has 527345 cells, about twice the surviving 263399. This is finite evidence, not a theorem about proportions in prime cones.

## Replay

For each depth N, sieve the first N+2 primes and initialize `row[i]=p[i+1]-p[i]` for 0≤i≤N. At tick t, let n=N−1−t. Count all 1≤j≤n for which `(j & n) === j && ((row[j] ^ row[j+1]) & 2) !== 0`. Then replace `row[j]` by `Math.abs(row[j] - row[j+1])` in increasing j for 0≤j≤n. After N ticks the resulting apex is the usual raw integer apex. As a check one may propagate just bulk half-height parities by XOR instead of propagating the entire integer row for the counts. The new screen identifies the first precision at which the interior is structurally needed; it does not bound those comparison contributions or prove Gilbreath.
