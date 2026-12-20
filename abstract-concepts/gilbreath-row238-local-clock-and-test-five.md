# The eight-prime panel reproduces the new hot clock, but dropping 5 changes it

Weil's [actual doubled-prefix record](https://github.com/eliottcassidy2000/math/blob/a5edeb9ec85fbb94cb7ed8d2145299e7eeaeb477/research/weil-gilbreath-sixteen-million-actual-sharp-row238.md) reaches row 238 at half-gap rank 10,655,498. The [small-window certificate](https://github.com/eliottcassidy2000/math/blob/3917a54108d3ebc6356f1b16cdf00d4d84e3021f/research/weil-gilbreath-eight-prime-row238-jump-window-online.md) tests the same eight-prime panel around that jump. Here is a wider local calculation and a distinction between uniform row 238 and reproducing the instantaneous depth clock.

## Two coarse-band tests

1. Run the [exact online compiler](https://github.com/eliottcassidy2000/math/blob/a497ce0ffc2f8ec2e7e4c7e1ab45923a3a6978fb/research/shannon-gilbreath-eight-million-globally-optimal-eight-prime-panel.md#executable-compiler) on Q={3,5,7,11,13,61,809,5897}, with `onlineTail(Q,10670000,10650000,238)`. This recomputes the full causal collar from the last forced singleton, then counts 7,473,676 diagonal requests. Every arriving right-ending row-238 cell in the 20,000-stop interval is binary. Its final frontier has two positions, 192,190,333 and 192,190,337, so certifying the row does **not** require identifying the endpoint.
2. Starting from the earlier row-174 reset, run `onlineTail(Q,10657000,10655000,174)`. The provisional uniform depth over all open branches has exactly the actual eight jumps, at ranks
   ```
   10655461  10655462  10655469  10655470  10655493  10655496  10655497  10655498
        223       224       225       226       235       236       237       238
   ```
   The compiler does not reset through future data: for every forward history, a depth that has already become binary extends by the common parity row. The restart certifies the initial collar at cut 174. Matching the true lower bounds on the displayed ranks makes these regional depth bounds sharp. There are 681,733 diagonal requests and one final position, 191,942,129.

Neither calculation claims a fixed eight-prime upper through the entire doubled fixture.

## Why the test 5 matters for the clock, not necessarily uniform row 238

At the first jump, starting from the true previous position, the band admits half-gaps 124 and 126. The true branch ends at 191,913,031. The alternative ends at 191,913,035 = 5·23·131·12739 and is excluded from Q only by 5. Take the actual prime prefix up to this last step. Exact right-ending entries are:

| Half-gap | Row 174 | Row 222 | Row 223 | Row 227 | Row 228 | Row 238 |
|---|---:|---:|---:|---:|---:|---:|
| 124 | 27 | 2 | 1 | 1 | 0 | 1 |
| 126 | 29 | 4 | 3 | 2 | 1 | 1 |

Thus dropping 5 invalidates the true row-223 deadline immediately, but this witness does not obstruct uniform row 238. More generally any panel certifying the row-223 deadline must hit its factor set. To replay, take Weil's trial-division collar ending at 191913031 with 239 half-gaps and change the last gap from 124 to 126. Apply the literal triangular fold at the named depths. All earlier cells at rows at least 174 were already binary on that unchanged actual prefix. The new cone first becomes binary at 228 on the altered branch.

## Archive crosswalks

- [Dyck metric-gate fibers](https://github.com/eliottcassidy2000/math/blob/f6bae3e291a093d9012d6f3f39612b6f0604369a/05-knowledge/results/riemann_near_regular_gate_fibers_catalan_and_area_20261212.md): return to zero splits independent marked runs, not arbitrary coarse readings. Here a reached singleton is the exact reset used when replaying the diagonal.
- [Schläfli orbit replay](https://github.com/eliottcassidy2000/math/blob/29d25f4a8626d8a59d82602e870b0c0989afdb57/research/replay_hardy_erdos600_unequal_81_orbit_certificate_20261214.js): the enumerator discards repetitions only after verifying its permutations preserve adjacency. The diagonal verifier likewise merges only genuinely equal remaining states; two endpoints cannot be equated just because both cells are binary.
- [Gaussian Pell circle chart](https://github.com/eliottcassidy2000/math/blob/982d25f48e54d307f6bb8187244defe09301528b/05-knowledge/results/catalan_gauss_pell_phase_atlas_20261207/README.md): an unchanged local period need not recover the marked orbit phase. Here agreeing at row 238 does not recover the time of the jump to row 223 or the final position.
