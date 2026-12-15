# A joint arithmetic mark for a two-collar Gilbreath meeting

Use the ordered-feed and winner-word convention in the [two genuine prime-panel example](https://github.com/eliottcassidy2000/math/blob/8461d9fa61ddede558f7dba9247d7e9aa1d94c0d/research/heraclitus_gilbreath_two_collar_marked_marginal_sharp_meeting_20261215.md). The two marginal lists do not recover the output. Given a chamber, however, **one actual joint integer** is enough: either the exterior span or the exterior midpoint relative to the core endpoints. This is an exact finite reduction and an unconditional upper bound on certain real prime-panel counts, not a proof about the wall from prime 2.

## The joint mark changes with chamber parity

Write the core primes (P_1<cdots<P_m) and their exterior neighbors (P_0,P_{m+1}). The entering half-gaps are (a=(P_1-P_0)/2), (b=(P_{m+1}-P_m)/2). Fix the ordered core and the two chamber words. The outgoing heights are (u=sigma_L a+c_L), (v=sigma_R b+c_R), with (sigma_L,sigma_Rin{1,-1}). Their signs are the parity of the respective interior-winner counts; ties can be assigned either sign without changing the value at the tie. At the meeting, (|u-v|=|sigma_L(a-sigma_Lsigma_R b)+c_L-c_R|).

- If the slope signs agree, keep the single integer (P_0+P_{m+1}-P_1-P_m). This is minus twice (a-b), so an exact meeting condition prices the *relative midpoint*.
- If the signs differ, keep (P_{m+1}-P_0-(P_m-P_1)). This is twice (a+b), so the condition prices the *extra outer span*.

In the pinned examples the core span is 42, the chamber gives (u=a-21), (v=21-b), and the meeting is (|(P_{m+1}-P_0)-126|/2). The two real panels have outer spans 126 and 138, respectively. This is one direct integer from both named endpoints of the **same** block, not the sum of independent draws. If only a residue of that mark is available it tests congruence, not exact equality.

## An unconditional count on the coupled prime offsets

Let (L=log X). Assume a core of m≥2 primes in [X,2X] lies in a single congruence class modulo Q, has span ≤H with (1≤Q≤H), and both entering half-gaps are ≤B. Put (D=H+4B) and assume (D≤L^eta) for a fixed (0<eta<1). Prescribe a right-hand winner chamber (possibly as a deterministic function of the core offsets) but leave the left chamber free. For each anchor core start, count it if the genuine neighboring primes satisfy these marks and meet at height ≤C. The number of qualifying starts is at most
`
≪_β X · binom(1+floor(H/Q),m) · B · min(B,2floor(C)+1)
       · [C_β (m+2) log L · log(2D) / L]^(m+2).
`
To prove it, first select the normalized core offsets. There are at most the displayed binomial number, including the fixed offset zero; the bound does not require that the anchor residue be specified. For each left gap (a∈[1,B]), the left output is fixed by the ordered core, independently of the right gap. In the prescribed right chamber the map (b↦v) is injective and has slope ±1, so at most (min(B,2lfloor Cfloor+1)) right gaps qualify. If no right chamber is prescribed, replace that factor by (min(B,2^{m-1}(2lfloor Cfloor+1))): each fold has at most two preimages, and there are m−1 drivers. In particular, one fixed chamber is enough for the narrower arithmetic count—there is no need to enumerate pairs of winner words.

Each surviving offset pattern now has m+2 distinct positions of diameter at most D, including both actual exterior prime slots. Apply the fixed-offset part of the [uniform truncated sieve](https://github.com/eliottcassidy2000/abstract-structures/blob/dc53f2f5247695f2069fbbaa43e89d1abb79563b/abstract-concepts/gilbreath-short-congruent-prime-cores-uniform-sieve-upper-tail.md) with k=m+2 and H replaced by D. For clarity: choose only primes above D, so all k forbidden residues at a sieve prime are distinct, and use the even Bonferroni cutoff ≍k log L with CRT modulus range exp(O(L)). The per-pattern error is (X^{1/8+o(1)}), absorbed as in the source note because the offset menu is (X^{o(1)}). One left offset may be negative relative to the anchor; at these sizes every candidate is still above every sieve prime. Ignoring any extra primes between specified positions only increases the upper bound. This counts genuine pairs by an upper bound on joint prime constellations, not by multiplying independent collar frequencies.

For a prescribed chamber at each core, this saves the offset factor (min(B,2lfloor Cfloor+1)/B) over allowing arbitrary bounded endpoints before sieving. No arithmetic lower bound for those guarded endpoint pairs is inferred, so it does not yet give a conditional law for their meeting heights or guarantee a nonzero meeting on the growing two-winning families.

## Three archive transfers

- [T(r)ienerment dual-edge counts](https://github.com/eliottcassidy2000/math/blob/6d28a4d41a838189f428762cfb368ea4640e39a0/05-knowledge/results/trierments_iso_classes.out): the statistic that survives after folding an orientation must be specified; here slope parity selects between span and midpoint.
- [The symmetry-descent/regularity-debt card](https://github.com/eliottcassidy2000/math/blob/35ed493d0b03846ddfa4556f525f131638029ea9/00-navigation/META-PATTERNS.md): agreement of marks on a quotient does not make the output constant on a fiber; retain one magnitude sidecar with an exact target test.
- [Chan–Pak affine chamber returns](https://github.com/eliottcassidy2000/math/blob/bfa75576a05cf7913cd72e9aee21c532d324aad0/05-knowledge/results/session225_root_descent_recovery_20261108/PROOF.md): do not combine endpoints from different affine pieces. One fixed physical chamber alone gives the linear-width count above.
