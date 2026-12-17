# Separate odd-prime phases before sieving a drift palette

For actual odd marks p_j=a+jS+e_j with S rational, one value of e may serve only one phase modulo the denominator h of S/2. If every phase occurs, a k-offset bank has a phase with at most floor(k/h) offsets. Sieve only that phase, at even stride hS, rather than spend one small prime on every offset. If h>k, no k+1 consecutive marks can exist. For irrational S, repeated offsets are impossible altogether.

This adds a parity mark to the [Pascal-band actual-prime transfer](gilbreath-overlapping-pascal-hot-runs-prime-logarithmic-cap.md). When h=1 it reverts to the original finite-bank method. It does not bound the palette size of actual accumulated prime-gap noise. [Proof and two-phase sharp wheel](https://github.com/eliottcassidy2000/math/blob/29b3e2a1d3dcf8d278ca4f14111faf4948a00700/research/gilbreath-rational-drift-odd-prime-phase-compression.md).
