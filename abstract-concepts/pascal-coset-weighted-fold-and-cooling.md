# A weighted Pascal fold computes the exact cooling profile of a known drive

The [repeated-root pulse formula](https://github.com/eliottcassidy2000/math/blob/5cad838eca9aa39e637692a98af703a6e4b0536b/research/ramanujan-gilbreath-nondyadic-single-hot-pulse-distance.md) gives a density floor for periodic forcing; [Heraclitus's exact prefix theorem](https://github.com/eliottcassidy2000/math/blob/9e22471193b9c024b283bb3eb544ea8053e0feb6/research/heraclitus-gilbreath-single-hot-exact-all-height-pascal-order.md) gives all optimal prefix counts for constant-one forcing. The following optimization handles *arbitrary known forcing*. It retains the whole affine syndrome rather than the drive's density or root multiplicity. Only one register starts hot; all its predecessors start binary.

## A general weighted minimization

Let N be a power of two and B=1+x over F₂. The binary outputs are the coefficient words of f of degree <N in a given coset f≡R mod B^r, with 0≤r≤N and deg R<r. Assign arbitrary costs C_i(0), C_i(1) to each bit. The exact minimum of their sum, over the whole coset, takes O(N) arithmetic/comparison operations **once R is given**, and reconstructing a minimizer also costs O(N).

Write N=2m and f=u+x^m v=(u+v)+B^m v. Split R=R0+x^m R1.

- If r≤m, constrain only the XOR s=u+v, requiring s≡R mod B^r. For each position and each candidate s-bit b, the folded cost is the lesser of C_i(b)+C_(i+m)(0) and C_i(1−b)+C_(i+m)(1). Recurse on s with m bits. Recover each original pair using the local minimizing split.
- If r>m, the XOR is fixed exactly: s=R0+R1. The high half v must satisfy v≡R1 mod B^(r−m). At position i its cost for bit b is C_i(s_i XOR b)+C_(i+m)(b). Recurse on v with m bits and recover u=s+v.

There is just one recursive call, not two. At N=1 take the cheaper bit for r=0 and the forced bit for r=1. Thus the work is a geometric sum. The same half identity proves the [Massey–Costello–Justesen weight-retaining bound](https://backend.orbit.dtu.dk/ws/files/4637283/J%C3%B8rn.pdf), but that unweighted leading-term bound can be strictly weaker than optimizing an entire coset.

## Exact first-hit cooling test

Let k=D−1 be the count of binary registers before the hot register. The pulse sequence y satisfies the recurrence Δ^k y=b, with b the known drive at the corresponding time shift. The first k bits of y are unconstrained by this recurrence, and every choice is realized by some binary initial prefix. Use a dyadic period N≥D in which b is periodic; double N if necessary so the equation B^k f=b is solvable in the cyclic ring. Then f≡b/B^k mod B^(N−k), an affine coset. This represents all initial phases: the cyclic solution space has dimension k, and the ordinary recurrence is determined by the first k outputs. For a finite drive window one may extend the required right hand side arbitrarily, use a dyadic period at least as long as the tested window, and then double if needed. The pulse prefix depends only on the recurrence in that window, after the first k freely specifiable output bits, not on the chosen extension.

To certify that a height-H register is cooled by step T for **every** binary initialization, assign cost 1 to a pulse inside the first T steps and 0 otherwise. For T beyond one period, weight each coordinate by the number of visits before the cutoff. The minimum cost is the exact worst-case pulse count by T; compare it with H−1. A minimizing word also witnesses any negative answer. This tests a first hit, not just per-period mean. The cost of preparing R and finding a desired cutoff is separate from the linear weighted fold.

Example at depth 3: with Δ² y=b the two cyclic 8-bit drives `11000011` and `11011000` have the same weight four. Their worst one-period pulse counts are respectively two and three, and the first guaranteed pulse is step seven versus step four. Hence drive density alone cannot give the exact cooling time, even in a tiny binary-controlled model. The displayed tapes list time in increasing order, starting with the constant coefficient.

## Replay and limits

Exhausted all polynomials for 630 deterministic weighted instances through N=16, with both positive and negative bit costs, and checked the example by enumerating all 256 output words. A parallel structural bridge is the [chronological parity seam](https://github.com/eliottcassidy2000/math/blob/527c42a823fc3331795ca6d35b21cc300811d3ce/research/ramanujan-gilbreath-all-history-sharp-chronological-horizon.md): there the exact kernel is kept before pricing measurements; here the full coset is kept before pricing pulses. A stronger arithmetic next test is to feed an actual drive window into the same certificate, retaining its integer realization and the location where earlier registers became binary. Nothing here proves that binary prefixes arise at the needed depths on consecutive primes, nor that one hot register suffices for the prime triangle.
