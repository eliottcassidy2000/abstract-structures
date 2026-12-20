# One coarse endpoint saves no named lane read; two can halve the budget

Use the [terminal-bank convention](https://github.com/eliottcassidy2000/abstract-structures/blob/2309c9cf97bd3f899a2e28f17ca64c780a193ce7/abstract-concepts/gilbreath-terminal-bank-exact-replay-period.md). A width n=2m cyclic residue word, with n a power of two, has coarse rows r=1..m. Row r XORs positions r+u mod n for submasks u of n−r. Since the top bit of n−r is set, the positions come in antipodal pairs. The resulting m×m matrix on pair XORs is invertible: row m reads pair 0; for r<m the support lies in pairs r..m−1 and possibly pair 0, with diagonal 1. Hence the coarse labels at the two window endpoints tell us every t_b XOR t_(b+m) for the telescoped lane mask t. If these labels differ, nonzero is already certified. If they agree, t_b=t_(b+m), so m raw reads suffice. This is only an endpoint comparison, not the stronger condition that every intermediate edge was used by a full Euler tour.

## Actual primes at n=8, L=32

Odd prime ranks start at 3. The width-eight columns are 15,1,3,5,15,1,3,5 in binary integer notation. Computation below certifies:

- For every start rank mod 8 and every initial label, zero and all eight singletons occur; the last first witness ends at 2,842,351. Thus the initial four-bit coarse label, even with phase, gives no savings on zero versus nonzero.
- In every such phase and initial label on the equal-coarse-endpoint subfamily, zero and the mask of each one antipodal pair occur by endpoint 5,024,779. Thus the required raw budget is exactly four in every such fiber. Given the promise of nonzero in that subfamily, three suffice and are necessary to locate an odd pair.
- Separate width-sixteen phase-only scans for lags 32 and 64 complete at endpoints 71,560,009 and 68,864,833, respectively; lag 128 at 100 million is missing exactly phase 2 with zero and phase 5 with singleton lane 11. These latter scans are outside the coarse-endpoint claim.

```python
from math import isqrt
N = 5024779
sieve = bytearray(N+1)
for p in range(2, isqrt(N)+1):
    if not sieve[p]:
        sieve[p*p:N+1:p] = b'\1' * ((N-p*p)//p+1)
P = [p for p in range(3,N+1,2) if not sieve[p]]
C = [15,1,3,5]*2
single = {0} | {1<<b for b in range(8)}
paired = {0} | {17<<b for b in range(4)}
A,B={},{}
for j in range(len(P)-39):
    t = sum(1<<b for b in range(8) if (P[j+b]^P[j+b+32])&2)
    if t not in single and t not in paired:
        continue
    coarse=0
    for b in range(8):
        if P[j+b]&2:
            coarse ^= C[b]
    key=(j%8,coarse,t)
    if t in single: A.setdefault(key,P[j+39])
    if t in paired: B.setdefault(key,P[j+39])
assert (len(A), max(A.values())) == (1152,2842351)
assert (len(B), max(B.values())) == (640,5024779)
```

No distribution law or Gilbreath proof is inferred from the finite census. Conditioning on the full Euler word and conditioning on its initial or terminal register are different filters.

## Independent archive lenses

- [Golomb–Rice context experiment](https://github.com/eliottcassidy2000/math/blob/9c4608d693d4049024e442353b68708a01e4b2c4/05-knowledge/results/tic_all_bench.out): a richer conditioning register can cost more without improving the effective code. Measure initial versus joint conditioning directly.
- [Factorial-moment resonance candidate](https://github.com/eliottcassidy2000/math/blob/1d31da7ba5e5ed82830c7d76797108bf98e5a94c/01-canon/theorems/THM-2964-general-pure-factorial-moment-resonance-ladder.md): a zero of one coefficient does not establish global cancellation. Here endpoint equality proves precisely the antipodal pair constraints, not a full-tour claim.
- [Zeckendorf digit guards](https://github.com/eliottcassidy2000/math/blob/ad236753bf1f911d338ef0b039ff403f73740d29/05-knowledge/results/zeckendorf_guard_automaton_20261003.md): a named bit charge and the coloring are different registers. Keep the rank phase and named pair even when the coarse label closes.
