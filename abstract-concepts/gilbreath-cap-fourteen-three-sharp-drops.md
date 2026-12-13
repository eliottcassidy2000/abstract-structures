# Raw gap cap 14: three sharp drops, the third at depth 51

Use the [cap-12 wheel replay](https://github.com/eliottcassidy2000/abstract-structures/commit/66583e87fc83d0ef1d9d893f85392cbbc5501a86) and [the independent cap-12 calculation](https://github.com/eliottcassidy2000/math/commit/d5072aa2c1f2974c65b5a160aa416be0b171bfd7). The same marked-state method at the next cap gives a different staircase of height losses.

**Theorem.** For a block of consecutive primes above 19 with raw gaps at most 14, the normalized gap tape starts at cap 6, loses height 6 by depth 1, height 5 by depth 3, and height 4 by depth 51 wherever those rows exist. The first two depths are unconditionally sharp on actual primes. The third is sharp under every prime-residue sieve; a matching consecutive-prime lower bound follows conditionally from Dickson plus CRT. Heights 3 and 2 at raw gap cap 14 are not settled.

A height-6 first difference requires gaps 2 and 14. Both advance by 2 mod 3, forcing one of the three prime labels to hit 0. Actual primes 113 and 127 witness the preceding height 6. A height-5 depth-three apex then requires three depth-one values from $\{0,5\}$, so the four original normalized gaps lie in one residue class modulo 5. A nonconstant such tape in $[0,6]$ uses either $\{0,5\}$ or $\{1,6\}$. Its raw gaps are respectively $\{2,12\}$ or $\{4,14\}$, giving a constant nonzero step modulo 5 for four successive gaps. That visits all five residue classes. The consecutive primes 197, 199, 211, 223 give normalized gaps $0,5,5$ and apex 5 at depth two.

**Exact third drop.** After depth three apply the binary extreme condition for height 4. Each state keeps the last three normalized gaps and the ending residue on the 17-wheel. Its next arrow appends one legal small gap and emits depth-three height 0 or 4. There are 1,010,165 states, 610,764 allowed arrows, no cycles and no path longer than 50 arrows. Test all pathways at the last lengths as follows (counts are for named starting residues, no reversal quotient):
   
| depth-three strip width | 17-wheel paths | Lucas odd | first extra prime 19 rejects | first extra prime 23 rejects | admissible at every prime |
|---:|---:|---:|---:|---:|---:|
| 50 | 16 | 16 | 16 | 0 | 0 |
| 49 | 32 | 16 | 16 | 0 | 0 |
| 48 | 64 | 48 | 36 | 6 | 6 |

A width-$L$ strip has its apex at depth $L+2$, so the rejected width-49 and width-50 strips give the cutoff at depth 51. At width 48, the following offsets witness height 4 at depth 50:
```
0,10,22,36,40,42,46,52,60,66,70,84,96,106,114,124,136,150,
162,172,184,186,190,192,204,214,226,240,252,262,270,280,292,
294,306,316,324,334,346,360,372,382,390,396,400,402,406,420,
432,442,450,456
```
Start residue 190387 works on the 17-wheel. The raw differences are even and at most 14. The integer apex is 4 and the 52 offsets omit a residue class at each prime ≤52; larger primes cannot be filled. CRT can force each skipped integer to be composite by a separate larger prime, leaving the desired pairwise-different linear forms admissible; Dickson would then give arbitrarily remote realizations.

**Exact replay of table.** In the linked cap-12 JavaScript routine call `ceiling(510510,14,3,4)`, replacing the last return by `return {W,A,E,L,best,que}`. (The preceding cyclic return is not used here.) Each `A[i][1]` holds the last three gaps in base 7 and each `E[i]` has ordered pairs of target-state index and emitted bit. In reverse topological order compute the maximum continuation length `tail[i]`. For each width 48, 49, 50, start from all states with `tail[i]>=L` and enumerate forward, pruning whenever the next state's tail is shorter than the remaining length. The appended gap is `A[j][1]%7`. XOR its emitted bit only at positions that are submasks of `L-1`. For each hot path take the initial encoded gaps and the appended gaps, cumulate their raw lengths, and reject if its offsets fill all classes of any of 19,23,29,31,37,41,43,47,53. These checks are exhaustive for the displayed widths. Every shorter cut below 51 also has some height-4 candidate or a different higher obstruction until at least the depth-50 example, since caps cannot increase under further differences. This is a finite arithmetic result, not the needed unbounded-gap escape theorem.
