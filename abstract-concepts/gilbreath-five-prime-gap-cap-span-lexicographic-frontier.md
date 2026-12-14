# First minimize the biggest gap, then minimize the diameter

The [sharp largest half-gap](https://github.com/eliottcassidy2000/math/commit/cc6f2d40b91ca8ea712f38999a6c9f443da96836) and the [unrestricted span barrier](five-site-capped-collision-span.md) are different optimizations. At even precision M=4s, impose the sharp half-gap cap 2s+1. A changed penultimate slot reduces all admissible paired shapes (up to reversal and exchange) to one swapped 1/2s+1 entry and three named common gaps. Modulo 3 forces the middle gap to s+2. Modulo 5 then removes one choice for the final free gap when s=1 mod 5, but not when s=4 mod 5.

The minimum larger physical span under this cap is 2M+20 or 2M+16, respectively, for M≥64 at even precision. Mod 16 is exceptional: a 40-span actual witness uses half-gap words (1,6,3,2) and (9,6,3,2). All-precision prime realizations of the classified admissible forms still require Dickson.

[Proof and actual-prime replay](https://github.com/eliottcassidy2000/math/blob/7faae2d23eabedcb8cd8de3f80e9aa486bd3f4fe/research/gilbreath-five-prime-even-precision-pareto-frontier.md).
