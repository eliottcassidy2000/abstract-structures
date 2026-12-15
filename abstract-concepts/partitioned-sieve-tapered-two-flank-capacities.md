# Tapered capacities in a two-flank partitioned sieve

When the extreme occupied blocks are i and j, a bad occupancy can use their whole capacities but only R occupied fine bins at each intermediate block. The exact bad capacity is c_i+c_j+(j−i−1)R. Pairing opposite endpoints bounds the total allocation, and two linear ramps attain the bound. With twenty coarse blocks, the six-prime antichain labels are unchanged; using 8m+1 fine bins requires only m=45R+1. This optimizes that occupancy scheme, not the underlying prime sieve or prime-gap asymptotics.

[Proof and logarithmic guard transfer](https://github.com/eliottcassidy2000/math/blob/a28fc394d9fef290f1c0d111d8e21d7ddcf0653b/research/gilbreath_two_actual_composite_exits_tapered_twenty_block_sieve_20261215.md). Compare [CRT packet guards](dickson-consecutive-prime-packet-crt-guards.md): here a partitioned sieve supplies actual marked neighbors for fixed targets, rather than asserting every marked offset is prime.
