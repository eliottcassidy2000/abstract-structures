# Sharp relative-sup mixing profile for anti-repunit digit convolutions

Fix an even integer B≥4. On the cyclic group of size N=B^r+1 let μ_r be uniform on the r-place base-B words with digits 0 and 1. Write
    A = −Σ_{j≥1} log cos(π/B^j).
Let r tend to infinity and let the even fold count m satisfy c=mA−log r in a bounded interval. Then
    ||N μ_r^{*m}−1||_∞ = exp(2 exp(−c)) − 1 + o(1),
uniformly for bounded c. Hence the relative sup-norm mixing time at every fixed positive tolerance is (log r)/A+O_{B,tolerance}(1). The profile is asserted for even folds; contraction brackets the odd-fold mixing time to the same bounded window. This is not a statement about the first exact location of an extremizer.

This strengthens the [carry-based logarithmic sufficient horizon](https://github.com/eliottcassidy2000/math/commit/6ee56a6e117c826a20d57b60f8287f9799a403b6) in a different observable: the size of the whole relative Fourier deviation, not just which residue wins. Use the [integer carry representation](./odd-antirepunit-convolution-eventual-extremizing-residues.md). Write x_i for the centered frequency runner, c_i=B x_i−x_(i+1) its integer carries, and extend both antiperiodically. Its Fourier log cost is Σ F(x_i), F(t)=−log cos(πt). Let a=π²/[2(B+1)^2]. The global cost is at least aΣ c_i² by F(t)≥π²t²/2 and the triangle inequality. Also
    A ≤ 8log(2)/(B²−1) < 2a:
the upper bound uses monotonicity of F(t)/t² and F(1/4)/(1/4)^2=8log2, while the strict inequality holds already at B=4 after multiplying through by (B−1)/(B+1).

## Cluster and isolate the spectrum

Choose L=ceil(4 log_B(log(r+3)))+4. Group cyclic successive nonzero carry sites together when their gap is ≤L. If every gap is ≤L then there are at least r/L nonzero carries, so the total contribution of such dense runners is at most N exp(−ma r/L)=o(1), since m is of order log r and L of order log log r.

Otherwise each cluster has a start after a long gap. A cluster consisting of a single unit carry is good. Allocate to a good carry at i the x-coordinates i−L+2,…,i. These do not overlap the preceding cluster's allocation. From the zeros after i, x_i=(c_i+x_(i+1))/B differs from c_i/B by O(B^−L), and from the zeros before it, x_(i−j)=x_i/B^j. Thus those coordinates cost at least A−O_B(B^−L), uniformly. For a bad cluster from i to j, allocate x_i,…,x_(j+1). All allocations are disjoint and the local triangle inequality gives cost at least a times its squared carry mass: both restricted vectors (x_i) and (x_(i+1)) have norms bounded by the norm of the allocated interval. A bad cluster with n≥2 nonzero sites therefore costs at least an, and a bad singleton costs at least 4a. Because 2a>A, choose a fixed η>0 with an≥A+η(n−1) for n≥2 and 4a≥A+η.

There are only O_B(1) choices per nonzero carry. Given the set of k cluster starts, a cluster with n nonzero carries has at most D^n L^(n−1) possible words for some D depending only on B, as its n−1 internal gaps are in [1,L]. Thus its total Fourier weight is bounded by the following per-start activities:
    good: 2 exp(−m[A−O_B(B^−L)]);
    bad singleton: D exp(−m[A+η]);
    bad multiple: Σ_(n≥2) D^n L^(n−1) exp(−m[A+η(n−1)]).
The sum of bad activities times r is o(1); the good activity times r stays bounded. Summing over at most binom(r,k) choices of cluster starts (and overcounting inconsistent overlaps) shows that the contribution of configurations with a bad cluster is o(1). The tail from k>K good clusters is uniformly dominated by Σ_(k>K) const^k/k!.

## Profile of the isolated unit carries

For fixed k, the number of signed k-site words with all cyclic gaps >L is 2^k r^k/k!·(1+o(1)). Every such carry word corresponds to an actual modular frequency: invert B I−S_anti, obtaining rational coordinates on the 1/N grid, and use ||x||∞≤||c||∞/(B−1)≤1/3 to put them in the centered range. The inverse is injective and the first coordinate determines the frequency. For each good site the same geometric argument gives its allocated cost A+O_B(B^−L). The unallocated coordinates cost O_B(k B^−2(L−2)), by following the geometric tail before each carry through the rest of its long gap. Thus the full cost is kA+O_B(k B^−L). Our choice of L gives m B^−L=o(1). The fixed-k contribution converges to (2 exp(−c))^k/k!, so summing k≥1 gives the advertised profile.

Finally, center μ_r at half the sum of all place weights modulo N. It is symmetric, so for even m every Fourier eigenvalue raised to m is nonnegative. Fourier inversion attains the entire nontrivial Fourier sum at the centered residue and bounds every other absolute deviation by it. Taking bounded values of c on either side of the prescribed tolerance proves the bounded mixing window, including odd times by monotonic contraction. None of this implies a distribution statement about π's digits.

Historical analogues: [Erdős #25 first-cell masses versus a naive sum](https://github.com/eliottcassidy2000/math/blob/49a5c5ce7ad18747ed65cb2172c67328d5409874/05-knowledge/results/erdos25_coherent_log_quotient_cell_moment_erdos_20261210.md), [Pollock's marked local stationary factors](https://github.com/eliottcassidy2000/math/blob/49a5c5ce7ad18747ed65cb2172c67328d5409874/05-knowledge/results/cauchy_pollock_all_moduli_four_sevenths_boxes_20261210.md), [Charal owner-cut named residual clusters](https://github.com/eliottcassidy2000/math/blob/49a5c5ce7ad18747ed65cb2172c67328d5409874/05-knowledge/results/lrc14_charal_owner_cut_recursion_prototype_codex_20260628.out). AI-assisted.
