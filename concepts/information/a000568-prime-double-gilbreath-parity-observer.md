# A000568 prime-double digits as a Gilbreath parity observer

Start from [the exact bridge](https://github.com/eliottcassidy2000/math/blob/0b74944456d26c9ec54c52c07ced5ec92afe11fd/research/euler-a000568-gilbreath-prime-double-pascal-bridge.md). Given the already ordered consecutive primes p≥7, the low bit of A000568(2p)/2^p is the residue bit of (p−1)/2. The prime half-gap parity starts with one XOR of adjacent bits; depth d therefore uses the Lucas submasks of d+1. At d=2^h−1 only two endpoint tournament digits are needed.

**Search when:** connecting normalized tournament counts, Coxeter orbit shelves, odd/even addresses, Rule 90, the half-gap array, or a claimed identification from residues.

**Retain:** four normalized tournament bits encode p modulo 32. They determine the initial half-gaps modulo 16. To iterate absolute differences modulo 16, read the comparison orientation except at signed residues 0 and 8. The orientation is never needed for parity.

**Do not forget:** A000568 counts ordinary unlabelled tournaments. The low bits over all odd half-sizes pick out prime powers, not prime adjacency. Indexing by consecutive primes supplies extra data. There is no integer-height estimate or Gilbreath proof in the transfer.