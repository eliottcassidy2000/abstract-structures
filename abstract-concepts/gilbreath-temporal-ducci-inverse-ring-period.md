# Invert a temporal difference trace by treating 1+time shift as the spatial shift

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/d944c66fe3004c0a255357b5c3fc8b0115acbb42/research/gilbreath_periodic_top_rows_inverse_temporal_ducci_clock.md) · [Finite common-prefix embedding](gilbreath-sharp-physical-common-driver-prefix-width.md)

A bounded uniformly recurrent integer top row eventually becomes scaled binary. If it has an intermediate height, it appears in every sufficiently long cone and kills the row maximum by the extreme-ancestor test. Uniform recurrence survives taking neighbor differences, so the cap can be dropped repeatedly. This distinguishes indefinitely spatially recurrent rows from arbitrary finite realizations of prescribed drivers.

In the binary phase, temporal trace y at site 0 forces spatial column j to be (1+T)^j y. A cyclic row of length n exists exactly when (1+T)^n y=y. If the minimal time polynomial R has the factor t+1 there is no finite ring; otherwise the least ring length is the order of 1+t modulo R. The temporal words 011 and 001 show the distinction: the first comes from length 3, the second from no finite ring. This concerns cyclic or uniformly recurrent surrogate rows, not the occurrence of prime gaps.
