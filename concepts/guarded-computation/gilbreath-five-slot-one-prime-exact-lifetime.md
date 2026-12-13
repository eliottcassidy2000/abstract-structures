# Every extra wheel prime gives an exact lifetime for the five-slot survivor

Start with the [five-slot mod-30 survivor](https://github.com/eliottcassidy2000/math/commit/0e1f0539b07acc552c0b5707ba146a677ccb0ee5) and the [marked periodic clock](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/gilbreath_pascal_mersenne_phase_clock_20261212.md). Keep its caps and integer spacings fixed, rather than rescaling to evade the new prime guard.

The motif's vertices are primes only in the wheel model: x_i=x_0+30 floor(i/5)+A_(i mod 5), with A=(0,6,10,12,22) and x_0 a unit in the allowed phase modulo 30. Add a prime p>5. The longest consecutive run of **vertices** in this arithmetic motif avoiding zero modulo p is:

| p mod 30 | Maximum run |
|---:|---:|
| 1 | (10p−10)/6 |
| 7,23 | (12p−6)/6 |
| 11 | (10p−8)/6 |
| 13 | 2p |
| 17 | 2p−2 |
| 19 | (10p−4)/6 |
| 29 | (10p−2)/6 |

It is independent of x_0 modulo p. For example at 7 it is 13 vertices (12 gaps), and at 11 it is 17 vertices (16 gaps). The phase can move the run but cannot extend it.

**Proof.** A shift by five indices adds 30, so choose an integer multiple of this shift to reduce x_0 to zero modulo p for computing the circular spacings. Write u=p mod 30 and let v be its inverse modulo 30. For each marked slot j put b_j=v A_j mod 30 in 0,..,29. The forbidden index for that slot in a period of length 5p is
`i_j=(b_j p+6j−A_j)/6`.
This is just 30 floor(i_j/5)+A_j=b_j p. The values 6j−A_j are (0,0,2,6,2). All b_j are distinct even residues; because p>5 the forbidden indices have the same ordering as the b_j. Append a repeat of slot 0 with b=30. For each consecutive pair, take the difference of the two indices minus one: these are exactly the maximal permissible runs between forbidden sites. The displayed eight-case table follows by sorting the five listed residues for each u. Tested against direct divisibility for every prime 7 through 997.

This prices a *fixed* motif at its original maximum gap 10; scaling the raw gaps changes the maximum and is irrelevant to that test. It does not exclude other motifs, other residue-valid tapes, or any required shallow trap on all consecutive primes.
