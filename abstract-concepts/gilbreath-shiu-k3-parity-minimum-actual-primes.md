# Actual primes realize every sharp third-append parity phase

At the first exit from a maximal run of consecutive odd primes in one class modulo 4, every half-gap right-edge bit in the run prefix equals 1: the exit half-gap is odd, and each old in-class entry is even. Let a,b,c be the half-gap parities of the next three consecutive appends after that exit. Three repetitions of y₀=f, y_(i+1)=y_i XOR x_i give a period-four prefix, one of
```
000 → 0001    100 → 0010    010 → 0100    110 → 0111
001 → 1110    101 → 1101    011 → 1011    111 → 1000
```
So the relaxed minimum one odd cell per four is realized exactly when c=ab. Prefix length grows by one on each update. This table is independent of all earlier cells, even if the finite prefix length is not a multiple of four.

All four minimizing phase words occur in **actual consecutive-prime** continuations following runs of length at least 12. For example, the maximal 16-prime mod-4 run is
```
46657889 46657909 46657913 46657957 46657969 46657973
46657993 46658021 46658057 46658077 46658113 46658141
46658173 46658177 46658189 46658233
```
Its predecessor is 46657879. Its exit and next three primes are 46658239, 46658267, 46658291, 46658299; the three post-exit half-gaps are 14,12,4. The first 19 bits after that continuation are the prefix of the repeated word 0001.

An odd-prime sieve to 50,000,000 gives the following counts of maximal mod-4 runs of length at least 12 whose exit and three post-exit primes are all within the sieve. It finds both extremal parity densities, not just the relaxed minimum.

| Post-exit phase | Count | Longest run |
|---|---:|---:|
| 000 | 10 | 16 |
| 100 | 7 | 13 |
| 010 | 6 | 14 |
| 110 | 15 | 15 |
| 001 | 14 | 15 |
| 101 | 5 | 12 |
| 011 | 12 | 14 |
| 111 | 10 | 16 |

For replay, enumerate all odd primes in range and split the list at every change of class modulo 4. For a run with inclusive start index i and exclusive exit index j, count only if j−i≥12 and j+3 is in range. Put bit k−1 equal to ((P[j+k]−P[j+k−1])/2) mod 2 for k=1,2,3. This is a finite genuine-phase certificate, not a proof that every minimizing phase occurs after arbitrarily long runs, or that the actual leading prime-2 wall is safe.
