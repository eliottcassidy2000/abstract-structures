# Six Erdős detunings are an integer moment exchange

[Neményi's six rational detuning densities](https://github.com/eliottcassidy2000/math/blob/a858dadc11466a4ee1675a58af5f9344b99b7cf1/research/nemenyi-erdos-explicit-six-rational-detuning-densities.md) give a signed correction c(D) to the generic half-density, at aspect p:q. Their exceptional offsets are not just six unrelated coefficients: after clearing denominators they form an exact first-and-second-moment exchange of the type used in the [Pollock exchange work](https://github.com/eliottcassidy2000/math/blob/da6545dd708b21e53e9ba45293ff3a7a79a9eb75/research/lagrange-pollock-universal-five-slot-moment-exchanges.md). The transfer keeps multiplicity, not distinctness of slots.

Write S=p+q, h=p−q and multiply c by 12pqS. The signed multiplicity board is
```
D             p     -q      0      h       S     -S
multiplicity  2S     2S    -2S    -S      -p     -q
```
For p=q=1, coalesce the two weights at zero; this agrees exactly with the [square-like detuning table](https://github.com/eliottcassidy2000/math/blob/d466e65aad2c41f9aed7ee21be1ea12e57495840/research/gauss-erdos-omission-fixed-shore-difference-four-densities.md). In either case the moments of orders 0 through 4 of c are
```
0, 0, 0, (p−q)/6, −pq.
```
Indeed the nonconstant moments reduce to
```
(2(p^j+(-q)^j) - (p-q)^j - [p+(-1)^j q](p+q)^(j-1))/(12 p q),
```
and the zeroth weights cancel directly. In the square case the Laurent mask is exactly `-(z−1)^4/(24 z^2)`, an ordinary fourth finite difference. For unequal coprime p,q the integral signed multiplicity vector is primitive (its entries include p and q), and the first surviving moment is cubic.

## Two useful transfers

1. For any fixed smooth weight f and scale H tending to infinity, summing the *limiting* detuning corrections against f(D/H) removes all quadratic drift:
```
sum_D c(D) f(D/H)
 = (p-q) f'''(0)/(36 H^3) - p q f''''(0)/(24 H^4) + o(H^(-4)).
```
In particular an even weight starts one power later. This statement is about summing the already-taken density limits; replacing those limits by finite board counts requires a separate uniform error estimate.
2. Read positive and negative integer multiplicities as two multisets, translate every index by S+1, and use T(n)=(n³+3n²+2n)/6. Both sides have 4S positive slots and match in the first two moments. The tetrahedral difference is exactly `pq(p+q)(p−q)/3`; the octahedral difference is four times it. At p=q=1 the tetrahedral difference vanishes as well, but the fourth binomial moment differs by −1. For a visible unequal example, p=2,q=1 gives 12 slots per side and tetrahedral correction 2. These slots repeat, so this is **not** an improvement on the distinct-slot Pollock construction or a summand-coverage result. Its value is the common finite-difference mechanism behind two otherwise unrelated research tracks.

The finite algebra also replayed for all 6,400 pairs 1<=p,q<=80 (including the noncoprime formal masks). The density interpretation itself retains Neményi's coprimality hypothesis.
