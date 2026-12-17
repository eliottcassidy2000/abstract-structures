# One exceptional shift accounts for the full critical-window singular-series excess

Build on [Gauss's short-window mean](https://github.com/eliottcassidy2000/math/blob/a25c77b424784904239e9d234599cb801bc18f35/research/parallel-prime-shift-local-singular-series-uniform-threshold.md). Use fixed admissible patterns A,B, and set S(h) to their union singular series with the summed cardinality convention away from exact overlaps, and zero at exact overlaps. Put s=S(A)S(B), D=A−B, K=|A|+|B|, and m_d=|A∩(B+d)|. Assume the maximum m is attained at a unique d0, and let m2 be the second largest (zero if absent). Let L=log log T, H~c L^m with c>0 fixed, and M=max_{T<h≤T+H} S(h). Then uniformly for such windows,
```
sum_(T<h≤T+H) S(h) − M = sH + o(H).
liminf average = s,  limsup average = s + C_AB/c,
C_AB = e^(mγ) product_p [max_h S_p(h) (1−1/p)^m].
```
For twin–twin shifts m=2, m2=1, and C_AB=e^(2γ) S({0,2}). The sharp leading excess is carried by one shift, not by the aggregate of many moderately exceptional shifts. These are local sieve weights, not actual four-prime counts.

## Large-prime charge localized by the actual integer

Take Q=H+C0 for a fixed sufficiently large offset margin. Gauss's truncated mean gives sum S_Q(h)=sH+O(H/log H), and each truncated value is at most A_Q=product_(p≤Q) max_h S_p(h)~ C_AB (log Q)^m by [Mertens' product formula](https://math.colgate.edu/~integers/graham17/graham17.pdf). For each p>Q, there is at most one **distinct integer** n=h−d in the entire bank divisible by p: two such integers differ in magnitude by less than Q. Several rows can use that prime only by sharing this same n. Define U_n=sum 1/(p−K) over the large primes assigned to n, U=sum U_n. After removing the common generic factor G_Q=1+O(1/Q), the full weight is S_Q(h) exp(ell_h), where
```
0 ≤ ell_h ≤ sum_(d∈D) m_d U_(h−d) ≤ m2 U+(m−m2)U_(h−d0).
sum_h ell_h ≤ |A||B| U.
```
The first inequality is log(1+j/(p−K))≤j/(p−K); rows with S_Q=0 may be omitted. At most one row can have U_(h−d0)>U/2. On every other row ell_h≤bU with b=(m+m2)/2<m. By the chord bound for exp on [0,bU], their total extra weight over the truncated baseline is O(A_Q(e^(bU)−1)). The one exceptional row is bounded by A_Q e^(mU). Erasing the maximum full weight instead of this row can only reduce the upper estimate; for the lower estimate, erase at most A_Q from the truncated baseline and use nonnegative large-prime contributions.

The product V of nonzero absolute translated integers has log V=O(H log(T+H+C0)), and the product of all distinct assigned primes divides V. Use Z=max(Q,log V), bound the contribution above Z by O(1/log Z), and apply Mertens to (Q,Z]. This gives e^U≤(1+o(1)) L/log Q throughout the critical regime. Thus A_Q e^(mU)≤(C_AB+o(1)) L^m and the other rows have extra total O(L^b(log Q)^(m−b))=o(H). This proves trimming and the limsup upper bound. For the matching lower bound put a simultaneous local-maximizer residue at all p≤y into a shift h_y in [P_y,2P_y] by CRT. At that shift the large-prime generic tail is 1−o(1) or better, so its weight is at least (C_AB−o(1))L^m. Position it at the first row and apply trimming. For the liminf use the mean on a long dyadic interval from Gauss's theorem, average consecutive disjoint windows of length floor(c(log log T)^m) (the leftover costs o(T) by the pointwise bound), and combine with the uniform lower bound s−o(1). For identical twin patterns each local factor is maximized when both copies coincide mod p, so its renormalized product at m=2 is exactly the twin singular series.
