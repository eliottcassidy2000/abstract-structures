# Three hidden gate flips occur in strict consecutive-prime chambers

The [formal three-gate syndrome collision](https://github.com/eliottcassidy2000/math/blob/5e040ec2cbed39f7fec3a86bac172f7ef83e5045/research/nemenyi-gilbreath-full-source-pascal-gate-syndrome.md) has a genuine prime realization, with no tie ambiguities. Two consecutive-prime windows of span 66 are:
```text
168457 168463 168481 168491 168499 168523
198833 198839 198841 198851 198859 198899
```
They have the same pointwise mod-8 marks (1,7,1,3,3,3). Their comparison signs differ **exactly** at (2,0), (2,1), (3,0), in the convention that the first ordinary prime difference has height 1. On the input coordinates p_j/2, the signed response coefficient vectors are
```text
1 1 -6 6 -3 1
1 -3 2 2 -3 1
```
Their difference (second minus first) is −4z(z−1)^2. Thus the entire first gate syndrome agrees, while the next precision distinguishes the chambers. The half-gap apices are 3 and 11. These different apices by themselves would not certify the response collision; the vectors do.

For replay, trial-divide every integer in both closed intervals by all integer divisors up to its square root and retain the primes. Initialize six formal coordinate unit vectors. First difference with positive signs, then at each gate difference the two coefficient vectors and multiply by the sign of the same gate's actual numerical difference. Verify every numerical comparison is nonzero. The final coefficient vectors above reproduce the exact half-gap apices by pairing them with the six input coordinates p_j/2. The calculation is entirely interior; nothing here changes the prime-2 wall.
